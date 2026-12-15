# n8n-nodes-revoria

Le nœud **Revoria** appelle l’API v1 de Revoria. **Revoria Trigger** démarre un workflow à réception d’un événement signé. [English](README.md)

## Installation

- **n8n Cloud** — Une fois le paquet vérifié et disponible, recherchez Revoria dans le panneau des nœuds et installez le nœud vérifié.
- **n8n auto-hébergé** — Après publication, ouvrez Settings → Community nodes → Install et saisissez `n8n-nodes-revoria`. Pour une installation manuelle, lancez `npm install n8n-nodes-revoria` dans `~/.n8n/nodes`, puis redémarrez n8n.

Dans Revoria, ouvrez **Mon espace → Préférences → n8n**. Créez un jeton personnel avec les portées nécessaires. Collez le jeton complet commençant par `rvk_` dans un identifiant **Revoria API**, sans préfixe Bearer. Conservez `https://app.revoria.cloud` ou indiquez l’adresse de votre serveur Revoria auto-hébergé sans barre finale ni chemin d’API. Le test appelle `GET /api/v1/me`.

## Opérations

Chaque élément entrant produit un élément contenant la réponse complète. Les listes conservent leurs tableaux.

| Ressource | Opérations |
| --- | --- |
| Media | Envoyer un fichier binaire (champ `data` par défaut), importer une URL, obtenir une URL d’envoi, lister, ajouter des étiquettes |
| Post | Créer un brouillon, programmer à une date ou au meilleur horaire, publier immédiatement (option AI-Generated Content), lister, supprimer par identifiant de groupe |
| Article | Lister les sites et leurs catégories, envoyer un article à 1 à 10 sites (`post_article`, à partir de Revoria 4.13.5) |
| Page | Obtenir le format des pages, créer ou modifier une page (brouillon par défaut, Revoria 4.13.3) |
| Account, Brand | Lister les comptes ou les marques |
| Statistics | Obtenir les statistiques sur 7, 30 ou 90 jours ou les horaires recommandés |
| Ad | Créer une campagne en pause à partir d’un média |
| Contact | Lister, créer ou modifier |
| Shop | Lancer une action de `boutique` ou `boutique_revoria` |
| Automation | Lister, activer, suspendre ou exécuter un workflow |
| Any Action (Advanced) | Lister les actions autorisées et leurs schémas ou exécuter une action par son nom |

Le champ **Arguments** attend un objet JSON. Pour les contacts, le nœud renseigne l’action. Indiquez `email` et `basis` à la création (avec `consentSource` en cas de consentement), ou `contactId` et `changes` pour une modification. Consultez List Actions pour les paramètres des boutiques et des autres actions.

L’envoi direct accepte jusqu’à 200 Mo. Pour un fichier plus volumineux (jusqu’à 2 Go), Get Upload URL fournit une URL à usage unique valable une heure. Ajoutez un nœud HTTP Request en PUT avec le fichier brut, le type de contenu renvoyé et **sans en-tête Authorization**.

## Déclencheur

Sélectionnez les événements dans Revoria Trigger et activez le workflow. Un serveur n8n auto-hébergé doit être accessible publiquement en HTTPS sur le port 443. À l’activation, le nœud conserve l’identifiant de l’abonnement et le secret fourni une seule fois dans ses données statiques. La désactivation supprime l’abonnement.

Le déclencheur vérifie `x-revoria-signature` par HMAC-SHA256 sur l’horodatage, un point et le corps brut exact. Une donnée de signature absente, une signature invalide ou un décalage de plus de cinq minutes entraîne une réponse HTTP 401. Si le secret est perdu, le nœud remplace l’ancien abonnement à la prochaine activation. Activez **Include Test Events** pour traiter les essais.

## Exemple vidéo

Importez [le workflow vidéo](examples/video-to-best-time.workflow.json). Sélectionnez les identifiants avec les portées media et publish dans les deux nœuds Revoria. Remplacez la marque, choisissez un compte et adaptez le texte. Protégez le Webhook entrant avant activation. Envoyez la vidéo brute en POST avec son type de contenu. Le Webhook fournit le champ binaire `video`. Le dernier nœud utilise `media.id` et `media.path` issus de l’envoi pour programmer une vraie publication au meilleur horaire. Pour un essai, choisissez Draft avec la portée drafts.

## Publication et vérification (Publishing & verification)

1. Le workflow de publication se trouve à la racine du dépôt (`.github/workflows/publish-n8n.yml`). Il reste désactivé tant que la publication de confiance npm n’est pas configurée pour ce dépôt.
2. Installez les outils de développement, lancez `npm run lint` et `npm run build`, puis testez les deux nœuds dans n8n.
3. Poussez le tag `n8n-v0.1.0` pour déclencher GitHub Actions et `npm publish --provenance --access public`.
4. Lancez `npx @n8n/scan-community-package n8n-nodes-revoria` sur le paquet publié. Traitez les résultats avant la soumission dans le n8n Creator Portal.

[Licence MIT](LICENSE)
