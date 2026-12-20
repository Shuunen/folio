# Hébergement et domaine

> Statut : mis à jour le 2026-12-20. Décisions du 2026-12-12 et spike du 2026-12-10, reprises de l'ancien plan de rapatriement des projets. Depuis, folio n'est plus un monorepo d'apps ni un site par sous-domaine : un outil rapatrié est une page du site, servie en `/<lang>/apps/<nom>/` (voir `docs/apps.md`). Le spike sur les sous-domaines est gardé comme constat sur Netlify, pas comme architecture.

## Hébergement, domaine et déploiement

**Décisions (Romain).**

- **Domaine définitif : `romain.cloud`.** Le portfolio de folio y est publié. Le site Netlify `humacode`, qui sert aujourd'hui `romain.cloud`, est remplacé par le portfolio : Romain n'a rien à y préserver, on peut réutiliser le site `humacode` ou en créer un autre, au plus simple.
- **Les outils rapatriés n'ont pas d'adresse à eux** : ils sont des pages du site (`romain.cloud/en/apps/<nom>/`). Le site Netlify qui servait l'ancienne app n'est plus alimenté par folio. Le garder en ligne tel quel, ou le faire rediriger vers la page de folio, reste à décider et n'est pas fait.
- **Dépôts d'origine** : ils restent là où ils sont. Un outil rapatrié est récrit dans folio, il n'y a ni miroir ni historique importé.

Relevé en lecture seule sur Netlify (équipe `shuunen`, 2026-12-10) : toutes les apps sont déjà hébergées sur Netlify, un site par app, en `<nom>.netlify.app` (what-now, regex-converter, logo-tester, shuunen-goals, shuunen-ging, image-compare, shuunen-invest, stuff-finder, jozzo, flood-it, recettes-shuunen, pokemon-gba-hack-comparison). Seul le site `humacode` a un domaine personnalisé (`romain.cloud`). Le compte contient aussi d'autres sites anciens ou hors périmètre (vet-web-app, c-est-donne, finga, musiblox, etc.).

**Risque à traiter : les données locales.** Une app qui stocke des données (IndexedDB, localStorage) les garde sur son origine. Si on la rapatrie sur une page de folio, l'origine change et les données déjà présentes sur les appareils ne suivent pas. Pour une app qui en a, prévoir un export et un import avant de couper l'ancienne adresse (regex-converter n'en stocke pas, son état est dans le lien).

## Spike Netlify : sous-domaines en conditions réelles (fait, 2026-12-10, historique)

But : répondre à « sous-domaines ou chemins ? ».

Protocole : 3 mini-apps et 1 site « portfolio » jetables, hors du dépôt folio, déployés comme 4 sites Netlify distincts, puis des sous-domaines de `romain.cloud` ajoutés via l'interface Netlify. Décision prise : tester sur `romain.cloud` sans toucher à la racine ni au site `humacode`.

Résultats :

- **Sous-domaines : concluant.** `test.romain.cloud` (portfolio), `test-a`, `test-b` et `test-c` pointent chacun vers un site Netlify distinct. `romain.cloud` est sur Netlify DNS (serveurs de noms NS1) : l'ajout d'un sous-domaine crée l'enregistrement tout seul. Les 4 répondent 200 en HTTPS quelques secondes après l'ajout, grâce au certificat Let's Encrypt wildcard (`*.romain.cloud`) déjà présent. La racine `romain.cloud` répond toujours 200.
- **Isolation PWA mesurée dans Chrome : confirmée.** Sur chacun des 4 sous-domaines, le service worker est enregistré et activé avec son propre scope, une seule registration par origine, un cache distinct (`spike-app-a`, `spike-app-b`, `spike-app-c`, `spike-portfolio`) et un `localStorage` distinct.
- **Déploiement.** Déployer un dossier statique avec `npx @netlify/mcp` marche, un site par dossier. Le premier domaine ajouté à un site devient son « primary domain », à la place du `*.netlify.app`.
- **Manifeste.** Netlify sert `manifest.webmanifest` en `application/octet-stream` : voir D4.
- La clé `loglevel` apparaît dans le `localStorage` des 4 origines alors que les pages de test ne la créent pas : probablement l'extension du navigateur, non vérifié.

Pas encore testé :

- le fonctionnement hors-ligne réel (réseau coupé) ;
- les limites du plan Starter (nombre de sites, minutes de build) ;
- la migration des données locales quand l'adresse d'une app change (voir plus haut).

### Nettoyage (fait le 2026-12-11)

Les ressources de test ont été supprimées via l'interface Netlify (aucun outil de la session ne supprime un site Netlify, la suppression s'est faite en pilotant Chrome) :

- Les 4 sites Netlify de test (équipe `shuunen`) : `folio-spike-app-a`, `folio-spike-app-b`, `folio-spike-app-c`, `folio-spike-portfolio`. Vérifié : plus aucun projet `folio-spike*` dans le compte, et les adresses `*.netlify.app` répondent 404.
- Les 4 enregistrements DNS `test`, `test-a`, `test-b`, `test-c` ont disparu de la zone `romain.cloud` avec les sites (aucune suppression manuelle n'a été nécessaire). La zone est revenue à son état d'origine : `couchdb`, `nomad`, `omv`, la racine et `www`. Les 4 sous-domaines ne résolvent plus.
- La racine `romain.cloud` et le site `humacode` n'ont pas été touchés, la racine répond toujours 200.
- Les sources des mini-apps étaient dans le dossier temporaire de la session de Claude Code (non durable) : elles se recréent en quelques lignes si un nouveau test est nécessaire.
