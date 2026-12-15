[README](../README.md)

## English

### Cursor / VS Code

Publishing and scheduling via MCP are available now.

GitHub may display `cursor://` and `vscode:` links as plain text. If needed, copy the full address into your browser.

#### Cursor

[Install in Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=revoria&config=eyJ1cmwiOiJodHRwczovL2FwcC5yZXZvcmlhLmNsb3VkL21jcCJ9) or configure `~/.cursor/mcp.json`.

`cursor://anysphere.cursor-deeplink/mcp/install?name=revoria&config=eyJ1cmwiOiJodHRwczovL2FwcC5yZXZvcmlhLmNsb3VkL21jcCJ9`

```json
{"mcpServers":{"revoria":{"url":"https://app.revoria.cloud/mcp"}}}
```

#### VS Code (GitHub Copilot)

[Install in VS Code](vscode:mcp/install?%7B%22name%22%3A%22revoria%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.revoria.cloud%2Fmcp%22%7D) or configure `.vscode/mcp.json`.

`vscode:mcp/install?%7B%22name%22%3A%22revoria%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.revoria.cloud%2Fmcp%22%7D`

```json
{"servers":{"revoria":{"type":"http","url":"https://app.revoria.cloud/mcp"}}}
```

On first use, select permissions on the Revoria authorization page and approve the connection.

### Using Revoria

Ask the assistant to list your brands and accounts with `get_brand_context`. It can also check brand tone and colors. Use `post_media` to publish or schedule media from your library. If you omit the time, Revoria uses the next recommended slot.

### Files

MCP file uploads are available (Revoria 4.13): `upload_media` takes a public HTTPS link, an attachment or base64 content up to 16 MB. For a larger local file, use `create_upload_link`, then `upload_status`.

### What's new (connectors 0.2.0)

- **Your AI generates first** (Revoria 4.13.2): when you ask for an image or a video, the AI creates it itself from your
  brand context (`get_brand_context`) and sends it with `upload_media`, with no Revoria credits. Revoria's own
  generation (`generate_image`, `start_video`…) runs only when the call carries `use_revoria_generation: true`: when
  you explicitly ask for Revoria or Samira, or when the AI cannot create the file. It uses your Revoria AI credits.
- **AI-generated label** (Revoria 4.13.3): `ai_generated: true` on `post_media`, `create_post` or `update_post` ticks the
  network's own setting when its API allows it (TikTok, X, YouTube) and otherwise adds the mention to the caption. The
  result reports `aiLabel` for each network.
- **Pages** (Revoria 4.13.3): `page_format`, then `create_page` / `update_page`. Pages are drafts by default and
  publishing asks for your approval. Scripts are refused.
