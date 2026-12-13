import type {
	IAuthenticateGeneric, ICredentialTestRequest, ICredentialType, INodeProperties,
} from 'n8n-workflow';

export class RevoriaApi implements ICredentialType {
	name = 'revoriaApi';
	displayName = 'Revoria API';
	documentationUrl = 'https://github.com/christianobtf/revoria-connectors/blob/main/docs/n8n.md';
	icon = 'file:revoria.svg' as const;
	properties: INodeProperties[] = [
		{
			displayName: 'Base URL', name: 'baseUrl', type: 'string',
			default: 'https://app.revoria.cloud', required: true,
			description: 'Change this for a self-hosted Revoria server',
		},
		{
			displayName: 'API Token', name: 'apiToken', type: 'string', required: true,
			typeOptions: { password: true }, default: '', description: 'Personal token starting with rvk_',
		},
	];
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: { headers: { Authorization: '=Bearer {{$credentials.apiToken}}' } },
	};
	test: ICredentialTestRequest = {
		request: { method: 'GET', url: '={{$credentials.baseUrl}}/api/v1/me' },
	};
}
