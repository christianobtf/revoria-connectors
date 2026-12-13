[README](../README.md)

## English

### Claude Code

Publishing and scheduling via MCP are available now.

Run in your terminal.

```
claude mcp add --transport http revoria https://app.revoria.cloud/mcp
```

In Claude Code, open `/mcp` → **revoria** → **Authenticate**.
Alternatively, install the plugin in Claude Code.

```
/plugin marketplace add christianobtf/revoria-connectors
/plugin install revoria@revoria
```

On first use, select permissions on the Revoria authorization page and approve the connection.

### Using Revoria

Ask the assistant to list your brands and accounts with `get_brand_context`. It can also check brand tone and colors. Use `post_media` to publish or schedule media from your library. If you omit the time, Revoria uses the next recommended slot.

### Files

MCP file uploads will be available with Revoria 4.13. The tools `upload_media`, `create_upload_link` and `upload_status` are not yet in production.

> Post ./video.mp4 tomorrow at 6 pm on Atelier Bleu’s Instagram account with the caption “…”

For this terminal request, the assistant calls `create_upload_link`, runs the returned command (`curl -X PUT --data-binary @video.mp4 …`), checks `upload_status`, then calls `post_media`.

[Support](https://github.com/christianobtf/revoria-connectors/issues)

## Français

### Claude Code

La publication et la programmation via MCP sont disponibles dès maintenant.

Exécutez dans votre terminal.

```
claude mcp add --transport http revoria https://app.revoria.cloud/mcp
```

Dans Claude Code, ouvrez `/mcp` → **revoria** → **Authenticate**.
Vous pouvez aussi installer le plugin dans Claude Code.

```
/plugin marketplace add christianobtf/revoria-connectors
/plugin install revoria@revoria
```

À la première utilisation, cochez les droits sur la page d’autorisation Revoria et autorisez la connexion.

### Utiliser Revoria

Demandez à l’assistant de lister vos marques et comptes avec `get_brand_context`. Il peut aussi consulter le ton et les couleurs de la marque. Utilisez `post_media` pour publier ou programmer un média de la médiathèque. Sans heure indiquée, Revoria choisit le prochain horaire recommandé.

### Fichiers

L’envoi de fichiers par MCP sera disponible avec Revoria 4.13. Les outils `upload_media`, `create_upload_link` et `upload_status` ne sont pas encore en production.

> Publie ./video.mp4 demain à 18 h sur l’Instagram de la marque Atelier Bleu, légende « … ».

Pour cette demande dans le terminal, l’assistant appelle `create_upload_link`, exécute la commande renvoyée (`curl -X PUT --data-binary @video.mp4 …`), vérifie `upload_status`, puis appelle `post_media`.

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
