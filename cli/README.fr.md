# CLI Revoria

[English](README.md)

## Installation et connexion

Node.js 18 ou plus récent est nécessaire. Installation depuis la release GitHub : `npm install -g https://github.com/christianobtf/revoria-connectors/releases/download/v0.2.0/revoria-cli-0.2.0.tgz`. Une fois sur npm : `npm install -g revoria-cli` ou `npx revoria-cli help`.

Dans Revoria, ouvrez **Mon espace → Préférences → n8n et ligne de commande**. Créez un jeton personnel avec les seules portées nécessaires. Fournissez-le via votre gestionnaire de secrets dans `REVORIA_TOKEN`. Lancez `revoria login` pour le vérifier avec `GET /me` et l’enregistrer. Sans variable de jeton ni option `--token`, la commande lit une ligne sur l’entrée standard. Préférez un flux provenant du gestionnaire de mots de passe, car le terminal peut afficher la saisie.

Pour un serveur auto-hébergé, utilisez `revoria login --base-url https://revoria.example.org`. Indiquez la racine du serveur sans `/api/v1`. La valeur par défaut est `https://app.revoria.cloud`. Utilisez uniquement des serveurs de confiance.

Les options `--token` et `--base-url` priment sur `REVORIA_TOKEN` et `REVORIA_BASE_URL`, qui priment sur le fichier local. La connexion demande un nouveau jeton. Le fichier contient le jeton en clair dans `~/.config/revoria/config.json` ou `%APPDATA%/revoria/config.json` (droits 600 si possible). La déconnexion supprime le fichier. Supprimez séparément les variables d’environnement.

## Exemples de commandes

Exécutez les exemples individuellement. Remplacez les identifiants et chemins par ceux de votre compte. Par défaut, une publication reste en brouillon. Une date ISO ou `recommended` programme la publication. L’option `--at now` publie immédiatement. La suppression concerne tout le groupe. Les campagnes démarrent en pause avec un budget journalier. Les fichiers de plus de 100 Mio sont envoyés en flux vers une URL signée.

```sh
revoria --version
revoria help --lang fr
revoria help post --lang en
revoria whoami
revoria accounts --json
revoria brands
revoria upload photo.png --brand B --tags summer,travel --hashtags sun,sea --note "June"
revoria upload https://example.org/video.mp4
revoria media list --query beach --tag travel --type image --limit 10
revoria post photo.png --accounts a,b --text "Hello" --draft
revoria post --media m:/photo.png --accounts a --text-file caption.txt --at recommended
revoria post --accounts a --text "Hello" --at 2027-06-01T10:00:00Z --title June
revoria post --accounts a --text "Hello" --at now
revoria posts list --from 2027-06-01 --to 2027-07-01 --state scheduled
revoria posts delete GROUP
revoria stats --account a --days 30
revoria best-times --account a --count 3
revoria ad --media m:/photo.png --channel meta --budget 15 --brand B --text "June" --link https://example.org
revoria actions list --json
revoria run ACTION --args '{"limit":5}' --json
revoria run ACTION --args-file args.json
revoria webhooks events
revoria webhooks list
revoria webhooks add https://example.org/hooks --events post.published,post.failed
revoria webhooks remove ID
revoria sites
revoria sites categories SITE
revoria article --sites SITE1,SITE2 --title "Nouvelles de juin" --html-file article.html
revoria article --sites SITE1 --title "Nouvelles de juin" --markdown-file article.md --status schedule --at 2027-06-01T09:00:00+02:00
revoria page format
revoria post --accounts a --text "Bonjour" --ai-generated
revoria logout
```

`sites`, `article` et `page` nécessitent Revoria 4.13.5 (un article est envoyé à 1 à 10 sites avec `post_article`, en brouillon par défaut, sans crédit Revoria) ; `--ai-generated` nécessite Revoria 4.13.3.

Choisissez ACTION et ses arguments dans `revoria actions`. Les portées du jeton déterminent les actions disponibles. `webhooks add` affiche une seule fois le secret de signature : gardez-le pour vérifier l’en-tête `x-revoria-signature` des envois.

## Utilisation avec des agents de développement IA

Pour Claude Code, Codex ou Gemini CLI, fournissez `REVORIA_TOKEN` et éventuellement `REVORIA_BASE_URL` dans l’environnement du processus. Évitez les secrets dans les consignes et les journaux. L’option `--json` écrit du JSON compact sur la sortie standard. Le code de sortie vaut 0 en cas de succès et 1 en cas d’erreur, avec un message sur stderr.

- « Lance `revoria accounts --json` et liste les comptes actifs. Reste en lecture seule. »
- « Utilise `revoria best-times --account a --json` pour proposer trois horaires. Attends mon accord avant de programmer une publication. »

## Publication sur npm

La publication passe par GitHub Actions (`.github/workflows/publish-cli.yml` à la racine du dépôt) avec la provenance npm, déclenchée par un tag correspondant à la version du paquet, par exemple `cli-v0.1.0`. Le workflow reste désactivé tant que la publication de confiance npm n’est pas configurée.

```sh
npm pack --dry-run
npm publish --provenance --access public
```
