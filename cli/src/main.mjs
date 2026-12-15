import { parseArgs } from 'node:util'
import { readFileSync } from 'node:fs'
import { createClient } from './api.mjs'
import { configStore } from './config.mjs'

const usage = {
  login: 'login [--token rvk_…] [--base-url URL]',
  logout: 'logout',
  whoami: 'whoami',
  upload: 'upload <file|https-url> [--brand X] [--tags a,b] [--hashtags x,y] [--note TEXT]',
  post: 'post [file] [--media id:path] --accounts id1,id2 [--text TEXT|--text-file FILE] [--at ISO|recommended|now] [--draft] [--title TEXT] [--ai-generated]',
  sites: 'sites\n  sites categories <siteId>',
  article: 'article --sites id1,id2 --title TEXT --html-file FILE|--markdown-file FILE [--status draft|publish|schedule] [--at ISO] [--excerpt TEXT]',
  page: 'page format',
  media: 'media list [--query TEXT] [--tag TAG] [--type image|video] [--limit N]',
  posts: 'posts list [--from ISO] [--to ISO] [--state all|scheduled|draft|published]\n  posts delete <group>',
  accounts: 'accounts',
  brands: 'brands',
  stats: 'stats --account ID [--days 7|30|90]',
  'best-times': 'best-times [--account ID] [--count N]',
  ad: 'ad --media id:path --channel meta|google|youtube|tiktok --budget N [--brand X] [--text TEXT] [--link URL]',
  actions: 'actions [list]',
  run: 'run <action> [--args JSON|--args-file FILE]',
  webhooks: 'webhooks list|events\n  webhooks add <url> --events a,b\n  webhooks remove <id>',
  help: 'help [command]'
}
const globals = '--token TOKEN --base-url URL --json --lang fr|en --help --version'
const flags = text => [...text.matchAll(/--([\w-]+)/g)].map(m => m[1])
const options = Object.fromEntries(flags(globals + ' ' + Object.values(usage).join(' '))
  .map(key => [key, { type: ['draft', 'json', 'help', 'version', 'ai-generated'].includes(key) ? 'boolean' : 'string' }]))

function check(ok, message) {
  if (!ok) throw new Error(message)
}

function help(command, fr) {
  check(!command || Object.hasOwn(usage, command), 'Unknown command')
  const lines = command ? [usage[command]] : Object.values(usage)
  const intro = fr
    ? 'Utilisation : revoria <commande> [options]\nOptions globales : '
    : 'Usage: revoria <command> [options]\nGlobal options: '
  const note = fr
    ? 'Connexion par entrée standard sans --token. Publications et articles en brouillon par défaut. --json renvoie du JSON compact.'
    : 'Login reads stdin without --token. Posts and articles default to drafts. --json returns compact JSON.'
  const body = lines.join('\n  ')
  return intro + globals + '\n  ' + (fr ? body.replace('<file|', '<fichier|').replace('[file]', '[fichier]')
    .replaceAll('FILE', 'FICHIER').replaceAll('TEXT', 'TEXTE')
    .replace('[command]', '[commande]').replace('<group>', '<groupe>') : body) + '\n' + note
}

function csv(value) {
  const values = value.split(',').map(s => s.trim())
  check(values.every(Boolean), 'Expected a comma-separated list')
  return values
}

function reference(value) {
  const i = value.indexOf(':')
  check(i > 0 && i < value.length - 1, 'Expected --media id:path')
  return { id: value.slice(0, i), path: value.slice(i + 1) }
}

async function readToken(stdin) {
  if (typeof stdin === 'string') return stdin.trim()
  let text = ''
  for await (const chunk of stdin) {
    text += chunk
    if (text.includes('\n')) break
  }
  return text.split('\n')[0].trim()
}

