# n8n-nodes-revoria

Use **Revoria** to call the Revoria v1 API and **Revoria Trigger** to start a workflow from a signed event. [Français](README.fr.md)

## Installation

- **n8n Cloud** — Once the package is verified and available, search the nodes panel for Revoria and install the verified node.
- **Self-hosted n8n** — After publication, open Settings → Community nodes → Install and enter `n8n-nodes-revoria`. For manual installation, run `npm install n8n-nodes-revoria` in `~/.n8n/nodes` and restart n8n.

In Revoria, open **Mon espace → Préférences → n8n**. Create a personal token with the scopes your workflow needs. Paste the full `rvk_` token into a **Revoria API** credential without the Bearer prefix. Keep `https://app.revoria.cloud` or enter your self-hosted Revoria origin without a trailing slash or API path. The credential test calls `GET /api/v1/me`.

## Actions

Each input item produces one response item. List responses retain their arrays.

| Resource | Operations |
| --- | --- |
| Media | Upload binary data (default field `data`), upload from URL, get upload URL, list, add tags |
| Post | Create a draft, schedule for a date or the best time, publish now (option AI-Generated Content), list, delete by group ID |
| Article | List sites, list site categories, post one article to 1 to 10 sites (`post_article`, from Revoria 4.13.5) |
| Page | Get the page format, create or update a page (drafts by default, Revoria 4.13.3) |
| Account, Brand | List accounts or brands |
| Statistics | Get 7, 30 or 90 days of statistics or recommended times |
| Ad | Create a paused campaign from media |
| Contact | List, create or update |
| Shop | Run a `boutique` or `boutique_revoria` action |
| Automation | List, set active state or run a workflow |
| Any Action (Advanced) | List permitted actions and their schemas or execute one by name |

**Arguments** takes a JSON object. For contacts the node sets the action. Supply `email` and `basis` for creation (plus `consentSource` for consent), or `contactId` and `changes` for updates. Use List Actions to inspect shop and custom parameters.

Direct uploads support up to 200 MB. For larger files (up to 2 GB), Get Upload URL returns a single-use URL valid for one hour. Follow it with an HTTP Request node using PUT, raw file bytes, the returned content type and **no Authorization header**.

## Events

Select events in Revoria Trigger and activate the workflow. A self-hosted n8n webhook must be publicly reachable over HTTPS on port 443. Activation stores the subscription ID and one-time secret in node static data. Deactivation removes the subscription.

The trigger verifies `x-revoria-signature` using HMAC-SHA256 over the timestamp, a dot and the exact raw request body. Missing signing data, invalid signatures or clock differences above five minutes result in HTTP 401. If the secret is lost, the node replaces the old subscription on the next activation. Enable **Include Test Events** to process test deliveries.

## Video example

Import [Video received → publish at the recommended time](examples/video-to-best-time.workflow.json). Select credentials with media and publish scopes on both Revoria nodes, replace the brand, choose an account and edit the caption. Secure the incoming Webhook before activation. POST raw video bytes with the correct content type to its URL. The Webhook provides binary field `video`. Upload returns `media.id` and `media.path`, which the final node uses to schedule a real post. Choose Draft for a dry run.

## Publishing & verification

1. The release workflow lives at the repository root (`.github/workflows/publish-n8n.yml`). It stays disabled until npm trusted publishing is configured for this repository.
2. Install development tools, run `npm run lint` and `npm run build`, then test both nodes in n8n.
3. Push tag `n8n-v0.1.0` to trigger GitHub Actions and `npm publish --provenance --access public`.
4. Run `npx @n8n/scan-community-package n8n-nodes-revoria` against the published package. Resolve findings before submitting it in the n8n Creator Portal.

[MIT license](LICENSE)
