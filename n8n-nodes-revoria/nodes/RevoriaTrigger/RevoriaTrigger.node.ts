import {
	NodeApiError, NodeConnectionTypes, type IDataObject,
	type IHookFunctions, type INodeType, type INodeTypeDescription, type IWebhookFunctions,
	type IWebhookResponseData, type JsonObject,
} from 'n8n-workflow';
import { verifySignature } from './signature';

const eventOptions = [
	{ name: 'Appointment Booked', value: 'appointment.booked' },
	{ name: 'Appointment Canceled', value: 'appointment.canceled' },
	{ name: 'Appointment Completed', value: 'appointment.completed' },
	{ name: 'Appointment Confirmed', value: 'appointment.confirmed' },
	{ name: 'Appointment Rescheduled', value: 'appointment.rescheduled' },
	{ name: 'Appointment Sync Failed', value: 'appointment.sync_failed' },
	{ name: 'Article Published', value: 'article.published' },
	{ name: 'Campaign Sent', value: 'campaign.sent' },
	{ name: 'Comment Received', value: 'comment.received' },
	{ name: 'Contact Created', value: 'contact.created' },
	{ name: 'Contact Deleted', value: 'contact.deleted' },
	{ name: 'Contact Tagged', value: 'contact.tagged' },
	{ name: 'Contact Unsubscribed', value: 'contact.unsubscribed' },
	{ name: 'Contact Untagged', value: 'contact.untagged' },
	{ name: 'Contact Updated', value: 'contact.updated' },
	{ name: 'Form Submitted', value: 'form.submitted' },
	{ name: 'Media Uploaded', value: 'media.uploaded' },
	{ name: 'Message Received', value: 'message.received' },
	{ name: 'Order Created', value: 'order.created' },
	{ name: 'Order Fulfilled', value: 'order.fulfilled' },
	{ name: 'Order Paid', value: 'order.paid' },
	{ name: 'Order Refunded', value: 'order.refunded' },
	{ name: 'Order Status Changed', value: 'order.status_changed' },
	{ name: 'Popup Submitted', value: 'popup.submitted' },
	{ name: 'Post Failed', value: 'post.failed' },
	{ name: 'Post Published', value: 'post.published' },
	{ name: 'QR Scanned', value: 'qr.scanned' },
	{ name: 'Review Feedback', value: 'review.feedback' },
	{ name: 'Review Rated', value: 'review.rated' },
	{ name: 'Review Requested', value: 'review.requested' },
	{ name: 'Survey Response', value: 'survey.response' },
];

async function hooks(this: IHookFunctions, method: 'GET' | 'POST' | 'DELETE',
	suffix = '', body?: IDataObject) {
	const { baseUrl } = await this.getCredentials('revoriaApi');
	try {
		return await this.helpers.httpRequestWithAuthentication.call(this, 'revoriaApi', {
			method, url: String(baseUrl).replace(/\/+$/, '') + '/api/v1/webhooks' + suffix,
			body, json: true,
		});
	} catch (error) {
		throw new NodeApiError(this.getNode(), error as JsonObject);
	}
}

// A webhook trigger starts workflows and cannot be called as an AI tool
// eslint-disable-next-line @n8n/community-nodes/node-usable-as-tool
export class RevoriaTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Revoria Trigger', name: 'revoriaTrigger', icon: 'file:revoria.svg',
		group: ['trigger'], version: 1, description: 'Start a workflow when Revoria sends an event',
		defaults: { name: 'Revoria Trigger' }, inputs: [], outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'revoriaApi', required: true }],
		webhooks: [{ name: 'default', httpMethod: 'POST', responseMode: 'onReceived', path: 'webhook' }],
		properties: [
			{
				displayName: 'Events', name: 'events', type: 'multiOptions', required: true,
				options: eventOptions, default: ['post.published'],
			},
			{
				displayName: 'Include Test Events', name: 'includeTestEvents', type: 'boolean',
				default: false, description: 'Whether to start the workflow for test deliveries',
			},
		],
	};

	webhookMethods = {
		default: {
			async checkExists(this: IHookFunctions) {
				const url = this.getNodeWebhookUrl('default');
				const data = this.getWorkflowStaticData('node');
				const { items } = await hooks.call(this, 'GET');
				const match = items.find((item: { url: string }) => item.url === url);
				if (!match) return false;
				if (match.id !== data.webhookId || !data.secret) {
					// Signing secret unknown (shown only once): replace the old subscription
					await hooks.call(this, 'DELETE', '/' + encodeURIComponent(String(match.id))).catch(() => undefined);
					return false;
				}
				return true;
			},
			async create(this: IHookFunctions) {
				const url = this.getNodeWebhookUrl('default');
				const events = this.getNodeParameter('events') as string[];
				const { webhook, secret } = await hooks.call(this, 'POST', '', { url, events, name: 'n8n' });
				const data = this.getWorkflowStaticData('node');
				data.webhookId = webhook.id;
				data.secret = secret;
				return true;
			},
			async delete(this: IHookFunctions) {
				const data = this.getWorkflowStaticData('node');
				if (data.webhookId) {
					try {
						await hooks.call(this, 'DELETE', '/' + encodeURIComponent(String(data.webhookId)));
					} catch (error) {
						// Already removed in Revoria: nothing left to delete
						if ((error as { httpCode?: string }).httpCode !== '404') throw error;
					}
				}
				delete data.webhookId;
				delete data.secret;
				return true;
			},
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const { secret } = this.getWorkflowStaticData('node');
		const req = this.getRequestObject() as ReturnType<IWebhookFunctions['getRequestObject']>
			& { rawBody?: Buffer };
		const header = req.headers['x-revoria-signature'];
		if (typeof secret !== 'string' || typeof header !== 'string' ||
			!verifySignature(secret, header, req.rawBody)) {
			this.getResponseObject().status(401).send('Invalid Revoria signature');
			return { noWebhookResponse: true };
		}
		const body = this.getBodyData();
		if (body.test && !this.getNodeParameter('includeTestEvents', false)) {
			return { webhookResponse: 'Test event ignored' };
		}
		return { workflowData: [this.helpers.returnJsonArray(body)] };
	}
}
