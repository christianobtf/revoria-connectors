<p align="center">
  <img src="assets/revoria-logo.svg" alt="Revoria" height="72">
</p>

<p align="center">
  <img src="assets/banner.png" alt="Une IA reliée à des publications, un calendrier et des statistiques" width="100%">
</p>

<h1 align="center">Connecteurs Revoria</h1>

<p align="center">
  <strong>Officiel</strong> — maintenu par Christiano BTF, Revoria<br>
  Pilotez vos réseaux sociaux depuis Claude, ChatGPT, Gemini CLI, Codex, Cursor, VS Code, n8n ou la ligne de commande.
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licence : MIT" src="https://img.shields.io/badge/licence-MIT-14B8A6"></a>
  <a href="https://modelcontextprotocol.io"><img alt="MCP" src="https://img.shields.io/badge/MCP-serveur%20distant-6366F1"></a>
  <img alt="OAuth 2.1" src="https://img.shields.io/badge/auth-OAuth%202.1-3B82F6">
  <a href="https://github.com/christianobtf/revoria-connectors/releases"><img alt="Version" src="https://img.shields.io/github/v/release/christianobtf/revoria-connectors?color=6366F1"></a>
  <a href="https://revoria.cloud"><img alt="Site" src="https://img.shields.io/badge/web-revoria.cloud-14B8A6"></a>
</p>

<p align="center"><a href="README.md">Read in English</a></p>

---

