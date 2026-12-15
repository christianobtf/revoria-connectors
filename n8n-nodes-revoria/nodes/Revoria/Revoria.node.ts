import {
	NodeApiError, NodeConnectionTypes, NodeOperationError,
	type IDataObject, type IExecuteFunctions, type IHttpRequestOptions, type ILoadOptionsFunctions,
	type INodeExecutionData, type INodeProperties, type INodeType, type INodeTypeDescription,
	type JsonObject,
} from 'n8n-workflow';
import { buildRequest } from './GenericFunctions';

const catalog: Record<string, [string, Record<string, string>]> = {
	account: ['Account', { list: 'List' }],
	ad: ['Ad', { createFromMedia: 'Create From Media' }],
	anyAction: ['Any Action (Advanced)', { execute: 'Execute', list: 'List Actions' }],
	article: ['Article', {
		listSites: 'List Sites', listCategories: 'List Site Categories', post: 'Post to Sites',
	}],
	automation: ['Automation', { list: 'List', runWorkflow: 'Run Workflow', setState: 'Set State' }],
	brand: ['Brand', { list: 'List' }],
	contact: ['Contact', { create: 'Create', list: 'List', update: 'Update' }],
	page: ['Page', { getFormat: 'Get Format', create: 'Create', update: 'Update' }],
	media: ['Media', {
		getUploadUrl: 'Get Upload URL', list: 'List', tag: 'Tag', upload: 'Upload',
		uploadFromUrl: 'Upload From URL',
	}],
	post: ['Post', { create: 'Create', delete: 'Delete', list: 'List' }],
	shop: ['Shop', { run: 'Run Action' }],
	statistics: ['Statistics', { bestTimes: 'Best Times', get: 'Get' }],
};

const fields: INodeProperties[] = [];
function field(resource: string, operation: string, name: string, displayName: string,
	extra: Partial<INodeProperties> = {}) {
	fields.push({
		name, displayName, type: 'string', default: '',
		displayOptions: { show: { resource: [resource], operation: operation.split(' ') } },
		...extra,
	});
}

const required = { required: true };
const choices = (values: Record<string, string>): Partial<INodeProperties> => ({
	type: 'options', default: Object.keys(values)[0],
	options: Object.entries(values).map(([value, name]) => ({ name, value })),
});
const uploads = 'upload uploadFromUrl getUploadUrl';
field('media', 'upload', 'binaryPropertyName', 'Input Binary Field', { ...required, default: 'data' });
field('media', 'uploadFromUrl', 'url', 'URL', required);
field('media', 'getUploadUrl', 'fileName', 'File Name', required);
field('media', 'getUploadUrl', 'mimeType', 'MIME Type', { ...required, default: 'video/mp4' });
field('media', 'getUploadUrl', 'size', 'Size in Bytes', {
	...required, type: 'number', default: 1, typeOptions: { minValue: 1 },
});
field('media', uploads, 'brand', 'Brand');
field('media', uploads, 'hashtags', 'Hashtags');
field('media', uploads, 'note', 'Note');
field('media', uploads, 'tags', 'Tags', { description: 'Comma-separated tags' });
field('media', 'tag', 'mediaId', 'Media ID', required);
field('media', 'tag', 'tags', 'Tags', { ...required, description: 'Comma-separated tags to add' });
field('media', 'list', 'query', 'Search');
field('media', 'list', 'tag', 'Tag');
field('post', 'list', 'query', 'Search');
field('post', 'list', 'state', 'State', choices({
	all: 'All', draft: 'Draft', published: 'Published', scheduled: 'Scheduled',
}));
field('post', 'delete', 'group', 'Post Group ID', required);
field('post', 'create', 'text', 'Text', { ...required, typeOptions: { rows: 4 } });
field('post', 'create', 'accounts', 'Account Names or IDs', {
	...required, type: 'multiOptions', default: [], typeOptions: { loadOptionsMethod: 'getAccounts' },
	description: 'Choose from the list, or specify IDs using an expression',
});
field('post', 'create', 'mode', 'Mode', choices({
	draft: 'Draft', bestTime: 'Best Time', now: 'Now', schedule: 'Schedule',
}));
field('post', 'create', 'date', 'Date', {
	...required, type: 'dateTime',
	displayOptions: { show: { resource: ['post'], operation: ['create'], mode: ['schedule'] } },
});
field('post', 'create', 'title', 'Title');
field('post', 'create', 'aiGenerated', 'AI-Generated Content', {
	type: 'boolean', default: false,
	description: 'Whether to apply the network AI-generated content setting (or add the mention to the text)',
});
field('article', 'listCategories', 'siteId', 'Site ID', required);
field('article', 'post', 'arguments', 'Article', {
	...required, type: 'json',
	default: '{ "sites": [{ "siteId": "" }], "title": "", "html": "", "status": "draft" }',
	description: 'post_article arguments: sites[] (1 to 10), title, html or markdown, status draft|publish|schedule',
});
field('page', 'update', 'pageId', 'Page ID', required);
for (const resource of ['post', 'ad']) {
	const op = resource === 'post' ? 'create' : 'createFromMedia';
	field(resource, op, 'mediaId', 'Media ID', { required: resource === 'ad' });
	field(resource, op, 'mediaPath', 'Media Path', { required: resource === 'ad' });
}
field('ad', 'createFromMedia', 'channel', 'Channel', choices({
	meta: 'Meta', google: 'Google', tiktok: 'TikTok', youtube: 'YouTube',
}));
field('ad', 'createFromMedia', 'dailyBudget', 'Daily Budget', {
	...required, type: 'number', default: 10, typeOptions: { minValue: 0.01, numberPrecision: 2 },
});
field('ad', 'createFromMedia', 'brand', 'Brand');
field('statistics', 'get bestTimes', 'accountId', 'Account ID', required);
field('statistics', 'get', 'days', 'Days', {
	type: 'options', default: 30, options: [7, 30, 90].map(value => ({ name: String(value), value })),
});
field('statistics', 'bestTimes', 'count', 'Count', {
	type: 'number', default: 3, typeOptions: { minValue: 1 },
});
field('automation', 'setState', 'id', 'Automation ID', required);
field('automation', 'setState', 'active', 'Active', { type: 'boolean', default: false });
field('automation', 'runWorkflow', 'id', 'Workflow ID', required);
field('shop', 'run', 'shopOperation', 'Shop Action', choices({
	boutique: 'Boutique', boutique_revoria: 'Boutique Revoria',
}));
field('anyAction', 'execute', 'operationName', 'Action Name or ID', {
	...required, type: 'options', typeOptions: { loadOptionsMethod: 'getOperations' },
	description: 'Choose from the list, or specify an ID using an expression',
});
for (const [resource, operations] of Object.entries({
	contact: 'list create update', shop: 'run', anyAction: 'execute', page: 'create update',
})) {
	field(resource, operations, 'arguments', 'Arguments', { type: 'json', default: '{}' });
}