async function dispatch(api, cmd, args, o) {
  const [arg, id] = args
  const valid = ok => check(ok, 'Usage: revoria ' + usage[cmd])
  const need = key => {
    check(o[key]?.trim(), 'Missing --' + key)
    return o[key]
  }
  const pick = (...keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]))
  if (!['upload', 'post', 'media', 'posts', 'actions', 'run', 'webhooks', 'sites', 'page'].includes(cmd)) {
    valid(!args.length)
  }
  for (const k of ['count', 'limit']) {
    if (o[k] !== undefined) check(/^[1-9]\d*$/.test(o[k]), 'Invalid --' + k)
  }
  switch (cmd) {
    case 'whoami': return api.me()
    case 'accounts': return api.accounts()
    case 'brands': return api.brands()
    case 'upload': {
      valid(args.length === 1)
      const opts = pick('brand', 'tags', 'hashtags', 'note')
      if (/^\w+:\/\//i.test(arg)) {
        valid(new URL(arg).protocol === 'https:')
        return api.uploadUrl(arg, opts)
      }
      return api.uploadFile(arg, opts)
    }
    case 'post': {
      valid(args.length <= 1 && !(o.draft && o.at !== undefined) && !(arg && o.media))
      valid(o.text === undefined || o['text-file'] === undefined)
      const text = o['text-file'] === undefined ? o.text ?? '' : readFileSync(o['text-file'], 'utf8')
      const body = { text, accounts: csv(need('accounts')), mode: 'draft', title: o.title }
      if (o['ai-generated']) body.ai_generated = true
      if (o.at === 'now') body.mode = 'now'
      else if (o.at !== undefined) {
        body.mode = 'schedule'
        if (o.at === 'recommended') body.bestTime = true
        else {
          check(/^\d{4}-\d\d-\d\dT/.test(o.at) && Number.isFinite(Date.parse(o.at)), 'Expected ISO date and time')
          body.date = o.at
        }
      }
      if (o.media !== undefined) body.media = [reference(o.media)]
      if (arg) {
        const { media } = await api.uploadFile(arg)
        body.media = [{ id: media.id, path: media.path }]
      }
      return api.createPost(body)
    }
    case 'sites':
      if (arg === 'categories') {
        valid(args.length === 2)
        return api.run('list_site_categories', { siteId: id })
      }
      valid(!args.length)
      return api.run('list_sites', {})
    case 'article': {
      valid((o['html-file'] === undefined) !== (o['markdown-file'] === undefined))
      const status = o.status ?? 'draft'
      valid(['draft', 'publish', 'schedule'].includes(status) && (status === 'schedule') === (o.at !== undefined))
      const body = { sites: csv(need('sites')).map(siteId => ({ siteId })), title: need('title'), status }
      if (o['html-file'] !== undefined) body.html = readFileSync(o['html-file'], 'utf8')
      else body.markdown = readFileSync(o['markdown-file'], 'utf8')
      if (o.at !== undefined) {
        check(/^\d{4}-\d\d-\d\dT/.test(o.at) && Number.isFinite(Date.parse(o.at)), 'Expected ISO date and time')
        body.scheduledAt = o.at
      }
      if (o.excerpt !== undefined) body.excerpt = o.excerpt
      return api.run('post_article', body)
    }
    case 'page':
      valid(arg === 'format' && args.length === 1)
      return api.run('page_format', {})
    case 'media':
      valid(arg === 'list' && args.length === 1 && [undefined, 'image', 'video'].includes(o.type))
      return api.media(pick('query', 'tag', 'type', 'limit'))
    case 'posts':
      if (arg === 'delete') {
        valid(args.length === 2 && !o.from && !o.to && !o.state)
        return api.deletePost(id)
      }
      valid(arg === 'list' && args.length === 1 && [undefined,'all','draft','scheduled','published'].includes(o.state))
      return api.posts(pick('from', 'to', 'state'))
    case 'stats':
      valid([undefined, '7', '30', '90'].includes(o.days))
      return api.stats({ accountId: need('account'), days: o.days })
    case 'best-times': return api.bestTimes({ accountId: o.account, count: o.count })
    case 'ad': {
      const media = reference(need('media'))
      const dailyBudget = Number(need('budget'))
      valid(Number.isFinite(dailyBudget) && dailyBudget > 0 && ['meta','google','youtube','tiktok'].includes(o.channel))
      return api.adFromMedia({ mediaId: media.id, mediaPath: media.path, dailyBudget,
        channel: o.channel, brand: o.brand, primaryText: o.text, link: o.link })
    }
    case 'actions':
      valid(!args.length || (arg === 'list' && args.length === 1))
      return api.operations()
    case 'run': {
      valid(args.length === 1 && (o.args === undefined || o['args-file'] === undefined))
      const raw = o['args-file'] === undefined ? o.args ?? '{}' : readFileSync(o['args-file'], 'utf8')
      let data
      try { data = JSON.parse(raw) } catch { throw new Error('Invalid JSON arguments') }
      valid(data && typeof data === 'object' && !Array.isArray(data))
      return api.run(arg, data)
    }
    case 'webhooks':
      if (arg === 'add') {
        valid(args.length === 2 && new URL(id).protocol === 'https:')
        return api.addWebhook({ url: id, events: csv(need('events')) })
      }
      valid(o.events === undefined)
      if (arg === 'remove' && args.length === 2) return api.removeWebhook(id)
      valid(args.length === 1 && ['list', 'events'].includes(arg))
      return arg === 'list' ? api.webhooks() : api.webhookEvents()
  }
}

