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

MCP file uploads will be available with Revoria 4.13. The tools `upload_media`, `create_upload_link` and `upload_status` are not yet in production.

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

L’envoi de fichiers par MCP sera disponible avec Revoria 4.13. Les outils `upload_media`, `create_upload_link` et `upload_status` ne sont pas encore en production.

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
