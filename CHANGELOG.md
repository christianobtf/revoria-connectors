# Changelog

## 0.2.0 — 2026-12-15

Reflects Revoria 4.13.2 to 4.13.5. Features marked 4.13.5 are not in production yet.

### English
- **AI generates first** (Revoria 4.13.2): images and videos are created by the connected AI and sent with
  `upload_media`; Revoria generation needs `use_revoria_generation: true` and uses Revoria AI credits.
- **AI-generated label** `ai_generated` on `post_media`, `create_post`, `update_post` (Revoria 4.13.3).
- **Pages**: `page_format`, `create_page`, `update_page`, drafts by default (Revoria 4.13.3).
- **Blog articles on 1 to 10 sites** with one `post_article` call, no Revoria credits (from Revoria 4.13.5).
- **Permissions follow the account's rights**, checked on every call; consent page with available permissions ticked
  by default (from Revoria 4.13.5).
- **Platform administration** `admin_*` tools for the Revoria platform administrator only (from Revoria 4.13.5).
- Claude Code plugin: new `revoria` skill and `/revoria:article` command. Gemini CLI context updated.
- n8n node 0.2.0: Article and Page resources, AI-Generated Content option on Post → Create.
- CLI 0.2.0: `sites`, `article`, `page format`, `post --ai-generated`.
- New `chatgpt-plugin/` package (ChatGPT app manifest and review test cases, including an article).
- Guides, security notes and submission checklist updated.

### Français
- **L'IA connectée génère d'abord** (Revoria 4.13.2) : images et vidéos créées par l'IA puis envoyées avec
  `upload_media` ; la génération de Revoria demande `use_revoria_generation: true` et consomme des crédits IA.
- **Mention IA** `ai_generated` sur `post_media`, `create_post`, `update_post` (Revoria 4.13.3).
- **Pages** : `page_format`, `create_page`, `update_page`, en brouillon par défaut (Revoria 4.13.3).
- **Articles de blog vers 1 à 10 sites** en un appel `post_article`, sans crédit Revoria (à partir de Revoria 4.13.5).
- **Droits alignés sur ceux du compte**, vérifiés à chaque appel ; page de consentement avec les droits disponibles
  cochés par défaut (à partir de Revoria 4.13.5).
- **Administration de la plateforme** : outils `admin_*` réservés à l'administrateur (à partir de Revoria 4.13.5).
- Plugin Claude Code : compétence `revoria` et commande `/revoria:article`. Contexte Gemini CLI mis à jour.
- Nœud n8n 0.2.0 : ressources Article et Page, option AI-Generated Content. CLI 0.2.0 : `sites`, `article`,
  `page format`, `post --ai-generated`.
- Nouveau dossier `chatgpt-plugin/` (manifeste de l'application ChatGPT et cas de test, dont un article).

## 0.1.0

First public release: remote MCP server, Claude Code plugin, Gemini CLI extension, n8n node, `revoria` CLI, guides.