export async function run(argv, { env = process.env, fetchImpl, stdout = process.stdout,
  stderr = process.stderr, stdin = process.stdin, configDir } = {}) {
  let token
  const clean = s => (token ? s.replaceAll(token, '[redacted]') : s).replace(/rvk_[\w.-]+/g, '[redacted]')
  function write(stream, text) {
    if (typeof stream === 'function') stream(text + '\n')
    else stream.write(text + '\n')
  }
  try {
    let parsed
    try { parsed = parseArgs({ args: argv, options, allowPositionals: true }) }
    catch { throw new Error('Invalid options. See revoria help.') }
    const { values: o, positionals: [cmd, ...args] } = parsed
    check([undefined, 'fr', 'en'].includes(o.lang), 'Expected --lang fr|en')
    const print = (value, label) => {
      const json = JSON.stringify(value, (key, v) => {
        // The signing secret of a new webhook is shown once (needed to verify deliveries)
        if (key === 'secret' && cmd === 'webhooks' && args[0] === 'add') return v
        if (/^(secret|authorization|accessToken|refreshToken|password|uploadUrl)$/i.test(key) ||
            (key === 'token' && typeof v === 'string')) return undefined
        return typeof v === 'string' ? clean(v) : v
      }, o.json ? 0 : 2)
      write(stdout, o.json || !label ? json : clean(label))
      return 0
    }
    if (o.version) {
      const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
      return print(version, version)
    }
    if (!cmd || cmd === 'help' || o.help) {
      const message = help(cmd === 'help' ? args[0] : cmd, o.lang ? o.lang === 'fr' : /^fr/i.test(env.LANG))
      return print(message, message)
    }
    check(Object.hasOwn(usage, cmd), 'Unknown command. See revoria help.')
    const allowed = flags(globals + ' ' + usage[cmd])
    check(Object.keys(o).every(k => allowed.includes(k)), 'Invalid options for command')
    const store = configStore(env, configDir)
    if (cmd === 'logout') {
      check(!args.length, 'Usage: revoria logout')
      store.clear()
      return print({ ok: true }, 'Saved credentials removed.')
    }
    const settings = store.load(o)
    token = settings.token
    if (cmd === 'login') {
      check(!args.length, 'Usage: revoria login')
      token = o.token ?? env.REVORIA_TOKEN ?? await readToken(stdin)
    }
    const api = createClient({ ...settings, token, fetchImpl })
    if (cmd === 'login') {
      await api.me()
      store.save({ ...settings, token })
      return print({ ok: true }, 'Logged in.')
    }
    const result = await dispatch(api, cmd, args, o)
    const label = cmd === 'whoami' && Array.isArray(result?.token?.scopes)
      ? result.token.label + ' | scopes: ' + result.token.scopes.join(', ') : undefined
    return print(result, label)
  } catch (error) {
    write(stderr, clean(error.message || 'Request failed'))
    return 1
  }
}
