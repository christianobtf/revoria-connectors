[README](../README.md)

## English

**The CLI and public API v1 are available with Revoria 4.13. The `revoria-cli` package is not yet on npm: install it from the GitHub release.**

### Installation

Use Node.js 18 or later. Install the `revoria` command from the GitHub release:

```sh
npm i -g https://github.com/christianobtf/revoria-connectors/releases/download/v0.2.0/revoria-cli-0.2.0.tgz
```

Once the package is on npm (soon): `npm i -g revoria-cli`.

### Sign in

Create a personal key in Revoria under **My space → Preferences → n8n and command line**. Select only the permissions you need. Supply the key through `REVORIA_TOKEN`. Run `revoria login` to verify and save it locally in plain text. Check the account with `revoria whoami`.

### Upload and post

Replace the sample paths and account IDs with your own. `revoria upload` adds a file to the media library. `revoria post` creates a draft by default.

```sh
revoria upload photo.png --brand B --tags summer,travel --hashtags sun,sea --note "June"
revoria post --media m:/photo.png --accounts a --text-file caption.txt --at recommended
```

Use `--at recommended` for the next recommended slot, `--at now` to publish immediately or `--at` followed by an ISO date and time to schedule a post.

### Articles and pages (from Revoria 4.13.5)

```sh
revoria sites
revoria sites categories SITE
revoria article --sites SITE1,SITE2 --title "June news" --html-file article.html
revoria article --sites SITE1 --title "June news" --markdown-file article.md --status schedule --at 2027-06-01T09:00:00+02:00
revoria page format
revoria post --accounts a --text "Hello" --ai-generated
```

`revoria article` sends one article to 1 to 10 sites with `post_article` (draft by default, `--status publish` to publish
immediately). It costs no Revoria credits; your plan's article quota applies. `--ai-generated` (Revoria 4.13.3) adds the
AI-generated label. Use `revoria run create_page --args-file page.json` to create a page described by `revoria page format`.

### AI agents

Pass `REVORIA_TOKEN` through the process environment. Keep it out of prompts and logs. Use `revoria accounts --json` for compact JSON output.

[CLI reference](../cli/README.md)

[Support](https://github.com/christianobtf/revoria-connectors/issues)

## Français

**La CLI et l’API publique v1 sont disponibles avec Revoria 4.13. Le paquet `revoria-cli` n’est pas encore publié sur npm : installez-le depuis la release GitHub.**

### Installation

Utilisez Node.js 18 ou une version ultérieure. Installez la commande `revoria` depuis la release GitHub :

```sh
npm i -g https://github.com/christianobtf/revoria-connectors/releases/download/v0.2.0/revoria-cli-0.2.0.tgz
```

Quand le paquet sera sur npm (bientôt) : `npm i -g revoria-cli`.

### Connexion

Créez une clé personnelle dans Revoria sous **Mon espace → Préférences → n8n et ligne de commande**. Limitez les droits au nécessaire. Fournissez la clé via `REVORIA_TOKEN`. Exécutez `revoria login` pour la vérifier et l’enregistrer en clair sur votre appareil. Vérifiez le compte avec `revoria whoami`.

### Envoyer et publier

Remplacez les chemins et identifiants de compte par les vôtres. `revoria upload` ajoute un fichier à la médiathèque. Par défaut, `revoria post` crée un brouillon.

```sh
revoria upload photo.png --brand B --tags summer,travel --hashtags sun,sea --note "June"
revoria post --media m:/photo.png --accounts a --text-file caption.txt --at recommended
```

Utilisez `--at recommended` pour le prochain horaire recommandé, `--at now` pour publier immédiatement ou `--at` suivi d’une date et d’une heure au format ISO pour programmer la publication.

### Articles et pages (à partir de Revoria 4.13.5)

```sh
revoria sites
revoria sites categories SITE
revoria article --sites SITE1,SITE2 --title "Nouvelles de juin" --html-file article.html
revoria article --sites SITE1 --title "Nouvelles de juin" --markdown-file article.md --status schedule --at 2027-06-01T09:00:00+02:00
revoria page format
revoria post --accounts a --text "Bonjour" --ai-generated
```

`revoria article` envoie un article à 1 à 10 sites avec `post_article` (brouillon par défaut, `--status publish` pour
publier tout de suite). Aucun crédit Revoria n’est consommé ; le quota d’articles de votre offre s’applique.
`--ai-generated` (Revoria 4.13.3) ajoute la mention « contenu généré par l’IA ». Utilisez
`revoria run create_page --args-file page.json` pour créer une page décrite par `revoria page format`.

### Agents IA

Transmettez `REVORIA_TOKEN` via l’environnement du processus. Évitez les clés dans les demandes et les journaux. Utilisez `revoria accounts --json` pour obtenir du JSON compact.

[Guide de la CLI](../cli/README.md)

[Assistance](https://github.com/christianobtf/revoria-connectors/issues)
