[README](../README.md)

# Directory submissions — checklist / Soumissions aux annuaires — liste

Nothing has been submitted yet. Revoria 4.13 is in production (OAuth MCP server, file uploads, API v1). The ChatGPT
OAuth fix needs Revoria 4.13.4, and blog articles (`post_article`), permissions aligned with the account's rights and
the administrator-only tools need Revoria 4.13.5: submit once 4.13.5 is live.

Rien n'est soumis à ce jour. Revoria 4.13 est en production. La correction OAuth pour ChatGPT demande Revoria 4.13.4 ;
les articles (`post_article`), les droits alignés sur ceux du compte et les outils réservés à l'administrateur
demandent Revoria 4.13.5 : soumettre après sa mise en ligne.

## Common pieces / Pièces communes

| Item | Value |
|---|---|
| Name | Revoria |
| Publisher / Éditeur | Christiano BTF (Revoria) |
| MCP server | `https://app.revoria.cloud/mcp` (streamable HTTP) |
| Auth | OAuth 2.1, dynamic client registration (`POST /mcp/oauth/register`), PKCE S256, refresh token rotation; discovery `/.well-known/oauth-protected-resource/mcp`, `/.well-known/oauth-authorization-server` |
| Website | https://revoria.cloud |
| Privacy policy | https://revoria.cloud/politique-de-confidentialite/ |
| Terms | https://revoria.cloud/conditions-utilisation |
| Support | https://github.com/christianobtf/revoria-connectors/issues |
| Logo | `assets/revoria-logo.svg`, square icon `assets/revoria-icon-512.png` (512 × 512) |
| Category | Productivity / Marketing |
| Short description (EN) | Run Revoria from your AI: schedule and publish social posts, manage your media library, read analytics, publish blog articles, reply to comments and messages, and manage ads, shop and contacts — with the permissions you choose. |
| Description courte (FR) | Pilotez Revoria depuis votre IA : publications et programmation sur vos réseaux sociaux, médiathèque, statistiques, sites et articles, commentaires et messages, publicités, boutique et contacts — avec les droits que vous choisissez. |

To prepare before any submission / À préparer avant toute soumission :

1. A **demo Revoria account** with fake data and no possible spending, for the review teams.
2. **Screenshots**: Revoria authorization page, My space › Preferences › AI connections, a sample conversation.
3. **Test prompts** with expected results, e.g.:
   - "List my connected accounts and my posts scheduled this week." (read)
   - "Prepare an Instagram draft for Monday 9 am about our new collection." (drafts)
   - "What were my best posts last month?" (analytics)
   - "Write a short blog article about our spring collection and send it as a draft to my site." → `list_sites`,
     `list_site_categories`, then `post_article` with `status: "draft"`; the answer gives the result for each site
     (Revoria 4.13.5).
   - "Create an image for this post and schedule it on Instagram with the AI-generated label." → the AI creates the
     image, `upload_media`, then `post_media` with `ai_generated: true`; no Revoria credits are used.
   - "Delete tomorrow's Facebook post." → the tool asks for confirmation first.
4. Test every tool with MCP Inspector and as a custom connector in each client, on the production server.

## 1. Claude — Anthropic connectors directory

