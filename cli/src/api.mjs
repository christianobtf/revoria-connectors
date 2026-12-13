import { createReadStream, readFileSync, statSync } from 'node:fs'
import { basename, extname } from 'node:path'
import { defaultBase } from './config.mjs'

const types = new Map(Object.entries({
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif',
  webp: 'image/webp', avif: 'image/avif', mp4: 'video/mp4',
  mov: 'video/quicktime', webm: 'video/webm'
}))

function segment(value) {
  if (!value || value === '.' || value === '..') throw new Error('Invalid identifier')
  return encodeURIComponent(value)
}

export function createClient({ baseUrl = defaultBase, token, fetchImpl = fetch,
  uploadThreshold = 100 * 1024 * 1024 }) {
  const base = new URL(baseUrl)
  if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password ||
      base.search || base.hash) throw new Error('Invalid base URL')
  const root = base.href.replace(/\/+$/, '') + '/api/v1'

  async function send(url, init) {
    const response = await fetchImpl(url, { ...init, redirect: 'error' })
    let data
    try { data = await response.json() } catch {
      throw new Error('Invalid API response (HTTP ' + response.status + ')')
    }
    if (!response.ok) {
      const scope = data?.scope ? ' (required scope: ' + data.scope + ')' : ''
      throw new Error('HTTP ' + response.status + ' ' + (data?.message || data?.error || 'Request failed') + scope)
    }
    return data
  }

  function request(path, method = 'GET', body) {
    if (!token) throw new Error('Missing token. Run revoria login.')
    const headers = { Authorization: 'Bearer ' + token }
    if (body !== undefined && !(body instanceof FormData)) {
      headers['Content-Type'] = 'application/json'
      body = JSON.stringify(body)
    }
    return send(root + path, { method, headers, body })
  }

  function list(path, query = {}) {
    const params = new URLSearchParams(Object.entries(query).filter(([, v]) => v != null))
    return request(path + (params.toString() ? '?' + params : ''))
  }

  async function uploadFile(path, opts = {}) {
    const { size } = statSync(path)
    const fileName = basename(path)
    const mimeType = types.get(extname(path).slice(1).toLowerCase())
    if (!mimeType) throw new Error('Unsupported media extension')
    if (size <= uploadThreshold) {
      const form = new FormData()
      form.append('file', new Blob([readFileSync(path)], { type: mimeType }), fileName)
      for (const [key, value] of Object.entries(opts)) {
        if (value != null) form.append(key, String(value))
      }
      return request('/media', 'POST', form)
    }
    const signed = await request('/media/upload-url', 'POST', { ...opts, fileName, mimeType, size })
    const body = createReadStream(path)
    try {
      return await send(signed.uploadUrl, {
        method: 'PUT', duplex: 'half', body,
        headers: { 'content-type': signed.headers?.['content-type'] ?? mimeType, 'content-length': String(size) }
      })
    } finally {
      body.destroy()
    }
  }

  return {
    me: () => request('/me'),
    operations: () => request('/operations'),
    run: (name, args = {}) => request('/operations/' + segment(name), 'POST', args),
    accounts: () => request('/accounts'),
    brands: () => request('/brands'),
    posts: q => list('/posts', q),
    createPost: body => request('/posts', 'POST', body),
    deletePost: group => request('/posts/' + segment(group), 'DELETE'),
    media: q => list('/media', q),
    uploadFile,
    uploadUrl: (url, opts) => request('/media', 'POST', { ...opts, url }),
    stats: q => list('/stats', q),
    bestTimes: q => list('/best-times', q),
    adFromMedia: body => request('/ads/from-media', 'POST', body),
    webhooks: () => request('/webhooks'),
    webhookEvents: () => request('/webhooks/events'),
    addWebhook: body => request('/webhooks', 'POST', body),
    removeWebhook: id => request('/webhooks/' + segment(id), 'DELETE')
  }
}
