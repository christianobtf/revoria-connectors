import { homedir } from 'node:os'
import { join } from 'node:path'
import { mkdirSync, readFileSync, rmSync, writeFileSync, renameSync } from 'node:fs'

export const defaultBase = 'https://app.revoria.cloud'

export function configStore(env, dir) {
  dir ??= join(env.APPDATA || join(env.HOME || homedir(), '.config'), 'revoria')
  const file = join(dir, 'config.json')
  return {
    load(options) {
      let saved = {}
      try {
        saved = JSON.parse(readFileSync(file, 'utf8'))
      } catch (error) {
        if (error.code !== 'ENOENT') throw new Error('Cannot read config.json')
      }
      return {
        token: options.token ?? env.REVORIA_TOKEN ?? saved.token,
        baseUrl: options['base-url'] ?? env.REVORIA_BASE_URL ?? saved.baseUrl ?? defaultBase
      }
    },
    save(settings) {
      mkdirSync(dir, { recursive: true, mode: 0o700 })
      const temp = file + '.' + process.pid
      writeFileSync(temp, JSON.stringify(settings), { flag: 'wx', mode: 0o600 })
      try {
        renameSync(temp, file)
      } finally {
        rmSync(temp, { force: true })
      }
    },
    clear() { rmSync(file, { force: true }) }
  }
}