- **Blog articles on several sites** (from Revoria 4.13.5): `list_sites`, `list_site_categories`, then a single
  `post_article` call for 1 to 10 sites (draft by default, `publish` or `schedule`). The AI writes the article and
  creates the images itself. Sending and publishing cost no Revoria credits (your plan's article quota applies). The
  result is reported site by site.
- **Permissions follow your rights** (from Revoria 4.13.5): a connection never does more than your own account (plan,
  team role and scope, enabled features), checked on every call. On the authorization page, the available permissions
  are ticked by default: untick those you do not want to delegate. Unavailable ones are greyed out with the reason.
- **Platform administration** (from Revoria 4.13.5): the `admin_*` tools are listed only for the Revoria platform
  administrator. Other accounts never see them.

[Support](https://github.com/christianobtf/revoria-connectors/issues)

## Français

### Cursor / VS Code

La publication et la programmation via MCP sont disponibles dès maintenant.

GitHub peut afficher les liens `cursor://` et `vscode:` en texte brut. Si nécessaire, copiez l’adresse complète dans votre navigateur.

#### Cursor

[Installer dans Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=revoria&config=eyJ1cmwiOiJodHRwczovL2FwcC5yZXZvcmlhLmNsb3VkL21jcCJ9) ou configurer `~/.cursor/mcp.json`.

`cursor://anysphere.cursor-deeplink/mcp/install?name=revoria&config=eyJ1cmwiOiJodHRwczovL2FwcC5yZXZvcmlhLmNsb3VkL21jcCJ9`

```json
{"mcpServers":{"revoria":{"url":"https://app.revoria.cloud/mcp"}}}
```

#### VS Code (GitHub Copilot)

[Installer dans VS Code](vscode:mcp/install?%7B%22name%22%3A%22revoria%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.revoria.cloud%2Fmcp%22%7D) ou configurer `.vscode/mcp.json`.

`vscode:mcp/install?%7B%22name%22%3A%22revoria%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.revoria.cloud%2Fmcp%22%7D`

```json
{"servers":{"revoria":{"type":"http","url":"https://app.revoria.cloud/mcp"}}}
```

À la première utilisation, cochez les droits sur la page d’autorisation Revoria et autorisez la connexion.

### Utiliser Revoria

Demandez à l’assistant de lister vos marques et comptes avec `get_brand_context`. Il peut aussi consulter le ton et les couleurs de la marque. Utilisez `post_media` pour publier ou programmer un média de la médiathèque. Sans heure indiquée, Revoria choisit le prochain horaire recommandé.

### Fichiers

L’envoi de fichiers par MCP est disponible (Revoria 4.13) : `upload_media` accepte un lien HTTPS public, une pièce jointe ou un contenu base64 jusqu’à 16 Mo. Pour un fichier local plus gros, utilisez `create_upload_link`, puis `upload_status`.

### Nouveautés (connecteurs 0.2.0)

- **Votre IA génère d'abord** (Revoria 4.13.2) : quand vous demandez une image ou une vidéo, l'IA la crée elle-même à
  partir du contexte de votre marque (`get_brand_context`) et l'envoie avec `upload_media`, sans crédit Revoria. La
  génération de Revoria (`generate_image`, `start_video`…) ne s'exécute que si l'appel contient
  `use_revoria_generation: true` : quand vous demandez expressément Revoria ou Samira, ou quand l'IA ne peut pas créer
  le fichier. Elle consomme vos crédits IA Revoria.
- **Mention « contenu généré par l'IA »** (Revoria 4.13.3) : `ai_generated: true` sur `post_media`, `create_post` ou
  `update_post` coche le vrai réglage du réseau quand son API le permet (TikTok, X, YouTube) et ajoute sinon la mention
  à la description. Le résultat indique `aiLabel` pour chaque réseau.
- **Pages** (Revoria 4.13.3) : `page_format`, puis `create_page` / `update_page`. Les pages sont créées en brouillon et
  la publication demande votre accord. Les scripts sont refusés.
- **Articles de blog sur plusieurs sites** (à partir de Revoria 4.13.5) : `list_sites`, `list_site_categories`, puis un
  seul appel `post_article` pour 1 à 10 sites (brouillon par défaut, `publish` ou `schedule`). L'IA rédige l'article et
  crée elle-même les images. L'envoi et la publication ne coûtent aucun crédit Revoria (le quota d'articles de votre
  offre s'applique). Le résultat est donné site par site.
- **Les droits suivent les vôtres** (à partir de Revoria 4.13.5) : une connexion ne fait jamais plus que votre propre
  compte (offre, rôle et périmètre d'équipe, fonctionnalités activées), vérifié à chaque appel. Sur la page
  d'autorisation, les droits disponibles sont cochés par défaut : décochez ceux que vous ne voulez pas déléguer. Les
  droits indisponibles sont grisés avec leur motif.
- **Administration de la plateforme** (à partir de Revoria 4.13.5) : les outils `admin_*` ne sont proposés qu'à
  l'administrateur de la plateforme Revoria. Les autres comptes ne les voient jamais.

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