async function load(this: ILoadOptionsFunctions, path: string) {
	const { baseUrl } = await this.getCredentials('revoriaApi');
	return this.helpers.httpRequestWithAuthentication.call(this, 'revoriaApi', {
		method: 'GET', url: String(baseUrl).replace(/\/+$/, '') + '/api/v1' + path, json: true,
	});
}

export class Revoria implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Revoria', name: 'revoria', icon: 'file:revoria.svg',
		group: ['transform'], version: 1, subtitle: '={{$parameter["operation"]}}',
		description: 'Manage Revoria media, posts, articles, pages, contacts and automations',
		defaults: { name: 'Revoria' }, usableAsTool: true,
		inputs: [NodeConnectionTypes.Main], outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'revoriaApi', required: true }],
		properties: [
			{
				// Options are generated from the catalog below, so the linter cannot see that 'media' is one of them
				// eslint-disable-next-line n8n-nodes-base/node-param-default-wrong-for-options
				displayName: 'Resource', name: 'resource', type: 'options', default: 'media',
				noDataExpression: true,
				options: Object.entries(catalog).map(([value, [name]]) => ({ name, value })),
			},
			// The default is the first operation of each resource (computed)
			// eslint-disable-next-line n8n-nodes-base/node-param-default-missing
			...Object.entries(catalog).map(([resource, [label, ops]]): INodeProperties => ({
				displayName: 'Operation', name: 'operation', type: 'options', noDataExpression: true,
				displayOptions: { show: { resource: [resource] } }, default: Object.keys(ops)[0],
				options: Object.entries(ops).map(([value, name]) => ({
					name, value, action: name + ' ' + label.toLowerCase(),
				})),
			})),
			...fields,
		],
	};

	methods = {
		loadOptions: {
			async getAccounts(this: ILoadOptionsFunctions) {
				const { items } = await load.call(this, '/accounts');
				return items.map((a: { name: string; network: string; id: string }) => ({
					name: a.name + ' (' + a.network + ')', value: a.id,
				}));
			},
			async getOperations(this: ILoadOptionsFunctions) {
				const { operations } = await load.call(this, '/operations');
				return operations.map((o: { name: string; description: string }) => ({
					name: o.name, value: o.name, description: o.description,
				}));
			},
		},
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const { baseUrl } = await this.getCredentials('revoriaApi');
		const base = String(baseUrl).replace(/\/+$/, '') + '/api/v1';
		const results: INodeExecutionData[] = [];
		for (const [i] of this.getInputData().entries()) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;
				const params: Record<string, unknown> = {};
				for (const field of fields) {
					const show = field.displayOptions?.show;
					if (!show?.resource?.includes(resource) || !show.operation?.includes(operation)) continue;
					if (field.name === 'date' && params.mode !== 'schedule') continue;
					params[field.name] = this.getNodeParameter(field.name, i, field.default);
				}
				const { method, path, body, qs } = buildRequest(resource, operation, params);
				const request: IHttpRequestOptions = {
					method, url: base + path, qs: qs as IDataObject, body: body as IDataObject, json: true,
				};
				if (resource === 'media' && operation === 'upload') {
					const key = String(params.binaryPropertyName);
					const file = this.helpers.assertBinaryData(i, key);
					const bytes = await this.helpers.getBinaryDataBuffer(i, key);
					const form = new FormData();
					form.append('file', new Blob([new Uint8Array(bytes)], { type: file.mimeType }),
						file.fileName || 'upload');
					for (const [key, value] of Object.entries(body ?? {})) {
						form.append(key, String(value));
					}
					request.body = form as unknown as IHttpRequestOptions['body'];
					delete request.json;
				}
				let json: IDataObject;
				try {
					json = await this.helpers.httpRequestWithAuthentication.call(this, 'revoriaApi', request);
				} catch (error) {
					throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex: i });
				}
				results.push({ json, pairedItem: { item: i } });
			} catch (error) {
				const failure = error instanceof NodeApiError ? error :
					new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
				if (!this.continueOnFail()) throw failure;
				results.push({ json: { error: failure.message }, pairedItem: { item: i } });
			}
		}
		return [results];
	}
}
