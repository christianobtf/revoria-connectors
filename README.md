<p align="center">
  <img src="assets/revoria-logo.svg" alt="Revoria" height="72">
</p>

<p align="center">
  <img src="assets/banner.png" alt="An AI assistant connected to posts, a calendar and analytics" width="100%">
</p>

<h1 align="center">Revoria connectors</h1>

<p align="center">
  <strong>Official</strong> — maintained by Christiano BTF, Revoria<br>
  Run your social media from Claude, ChatGPT, Gemini CLI, Codex, Cursor, VS Code, n8n or the command line.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-14B8A6"></a>
  <a href="https://modelcontextprotocol.io"><img alt="MCP" src="https://img.shields.io/badge/MCP-remote%20server-6366F1"></a>
  <img alt="OAuth 2.1" src="https://img.shields.io/badge/auth-OAuth%202.1-3B82F6">
  <a href="https://github.com/christianobtf/revoria-connectors/releases"><img alt="Release" src="https://img.shields.io/github/v/release/christianobtf/revoria-connectors?color=6366F1"></a>
  <a href="https://revoria.cloud"><img alt="Website" src="https://img.shields.io/badge/web-revoria.cloud-14B8A6"></a>
</p>

<p align="center"><a href="README.fr.md">Lire en français</a></p>

---

