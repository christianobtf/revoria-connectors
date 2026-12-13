[README](../README.md)

## English

### Gemini CLI

Publishing and scheduling via MCP are available now.

Install the extension.

```
gemini extensions install https://github.com/christianobtf/revoria-connectors
```

To connect without the extension, use this configuration in `~/.gemini/settings.json`.

```json
{"mcpServers":{"revoria":{"httpUrl":"https://app.revoria.cloud/mcp"}}}
```

With either method, run `/mcp auth revoria` in Gemini CLI.

On first use, select permissions on the Revoria authorization page and approve the connection.

### Using Revoria

Ask the assistant to list your brands and accounts with `get_brand_context`. It can also check brand tone and colors. Use `post_media` to publish or schedule media from your library. If you omit the time, Revoria uses the next recommended slot.

### Files

MCP file uploads will be available with Revoria 4.13. The tools `upload_media`, `create_upload_link` and `upload_status` are not yet in production.

> Post ./video.mp4 tomorrow at 6 pm on Atelier Bleu’s Instagram account with the caption “…”

For this terminal request, the assistant calls `create_upload_link`, runs the returned command (`curl -X PUT --data-binary @video.mp4 …`), checks `upload_status`, then calls `post_media`.

[Support](https://github.com/christianobtf/revoria-connectors/issues)

## Français

### Gemini CLI

La publication et la programmation via MCP sont disponibles dès maintenant.

Installez l’extension.

```
gemini extensions install https://github.com/christianobtf/revoria-connectors
```

Pour vous connecter sans extension, utilisez cette configuration dans `~/.gemini/settings.json`.

```json
{"mcpServers":{"revoria":{"httpUrl":"https://app.revoria.cloud/mcp"}}}
```

Dans les deux cas, exécutez `/mcp auth revoria` dans Gemini CLI.

À la première utilisation, cochez les droits sur la page d’autorisation Revoria et autorisez la connexion.

### Utiliser Revoria

Demandez à l’assistant de lister vos marques et comptes avec `get_brand_context`. Il peut aussi consulter le ton et les couleurs de la marque. Utilisez `post_media` pour publier ou programmer un média de la médiathèque. Sans heure indiquée, Revoria choisit le prochain horaire recommandé.

### Fichiers

L’envoi de fichiers par MCP sera disponible avec Revoria 4.13. Les outils `upload_media`, `create_upload_link` et `upload_status` ne sont pas encore en production.

> Publie ./video.mp4 demain à 18 h sur l’Instagram de la marque Atelier Bleu, légende « … ».

Pour cette demande dans le terminal, l’assistant appelle `create_upload_link`, exécute la commande renvoyée (`curl -X PUT --data-binary @video.mp4 …`), vérifie `upload_status`, puis appelle `post_media`.

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
