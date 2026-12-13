[README](../README.md)

## English

**The n8n node and public API v1 will be available with Revoria 4.13. Neither is in production yet. The community package is not yet on npm.**

### Installation

1. Once published, install `n8n-nodes-revoria` in n8n under **Settings → Community Nodes → Install**.
2. In Revoria, open **My space → Preferences → n8n and command line**. Create a personal key (`rvk_…`).
3. Enter the key in the **Revoria API** credential in n8n. For self-hosted Revoria, set the base URL.

### Nodes

**Revoria** supports Media, Post, Account, Brand, Statistics, Ad, Contact, Shop, Automation and Any Action. The API rejects actions that spend money. Ads start paused.

**Revoria Trigger** receives signed webhooks (`X-Revoria-Signature`). Your n8n address must be publicly accessible over HTTPS on port 443.

[Example workflow](../n8n-nodes-revoria/examples/video-to-best-time.workflow.json) · [Node documentation](../n8n-nodes-revoria/README.md)

[Support](https://github.com/christianobtf/revoria-connectors/issues)

## Français

**Le nœud n8n et l’API publique v1 seront disponibles avec Revoria 4.13. Ils ne sont pas encore en production. Le paquet communautaire n’est pas encore publié sur npm.**

### Installation

1. Après publication, installez `n8n-nodes-revoria` dans n8n sous **Settings → Community Nodes → Install**.
2. Dans Revoria, ouvrez **Mon espace → Préférences → n8n et ligne de commande**. Créez une clé personnelle (`rvk_…`).
3. Saisissez la clé dans l’identifiant **Revoria API** de n8n. Pour une instance Revoria auto-hébergée, configurez l’adresse de base.

### Nœuds

**Revoria** propose Media, Post, Account, Brand, Statistics, Ad, Contact, Shop, Automation et Any Action. L’API refuse les actions qui dépensent de l’argent. Les publicités sont créées en pause.

**Revoria Trigger** reçoit des webhooks signés (`X-Revoria-Signature`). Votre adresse n8n doit être accessible publiquement en HTTPS sur le port 443.

[Exemple de workflow](../n8n-nodes-revoria/examples/video-to-best-time.workflow.json) · [Documentation du nœud](../n8n-nodes-revoria/README.md)

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
