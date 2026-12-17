# Vote en direct · Formation Music Moods

Petit outil de vote en direct pour les séances de formation : sondages, nuage de mots et QCM noté par équipe (Jazz, Rock, Électro, Hip-hop). Construit avec Claude pour remplacer Wooclap.

## Les deux écrans

- **Participants** : `https://<domaine>/s1` (le QR code s'affiche sur l'écran animateur). Prénom, équipe, puis les questions arrivent toutes seules.
- **Animateur** : `https://<domaine>/animateur?r=s1`. Pas de clé : quiconque connaît l'adresse peut piloter la salle.

Raccourcis animateur : `P` mode présentation, `O` ouvrir, `F` fermer, `↑` `↓` changer d'activité, `C` correction du QCM, `H` écran d'accueil.

## Le deck en direct

Les séances `s1`, `s2` et `s3` ont aussi leur deck (`deck: true` dans `api/_q.js`).

- **Présentateur** : `https://<domaine>/presentateur?r=s1`. Le deck à gauche ; à droite, la slide suivante, l'aide-mémoire (durée prévue et consignes), le chrono avec l'écart au plan, et l'ouverture du vote quand la slide en a un. « Fenêtre de projection » ouvre le deck seul, à partager en visio.
- **Apprenants** : la même adresse que pour voter (`/s1`). Sur ordinateur, les slides à gauche suivent le formateur (position, scores, minuteurs) et le vote reste à droite. On peut revenir en arrière ; un bouton « Revenir au direct » recale sur le formateur.
- Les decks sont dans `public/deck/` (`s1.html`, `s2.html`, `s3.html`), avec `live.js` (modes de suivi) et `notes.js` (aide-mémoire, une entrée par slide, dans l'ordre).
- La position est stockée à part des votes (`r/<salle>/slide.json`), et transmise par `/api/state`.

## Modifier les questions

Tout est dans `api/_q.js`. Une séance = une clé (`s1`, `s2`…), une liste d'activités :

- `poll` : sondage, une ou plusieurs questions
- `word` : nuage de mots (`max` = nombre de mots par personne)
- `quiz` : QCM noté, `ok` = index de la bonne réponse (0 = la première). Jamais envoyé aux téléphones.

## Technique

- Fonctions Vercel (`api/`) + pages statiques (`public/`), aucune dépendance front.
- Stockage : Vercel Blob privé. Chaque vote est un fichier dont le nom contient la réponse, donc les résultats se lisent en une seule opération `list`.
- Variables d'environnement : `BLOB_READ_WRITE_TOKEN` (ajoutée par le store Blob). `HOST_KEY` n'est plus utilisée.
- En local : `node dev.mjs` puis http://localhost:3311/s1 et http://localhost:3311/animateur?r=s1&k=test (stockage en mémoire).

## Accueils formateur et apprenants

- **Formateur** : `/accueil`. Mot de passe = variable d'environnement `HOST_PASS` (cookie de 4 mois). Séances (présenter, animer, résultats, participants), publication des slides, code apprenants, contenus bonus. Le même mot de passe protège le pilotage (`/api/state` en écriture, résultats complets) : `/presentateur` et `/animateur` le demandent si le cookie manque.
- **Apprenants** : `/espace`. Code commun, réglé depuis l'accueil (`config.json` dans le Blob). On y voit les séances publiées et les contenus bonus.
- Les decks (`/deck/s1.html`…) restent publics, car le direct en a besoin : l'espace protège la liste et les contenus bonus, pas les fichiers eux-mêmes.
- Sans `HOST_PASS` (en local), tout est ouvert. Pour tester l'accès : `HOST_PASS=test PORT=3312 node dev.mjs`.

## Déploiement

Le projet Vercel `music-moods-vote` (équipe pentaa) est relié à ce dépôt, avec `vote` comme dossier racine. Chaque push sur `main` déploie l'app en production ; les autres branches ont un aperçu sur une adresse à part. Le site benjamin.arthuys.com relaie ses chemins vers l'app (voir `site/next.config.ts`).

## PDF des séances

Chaque deck a son PDF dans `public/deck/pdf/`, téléchargeable depuis l'espace. Après une modification d'un deck, régénérez-le : servez `public` en local (`python3 -m http.server 3010 --directory public`), puis

```
node scripts/deck-pdf.mjs http://localhost:3010 s1 s2 s3
```

Le script pilote le Chrome de la machine, sans rien installer. Chaque slide est prise avec toutes ses étapes affichées.