[Revoria](https://revoria.cloud) réunit vos réseaux sociaux, vos sites et votre marketing. Ce dépôt contient les
connecteurs officiels qui permettent à votre assistant IA ou à votre outil d'automatisation de travailler avec votre
compte Revoria.

Tous les connecteurs IA utilisent le même serveur MCP distant :

```
https://app.revoria.cloud/mcp
```

Au premier usage, une page d'autorisation Revoria s'ouvre. Vous choisissez ce que l'IA peut faire, et vous pouvez le
modifier ou le révoquer à tout moment.

## Disponibilité

| Fonction | État |
|---|---|
| Connexion MCP (consulter vos comptes, publier, programmer) | **Disponible dès maintenant** |
| Envoi de fichiers par MCP (`upload_media`, `create_upload_link`) | Disponible (Revoria 4.13) |
| API publique v1 | Disponible (Revoria 4.13) |
| Nœud n8n (`n8n-nodes-revoria`) | Disponible (Revoria 4.13), pas encore sur npm |
| Ligne de commande (`revoria-cli`) | Disponible (Revoria 4.13), installable depuis la release GitHub, pas encore sur npm |
| Génération par l'IA connectée d'abord (`use_revoria_generation`), mention IA (`ai_generated`), pages (`create_page`) | Revoria 4.13.2 et 4.13.3 |
| Articles de blog sur plusieurs sites (`post_article`), droits alignés sur ceux du compte, administration réservée à l'administrateur | À partir de Revoria 4.13.5 (pas encore en production) |

## Installation

| Client | Installation en une ligne | Guide |
|---|---|---|
| **Claude Code** | `claude mcp add --transport http revoria https://app.revoria.cloud/mcp` | [docs/claude-code.md](docs/claude-code.md) |
| Claude Code (plugin) | `/plugin marketplace add christianobtf/revoria-connectors` puis `/plugin install revoria@revoria` | [docs/claude-code.md](docs/claude-code.md) |
| **Codex CLI** | `codex mcp add revoria --url https://app.revoria.cloud/mcp` puis `codex mcp login revoria` | [docs/codex.md](docs/codex.md) |
| **Gemini CLI** | `gemini extensions install https://github.com/christianobtf/revoria-connectors` | [docs/gemini-cli.md](docs/gemini-cli.md) |
| **Cursor** | [Installer dans Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=revoria&config=eyJ1cmwiOiJodHRwczovL2FwcC5yZXZvcmlhLmNsb3VkL21jcCJ9) | [docs/cursor-vscode.md](docs/cursor-vscode.md) |
| **VS Code** (GitHub Copilot) | [Installer dans VS Code](vscode:mcp/install?%7B%22name%22%3A%22revoria%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.revoria.cloud%2Fmcp%22%7D) | [docs/cursor-vscode.md](docs/cursor-vscode.md) |
| **Claude.ai** / Claude Desktop | Paramètres › Connecteurs › Ajouter un connecteur personnalisé › `https://app.revoria.cloud/mcp` | [docs/claude-ai.md](docs/claude-ai.md) |
| **ChatGPT** | Paramètres › Applications › Paramètres avancés › Créer › `https://app.revoria.cloud/mcp` (OAuth) | [docs/chatgpt.md](docs/chatgpt.md) |
| **n8n** (4.13) | Settings › Community Nodes › Install › `n8n-nodes-revoria` | [docs/n8n.md](docs/n8n.md) |
| **CLI** (4.13) | `npm i -g https://github.com/christianobtf/revoria-connectors/releases/download/v0.2.0/revoria-cli-0.2.0.tgz` (bientôt sur npm : `npm i -g revoria-cli`) | [docs/cli.md](docs/cli.md) |

GitHub n'ouvre pas toujours les liens `cursor://` et `vscode:`. Si un bouton ne fait rien, copiez le lien dans la barre
d'adresse du navigateur ou suivez l'installation manuelle du guide.

## Fonctionnement

```mermaid
flowchart LR
    A["Votre IA<br/>(Claude, ChatGPT, Gemini CLI,<br/>Codex, Cursor, VS Code)"] -- "MCP en HTTPS" --> B["Serveur MCP Revoria<br/>app.revoria.cloud/mcp"]
    A -. "premier usage" .-> C["Page d'autorisation Revoria<br/>(vous cochez les droits)"]
    C -- "jeton OAuth 2.1" --> A
    B --> D["Votre compte Revoria<br/>publications, médias, statistiques"]
    E["Mon espace › Préférences › Connexions IA<br/>(droits, journal des actions, révocation)"] --> B
```

## Ce que votre IA peut faire

Avec les droits que vous accordez, l'IA utilise les mêmes actions que l'assistant de Revoria (plus de 150) :

- **Publier et programmer** sur vos comptes sociaux connectés ; sans heure, Revoria choisit le prochain horaire recommandé.
- **Envoyer des médias** : images et vidéos depuis un lien, une pièce jointe ChatGPT ou un fichier local (4.13).
- **Consulter les statistiques** et les meilleurs horaires de publication.
- **Utiliser le contexte de vos marques** : ton, public, couleurs, comptes de chaque marque (`get_brand_context`).
- **Préparer des brouillons**, gérer la médiathèque, les sites et les articles.
- **Envoyer un article de blog à 1 à 10 sites en un appel** (`post_article`, à partir de Revoria 4.13.5), en brouillon,
  publié ou programmé, sans crédit Revoria.
- **Créer des pages** (`page_format`, `create_page`, `update_page`) : brouillon par défaut, publication après votre
  accord.
- **Ajouter la mention « contenu généré par l'IA »** (`ai_generated: true`) : vrai réglage du réseau quand son API le
  permet, sinon mention dans la description.
- **Répondre** aux commentaires et aux messages.
- **Gérer publicités, boutique et contacts**, si vous l'autorisez.
- **Créer des images et des vidéos** : l'IA les génère elle-même et les envoie avec `upload_media`. La génération de
  Revoria (`generate_image`, `start_video`…) ne s'exécute qu'avec `use_revoria_generation: true`, quand vous la
  demandez ou que l'IA ne peut pas le faire, et consomme vos crédits IA Revoria.

Exemple, depuis Claude Code, Codex ou Gemini CLI :

> Publie ./video.mp4 demain à 18 h sur l'Instagram de ma marque, légende « … »

## Sécurité

- **OAuth 2.1** avec enregistrement dynamique et PKCE (S256). Aucun mot de passe n'est transmis à l'IA.
- **Vos droits** : consultation, brouillons, publications, médias, statistiques, publicités, boutique, contacts,
  connexions de comptes, marques, sites, ou accès complet. La consultation est toujours incluse. À partir de Revoria 4.13.5, une
  connexion ne fait jamais plus que votre propre compte (offre, rôle d'équipe, fonctionnalités activées), vérifié à
  chaque appel ; les droits disponibles sont cochés par défaut sur la page d'autorisation et les autres sont grisés
  avec leur motif.
- **Administration de la plateforme** (à partir de Revoria 4.13.5) : les outils `admin_*` n'existent que pour
  l'administrateur de la plateforme Revoria.
- **Confirmation** : avec des droits personnalisés, toute action publique immédiate, destructrice ou payante exige une
  confirmation explicite, que l'IA doit d'abord vous demander.
- **Révocation** : modifiez les droits ou révoquez une connexion dans Revoria › Mon espace › Préférences › Connexions IA.
  L'effet est immédiat. Le même écran affiche le journal des 100 dernières actions.
- **Toujours exclu, même avec l'accès complet** : membres et rôles de l'équipe, mot de passe, e-mail de connexion,
  double authentification, suppression du compte, facturation et moyens de paiement.
- Les jetons sont stockés sous forme d'empreinte SHA-256. Accès valable 7 jours, renouvellement 90 jours avec rotation.
  Un changement de mot de passe ou « déconnecter tous les appareils » fait passer les connexions « à renouveler ».
- Un abonnement Claude ou ChatGPT grand public permet de piloter Revoria depuis ces applications. Il ne fait pas
  fonctionner l'assistant de Revoria lui-même.

Détails : [docs/security.md](docs/security.md). Pour signaler une faille, utilisez
[un avis de sécurité privé](https://github.com/christianobtf/revoria-connectors/security/advisories/new), pas une issue
publique.

## Contenu du dépôt

| Chemin | Contenu |
|---|---|
| [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) | Place de marché Claude Code `revoria` |
| [`plugins/revoria/`](plugins/revoria) | Plugin Claude Code (serveur MCP distant) |
| [`gemini-extension.json`](gemini-extension.json), [`GEMINI.md`](GEMINI.md) | Extension Gemini CLI |
| [`chatgpt-plugin/`](chatgpt-plugin) | Paquet de l'application ChatGPT (manifeste, réglages OAuth MCP, cas de test pour la revue) |
| [`n8n-nodes-revoria/`](n8n-nodes-revoria) | Nœud communautaire n8n (4.13) |
| [`cli/`](cli) | Ligne de commande `revoria` (4.13) |
| [`docs/`](docs) | Guides par client, sécurité, liste de soumission aux annuaires |
| [`CHANGELOG.md`](CHANGELOG.md) | Changements par version |
| [`assets/`](assets) | Logo et bannière |

## Support

Questions et signalements : [GitHub Issues](https://github.com/christianobtf/revoria-connectors/issues).

## Licence

[MIT](LICENSE) © 2026 Christiano BTF (Revoria). La licence MIT couvre le code. Le nom et le logo Revoria désignent le
service officiel : ne les utilisez pas pour présenter une copie comme officielle.
