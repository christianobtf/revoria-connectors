type Params = Record<string, unknown>;
export interface RequestSpec {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	body?: Params;
	qs?: Params;
}

function segment(value: unknown): string {
	if (typeof value !== 'string' || !value.trim() || /^\.{1,2}$/.test(value)) {
		throw new Error('Provide a valid identifier or operation name');
	}
	return encodeURIComponent(value);
}

function parseArguments(value: unknown = {}): Params {
	const parsed = typeof value === 'string' ? JSON.parse(value) : value;
	if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
		throw new Error('Arguments must be a JSON object');
	}
	return parsed;
}

export function buildRequest(resource: string, operation: string, p: Params = {}): RequestSpec {
	const pick = (...keys: string[]) => Object.fromEntries(
		keys.filter(k => p[k] != null && p[k] !== '').map(k => [k, p[k]]),
	);
	const get = (path: string, ...keys: string[]): RequestSpec => {
		const qs = pick(...keys);
		return Object.keys(qs).length ? { method: 'GET', path, qs } : { method: 'GET', path };
	};
	const post = (path: string, body: Params): RequestSpec => ({ method: 'POST', path, body });
	const run = (name: unknown, body: Params) => post('/operations/' + segment(name), body);
	const fields = pick('brand', 'tags', 'hashtags', 'note');

	switch (resource + '.' + operation) {
		case 'media.upload':
			return post('/media', fields);
		case 'media.uploadFromUrl':
			return post('/media', { ...fields, url: p.url });
		case 'media.getUploadUrl':
			return post('/media/upload-url', { ...fields, ...pick('fileName', 'mimeType', 'size') });
		case 'media.list':
			return get('/media', 'query', 'tag', 'type', 'limit');
		case 'media.tag':
			return run('tag_media', {
				mediaId: p.mediaId, add: true,
				tags: typeof p.tags === 'string' ? p.tags.split(',').map(t => t.trim()).filter(Boolean) : p.tags,
			});
		case 'post.create': {
			const best = p.mode === 'bestTime';
			const body: Params = {
				...pick('text', 'accounts', 'title'), mode: best ? 'schedule' : p.mode || 'draft',
			};
			if (best) body.bestTime = true;
			if (p.aiGenerated === true) body.ai_generated = true;
			if (p.mode === 'schedule') body.date = p.date;
			if (p.mediaId || p.mediaPath) {
				if (!p.mediaId || !p.mediaPath) throw new Error('Provide both media ID and path');
				body.media = [{ id: p.mediaId, path: p.mediaPath }];
			}
			return post('/posts', body);
		}
		case 'post.list':
			return get('/posts', 'from', 'to', 'state', 'query');
		case 'post.delete':
			return { method: 'DELETE', path: '/posts/' + segment(p.group) };
		case 'account.list':
			return get('/accounts');
		case 'brand.list':
			return get('/brands');
		case 'statistics.get':
			return get('/stats', 'accountId', 'days');
		case 'statistics.bestTimes':
			return get('/best-times', 'accountId', 'count');
		case 'ad.createFromMedia':
			return post('/ads/from-media', pick('mediaId', 'mediaPath', 'mediaType', 'channel',
				'dailyBudget', 'brand', 'name', 'primaryText', 'headline', 'link', 'countries', 'saveAsDraft'));
		case 'contact.list':
		case 'contact.create':
			return run('contacts', {
				...parseArguments(p.arguments), action: operation === 'list' ? 'list_contacts' : 'add_contact',
			});
		case 'contact.update':
			return run('crm_gestion', { ...parseArguments(p.arguments), action: 'update_contact' });
		case 'shop.run':
			return run(p.shopOperation === 'boutique_revoria' ? 'boutique_revoria' : 'boutique',
				parseArguments(p.arguments));
		case 'article.listSites':
			return run('list_sites', {});
		case 'article.listCategories':
			return run('list_site_categories', pick('siteId'));
		case 'article.post':
			return run('post_article', parseArguments(p.arguments));
		case 'page.getFormat':
			return run('page_format', {});
		case 'page.create':
			return run('create_page', parseArguments(p.arguments));
		case 'page.update':
			return run('update_page', { ...parseArguments(p.arguments), pageId: p.pageId });
		case 'automation.list':
			return run('list_automations', {});
		case 'automation.setState':
			return run('set_automation_state', pick('id', 'active'));
		case 'automation.runWorkflow':
			return run('run_workflow', pick('id'));
		case 'anyAction.list':
			return get('/operations');
		case 'anyAction.execute':
			return run(p.operationName, parseArguments(p.arguments));
		default:
			throw new Error('Unsupported resource or operation');
	}
}
