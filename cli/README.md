# Revoria CLI

[Français](README.fr.md)

## Install and sign in

Requires Node.js 18 or newer. Install from the GitHub release: `npm install -g https://github.com/christianobtf/revoria-connectors/releases/download/v0.2.0/revoria-cli-0.2.0.tgz`. Once on npm: `npm install -g revoria-cli` or `npx revoria-cli help`.

In Revoria, open **My space → Preferences → n8n and command line** (Mon espace → Préférences → n8n et ligne de commande). Create a personal token with only the scopes you need. Supply it through your secret manager as `REVORIA_TOKEN`. Run `revoria login` to verify it with `GET /me` and save it locally. Without an environment token or `--token`, login reads one line from stdin. Prefer a pipe from a password manager because a terminal may echo input.

For self-hosting, use `revoria login --base-url https://revoria.example.org`. Supply the server root without `/api/v1`. The default is `https://app.revoria.cloud`. Only use trusted servers.

`--token` and `--base-url` override `REVORIA_TOKEN` and `REVORIA_BASE_URL`, which override the local file. Login requests fresh credentials. The file contains a plaintext token at `~/.config/revoria/config.json` or `%APPDATA%/revoria/config.json` (mode 600 where supported). Logout removes the file. Unset environment variables separately.

## Command examples

Run examples individually. Replace IDs and media paths with values from your account. Posts default to drafts. Both ISO dates and `recommended` schedule publication, while `now` publishes immediately. Deletion affects the whole group. Ads start paused and the budget is daily. Files over 100 MiB stream to a signed URL.

```sh
revoria --version
revoria help --lang fr
revoria help post --lang en
revoria whoami
revoria accounts --json
revoria brands
revoria upload photo.png --brand B --tags summer,travel --hashtags sun,sea --note "June"
revoria upload https://example.org/video.mp4
revoria media list --query beach --tag travel --type image --limit 10
revoria post photo.png --accounts a,b --text "Hello" --draft
revoria post --media m:/photo.png --accounts a --text-file caption.txt --at recommended
revoria post --accounts a --text "Hello" --at 2027-06-01T10:00:00Z --title June
revoria post --accounts a --text "Hello" --at now
revoria posts list --from 2027-06-01 --to 2027-07-01 --state scheduled
revoria posts delete GROUP
revoria stats --account a --days 30
revoria best-times --account a --count 3
revoria ad --media m:/photo.png --channel meta --budget 15 --brand B --text "June" --link https://example.org
revoria actions list --json
revoria run ACTION --args '{"limit":5}' --json
revoria run ACTION --args-file args.json
revoria webhooks events
revoria webhooks list
revoria webhooks add https://example.org/hooks --events post.published,post.failed
revoria webhooks remove ID
revoria sites
revoria sites categories SITE
revoria article --sites SITE1,SITE2 --title "June news" --html-file article.html
revoria article --sites SITE1 --title "June news" --markdown-file article.md --status schedule --at 2027-06-01T09:00:00+02:00
revoria page format
revoria post --accounts a --text "Hello" --ai-generated
revoria logout
```

`sites`, `article` and `page` need Revoria 4.13.5 (articles are sent to 1 to 10 sites with `post_article`, drafts by default, no Revoria credits); `--ai-generated` needs Revoria 4.13.3. Choose ACTION and its arguments from `revoria actions`. The token determines which actions are available. `webhooks add` prints the signing secret once: store it to verify the `x-revoria-signature` header of deliveries.

## Use with AI coding agents

For Claude Code, Codex or Gemini CLI, inject `REVORIA_TOKEN` and optionally `REVORIA_BASE_URL` into the process environment. Keep credentials out of prompts and logs. Use `--json` for compact JSON on stdout. Errors go to stderr with exit code 1. Success returns 0.

- “Run `revoria accounts --json` and list the enabled accounts. Only read data.”
- “Use `revoria best-times --account a --json` to suggest three times. Wait for approval before scheduling.”

## Publishing

Releases run from GitHub Actions (`.github/workflows/publish-cli.yml` at the repository root) with npm provenance, triggered by a tag matching the package version, e.g. `cli-v0.1.0`. The workflow stays disabled until npm trusted publishing is configured.

```sh
npm pack --dry-run
npm publish --provenance --access public
```