1. Check the current rules: https://claude.com/docs/connectors/building/submission,
   https://claude.com/docs/connectors/building/review-criteria and the
   [MCP directory policy](https://support.anthropic.com/en/articles/11697096-anthropic-mcp-directory-policy).
2. Allow the callback URLs `https://claude.ai/api/mcp/auth_callback` and `https://claude.com/api/mcp/auth_callback`
   (accepted by dynamic registration).
3. Check that every tool has `title`, `readOnlyHint` / `destructiveHint` annotations (done in Revoria 4.13).
4. Submit from Claude.ai admin settings › Directory › Submissions (check the current address in the docs).
5. Pieces: common pieces above, long descriptions (EN/FR), demo account, screenshots, test prompts.

## 2. Claude Code — plugin

1. Users can already add the marketplace: `/plugin marketplace add christianobtf/revoria-connectors`.
2. Run `claude plugin validate plugins/revoria --profile directory` (must pass; it requires the README, the icon
   `plugins/revoria/.claude-plugin/icon.png` and `privacyPolicyUrl`).
3. Optional: submit the plugin to the official Anthropic marketplace (`anthropics/claude-plugins-official`) following
   its contribution rules. The icon is taken only the first time the plugin is submitted.

## 3. ChatGPT — OpenAI apps directory

1. Rules: https://developers.openai.com/apps-sdk/deploy/submission,
   https://developers.openai.com/apps-sdk/app-submission-guidelines,
   https://developers.openai.com/apps-sdk/app-developer-guidelines.
2. On https://platform.openai.com: verify the publisher identity; use a project with **global** data residency (EU
   projects cannot submit MCP apps — check at submission time).
3. Submit the app with the MCP URL, OAuth (DCR + PKCE), common pieces, screenshots, test prompts and the demo account.
4. No embedded UI component is needed (tools only).
5. The app package (manifest, MCP OAuth settings, review test cases including an article) is in
   [`chatgpt-plugin/`](../chatgpt-plugin). It contains no secret: the demo account credentials are given to OpenAI
   only in the submission form.
6. Domain verification: Revoria serves `/.well-known/openai-apps-challenge` from a console setting (Revoria 4.13.5).

## 4. Gemini CLI — extensions gallery

1. The repository root already contains `gemini-extension.json` and `GEMINI.md`, and the repository has the
   `gemini-cli-extension` topic.
2. Check the current gallery rules on https://geminicli.com/extensions (indexing of public repositories with the
   topic) and test `gemini extensions install https://github.com/christianobtf/revoria-connectors`.
3. Consumer Gemini app: no third-party MCP connector open to publishers so far (check again at submission time).

## 5. n8n — Creator Portal (verified community node)

1. Publish to npm first (see "npm" below). n8n requires a package published **with provenance** from GitHub Actions.
2. Run `npx @n8n/scan-community-package n8n-nodes-revoria` on the published package and fix every finding.
3. Test in n8n (cloud and self-hosted): install, credential "Revoria API", import
   `n8n-nodes-revoria/examples/video-to-best-time.workflow.json`, Draft mode for a dry run, Trigger activation and
   deactivation.
4. Submit in the n8n Creator Portal, ticking "official representative" (use an e-mail address on the revoria.cloud
   domain). Option: publish as `@revoria/n8n-nodes-revoria` under an npm organization.
5. Help page: the node links to `docs/n8n.md` of this repository; a page on revoria.cloud can replace it later.

## npm (owner only / propriétaire uniquement)

Nothing is published on npm. Steps, after Revoria 4.13 is in production:

1. `npm login` (account of the owner; enable two-factor authentication).
2. On npmjs.com, for each package (`revoria-cli`, `n8n-nodes-revoria`), configure **Trusted publishing** with GitHub
   Actions: repository `christianobtf/revoria-connectors`, workflow `publish-cli.yml` or `publish-n8n.yml`. If npm
   does not accept a trusted publisher before the first version exists, publish 0.1.0 once by hand
   (`npm publish --access public` in `cli/`, and in `n8n-nodes-revoria/` after `npm install && npm run build`), then
   configure trusted publishing for the next versions (n8n verification needs a version published with provenance).
3. In GitHub › Settings › Secrets and variables › Actions › Variables, create `NPM_PUBLISH_ENABLED` = `true`. No npm
   token secret is needed with trusted publishing.
4. Release: `git tag cli-v0.1.0 && git push origin cli-v0.1.0` and `git tag n8n-v0.1.0 && git push origin n8n-v0.1.0`.
   Each workflow checks that the tag matches the package version, then runs `npm publish --provenance --access public`.
5. Update the README tables ("coming soon" → install command) and the Revoria app.
