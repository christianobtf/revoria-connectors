[README](../README.md)

## English

### MCP permissions

The remote server `https://app.revoria.cloud/mcp` uses Streamable HTTP and OAuth 2.1 with dynamic registration and PKCE S256.

On first use, select permissions on the Revoria authorization page. Read access is always included. You can grant full access or choose individual permissions.

- Drafts, posts (including deletion), media and statistics
- Ads, shop and contacts
- Account connections, brands and sites

### Confirmation

With custom permissions, any action that is immediately public, destructive or paid requires `confirm: true`. The assistant must wait for your explicit approval before sending it.

With full access, only the AI client’s confirmation applies. Tools carry the `destructiveHint` annotation.

The assistant generates images and videos itself first. Revoria's generation (`generate_image`, `start_video`…) runs only
with `use_revoria_generation: true`, when you explicitly ask for it or when the assistant cannot create the file, and
uses your Revoria AI credits.

### Your rights (from Revoria 4.13.5)

A connection (MCP, API key, n8n, CLI) never does more than your own account: plan, team role and scope, and enabled
features are checked again on every call, so a right removed from your account is removed from existing connections.
The `admin_*` platform administration tools exist only for the Revoria platform administrator, require confirmation
for every change, are logged, and never return secret keys.

### Revocation and activity

Open **Revoria → My space → Preferences → AI connections** to change permissions or revoke access at any time. Changes take effect immediately. The same page lists the last 100 write actions.

### Exclusions

Even full access excludes team members and roles, passwords, login email, two-factor authentication, account deletion, billing and payment methods.

### Tokens

Revoria stores SHA-256 hashes of tokens. Access tokens last 7 days. Refresh tokens last 90 days and rotate on use. Changing your password or signing out of all devices marks the connection for renewal.

### Report a vulnerability

Use private GitHub Security Advisories in this repository under **Security → Report a vulnerability**. Never report vulnerabilities in public issues.

[Support](https://github.com/christianobtf/revoria-connectors/issues)

## Français

### Droits MCP

Le serveur distant `https://app.revoria.cloud/mcp` utilise Streamable HTTP et OAuth 2.1 avec enregistrement dynamique et PKCE S256.

À la première utilisation, cochez les droits sur la page d’autorisation Revoria. La consultation est toujours incluse. Vous pouvez accorder un accès complet ou choisir les droits séparément.

- Brouillons, publications (suppression comprise), médias et statistiques
- Publicités, boutique et contacts
- Connexions de comptes, marques et sites

### Confirmation

Avec des droits personnalisés, toute action publique immédiate, destructrice ou payante exige `confirm: true`. L’assistant doit attendre votre accord explicite avant d’envoyer ce paramètre.

Avec l’accès complet, seule la confirmation du client IA s’applique. Les outils portent l’annotation `destructiveHint`.

L’assistant génère d’abord lui-même les images et les vidéos. La génération de Revoria (`generate_image`,
`start_video`…) ne s’exécute qu’avec `use_revoria_generation: true`, quand vous la demandez expressément ou quand
l’assistant ne peut pas créer le fichier, et consomme vos crédits IA Revoria.

### Vos droits (à partir de Revoria 4.13.5)

Une connexion (MCP, clé d’API, n8n, CLI) ne fait jamais plus que votre propre compte : offre, rôle et périmètre
d’équipe et fonctionnalités activées sont revérifiés à chaque appel ; un droit retiré au compte l’est aussi des
connexions existantes. Les outils d’administration de la plateforme `admin_*` n’existent que pour l’administrateur
de la plateforme Revoria, demandent une confirmation pour chaque modification, sont journalisés et ne renvoient
jamais de clé secrète.

### Révocation et activité

Ouvrez **Revoria → Mon espace → Préférences → Connexions IA** pour modifier les droits ou révoquer l’accès à tout moment. L’effet est immédiat. Le journal de cette page affiche les 100 dernières écritures.

### Exclusions

Même avec l’accès complet, les membres et rôles de l’équipe, le mot de passe, l’adresse e-mail de connexion, la double authentification, la suppression du compte, la facturation et les moyens de paiement restent hors de portée.

### Jetons

Revoria conserve les empreintes SHA-256 des jetons. Les jetons d’accès durent 7 jours. Les jetons de renouvellement durent 90 jours avec rotation à chaque utilisation. Un changement de mot de passe ou l’action « Déconnecter tous les appareils » fait passer la connexion à « À renouveler ».

### Signaler une faille

Utilisez les Security Advisories privées de ce dépôt GitHub sous **Security → Report a vulnerability**. Ne signalez jamais une faille dans une issue publique.

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