[Revoria](https://revoria.cloud) brings social media, websites and marketing together in one place. This repository holds
the official connectors that let your AI assistant or automation tool work with your Revoria account.

All AI connectors use the same remote MCP server:

```
https://app.revoria.cloud/mcp
```

On first use, a Revoria authorization page opens. You choose what the AI may do, and you can change or revoke it at any
time.

## Availability

| Feature | Status |
|---|---|
| MCP connection (read your accounts, publish, schedule) | **Available now** |
| File uploads over MCP (`upload_media`, `create_upload_link`) | Available (Revoria 4.13) |
| Public API v1 | Available (Revoria 4.13) |
| n8n node (`n8n-nodes-revoria`) | Available (Revoria 4.13), not on npm yet |
| Command line (`revoria-cli`) | Available (Revoria 4.13), installable from the GitHub release, not on npm yet |
| AI generates media first (`use_revoria_generation`), AI-generated label (`ai_generated`), pages (`create_page`) | Revoria 4.13.2 and 4.13.3 |
| Blog articles on several sites (`post_article`), permissions that follow your account's rights, platform administration for the administrator only | From Revoria 4.13.5 (not in production yet) |

## Install

| Client | One-line install | Guide |
|---|---|---|
| **Claude Code** | `claude mcp add --transport http revoria https://app.revoria.cloud/mcp` | [docs/claude-code.md](docs/claude-code.md) |
| Claude Code (plugin) | `/plugin marketplace add christianobtf/revoria-connectors` then `/plugin install revoria@revoria` | [docs/claude-code.md](docs/claude-code.md) |
| **Codex CLI** | `codex mcp add revoria --url https://app.revoria.cloud/mcp` then `codex mcp login revoria` | [docs/codex.md](docs/codex.md) |
| **Gemini CLI** | `gemini extensions install https://github.com/christianobtf/revoria-connectors` | [docs/gemini-cli.md](docs/gemini-cli.md) |
| **Cursor** | [Install in Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=revoria&config=eyJ1cmwiOiJodHRwczovL2FwcC5yZXZvcmlhLmNsb3VkL21jcCJ9) | [docs/cursor-vscode.md](docs/cursor-vscode.md) |
| **VS Code** (GitHub Copilot) | [Install in VS Code](vscode:mcp/install?%7B%22name%22%3A%22revoria%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.revoria.cloud%2Fmcp%22%7D) | [docs/cursor-vscode.md](docs/cursor-vscode.md) |
| **Claude.ai** / Claude Desktop | Settings › Connectors › Add custom connector › `https://app.revoria.cloud/mcp` | [docs/claude-ai.md](docs/claude-ai.md) |
| **ChatGPT** | Settings › Apps › Advanced settings › Create › `https://app.revoria.cloud/mcp` (OAuth) | [docs/chatgpt.md](docs/chatgpt.md) |
| **n8n** (4.13) | Settings › Community Nodes › Install › `n8n-nodes-revoria` | [docs/n8n.md](docs/n8n.md) |
| **CLI** (4.13) | `npm i -g https://github.com/christianobtf/revoria-connectors/releases/download/v0.2.0/revoria-cli-0.2.0.tgz` (on npm soon: `npm i -g revoria-cli`) | [docs/cli.md](docs/cli.md) |

GitHub may not open `cursor://` and `vscode:` links directly. If a button does nothing, copy the link into your browser
address bar or use the manual setup in the guide.

## How it works

```mermaid
flowchart LR
    A["Your AI<br/>(Claude, ChatGPT, Gemini CLI,<br/>Codex, Cursor, VS Code)"] -- "MCP over HTTPS" --> B["Revoria MCP server<br/>app.revoria.cloud/mcp"]
    A -. "first use" .-> C["Revoria authorization page<br/>(you tick the permissions)"]
    C -- "OAuth 2.1 token" --> A
    B --> D["Your Revoria account<br/>posts, media, analytics"]
    E["My space › Preferences › AI connections<br/>(change permissions, see the action log, revoke)"] --> B
```

## What your AI can do

With the permissions you grant, the AI can use the same actions as the Revoria assistant (more than 150):

- **Publish and schedule** posts on your connected social accounts; without a time, Revoria picks the next recommended slot.
- **Send media**: images and videos from a link, a ChatGPT attachment or a local file (4.13).
- **Read analytics** and the best times to post.
- **Use your brand context**: tone, audience, colors, accounts of each brand (`get_brand_context`).
- **Prepare drafts**, manage the media library, websites and blog articles.
- **Send a blog article to 1 to 10 sites in one call** (`post_article`, from Revoria 4.13.5), as a draft, published or
  scheduled, with no Revoria credits.
- **Create pages** (`page_format`, `create_page`, `update_page`): drafts by default, published after your approval.
- **Add the AI-generated label** (`ai_generated: true`): the network's own setting when its API allows it, otherwise a
  mention in the caption.
- **Reply** to comments and messages.
- **Manage ads, shop and contacts**, if you allow it.
- **Create images and videos**: the AI generates them itself and sends them with `upload_media`. Revoria's generation
  (`generate_image`, `start_video`…) runs only with `use_revoria_generation: true`, when you ask for it or the AI
  cannot do it, and uses your Revoria AI credits.

Example, from Claude Code, Codex or Gemini CLI:

> Publish ./video.mp4 tomorrow at 6 pm on the Instagram account of my brand, caption "…"

## Security

- **OAuth 2.1** with dynamic client registration and PKCE (S256). No password is ever shared with the AI.
- **Your permissions**: read-only, drafts, publishing, media, analytics, ads, shop, contacts, account connections, brands,
  websites, or full access. Read access is always included. From Revoria 4.13.5, a connection never does more than
  your own account (plan, team role, enabled features), checked on every call; available permissions are ticked by
  default on the authorization page and unavailable ones are greyed out with the reason.
- **Platform administration** (from Revoria 4.13.5): `admin_*` tools exist only for the Revoria platform administrator.
- **Confirmation**: with custom permissions, any immediate public, destructive or paid action requires an explicit
  confirmation that the AI must ask you for first.
- **Revocation**: change permissions or revoke a connection in Revoria › My space › Preferences › AI connections. The
  effect is immediate. The same screen shows the log of the last 100 actions.
- **Always excluded, even with full access**: team members and roles, password, login e-mail, two-factor
  authentication, account deletion, billing and payment methods.
- Tokens are stored as SHA-256 hashes. Access tokens last 7 days, refresh tokens 90 days with rotation. Changing your
  password or signing out of all devices puts connections in "to renew" state.
- A consumer Claude or ChatGPT subscription lets you drive Revoria from those apps. It does not power the Revoria
  assistant itself.

More: [docs/security.md](docs/security.md). To report a vulnerability, use
[a private security advisory](https://github.com/christianobtf/revoria-connectors/security/advisories/new), not a
public issue.

## Repository layout

| Path | Content |
|---|---|
| [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) | Claude Code marketplace `revoria` |
| [`plugins/revoria/`](plugins/revoria) | Claude Code plugin (remote MCP server) |
| [`gemini-extension.json`](gemini-extension.json), [`GEMINI.md`](GEMINI.md) | Gemini CLI extension |
| [`chatgpt-plugin/`](chatgpt-plugin) | ChatGPT app package (manifest, MCP OAuth settings, review test cases) |
| [`n8n-nodes-revoria/`](n8n-nodes-revoria) | n8n community node (4.13) |
| [`cli/`](cli) | `revoria` command line (4.13) |
| [`docs/`](docs) | Guides per client, security, directory submission checklist |
| [`CHANGELOG.md`](CHANGELOG.md) | Changes per version |
| [`assets/`](assets) | Logo and banner |

## Support

Questions and bug reports: [GitHub Issues](https://github.com/christianobtf/revoria-connectors/issues).

## License

[MIT](LICENSE) © 2026 Christiano BTF (Revoria). The MIT license covers the code. The Revoria name and logo identify the official service: do not use
them to suggest that a fork is official.
