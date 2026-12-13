[README](../README.md)

## English

### Claude.ai / Claude Desktop

Publishing and scheduling via MCP are available now.

1. Open **Settings → Connectors → Add custom connector**.
2. Enter `https://app.revoria.cloud/mcp` and select **Connect**.

There is no official installation link. A Claude directory listing is planned.

On first use, select permissions on the Revoria authorization page and approve the connection.

### Using Revoria

Ask the assistant to list your brands and accounts with `get_brand_context`. It can also check brand tone and colors. Use `post_media` to publish or schedule media from your library. If you omit the time, Revoria uses the next recommended slot.

A consumer Claude subscription lets you control Revoria from Claude. It does not power Revoria’s internal assistant.

### Files

MCP file uploads will be available with Revoria 4.13. The tools `upload_media`, `create_upload_link` and `upload_status` are not yet in production.

[Support](https://github.com/christianobtf/revoria-connectors/issues)

## Français

### Claude.ai / Claude Desktop

La publication et la programmation via MCP sont disponibles dès maintenant.

1. Ouvrez **Settings → Connectors → Add custom connector**.
2. Saisissez `https://app.revoria.cloud/mcp` et sélectionnez **Connect**.

Il n’existe pas de lien d’installation officiel. Une fiche est prévue dans l’annuaire Claude.

À la première utilisation, cochez les droits sur la page d’autorisation Revoria et autorisez la connexion.

### Utiliser Revoria

Demandez à l’assistant de lister vos marques et comptes avec `get_brand_context`. Il peut aussi consulter le ton et les couleurs de la marque. Utilisez `post_media` pour publier ou programmer un média de la médiathèque. Sans heure indiquée, Revoria choisit le prochain horaire recommandé.

Un abonnement grand public Claude permet de piloter Revoria depuis Claude. Il ne fait pas fonctionner l’assistant interne de Revoria.

### Fichiers

L’envoi de fichiers par MCP sera disponible avec Revoria 4.13. Les outils `upload_media`, `create_upload_link` et `upload_status` ne sont pas encore en production.

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
