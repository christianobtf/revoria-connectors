[README](../README.md)

## English

**The n8n node and public API v1 are available with Revoria 4.13. The community package is not yet on npm.**

### Installation

1. Once published, install `n8n-nodes-revoria` in n8n under **Settings → Community Nodes → Install**.
2. In Revoria, open **My space → Preferences → n8n and command line**. Create a personal key (`rvk_…`).
3. Enter the key in the **Revoria API** credential in n8n. For self-hosted Revoria, set the base URL.

### Nodes

**Revoria** supports Media, Post, Article, Page, Account, Brand, Statistics, Ad, Contact, Shop, Automation and Any Action. The API rejects actions that spend money. Ads start paused.

### New in 0.2.0

- **Article** (from Revoria 4.13.5): List Sites, List Site Categories, Post to Sites (`post_article`: one article to 1 to
  10 sites, draft by default, `publish` or `schedule`). No Revoria credits; your plan's article quota applies.
- **Page** (Revoria 4.13.3): Get Format (`page_format`), Create (`create_page`), Update (`update_page`). Pages are
  created as drafts.
- **Post → Create**: option **AI-Generated Content** (Revoria 4.13.3) to apply the network's AI-generated label.
- The key never grants more than your own account (from Revoria 4.13.5): plan, team role and enabled features are
  checked on every call.

**Revoria Trigger** receives signed webhooks (`X-Revoria-Signature`). Your n8n address must be publicly accessible over HTTPS on port 443.

[Example workflow](../n8n-nodes-revoria/examples/video-to-best-time.workflow.json) · [Node documentation](../n8n-nodes-revoria/README.md)

[Support](https://github.com/christianobtf/revoria-connectors/issues)

## Français

**Le nœud n8n et l’API publique v1 sont disponibles avec Revoria 4.13. Le paquet communautaire n’est pas encore publié sur npm.**

### Installation

1. Après publication, installez `n8n-nodes-revoria` dans n8n sous **Settings → Community Nodes → Install**.
2. Dans Revoria, ouvrez **Mon espace → Préférences → n8n et ligne de commande**. Créez une clé personnelle (`rvk_…`).
3. Saisissez la clé dans l’identifiant **Revoria API** de n8n. Pour une instance Revoria auto-hébergée, configurez l’adresse de base.

### Nœuds

**Revoria** propose Media, Post, Article, Page, Account, Brand, Statistics, Ad, Contact, Shop, Automation et Any Action. L’API refuse les actions qui dépensent de l’argent. Les publicités sont créées en pause.

### Nouveautés 0.2.0

- **Article** (à partir de Revoria 4.13.5) : List Sites, List Site Categories, Post to Sites (`post_article` : un article
  vers 1 à 10 sites, brouillon par défaut, `publish` ou `schedule`). Aucun crédit Revoria ; le quota d’articles de
  l’offre s’applique.
- **Page** (Revoria 4.13.3) : Get Format (`page_format`), Create (`create_page`), Update (`update_page`). Les pages
  sont créées en brouillon.
- **Post → Create** : option **AI-Generated Content** (Revoria 4.13.3) pour appliquer la mention IA du réseau.
- La clé ne donne jamais plus que votre propre compte (à partir de Revoria 4.13.5) : offre, rôle d’équipe et
  fonctionnalités activées sont vérifiés à chaque appel.

**Revoria Trigger** reçoit des webhooks signés (`X-Revoria-Signature`). Votre adresse n8n doit être accessible publiquement en HTTPS sur le port 443.

[Exemple de workflow](../n8n-nodes-revoria/examples/video-to-best-time.workflow.json) · [Documentation du nœud](../n8n-nodes-revoria/README.md)

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
