# Plan : rapatrier les projets web dans folio

> Statut : **décisions tranchées le 2026-12-12 (session 2)**. Toutes les questions de cadrage sont réglées ; il reste des points à tester ou à préciser pendant la mise en œuvre, listés en fin de document. Historique : session 1 le 2026-12-10.

## Comment reprendre

1. Lire « Où on en est » et « Questions tranchées et points restants ».
2. Répondre aux questions une par une. Format des pondérations : **le chiffre répondu est le poids** (3 = essentiel, 2 = utile mais pas décisif, 1 = peu important, 0 = je m'en fiche). Une erreur de lecture sur ce format a faussé deux poids pendant la session 1, corrigés ci-dessous.
3. Les ressources de test Netlify ont déjà été supprimées (voir « Nettoyage »). Un nouveau test de sous-domaines demanderait de les recréer.
4. Node : la session de Claude Code doit être relancée depuis un terminal ouvert après la réinstallation de Node, sinon son PATH est périmé (voir « Environnement »).

## Objectif

Réduire le temps et l'énergie passés à maintenir une vingtaine de dépôts séparés (dépendances, CI, Renovate, lint, déploiement, tout en double).

Idée de départ : folio, l'application Astro, héberge le portfolio de Romain Racamier-Lafon et devient le point d'entrée des projets web.

**Évolution de l'idée au fil de la discussion :** au départ, les apps devaient être des sous-pages (`folio/stuff-finder`). Le spike Netlify a montré qu'un **sous-domaine par app** (`stuff-finder.<domaine>`) fonctionne très bien et isole les PWA. Folio reste donc le site du portfolio, et chaque app est un site déployé séparément, issu du même monorepo.

## Périmètre de la branche `feat/astro` (Romain, 2026-12-12)

Cette branche refait le **portfolio** et migre **une seule application : regex-converter**. Les autres applications migrent dans d'autres branches, une par une (migration hybride, voir l'inventaire des composants). Le site actuel de `romain.cloud` (`humacode`) n'a rien à préserver : il peut être écrasé.

## Où on en est

| Sujet                                           | État               | Résumé                                                                                                                |
| ----------------------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------- |
| D4. PWA et service workers                      | **Tranchée**       | Toutes les PWA gardées, offline-first (poids 3), un sous-domaine par app                                              |
| Sous-domaines Netlify                           | **Validé (spike)** | Domaines, HTTPS, isolation PWA mesurés sur 4 sites de test                                                            |
| Thème par variables CSS                         | **Tranché**        | Base de `packages/ui` : couleurs, rayon, largeur de bordure, décalage d'ombre ; chaque app n'écrase que ce qui change |
| Cible technique : React partout, outils communs | **Objectif posé**  | Vite, lint, vitest, Playwright, composants partagés, un thème par app                                                 |
| D2. Chaque app utilisable seule                 | **Confirmé**       | Chaque app garde son Vite, utilisable seule par construction                                                          |
| D3. Construction et déploiement de chaque app   | **Décidée**        | Un Vite par app avec preset partagé, un site Netlify par app (déploiement monorepo `base` à tester)                   |
| D1. Monorepo avec historique, ou copie simple   | **Décidée**        | `apps/*`, miroir à sens unique vers les anciens dépôts par un workflow planifié, 2026-12-12                           |
| D8. Socle des composants partagés               | **Décidée**        | shadcn sur Base UI (option H), décidé le 2026-12-12                                                                   |
| D5. Backends et données                         | **Décidée**        | Un déploiement Convex par app, proxy d'invest local, aucune variable de build                                         |
| D6. Hébergement et domaine                      | **Décidée**        | `romain.cloud` et `<app>.romain.cloud`, sites Netlify existants reconnectés à folio                                   |
| D7. Libs et outils hors apps web                | **Décidée**        | Listés dans le portfolio avec lien vers leur GitHub, code non hébergé                                                 |
| Portfolio                                       | **Décidé**         | Deux langues, CV HTML et PDF dans `public/`, contact par liens                                                        |
| Migration                                       | **Décidée**        | Hybride, une app à la fois, regex-converter en premier ; règle d'import depuis `packages/ui`                          |

## Inventaire (relevé le 2026-12-10)

Tous les projets sont dans `~/Projects/github`, sur `github.com/Shuunen/*`.

### Apps web, candidates à la migration

| Projet          | Framework et routeur                 | Particularités                      | Socle d'interface actuel                |
| --------------- | ------------------------------------ | ----------------------------------- | --------------------------------------- |
| stuff-finder    | React, react-router-dom, Convex, PWA | backend Convex, e2e Playwright      | Material UI 9 + Emotion + Tailwind      |
| what-now        | React, react-router-dom, Convex, PWA | backend Convex, e2e Playwright      | style shadcn (cva, radix-ui, lucide)    |
| invest          | React, TanStack Router, zustand, PWA | proxy local, e2e Playwright         | daisyUI, framer-motion, TanStack Table  |
| goals           | React, PWA                           | glisser-déposer `@dnd-kit`          | pas de bibliothèque                     |
| recipes         | React, react-router-dom, PWA         | contenu en français, e2e Playwright | style shadcn                            |
| regex-converter | React, PWA                           |                                     | dépendances shadcn, pas de dossier `ui` |
| image-compare   | React, react-router-dom              |                                     | pas de bibliothèque                     |
| logo-tester     | React                                | e2e Playwright                      | style shadcn                            |
| flood-it        | Preact                               | jeu                                 | pas de bibliothèque                     |
| jozzo           | Preact                               | jeu                                 | Material UI + Emotion                   |
| ging            | Vue, PWA                             | autre framework                     | pas de bibliothèque                     |

Toutes utilisent Tailwind 4 et Vite 8.

### Hors périmètre « app web » (voir D7)

| Projet                      | Nature                                      |
| --------------------------- | ------------------------------------------- |
| shuutils                    | librairie publiée, release séparée          |
| repo-checker                | outil CLI publié, release séparée           |
| user-scripts                | userscripts, pas de pages                   |
| snippets                    | configs et manuels personnels               |
| ts-result-comparison        | comparatif TypeScript                       |
| validation-lib-comparison   | comparatif TypeScript (stack plus ancienne) |
| pokemon-gba-hack-comparison | site statique généré en Python              |
| rock-solid                  | documentation seule                         |

Décision D7 : chacun est listé dans le portfolio avec un lien vers son dépôt GitHub d'origine, son code n'est pas hébergé dans folio.

### État de folio

- Astro 7 quasi vide (`src/pages/index.astro` est celui du gabarit).
- pnpm workspace avec un `catalog:` unique, et `src/themes/*` comme paquets.
- Turbo orchestre `pnpm check`.
- Les CV JSON Resume sont rendus à part dans `dist/resumes`, le site Astro sort dans `dist/site`.

## Décisions

Légende des notes : 🟢 très bon · 🟡 correct · 🟠 faible · 🔴 mauvais. Points : 🟢 = 3, 🟡 = 2, 🟠 = 1, 🔴 = 0. Les notes sont mes estimations, les poids viennent de Romain.

### D1. Comment intégrer le code des apps ? (décidée)

**Décision (Romain, 2026-12-12) : folio devient la source de vérité, et les dépôts d'origine restent actifs comme vitrines, sans être archivés.** Chaque app vit dans `apps/<nom>/` de folio. Un script pousse à sens unique, de folio vers le dépôt d'origine de chaque app, uniquement pour les apps dont le dossier a changé. Il tourne dans un **workflow GitHub planifié** (quotidien pour commencer, hebdomadaire en repli), pas à la main et pas sur sa machine. Un retard de quelques heures ou jours sur le miroir est accepté. Écartés : miroir en temps réel, tâche Turbo, hook `pre-push`, tâche planifiée Windows, synchronisation dans les deux sens.

Conséquences et points à traiter, tous non testés :

- **Fréquence : quotidienne** (décidé le 2026-12-12), repli sur l'hebdomadaire si elle pose problème.
- **Historique conservé (confirmé par Romain le 2026-12-12).** Les dépôts d'origine gardent leur historique et le miroir doit avancer sans l'écraser : import avec `git subtree add` (méthode testée, voir plus bas). Dans folio, `git log` d'un dossier ne remonte pas avant l'import ; `git log --follow` et `git blame` d'un fichier, si.
- **Jeton.** Le workflow a besoin d'un jeton avec droit d'écriture sur les 11 dépôts, stocké dans les secrets de folio : jeton fin limité à ces dépôts (expiration au plus après un an, donc renouvellement à prévoir) ou clés de déploiement par dépôt.
- **Décision de pousser, sans mémoire d'un jour à l'autre.** Chaque exécution repart de zéro : elle compare le contenu de `apps/<nom>/` avec celui du dépôt d'origine et ne fait rien s'il est identique. Mesurer la durée d'un `git subtree split` avec `--onto`.
- **Jamais de push forcé.** Si le dépôt d'origine a reçu un commit direct, le script échoue et le signale (notification GitHub).
- **Dépôts d'origine en lecture seule.** Désactiver Renovate et Dependabot chez eux, ajouter un `README` « miroir en lecture seule de folio » dans chaque app. Les sites Netlify existants sont reconnectés à folio avec `base` (voir D6), donc les miroirs ne déclenchent aucun déploiement.
- **Le miroir ne se construit pas seul** (`catalog:` et `packages/ui` absents) : la CI des anciens dépôts, s'ils en ont une, est à désactiver. Si le miroir doit être installable, le script devrait réécrire le `package.json`.
- Un workflow planifié est désactivé après 60 jours sans activité du dépôt (dépôts publics, à vérifier) : prévoir de le savoir.

Le script est écrit pour pouvoir aussi tourner sur la machine de Romain en test à blanc.

**Test de la méthode d'import sur regex-converter (2026-12-12).** Deux méthodes essayées sur des copies locales (le dépôt regex-converter cloné, une copie de folio, des dépôts « miroir » nus locaux à la place de GitHub) : **A** `git subtree add` (historique joint tel quel) et **B** réécriture de l'historique pour placer les fichiers sous `apps/regex-converter/`, puis fusion. regex-converter compte 328 commits sur `master`, dont 60 portent une signature.

| Mesure                                                   | A : `git subtree add`                                                                   | B : réécriture, puis fusion                                          |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Import                                                   | 2 s                                                                                     | 2 min 30 (réécriture) puis 0,2 s (fusion)                            |
| `git log -- apps/regex-converter`                        | 2 commits (l'ajout et mon changement) : l'historique d'avant n'apparaît pas             | 328 commits, comme dans le dépôt d'origine                           |
| `git log -- apps/regex-converter/package.json`           | 1 commit (original : 202)                                                               | 202                                                                  |
| `git log --follow` et `git blame` d'un fichier           | Fonctionnent : retrouvent les anciens commits (2 pour `src/main.tsx`, comme l'original) | Fonctionnent, avec les nouvelles empreintes                          |
| Empreintes des commits d'origine                         | **Conservées**                                                                          | Changées (la signature est perdue, 60 commits)                       |
| `git subtree split` après un changement                  | 1,5 s ; recrée un commit au-dessus de l'ancien `7ee0f56`                                | 2 min 25 : recrée tous les commits, sans leur signature              |
| Push du résultat vers le dépôt d'origine, **sans force** | **Accepté** (avance de `7ee0f56` à `853f559`)                                           | **Refusé** (l'historique recréé n'est plus celui du dépôt d'origine) |
| Un second `split` sans changement                        | Même résultat, 1,5 s                                                                    | non mesuré                                                           |

Constat : **A correspond au miroir à sens unique sans push forcé décidé plus haut** ; B donne un meilleur historique dans folio (`git log` d'un dossier complet) mais obligerait à forcer le push du miroir une fois, avec les commits signés remplacés par des commits non signés et de nouvelles empreintes sur GitHub, et un `split` de plus de deux minutes à chaque changement. Les fichiers de la racine du dépôt d'origine (`.github`, `renovate.json`, `README.md`, etc.) sont bien restitués à la racine du miroir.

Limites : un seul dépôt testé ; dépôts nus locaux, pas GitHub (protections de branche, branche par défaut non testées ; la branche de regex-converter est `master`) ; `git-filter-repo` n'est pas installé, j'ai utilisé `git filter-branch` pour B (plus lent ; la perte des signatures vaut pour les deux, à ma connaissance, non testée avec `filter-repo`) ; durées mesurées sur cette machine ; je n'ai pas testé `--onto` ni `--rejoin` pour accélérer B. À gérer après l'import avec A : les fichiers de racine de l'ancien dépôt (`pnpm-lock.yaml`, `pnpm-workspace.yaml`, `turbo.json`, CI) entrent dans `apps/regex-converter/` et gêneraient le workspace de folio ; les supprimer les retire aussi du miroir au prochain envoi (le miroir ne se construit de toute façon pas seul, et sans `.github` sa CI disparaît, ce qui est voulu).

#### Options étudiées

**Option A : monorepo pnpm, historique conservé (`git subtree`).**
Chaque app vit dans `apps/<nom>/` avec son propre `package.json`, dont les dépendances pointent vers `catalog:`. Une CI, un catalogue, un Renovate. Les anciens dépôts sont archivés (version d'origine de l'option : la décision prise garde les dépôts actifs comme miroirs, voir plus haut).

Pour :

- Chaque app reste un paquet isolé, avec son `package.json`, ses scripts (`dev`, `build`, `test`) et ses dépendances propres.
- Les dépendances propres à une app (Convex, zustand, etc.) ne polluent pas le `package.json` racine de folio.
- Le code garde son historique git (blame, bisect, anciens commits).
- Turbo met en cache et filtre par paquet, donc on peut ne tester ou ne construire que les apps touchées.
- Une seule version de chaque dépendance (`catalog:`), une seule CI, un seul Renovate : c'est le gain de maintenance visé.
- La structure `apps/*` est lisible, et folio sait déjà gérer des paquets de workspace (`src/themes/*`).
- Retirer ou extraire une app plus tard est simple : on déplace le dossier.

Contre :

- `git subtree` demande plus de manipulation, et un historique rapatrié de dix dépôts alourdit celui de folio.
- Le catalogue impose une version par paquet. Aujourd'hui les apps mélangent `~` et `^`, et `convex` est figé dans stuff-finder.
- Une montée de version cassante pour une app peut bloquer les autres.
- `react-router-dom`, `convex`, `zustand`, `tailwindcss`, `vite-plugin-pwa`, `preact`, `vue` ne sont pas encore dans le catalogue de folio.
- Il faut gérer la configuration par paquet (tsconfig, vitest, Playwright), donc plus de fichiers à maintenir que dans B.

**Option B : copie simple dans le code du site, sans historique.**
Le code de chaque app est copié dans le dossier source de folio (par exemple `src/apps/<nom>/`), sans `package.json` propre. Les dépendances sont fusionnées dans celui de folio.

Pour :

- Mise en place plus rapide : pas de `subtree`, pas de config par paquet.
- Un seul `package.json`, un seul `tsconfig`, une seule config vitest : moins de fichiers à maintenir.
- Le repo reste léger, sans l'historique de dix dépôts.

Contre :

- L'historique de chaque app est perdu, sauf à garder les anciens dépôts archivés comme référence.
- Les dépendances de toutes les apps s'accumulent dans le `package.json` racine, sans visibilité sur qui utilise quoi (et `knip` peine à signaler ce qui est inutilisé : non vérifié).
- Les apps se mélangent au code du portfolio, donc les frontières sont floues.
- Pas de mode de dev isolé naturel, et pas de cache ni de filtre turbo par app.
- Les tests, le lint et la couverture 100 % s'appliquent à un seul bloc : une app mal couverte fait échouer tout le repo.
- Extraire une app plus tard demande de démêler ses dépendances.

| Critère                                       | A : monorepo + subtree | B : copie simple |
| --------------------------------------------- | :--------------------: | :--------------: |
| Effort de mise en place                       |           🟠           |        🟢        |
| Historique git conservé                       |           🟢           |        🔴        |
| Isolation des dépendances par app             |           🟢           |        🔴        |
| Dev, build et tests d'une seule app           |           🟢           |        🟠        |
| Cache et filtre turbo par app                 |           🟢           |        🔴        |
| Couverture 100 % isolée par app               |           🟢           |        🔴        |
| Nombre de fichiers de config à maintenir      |           🟡           |        🟢        |
| Légèreté du dépôt                             |           🟠           |        🟢        |
| Versions unifiées (une seule par dépendance)  |           🟢           |        🟢        |
| Risque qu'une app bloque la montée des autres |           🟠           |        🟠        |
| Facilité d'extraire une app plus tard         |           🟢           |        🟠        |

Aucun poids donné pour D1. Note : la cible technique (composants et presets partagés dans `packages/*`, apps indépendantes sur des sous-domaines) s'accorde naturellement avec l'option A.

### D2. Chaque app reste-t-elle utilisable seule ? (sans objet, confirmé)

Cette décision portait sur un montage des apps sous Astro. Avec un sous-domaine par app et des apps qui gardent leur Vite, chaque app reste utilisable seule par construction (`pnpm --filter <app> dev`). Confirmé par la question 12.

### D3. Comment chaque app est-elle construite et déployée ? (décidée)

La version initiale (montage sous `/<nom>` du site folio : page catch-all, routes Astro natives, builds copiés) est abandonnée : les sous-domaines (D4) suppriment le `basename`, les conflits de routeur et le couplage du build. Le tableau de scores initial a été supprimé. Une erreur de lecture y avait fait noter le poids de la fidélité du comportement à 3 au lieu de 1.

Décision (confirmée le 2026-12-12) :

- Chaque app **garde son Vite** et son routeur, et vit dans le monorepo sous `apps/<nom>`.
- Chaque app est un **site Netlify distinct** sur son sous-domaine, déployé depuis le monorepo avec un répertoire de base (`base` dans `netlify.toml`). À tester : ce déploiement unique depuis un monorepo n'a pas encore été essayé.
- Astro reste le site du portfolio uniquement.
- Question 12 décidée le 2026-12-12 : chaque app garde son Vite, avec un preset partagé dans `packages/config`. Constat : Astro n'apporte presque rien à des SPA 100 % côté navigateur (stuff-finder en est une), et les plugins qui transforment `index.html` (`cspNonce`, `uniqueMark`) seraient à adapter. La convergence voulue (config, composants) passe par des paquets partagés, pas par Astro.

### D4. PWA et service workers (tranchée)

Chaque app reste une PWA installable et offline-first (poids 3), avec **un sous-domaine par app**, qui isole les service workers et les données locales par origine. Validé par le spike Netlify (voir plus bas).

Réserve : un cookie posé avec `Domain=.<domaine>` serait partagé entre sous-domaines, à éviter dans les apps. Netlify sert `manifest.webmanifest` en `application/octet-stream` : prévoir un en-tête `Content-Type: application/manifest+json` dans chaque app.

### D5. Backends et données (décidée)

**Décision (Romain, 2026-12-12) : un déploiement Convex par app, comme aujourd'hui.** Le dossier `convex/` reste dans chaque app (stuff-finder, what-now), avec son schéma. Aucune migration de données Convex. Idée écartée : un seul déploiement partagé avec des tables préfixées (`stuff_finder_items`, `what_now_tasks`). Raisons relevées pendant la discussion : un déploiement n'a qu'un seul schéma et se déploie en bloc (une erreur d'une app bloque les autres), le backend sortirait des apps, les tests Playwright partageraient le même déploiement de développement, les données existantes seraient à réexporter, et un préfixe n'isole pas réellement les données. À savoir : l'adresse Convex est un réglage saisi dans chaque app (placeholder dans les réglages de stuff-finder, « URL de synchro » dans what-now), pas une variable de build. Les composants Convex (isolation par composant dans un déploiement) n'ont pas été étudiés.

stuff-finder et what-now utilisent Convex, invest un proxy local. Ces parties ne vivent pas dans le build des apps.

**Variables d'environnement, relevé du 2026-12-12 :** aucune des 11 apps n'utilise de variable de build personnalisée (recherche de `import.meta.env` et `process.env` dans `src`, les configs Vite et `netlify.toml`). Il n'y a que `process.env.CI` (indicateur de CI) et `import.meta.env.MODE` et `PROD` (fournis par Vite). Les seules variables métier, `HUE_ENDPOINT` et `TRMNL_ENDPOINT`, sont lues par le serveur local de webhook de what-now (`src/webhook/server.cli.ts`), hors du build, comme le proxy d'invest : un outil local de Romain, avec un `.env.test` pour les tests. Il n'y a donc rien à unifier dans un pipeline ; si une variable de build apparaît plus tard, elle se posera dans le site Netlify de l'app. Les workflows CI des dépôts n'ont pas été relus ligne à ligne.

**Proxy d'invest, décidé le 2026-12-12 :** il reste tel quel, un outil local que Romain lance lui-même quand il en a besoin, hors du build et du déploiement de l'app. Son code n'a pas été lu pour ce choix.

### D6. Hébergement, domaine et déploiement (décidée, état des lieux fait)

**Décisions (Romain, 2026-12-12).**

- **Domaine définitif : `romain.cloud`.** Le portfolio de folio sur `romain.cloud`, chaque app sur `<app>.romain.cloud`. Le site Netlify `humacode`, qui sert aujourd'hui `romain.cloud`, est remplacé par le portfolio.
- **Migration des données locales : Romain s'en occupe personnellement**, app par app. Le changement d'adresse (`<nom>.netlify.app` vers `<app>.romain.cloud`) fait que les données IndexedDB et localStorage des appareils ne suivent pas : le risque décrit plus bas est assumé et n'entre pas dans le plan technique.
- **Anciens dépôts** : ils restent actifs comme vitrines (voir D1), sans archivage ni README de redirection obligatoire.

- **Anciennes adresses `*.netlify.app` : on réutilise les sites Netlify existants** (décidé le 2026-12-12). Le dépôt relié à chaque site passe à folio, avec le répertoire de base `apps/<nom>`, puis on ajoute `<app>.romain.cloud` comme domaine principal. À ma connaissance, Netlify redirige alors tout seul l'ancienne adresse vers le domaine principal. La redirection est immédiate : **Romain exporte ses données avant de poser le domaine.** Non vérifié : la possibilité de reconnecter un site à un autre dépôt sans perdre ses déploiements, et la redirection automatique de `*.netlify.app`. Réserve : une PWA déjà installée depuis l'ancienne adresse risque de ne pas se mettre à jour (le script du service worker ne peut pas être redirigé, à vérifier) : exporter les données, puis installer la PWA depuis la nouvelle adresse.
- **Écarté :** des sites neufs avec un site de redirection seul sur les anciens. Conséquence pour D1 : puisque les sites existants sont reconnectés à folio, il n'est plus question de les débrancher des dépôts d'origine : ils pointent sur folio, et les miroirs ne déclenchent plus rien.

- **Site `humacode` (décidé le 2026-12-12) : écrasable.** Romain n'a rien à y préserver ; le site actuel de `romain.cloud` est remplacé par le portfolio de folio (réutiliser le site Netlify `humacode` ou en créer un autre, au plus simple).

Relevé en lecture seule sur Netlify (équipe `shuunen`, 2026-12-10) : toutes les apps sont déjà hébergées sur Netlify, un site par app, en `<nom>.netlify.app` (what-now, regex-converter, logo-tester, shuunen-goals, shuunen-ging, image-compare, shuunen-invest, stuff-finder, jozzo, flood-it, recettes-shuunen, pokemon-gba-hack-comparison). Seul le site `humacode` a un domaine personnalisé (`romain.cloud`). Le compte contient aussi d'autres sites anciens ou hors périmètre (vet-web-app, c-est-donne, finga, musiblox, etc.).

**Risque à traiter : les données locales.** Une app offline-first stocke ses données (IndexedDB, localStorage) sur son origine actuelle (`<nom>.netlify.app`). Si l'adresse change, les données déjà présentes sur les appareils ne suivent pas automatiquement. À tester, avec un plan de migration des données si besoin (par exemple garder l'ancienne adresse active le temps d'un export et d'un import).

### D7. Ce qui est lib ou outil (décidée)

**Décision (Romain, 2026-12-12).** Les projets qui ne sont pas des apps web (libs, outils, comparatifs, userscripts…) sont **listés dans le portfolio**, avec des captures d'écran, des explications et un lien vers leur dépôt GitHub d'origine. Leur code source n'est pas hébergé dans folio : shuutils et repo-checker, publiés avec leurs propres releases, restent dans leurs dépôts. Le classement exact de chaque projet hors app web (liste dans « Hors périmètre ») reste à faire quand on remplira le portfolio.

### Portfolio (décidé le 2026-12-12)

**Contenu :**

- Parcours professionnel, études, projets personnels.
- **Deux langues : anglais et français.**
- **Chaque projet personnel** (app web migrée ou non) porte **un lien vers son dépôt GitHub d'origine, et uniquement celui-là.** Pas de lien vers le dépôt GitHub de folio.
- **CV** : une page HTML par langue (français, anglais). Un bouton « Download PDF » y donne la version PDF.
- **Page de contact (décidée le 2026-12-12) : des liens seulement** (courriel, LinkedIn, GitHub personnel), pas de formulaire. Les coordonnées exactes à afficher restent à fournir par Romain ; l'adresse courriel exposée en clair attire les robots de collecte, une protection simple est à prévoir.

**URL (décidées le 2026-12-12) :** préfixe pour les deux langues, `/en/...` et `/fr/...` (par exemple `/fr/cv` et `/en/cv`). **Racine `/` (décidée le 2026-12-12) :** redirection selon la langue du navigateur (français ou anglais), avec repli sur l'anglais pour toute autre langue. Sur un site statique Netlify, cela se fait par une règle de redirection basée sur la langue : non testé dans ce projet.

**CV (décidé le 2026-12-12) : fichiers versionnés dans `public/`, liens directs, aucune copie au build.**

- Le HTML et le PDF de chaque langue vont dans `public/fr/cv/` et `public/en/cv/` : le HTML en `index.html`, le PDF à côté, avec des noms courts (les noms actuels de `data/` contiennent espaces et accents). Les adresses `/fr/cv` et `/en/cv` fonctionnent telles quelles, sans page Astro. « Voir le CV » est un lien vers ce HTML, et le bouton « Download PDF » un lien vers le PDF voisin.
- Les logos des entreprises sont à un seul endroit, partagé (par exemple `/cv-assets/icons/...`) : le thème `blue-buzz` doit les référencer par un chemin absolu au lieu du chemin relatif `icons/...` actuel.
- Le HTML du CV est autonome : un lien de retour vers le portfolio est à ajouter dans le thème.
- Points à vérifier à la mise en œuvre : les JSON renvoient aux logos de `data/icons/` par leur champ `image`, que le validateur et le rendu utilisent (déplacer les logos demande de les adapter) ; le HTML versionné peut devenir périmé si le JSON change sans rendu (contrôle dans `pnpm check` à étudier, le PDF n'étant sans doute pas comparable à l'octet près) ; le chemin des photos dans les CV ; comment les HTML et PDF de `data/` ont été produits, le script de rendu écrivant dans `dist/resumes/`.

### D8. Quel socle pour les composants partagés ? (décidée)

**Décision (Romain, 2026-12-12) : shadcn/ui sur Base UI (option H) pour `packages/ui`.** Après exploration de neuf bibliothèques, des critères éliminatoires (aucun conflit avec Tailwind, comportements fournis, composants stylés par défaut) et des critères pondérés, Romain retient shadcn sur Base UI. Pour mémoire, au dernier calcul (sur 81) : A Radix 71, H Base UI 67, D Mantine 64, E HeroUI 60. H n'est pas le premier du classement, c'est un choix de Romain, qui juge l'exploration suffisante. Points à garder en tête pour la mise en œuvre (mesurés ou observés pendant les spikes) : poids ajouté environ 56 Ko gzip pour six composants ; Base UI est en v1 depuis décembre 2025 ; les règles de thème sur `data-slot` ne se portent pas tel quel depuis Radix (l'onglet actif est `data-active` chez Base UI et non `data-state='active'`) ; les règles de thème cassent sans message si un nom change, donc un test visuel de la page de démonstration est à prévoir ; l'initialisation interactive de la CLI shadcn bloque sans terminal, les dépendances `class-variance-authority` et `lucide-react` et l'utilitaire `cn` sont à poser à la main.

**Règle d'import, décidée par Romain le 2026-12-12 et à faire respecter.** Les apps importent leurs composants uniquement depuis `packages/ui`, qui expose des composants wrappés et partagés. Interdit dans une app : importer depuis shadcn, Radix, Base UI ou toute autre bibliothèque de composants. Seule exception : un composant utilisé par une seule app (le composant Y de l'app X) peut vivre dans cette app et n'est pas partagé. Cela rend le choix de bibliothèque réversible, car un changement ne touche que `packages/ui`. Le moyen de faire respecter la règle n'est pas encore choisi : pistes à étudier, une règle de lint d'interdiction d'imports dans la configuration du lint (à vérifier dans l'outil du projet), ou un contrôle des dépendances déclarées par app (les apps ne déclarent pas `@base-ui/react` ni `radix-ui`). Seuil de partage, décidé par Romain le 2026-12-12 : dès qu'un composant est utilisé par une deuxième app, il doit être déplacé dans le dossier commun des composants (`packages/ui`). Non précisé : qui fait le déplacement et comment la règle est vérifiée.

Besoin : un comportement commun, avec une identité visuelle propre à chaque app (couleurs, arrondis, et plus tard d'autres variables CSS). Tailwind 4 est déjà utilisé par toutes les apps. Besoins exprimés : surtout des composants simples (boutons, champs, cartes, modales, menus, toasts, listes). Les cas complexes se traiteront à part, au besoin.

**Constat sur l'existant** (dépendances et fichiers lus dans chaque app, voir l'inventaire) :

- Quatre apps sur onze suivent déjà le modèle de l'option A. Le `button.tsx` de what-now (cva, `Slot` de radix-ui, variantes, tailles) est un point de départ naturel pour `packages/ui`.
- stuff-finder est l'exception forte : son identité (bordures noires de 2 px, ombres dures décalées `3px 3px 0`, coins à 12 px, bordure en pointillés quand c'est désactivé, léger décalage au survol) est écrite dans un thème MUI (`createTheme`) qui référence les variables Tailwind (`var(--color-black)`). Deux systèmes de style cohabitent (Emotion et Tailwind), avec des `!` et des `!important`.
- Dans stuff-finder, les composants maison ne disparaissent pas avec MUI : `AppButton` enveloppe le `Button` MUI (46 composants `App*`).
- jozzo utilise aussi MUI ; migrer vers l'option A veut dire réécrire ces composants.

**Option A : composants dans le style shadcn/ui.** Un paquet `packages/ui` contient des composants dont le code est copié dans le dépôt et qu'on possède. Ils sont construits sur des primitives sans style (Radix, Base UI ou React Aria) pour l'accessibilité, stylés avec Tailwind, et thémés par des variables CSS (`--primary`, `--radius`, etc.). À vérifier : le support actuel de Tailwind 4 et du mode monorepo dans l'outil en ligne de commande.

**Option B : composants maison, depuis zéro.** Tout est écrit à la main, y compris l'accessibilité et la gestion du clavier.

**Option C : bibliothèque prête à l'emploi** (Material UI, Ant Design, Mantine, HeroUI…), utilisée comme dépendance et thémée par ses propres mécanismes (objet de thème ou jetons).

Pondération et scores (score = somme des poids × points, sur un maximum de 42) :

Après le spike, l'option C est détaillée en quatre bibliothèques réellement implémentées : C Material UI, D Mantine, E HeroUI, F Ant Design.

| Critère                                | Poids | A : style shadcn |  B : maison   |    C : MUI    |  D : Mantine  |  E : HeroUI   | F : Ant Design |
| -------------------------------------- | :---: | :--------------: | :-----------: | :-----------: | :-----------: | :-----------: | :------------: |
| Maintenance continue (mises à jour)    |   3   |        🟠        |      🔴       |      🟢       |      🟢       |      🟢       |       🟢       |
| Système de style unique (Tailwind)     |   3   |        🟢        |      🟢       |      🟠       |      🟢       |      🟢       |       🟠       |
| Liberté d'identité visuelle par app    |   2   |        🟢        |      🟢       |      🟡       |      🟢       |      🟢       |       🟡       |
| Poids et vitesse (PWA offline-first)   |   2   |        🟢        |      🟢       |      🟠       |      🟠       |      🔴       |       🔴       |
| Accessibilité prête à l'emploi         |   2   |        🟢        |      🔴       |      🟢       |      🟢       |      🟢       |       🟢       |
| Risque de rupture aux montées majeures |   1   |        🟡        |      🟢       |      🟠       |      🟠       |      🔴       |       🟠       |
| Effort de test (couverture 100 %)      |   1   |        🟡        |      🟡       |      🟢       |      🟢       |      🟢       |       🟢       |
| Contrôle total du code                 |   0   |        🟢        |      🟢       |      🟠       |      🟠       |      🟠       |       🟠       |
| Effort initial                         |   0   |        🟡        |      🔴       |      🟢       |      🟢       |      🟢       |       🟢       |
| **Score (sur 42)**                     |       |  **34 (81 %)**   | **26 (62 %)** | **28 (67 %)** | **36 (86 %)** | **33 (79 %)** | **26 (62 %)**  |

Barème du poids (total ajouté à une base React, JS et CSS gzip) : 🟢 sous 35 Ko, 🟡 de 35 à 50, 🟠 de 50 à 75, 🔴 au-delà. Mesures : A 27 Ko, C 53, D 73, F 81, E 91.

Notes sur D, E et F (mes estimations, à corriger après relecture du code) :

- **D : Mantine (36, après le test D2 du 2026-12-11).** Première version (33) : styles écrits en CSS modules, donc deux systèmes de style (Tailwind pour la mise en page, CSS modules pour Mantine), noté 🟡 sur Tailwind. Variante D2 (`d-mantine-tailwind/`) : les styles de Mantine sont des classes Tailwind passées par `classNames` dans le thème, sans CSS modules (19 lignes dans `theme.ts`). Vérifié dans Chrome : les deux thèmes, le bouton désactivé en pointillés, la modale (focus, Échap), et une classe `rounded-none` passée par une app l'emporte sur celle du thème (0 px). Tailwind passe donc à 🟢 et le score de 33 à 36. Réserves : la feuille de Mantine (41 Ko gzip) est toujours livrée, l'ordre des couches CSS (`layers.css`) reste à régler dans chaque app, et Mantine ne fusionne pas les classes comme `tailwind-merge` : que la classe de l'app l'emporte sur celle du thème tient à l'ordre généré par Tailwind, pas à une garantie (non testé sur d'autres propriétés). Le CSS de 41 Ko n'est pas découpé.
- **E : HeroUI (33).** La meilleure avec Tailwind (🟢, elle l'utilise nativement) mais la plus lourde (91 Ko). Montées majeures 🔴 : la version 3 est une réécriture de la 2, ce qui laisse craindre d'autres ruptures. Identité 🟡 : il faut connaître ses variables internes (le texte des boutons secondaires est resté brun-rouge).
- **F : Ant Design (26).** Même profil que MUI (CSS-in-JS à l'exécution), en plus lourd. Identité 🟡 : deux écarts non corrigés.
- **Sensibilité.** Un seul point d'écart entre A et D. Si D passait à 🟠 sur Tailwind, il descendrait à 31. Si A passait à 🟡 sur la maintenance, il monterait à 37. Le classement A > D > E > C > B ≈ F ne dépend donc pas d'un seul critère, sauf pour A contre D.

Notes :

- **C et Tailwind.** Material UI et Ant Design utilisent leur propre moteur de style, qui cohabite mal avec Tailwind. Certaines bibliothèques récentes s'appuient sur Tailwind : à regarder au cas par cas.
- **C et identité.** Les thèmes permettent de changer couleurs et arrondis, mais leur langage visuel reste très marqué. Une identité forte demande un bloc de surcharge par composant utilisé, à refaire pour chaque app.
- **C et montées majeures.** Une version majeure de MUI toucherait toutes les apps à la fois via le catalogue.
- **A : coût réel.** Les correctifs des primitives se reportent à la main, et `packages/ui` est à construire. Les widgets complexes passent par des bibliothèques sans style (`@tanstack/react-table` dans invest, `@dnd-kit` dans goals).
- **Test.** Dans stuff-finder, les fichiers `.tsx` sont exclus du seuil de couverture à 100 %. À décider pour `packages/ui` : appliquer le même seuil ou l'exclure.
- **Sensibilité (réglée par le spike du 2026-12-11).** Si les notes de C sur Tailwind (poids 3) et sur le poids des apps (poids 2) étaient passées de 🟠 à 🟡, C aurait gagné 5 points (33, 79 %). Le spike les a confirmées à 🟠 : les scores restent A 34 (81 %), C 28 (67 %), B 26 (62 %).
- À vérifier : le mode `cssVariables: true` de MUI avec Tailwind 4, et le poids réel de MUI + Emotion (chunk `theme.utils` de stuff-finder : 144 Ko, probablement MUI, non confirmé).

**Comparaison détaillée des approches (2026-12-11).** Les lignes « mesuré » viennent des builds du spike, les lignes « vérifié » de Chrome (vrai clic, deux thèmes, bouton désactivé, modale), les lignes « paquet » d'un listing des paquets installés. Le reste est mon estimation, signalée comme telle.

| Critère                                                                  | A : Radix                                  | G : Headless UI                                        | H : Base UI                                | C : MUI                            | D : Mantine                                                                                 | E : HeroUI                                             | F : Ant Design                                               |
| ------------------------------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------ | ------------------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------ |
| **ÉLIMINATOIRE** : aucun conflit avec Tailwind                           | ✅ Oui                                     | ✅ Oui                                                 | ✅ Oui                                     | ❌ **Éliminée** (conflit confirmé) | ✅ Oui, testé (une classe Tailwind gagne), avec l'ordre des couches CSS à régler            | ✅ Oui, testé (une classe Tailwind gagne)              | ❌ **Éliminée** (conflit confirmé)                           |
| **Mesuré** : JS ajouté (gzip)                                            | 🟢 23,8 Ko                                 | 🟢 28,2 Ko                                             | 🟢 30,6 Ko                                 | 🟠 51,1 Ko                         | 🟢 31,8 Ko                                                                                  | 🟡 47,1 Ko                                             | 🔴 79,4 Ko                                                   |
| **Mesuré** : CSS (gzip)                                                  | 🟢 2,9 Ko                                  | 🟢 2,8 Ko                                              | 🟢 2,8 Ko                                  | 🟢 2,3 Ko                          | 🟠 41 Ko                                                                                    | 🟠 43,6 Ko                                             | 🟢 2,1 Ko                                                    |
| **Mesuré** : total ajouté                                                | 🟢 **27 Ko**                               | 🟢 31 Ko                                               | 🟢 33 Ko                                   | 🟠 53 Ko                           | 🟠 73 Ko                                                                                    | 🔴 91 Ko                                               | 🔴 81 Ko                                                     |
| **Mesuré** : lignes de la couche partagée                                | 🟡 95                                      | 🟡 96                                                  | 🟡 90                                      | 🟢 49                              | 🟡 92                                                                                       | 🟢 52                                                  | 🟡 63                                                        |
| Dépendances directes (hors React, Vite, Tailwind)                        | 🟡 4 (radix-ui, cva, clsx, tailwind-merge) | 🟡 4 (headlessui, cva, clsx, tailwind-merge)           | 🟡 4 (base-ui, cva, clsx, tailwind-merge)  | 🟡 3 (mui, 2 emotion)              | 🟢 2 (core, hooks)                                                                          | 🟡 4 (heroui x2, react-aria x2)                        | 🟢 1 (antd)                                                  |
| Moteur de style                                                          | 🟢 Classes Tailwind + variables            | 🟢 Classes Tailwind + variables                        | 🟢 Classes Tailwind + variables            | 🟠 Emotion, à l'exécution          | 🟢 Classes Tailwind via `classNames`, feuille de Mantine livrée                             | 🟢 Tailwind natif, feuille livrée                      | 🟠 CSS-in-JS d'Ant, à l'exécution                            |
| **Vérifié** : conflit avec Tailwind                                      | 🟢 Aucun                                   | 🟢 Aucun                                               | 🟢 Aucun                                   | 🔴 Oui : Emotion bat les classes   | 🟡 Aucun en bibliothèque seule (testé), mais ordre des couches CSS à régler dans chaque app | 🟢 Aucun                                               | 🔴 Oui : `rounded-none` sans effet (testé, conflit confirmé) |
| **Vérifié** : identité de stuff-finder                                   | 🟢 Complète                                | 🟢 Complète                                            | 🟢 Complète                                | 🟡 Complète après un correctif     | 🟢 Complète (j'ai écrit les styles)                                                         | 🟢 Complète après une variable de plus                 | 🟡 Partielle (2 écarts)                                      |
| **Vérifié** : focus piégé et Échap dans la modale                        | 🟢 Oui                                     | 🟢 Oui                                                 | 🟢 Oui                                     | 🟢 Oui                             | 🟢 Oui                                                                                      | 🟢 Oui                                                 | 🟢 Oui                                                       |
| **Paquet** : composants fournis (dossiers du paquet, approximatif)       | 🟢 ~61 stylés (shadcn), sur ~30 primitives | 🟠 ~17                                                 | 🟢 ~61 stylés (shadcn), sur ~39 primitives | 🟢 ~135                            | 🟢 ~128                                                                                     | 🟢 ~86                                                 | 🟢 ~73                                                       |
| **Paquet** : déjà stylés, prêts à l'emploi                               | 🟢 Oui, via shadcn (~61, style neutre)     | 🟠 Non, tout est à styler                              | 🟢 Oui, via shadcn (~61, style neutre)     | 🟢 Oui                             | 🟢 Oui                                                                                      | 🟢 Oui                                                 | 🟢 Oui                                                       |
| **Paquet** : toast                                                       | 🟢 Oui                                     | 🟠 Non, à compléter                                    | 🟢 Oui                                     | 🟢 Oui (Snackbar)                  | 🟡 Paquet séparé (`@mantine/notifications`)                                                 | 🟢 Oui                                                 | 🟢 Oui                                                       |
| **Paquet** : infobulle, menu, liste déroulante, onglets                  | 🟢 Oui                                     | 🟢 Oui                                                 | 🟢 Oui                                     | 🟢 Oui                             | 🟢 Oui                                                                                      | 🟢 Oui                                                 | 🟢 Oui                                                       |
| Code des composants dans ton dépôt                                       | 🟢 Oui                                     | 🟢 Oui                                                 | 🟢 Oui                                     | 🟡 Non (dépendance)                | 🟡 Non (dépendance)                                                                         | 🟡 Non (dépendance)                                    | 🟡 Non (dépendance)                                          |
| Effet d'une version majeure (estimation)                                 | 🟢 Par composant                           | 🟢 Par composant                                       | 🟢 Par composant                           | 🟠 Toutes les apps à la fois       | 🟠 Toutes les apps à la fois                                                                | 🔴 Toutes les apps à la fois, v3 = réécriture de la v2 | 🟠 Toutes les apps à la fois                                 |
| Forme de l'API (descriptif, sans note)                                   | `asChild`, déclencheur intégré             | Modale pilotée par un état                             | `render` à la place de `asChild`           | Objet de thème                     | Objet de thème + CSS modules                                                                | Variables CSS + classes                                | Jetons de thème                                              |
| **Discriminant 1** : fréquence des versions majeures (npm)               | 🟢 Aucune en 4 ans                         | 🟢 v2 en 2024                                          | 🟡 v1 depuis déc. 2025                     | —                                  | 🟠 Une par an (2023, 2025, 2026)                                                            | 🔴 Réécriture v2 → v3 en 14 mois                       | —                                                            |
| **Discriminant 2** : qui fait la mise à jour                             | 🟠 Fusion manuelle du code copié (shadcn)  | 🟡 Tes propres composants, mise à jour des dépendances | 🟠 Fusion manuelle du code copié (shadcn)  | —                                  | 🟢 Un numéro dans le catalogue                                                              | 🟢 Un numéro dans le catalogue                         | —                                                            |
| **Discriminant 3** : santé du projet (versions stables sur 12 mois, npm) | 🟢 14                                      | 🔴 1, dernière en avril 2026                           | 🟢 10                                      | —                                  | 🟢 41                                                                                       | 🟢 22                                                  | —                                                            |
| **Discriminant 4** : adoption (téléchargements par semaine, npm)         | 🟢 104 M (Radix) + 19 M (shadcn)           | 🟡 10,5 M                                              | 🟢 34,7 M                                  | —                                  | 🟠 4,3 M                                                                                    | 🟠 1,2 M                                               | —                                                            |
| **Discriminant 5** : profondeur de personnalisation                      | 🟢 Code à toi, tout est modifiable         | 🟢 Tout est à toi                                      | 🟢 Code à toi, tout est modifiable         | —                                  | 🟡 Jetons et `classNames`, hauteur à défaire                                                | 🟡 Variables internes à connaître                      | —                                                            |
| Score pondéré D8 (sur 42, sans les discriminants)                        | 🟢 34                                      | 🟢 34 (notes de A)                                     | 🟢 34 (notes de A)                         | 🟠 28                              | 🟢 36                                                                                       | 🟢 33                                                  | 🟠 26                                                        |
| **Score avec les discriminants (sur 57)**                                | 🟢 **54 (95 %)**                           | 🟡 47 (82 %)                                           | 🟢 52 (91 %)                               | —                                  | 🟠 43 (75 %)                                                                                | 🟠 39 (68 %)                                           | —                                                            |

Légende des emojis : 🟢 bon point, 🟡 moyen, 🟠 point faible, 🔴 point dangereux. Seuils chiffrés : total ajouté 🟢 sous 35 Ko, 🟡 de 35 à 50, 🟠 de 50 à 75, 🔴 au-delà ; JS seul 🟢 sous 35, 🟡 de 35 à 50, 🟠 de 50 à 75, 🔴 au-delà ; CSS 🟢 sous 5 Ko, 🟠 au-delà de 40 ; lignes 🟢 jusqu'à 55, 🟡 au-delà ; score 🟢 dès 33, 🟡 de 70 à 77 %, 🟠 en dessous. Composants fournis : 🟢 dès 70, 🟡 de 30 à 69, 🟠 en dessous ; le décompte compte des dossiers, y compris des sous-parties, donc il est approximatif, et ceux de A, G et H sont des composants sans style, à habiller soi-même. Les autres notes sont mon jugement.

**Correction sur « déjà stylés » (2026-12-11).** J'avais noté 🟠 « tout est à styler » pour A et H, ce qui était faux : A et H, c'est shadcn/ui, qui fournit des composants stylés. La CLI `shadcn` 4.24 liste **61 composants `ui`** (bouton, modale, menu, onglets, champs, calendrier, toasts via `sonner`, etc.), copiés dans `packages/ui` et donc possédés. Elle propose Radix ou Base UI au choix (`--base`), gère Tailwind 4 et le mode monorepo, et se thème par des variables CSS. Le style par défaut est sobre et neutre (gris et noir) : l'identité de chaque app passe par ses variables CSS, et par l'édition du code copié quand elle va plus loin (ombre dure, pointillés, décalage au survol de stuff-finder). Mon spike n'a pas utilisé la CLI : j'ai écrit le bouton et la modale à la main avec les mêmes primitives. Les mesures de poids restent valables (Radix, cva, tailwind-merge) mais s'y ajouteront les dépendances des composants shadcn utilisés (par exemple `lucide-react` et `sonner`). G (Headless UI), I (React Aria) et J (Ark UI) ne sont pas dans la liste de choix de shadcn d'après sa documentation : elles restent sans composants stylés fournis.

**Critères discriminants ajoutés (2026-12-11).** Les scores des options restantes étaient tous entre 33 et 36, car les critères précédents (modale qui marche, identité reproductible, absence de conflit) sont réussis par presque toutes. Romain a retenu cinq critères qui séparent vraiment les approches, avec des données de npm (registre consulté le 2026-12-11) :

| Projet                    | Dernière version | Versions stables sur 12 mois | Versions majeures                                             | Téléchargements par semaine |
| ------------------------- | ---------------- | ---------------------------: | ------------------------------------------------------------- | --------------------------: |
| Radix (primitives de A)   | 7 déc. 2026      |                           14 | v1 depuis juil. 2022, aucune majeure en 4 ans                 |                     104,5 M |
| Base UI (H)               | 9 oct. 2026      |                           10 | v1 depuis déc. 2025                                           |                      34,7 M |
| shadcn (CLI de A et H)    | 4 déc. 2026      |                           66 | v4 depuis mars 2026                                           |                      18,9 M |
| Headless UI (G)           | 7 avr. 2026      |                            1 | v2 depuis mai 2024                                            |                      10,5 M |
| React Aria Components (I) | 2 déc. 2026      |                           13 | v1 depuis déc. 2023                                           |                       9,1 M |
| Ark UI (J)                | 10 déc. 2026     |                           23 | v5 depuis mars 2025 ; 5 majeures entre nov. 2023 et mars 2025 |                       1,6 M |
| Mantine (D)               | 10 déc. 2026     |                           41 | v7 sept. 2023, v8 mai 2025, v9 mars 2026                      |                       4,3 M |
| HeroUI (E)                | 8 déc. 2026      |                           22 | v2 janv. 2025, v3 mars 2026 (réécriture)                      |                       1,2 M |

Les téléchargements de Radix sont gonflés par les paquets qui en dépendent (dont shadcn). Ces données viennent de npm seulement : pas de GitHub (tickets ouverts, mainteneurs). Les anciennes notes de maintenance (A 🟠, toutes les bibliothèques 🟢) étaient des impressions : elles sont à remplacer par ces critères, une fois pondérés. Seuils des emojis : majeures 🟢 aucune ou très rare, 🟡 première majeure récente, 🟠 une par an, 🔴 réécriture ; santé 🟢 dès 10 versions par an, 🔴 moins de 3 ; adoption 🟢 dès 30 M par semaine, 🟡 de 8 à 30 M, 🟠 de 1 à 8 M. Poids donnés par Romain le 2026-12-11 : critère 1 à 2, critère 2 à 1, critère 3 à 2, critère 4 à 2, critère 5 à 2.

**Calcul du score avec les discriminants (sur 57).** Confirmé par Romain le 2026-12-11 : les cinq discriminants remplacent les anciens critères « maintenance continue » (poids 3, noté à l'impression) et « risque de rupture aux montées majeures » (poids 1), qui recoupent les discriminants 1 à 3. Restent les critères Tailwind (3), identité (2), poids (2), accessibilité (2) et test (1) ; les poids 0 sont ignorés. Maximum : (3+2+2+2+1+2+1+2+2+2) × 3 = 57 points.

| Option               | Tailwind (3) | Identité (2) | Poids (2) | Accessibilité (2) | Test (1) | Majeures (2) | Mise à jour (1) | Santé (2) | Adoption (2) | Personnalisation (2) |  Total sur 57 |
| -------------------- | -----------: | -----------: | --------: | ----------------: | -------: | -----------: | --------------: | --------: | -----------: | -------------------: | ------------: |
| A : Radix (shadcn)   |            9 |            6 |         6 |                 6 |        2 |            6 |               1 |         6 |            6 |                    6 | **54 (95 %)** |
| H : Base UI (shadcn) |            9 |            6 |         6 |                 6 |        2 |            4 |               1 |         6 |            6 |                    6 | **52 (91 %)** |
| I : React Aria       |            9 |            6 |         4 |                 6 |        2 |            6 |               2 |         6 |            4 |                    6 | **51 (89 %)** |
| G : Headless UI      |            9 |            6 |         6 |                 6 |        2 |            6 |               2 |         0 |            4 |                    6 | **47 (82 %)** |
| J : Ark UI           |            9 |            6 |         6 |                 6 |        2 |            2 |               2 |         6 |            2 |                    6 | **47 (82 %)** |
| D : Mantine          |            9 |            6 |         2 |                 6 |        3 |            2 |               3 |         6 |            2 |                    4 | **43 (75 %)** |
| E : HeroUI           |            9 |            6 |         0 |                 6 |        3 |            0 |               3 |         6 |            2 |                    4 | **39 (68 %)** |

Les critères Tailwind, identité et accessibilité ne départagent personne (tous les mêmes points) ; l'accessibilité n'a pas été mesurée. Les écarts viennent du poids (A à 6, E à 0), des majeures, de la santé et de l'adoption.

**Score avec composants fournis et toast (sur 66), 2026-12-11.** Romain a donné le poids 2 aux composants fournis et le poids 1 au toast. Points : 🟢 3, 🟡 2, 🟠 1, 🔴 0, multipliés par le poids. Maximum : 57 + 6 + 3 = 66 points.

| Option               | Total précédent (sur 57) | Composants fournis (2) |            Toast (1) |  Total sur 66 |
| -------------------- | -----------------------: | ---------------------: | -------------------: | ------------: |
| A : Radix (shadcn)   |                       54 |             4 (🟡 ~61) |               3 (🟢) | **61 (92 %)** |
| H : Base UI (shadcn) |                       52 |             4 (🟡 ~61) |               3 (🟢) | **59 (89 %)** |
| I : React Aria       |                       51 |             4 (🟡 ~65) |               3 (🟢) | **58 (88 %)** |
| J : Ark UI           |                       47 |             4 (🟡 ~62) |               3 (🟢) | **54 (82 %)** |
| D : Mantine          |                       43 |            6 (🟢 ~128) | 2 (🟡 paquet séparé) | **51 (77 %)** |
| G : Headless UI      |                       47 |             2 (🟠 ~17) |           1 (🟠 non) | **50 (76 %)** |
| E : HeroUI           |                       39 |             6 (🟢 ~86) |               3 (🟢) | **48 (73 %)** |

**Troisième critère éliminatoire : composants stylés par défaut (Romain, 2026-12-11).** Une bibliothèque dont les composants ne sont pas stylés par défaut n'est pas retenue. Sont éliminées G (Headless UI), I (React Aria Components) et J (Ark UI), qui ne fournissent que des comportements sans apparence. Restent A (Radix, via les composants stylés de shadcn), H (Base UI, via shadcn), D (Mantine) et E (HeroUI). Pour A et H, le critère est rempli par les composants que la CLI shadcn copie dans le dépôt (style neutre minimaliste, ~61 composants), pas par les paquets Radix ou Base UI seuls. Classement des options restantes sur 66 : A 61 (92 %), H 59 (89 %), D 51 (77 %), E 48 (73 %).

**Discriminant 6 : facilité à créer un thème (Romain, 2026-12-11), poids 3.** Un thème est un jeu de couleurs, de rayons de bordure, etc., qui change l'affichage de tous les composants. Constats tirés des deux thèmes des spikes (stuff-finder et what-now), changés à l'exécution par `data-theme` sur les quatre options : A et D2 : 9 variables CSS par thème, la bordure, l'ombre dure et les pointillés sont lus par les composants (code copié pour A, `classNames` du thème pour D2) ; E : 15 à 16 variables par thème (rôles de HeroUI), plus environ 15 lignes de règles CSS partagées sur ses classes internes (`.button`, `.modal__dialog`) pour ce que ses variables ne disent pas (bordure, ombre, pointillés) ; D : les couleurs de Mantine demandent normalement une palette de 10 nuances (de mémoire, non testé : j'ai contourné avec mes variables). **Test réel de ce critère (2026-12-11), qui remplace mes estimations.** Trois thèmes (défaut, ocean, forest) appliqués à six composants : bouton (principal, secondaire, contour, désactivé), champ de saisie, interrupteur, onglets, modale et toast. Ocean et forest ne changent que la couleur de marque et le rayon. Pour A, les vrais composants de la CLI shadcn (`shadcn add button input tabs switch dialog sonner`) ; pour D et E, les composants natifs. Styles calculés lus dans Chrome.

| Constat                                                                      | A : Radix (shadcn)                                                                                 | D : Mantine                                                                                                                                                                                                                      | E : HeroUI                                                                                                                   |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Définition d'un thème                                                        | 6 variables CSS (`primary`, `primary-foreground`, `ring`, `accent`, `accent-foreground`, `radius`) | 4 réglages dans `createTheme` (`colors`, `defaultRadius`, `primaryColor`, `primaryShade`) et le paquet `@mantine/colors-generator` pour fabriquer la palette de 10 nuances                                                       | 5 variables CSS (`accent`, `accent-hover`, `accent-foreground`, `focus`, `radius`)                                           |
| La couleur de marque atteint les composants                                  | Oui : bouton principal, interrupteur                                                               | Oui, mais après correction : `generateColors` place la couleur de marque sur la nuance 9 alors que Mantine remplit les boutons avec la nuance 6, donc le bouton était `#388de7` au lieu de `#0b5fa5` ; il faut `primaryShade: 9` | Oui : bouton principal, interrupteur, et le texte du bouton secondaire en suit la teinte                                     |
| Le rayon atteint les composants                                              | Oui, bouton, champ, onglets, modale, toast (2 px, 4 px, 14 px, 16 px selon le thème)               | Oui, les six                                                                                                                                                                                                                     | Oui, les six, mais avec un facteur : un `radius` de 0,25 rem donne 12 px sur le bouton et la modale 12 px, 6 px sur le champ |
| Ce qui reste neutre                                                          | Bouton secondaire, contour, onglets (voulu)                                                        | Rien d'imprévu                                                                                                                                                                                                                   | Rien d'imprévu                                                                                                               |
| Au-delà des couleurs et du rayon (bordures épaisses, ombre dure, pointillés) | Il faut modifier le code copié de chaque composant                                                 | `classNames` par composant dans le thème (testé sur bouton et modale seulement)                                                                                                                                                  | Règles CSS sur les classes internes de chaque composant (testé sur bouton et modale seulement)                               |

Limites : H (Base UI) n'a pas été testé (même mécanisme de variables que A, non vérifié) ; les bordures, ombres et pointillés n'ont été testés que sur le bouton et la modale, pas sur les six composants ; l'installation de A a été faite à la main (l'initialisation interactive de la CLI bloque dans un terminal sans entrée, et sans elle les dépendances `class-variance-authority` et `lucide-react` n'ont pas été ajoutées et l'import de `cn` pointait un paquet nommé `cn`, corrigés à la main). Les emojis du tableau comparatif (A 🟢, H 🟢, D 🟡, E 🟠) datent d'avant ce test et sont à revoir : sur couleurs et rayon, A 🟢, D 🟡, E 🟢. Poids 1 donné avant le test, à reconfirmer car Romain le juge très important : les scores ne sont pas recalculés.

**Test du thème complet de stuff-finder (2026-12-11), poids 3 (essentiel).** Romain veut que tout le thème de stuff-finder (bordure de 2 px, ombre dure, décalage au survol, bouton désactivé en pointillés, rayon de 12 px) se personnalise facilement, sans que ce soit pénible à créer ni à maintenir. Test sur les six composants, avec un second thème (what-now) pour mesurer le coût d'un thème de plus. Vérifié dans Chrome par les styles calculés : les six composants portent la bordure, l'ombre, le rayon et les couleurs de chaque thème pour A, D et E.

| Mesure                                 | A : Radix (shadcn)                                                                                                                                                                                               | D : Mantine                                                                                                                                                                                                                    | E : HeroUI                                                                                                                                                                                                     |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Composants de la bibliothèque modifiés | Aucun : règles sur `data-slot`                                                                                                                                                                                   | Aucun : un `classNames` par composant dans le thème (6 composants enregistrés)                                                                                                                                                 | Aucun : règles sur les classes internes                                                                                                                                                                        |
| Création du premier thème              | 20 lignes de variables, plus 21 lignes de règles partagées                                                                                                                                                       | `makeTheme` de 47 lignes, plus 21 lignes de règles partagées                                                                                                                                                                   | 21 lignes de variables, plus 24 lignes de règles partagées                                                                                                                                                     |
| Un thème de plus (what-now)            | 20 lignes de variables                                                                                                                                                                                           | 1 appel de `makeTheme` avec 8 valeurs                                                                                                                                                                                          | 21 lignes de variables                                                                                                                                                                                         |
| Pièges rencontrés                      | Le toast (`sonner`) injecte son propre CSS après le nôtre : il a fallu préfixer le sélecteur par `[data-sonner-toaster]`. Le rayon est décalé : `radius` de 12 px donne 10 px sur les boutons (rayon moins 2 px) | `generateColors` place la couleur de marque sur une nuance qui change avec la couleur (6, 8 ou 9 selon le cas) : il faut `primaryShade` calculé par `palette.indexOf(marque)`, sinon le bouton n'a pas la couleur de la marque | `--overlay` et `--field-background` à définir en plus de `--surface`, sinon modale et champ restent blancs. Un seul `radius` donne des rayons différents (12 px boutons et modale, 6 px champ et interrupteur) |
| Maintenance                            | Composants copiés intacts, donc la CLI shadcn peut les mettre à jour ; les règles dépendent des noms `data-slot`                                                                                                 | Les règles dépendent des classes `classNames` que nous posons, stables                                                                                                                                                         | Les règles dépendent des classes internes de HeroUI, qui ont changé à la v3                                                                                                                                    |

Limites : H (Base UI) non testé ; le survol n'a pas été vérifié visuellement ; l'effet visuel des onglets de E diffère (l'indicateur occupe tout l'onglet) ; ma lecture de la stabilité des noms de classes et de `data-slot` est un jugement, pas une mesure. Les emojis du tableau comparatif sont à mettre à jour avec ces résultats, mais cela dépend de la lecture de Romain.

**Réduction de la répétition, puis nouvelle mesure (2026-12-12).** À la demande de Romain, les thèmes de A et de E ne contiennent plus que les valeurs de base : couleur de marque, encre, fond, rayon, largeur de bordure, décalage et soulèvement de l'ombre. Un bloc `[data-theme]` écrit une seule fois (17 lignes) en dérive tous les rôles de la bibliothèque. Un thème passe de 20 ou 21 lignes à 9 lignes, et changer l'encre d'une app se fait à un seul endroit au lieu de six. Vérifié dans Chrome : pour E, l'empreinte des styles calculés des six composants est identique avant et après sur stuff-finder (le thème what-now est vérifié valeur par valeur : mêmes bordures, mêmes rayons de 6 et 3 px, ombre nulle) ; pour A, stuff-finder est identique aux valeurs relevées avant (la différence d'une unité de l'empreinte vient de l'opacité du toast, mesurée en cours d'animation avant la refonte) et what-now garde mêmes bordures, rayons et ombre nulle. Un point à noter : l'ombre nulle de what-now s'écrit maintenant `0 0 0 encre` au lieu de `0 0 transparent`, invisible dans les deux cas.

| Mesure après refonte      | A : Radix (shadcn)                            | D : Mantine                                    | E : HeroUI                                    |
| ------------------------- | --------------------------------------------- | ---------------------------------------------- | --------------------------------------------- |
| Un thème de plus          | 9 lignes de variables                         | 1 appel de `makeTheme` (8 valeurs)             | 9 lignes de variables                         |
| Partagé, écrit une fois   | 17 lignes de dérivation + 21 lignes de règles | `makeTheme` de 47 lignes + 21 lignes de règles | 17 lignes de dérivation + 24 lignes de règles |
| Changer l'encre d'une app | 1 valeur                                      | 1 valeur                                       | 1 valeur                                      |

Les trois approches ont maintenant le même coût de création d'un thème (une dizaine de valeurs). Ce qui les sépare reste la maintenance : endroit et visibilité de la casse (voir mes remarques du 2026-12-12 : A et E cassent sans erreur si un `data-slot` ou une classe interne change, D donne une erreur de compilation).

**Simulation d'un renommage dans la bibliothèque (2026-12-12).** Pour chaque approche, j'ai renommé ce que le thème vise, comme le ferait une mise à jour de la bibliothèque, puis lancé `tsc --noEmit`, `vite build` et regardé la page dans Chrome (thème stuff-finder). A : `data-slot="button"` devient `"btn"` dans le composant copié. E : la classe `button` de HeroUI devient `btn` (fichiers de style de `@heroui/styles` modifiés dans une copie des modules). D : la clé `track` du composant `Switch` de Mantine devient `rail` (types, code et CSS de Mantine modifiés dans une copie).

| Résultat       | A : Radix (shadcn)                                                                                                                                     | D : Mantine                                                            | E : HeroUI                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `tsc --noEmit` | Passe, aucun message                                                                                                                                   | Échoue : `src/theme.ts(21,45): 'track' does not exist in type …`       | Passe, aucun message                                                            |
| `vite build`   | Passe                                                                                                                                                  | Passe (ne vérifie pas les types)                                       | Passe                                                                           |
| Ce qu'on voit  | Tous les boutons perdent bordure, ombre et pointillés ; le reste du thème tient. Le bouton « Secondaire » devient invisible (fond identique à la page) | Seul l'interrupteur perd bordure et ombre ; le reste du thème tient    | Tous les boutons perdent bordure, ombre et pointillés ; le reste du thème tient |
| Qui le détecte | Un œil humain, ou un test visuel                                                                                                                       | `pnpm lint:types` (déjà dans `pnpm check`), avec fichier, ligne et nom | Un œil humain, ou un test visuel                                                |

Limites : le message d'erreur ou l'avertissement de la console du navigateur n'a pas été lu ; un seul renommage par approche ; les modifications ont été faites dans des copies de test, restaurées ensuite. Un vrai renommage amont changerait aussi la documentation et les types.

**Notes du critère thème et scores (Romain, 2026-12-12), poids 3 (essentiel).** D 🟢 (la casse se voit au typage), A 🟡 et E 🟡 (silencieux, mais le reste du thème tient). H (Base UI) n'a pas été testé : 🟡 provisoire, par analogie avec A. Calcul : 🟢 vaut 3 points, 🟡 2, multipliés par 3, soit D 9, A 6, H 6, E 6. L'ancien calcul de ce critère (poids 1) est retiré. Maximum : 75 − 3 + 9 = 81.

| Option               | Total précédent (sur 72, sans le thème) |   Thème (poids 3) |  Total sur 81 |
| -------------------- | --------------------------------------: | ----------------: | ------------: |
| A : Radix (shadcn)   |                                      67 |            6 (🟡) | **73 (90 %)** |
| H : Base UI (shadcn) |                                      65 | 6 (🟡, non testé) | **71 (88 %)** |
| D : Mantine          |                                      57 |            9 (🟢) | **66 (81 %)** |
| E : HeroUI           |                                      54 |            6 (🟡) | **60 (74 %)** |

**Poids réel sur six composants (2026-12-12).** Les 27, 33, 73 et 91 Ko mesurés plus haut portaient sur un bouton et une modale, avec mon propre code pour A et H. Mesure refaite avec la même page de six composants (bouton, champ, interrupteur, onglets, modale, toast) pour les quatre options, avec les vrais composants copiés par la CLI shadcn pour A et H. Poids ajouté à une page React seule (66,0 Ko gzip), JS plus CSS, gzip niveau 9 :

| Option               |       JS |     CSS |       Ajouté | Avant (bouton et modale) |
| -------------------- | -------: | ------: | -----------: | -----------------------: |
| A : Radix (shadcn)   | 107,1 Ko |  5,2 Ko |  **46,3 Ko** |                    27 Ko |
| H : Base UI (shadcn) | 116,0 Ko |  5,8 Ko |  **55,8 Ko** |                    33 Ko |
| D : Mantine          | 128,2 Ko | 38,3 Ko | **100,4 Ko** |                    73 Ko |
| E : HeroUI           | 144,4 Ko | 42,0 Ko | **120,4 Ko** |                    91 Ko |

Constats : l'écart de poids avec D et E reste d'un facteur 2 environ (A 46 Ko, D 100 Ko, E 120 Ko) ; le coût de A a augmenté de 19 Ko (dépendances de shadcn : icônes, `sonner`, `next-themes`), celui de D de 27 Ko, celui de E de 29 Ko. Avec les seuils du plan (🟢 moins de 35 Ko, 🟡 de 35 à 50, 🟠 de 50 à 75, 🔴 plus de 75), appliqués tels quels : A 🟡, H 🟠, D 🔴, E 🔴. Ces seuils avaient été fixés pour une page de deux composants : leur application mécanique à six composants est discutable, mais l'ordre ne change pas.

**Scores recalculés avec ces notes (sur 81).** Poids (poids 2) : A 4 (🟡), H 2 (🟠), D 0 (🔴), E 0 (🔴), au lieu de 6, 6, 2 et 0. Totaux : A 71 (88 %), H 67 (83 %), D 64 (79 %), E 60 (74 %). L'écart entre A et D reste de 7 points. Sensibilité : si le poids et l'adoption comptaient pour 0, D passerait devant A de 1 point (identique à avant).

**H testé sur le thème (même date).** H est construit avec les vrais composants shadcn en Base UI. Fonctionne : modale, interrupteur, onglets, toast, et les mêmes variables que A suivent (thème ocean : bouton principal `#0b5fa5`) ; avec les règles de A sur `data-slot`, boutons, champ, interrupteur, modale portent la bordure de 2 px et l'ombre dure. Écart de portabilité (silencieux) : Base UI marque l'onglet actif par `data-active` et non `data-state='active'`, donc la bordure de l'onglet actif disparaît ; les rayons diffèrent aussi (boutons à 12 px, modale à 16 px, contre 10 et 12 px chez A). H reste 🟡 sur le critère thème, désormais testé.
| **Critère animation (Romain, 2026-12-11), poids 2.** Deux valeurs oui/non par option : « animation par défaut » et « animation custom facile ». Constats, vérifiés dans le code des spikes pour D et E, de mémoire pour A et H (le vrai `shadcn add dialog` n'a pas été lancé) : aucune des quatre n'a de ripple (ils viennent de MUI, éliminée) ; A et H ont un fondu avec zoom sur la modale par des classes d'animation Tailwind, sans effet de clic ; D a un fondu avec glissement vers le bas de 200 ms sur la modale (`transitionProps`), sans effet de clic trouvé dans sa feuille ; E a un zoom de 90 % à 100 % en 0,15 s sur la modale, un bouton qui rétrécit à 97 % au clic (0,25 s), et des animations de tiroirs, toasts et squelettes de chargement. Test de l'animation custom fait le 2026-12-11 (ripple sur les boutons, modale avec dépassement, voir le `README.md` des spikes) : A, D et E y arrivent, avec des difficultés différentes. A : classes Tailwind dans le code copié, mais Radix ne joue la sortie que si l'animation de sortie a un autre nom que celle d'entrée (piège rencontré). D : 8 lignes de `transitionProps` dans le thème, la sortie est gérée par Mantine. E : règles CSS sur `.modal__container` avec un sélecteur doublé par `[data-placement]` pour passer devant HeroUI, classe `ripple` à ajouter sur chaque bouton, sortie non vérifiée. Dans les trois cas le ripple a dû écouter `pointerdown` en phase de capture (React Aria arrête la propagation). Poids 2 (utile mais pas décisif). Calcul : la part de « oui » sur les deux valeurs donne 3 points si les deux sont oui, multipliés par 2. Les quatre options ayant deux « oui », chacune gagne 6 points : maximum 72, A 67 (93 %), H 65 (90 %), D 57 (79 %), E 54 (75 %). Le classement ne change pas. |

| Critère animation       | A : Radix (shadcn)                | H : Base UI (shadcn)              | D : Mantine                                           | E : HeroUI                                                   |
| ----------------------- | --------------------------------- | --------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------ |
| Animation par défaut    | Oui (modale, non vérifié)         | Oui (modale, non vérifié)         | Oui (modale, vérifié)                                 | Oui (modale, bouton, tiroirs, toasts, vérifié)               |
| Animation custom facile | Oui, code à toi, classes Tailwind | Oui, code à toi, classes Tailwind | Oui, par `transitionProps` et CSS, formes prédéfinies | Oui, en CSS sur les attributs d'état, keyframes à surcharger |

**Deuxième critère éliminatoire (Romain, 2026-12-11) : la bibliothèque doit apporter des comportements** (focus piégé, clavier, accessibilité). Sans cela, elle ne sert à rien. Conséquence : **DaisyUI 5 est exclue.** Elle ne fournit que des classes CSS (`btn`, `modal`…), donc aucun comportement : pas de piège de focus, pas de gestion du clavier, pas de fermeture par Échap. Il faudrait écrire tout cela soi-même, ce qui est justement le travail que `packages/ui` doit éviter. Elle reste utilisable comme simple couche de style, mais elle ne répond pas au besoin. invest, qui l'utilise déjà, sera migré vers l'option choisie.

**Nouvelles candidates testées après recherche en ligne** (mêmes mesures, même code que A, seules les primitives changent) :

| Critère                                                                  | I : React Aria Components                                       | J : Ark UI                                                |
| ------------------------------------------------------------------------ | --------------------------------------------------------------- | --------------------------------------------------------- |
| **ÉLIMINATOIRE** : aucun conflit avec Tailwind                           | ✅ Oui (classes Tailwind par construction)                      | ✅ Oui (classes Tailwind par construction)                |
| **ÉLIMINATOIRE** : apporte des comportements                             | ✅ Oui                                                          | ✅ Oui                                                    |
| JS ajouté (gzip)                                                         | 🟡 35,8 Ko                                                      | 🟢 31,2 Ko                                                |
| CSS (gzip)                                                               | 🟢 2,8 Ko                                                       | 🟢 2,8 Ko                                                 |
| **Total ajouté**                                                         | 🟡 38,6 Ko                                                      | 🟢 34,0 Ko                                                |
| Lignes de la couche partagée                                             | 🟡 99                                                           | 🟡 96                                                     |
| Identité de stuff-finder                                                 | 🟢 Complète                                                     | 🟢 Complète                                               |
| Modale (focus, Échap)                                                    | 🟢 Oui                                                          | 🟢 Oui (la modale reste masquée dans la page)             |
| Composants fournis (approximatif)                                        | 🟡 ~65                                                          | 🟡 ~62                                                    |
| Déjà stylés                                                              | 🟠 Non                                                          | 🟠 Non                                                    |
| Toast, infobulle, menu, liste, onglets                                   | 🟢 Oui                                                          | 🟢 Oui                                                    |
| Particularité de l'API                                                   | `isDisabled` et `onPress` à la place de `disabled` et `onClick` | Pas de composant bouton : `<button>` natif                |
| **Discriminant 1** : fréquence des versions majeures (npm)               | 🟢 v1 depuis déc. 2023                                          | 🟠 5 majeures entre nov. 2023 et mars 2025, aucune depuis |
| **Discriminant 2** : qui fait la mise à jour                             | 🟡 Tes propres composants, mise à jour des dépendances          | 🟡 Tes propres composants, mise à jour des dépendances    |
| **Discriminant 3** : santé du projet (versions stables sur 12 mois, npm) | 🟢 13                                                           | 🟢 23                                                     |
| **Discriminant 4** : adoption (téléchargements par semaine, npm)         | 🟡 9,1 M                                                        | 🟠 1,6 M                                                  |
| **Discriminant 5** : profondeur de personnalisation                      | 🟢 Tout est à toi                                               | 🟢 Tout est à toi                                         |
| Score pondéré D8 (sur 42, sans les discriminants)                        | 🟢 34 (notes de A)                                              | 🟢 34 (notes de A)                                        |
| **Score avec les discriminants (sur 57)**                                | 🟢 51 (89 %)                                                    | 🟡 47 (82 %)                                              |

Nouveau comptage des seuils : poids total 🟢 sous 35 Ko, 🟡 de 35 à 50.

Non mesuré pour aucune option : l'accessibilité au lecteur d'écran, le coût d'exécution (CPU), la maintenance dans le temps et l'état au survol. B (maison) n'a pas été implémentée : 26 sur 42, sans mesures.

**Résultat du spike D8 (2026-12-11) : A confirmé (premier spike, remplacé par la décision H du 2026-12-12).**

Méthode : deux mini-apps Vite hors du dépôt (React 19.3.1, Vite 8.4.2, Tailwind 4.3.5 dans les deux, Material UI 9.6 pour C, `radix-ui` 1.8, `class-variance-authority` et `tailwind-merge` pour A). Même bouton (défaut, principal, désactivé) et même modale, avec le thème de stuff-finder puis un thème à la what-now. C est écrit dans son meilleur cas : une seule fonction `makeTheme` partagée, appelée avec les jetons de chaque app. Vérifié dans Chrome (rendu, focus, Échap, styles calculés).

| Mesure                                                  | A : style shadcn                        | C : Material UI                                                                                                                                                       |
| ------------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JS ajouté à une base React seule (219 Ko, 67,7 Ko gzip) | +75 Ko brut, **+23,8 Ko gzip**          | +156 Ko brut, **+51,1 Ko gzip** (environ 2,1 fois plus)                                                                                                               |
| CSS gzip                                                | 2,9 Ko                                  | 2,3 Ko                                                                                                                                                                |
| Lignes de code (bouton, modale, thèmes)                 | 95 (bouton 26, modale 31, jetons 38)    | 49 (`theme.ts` 48 + 1 ligne de CSS)                                                                                                                                   |
| Identité de stuff-finder reproduite                     | Oui, du premier coup                    | Oui, après correction du bouton désactivé                                                                                                                             |
| Bouton désactivé (pointillés, couleur, opacité)         | `disabled:border-dashed` suffit         | Les styles par défaut de MUI l'emportaient : bordure de 0,67 px grise, texte gris. Il a fallu surcharger 3 propriétés de plus (`borderColor`, `borderWidth`, `color`) |
| Modale : focus piégé, Échap la ferme                    | Oui                                     | Oui (`aria-modal` posé en plus)                                                                                                                                       |
| Typographie de la modale                                | Celle de l'app, titre en gras (classes) | Typographie MUI par défaut (titre non gras), à thémer aussi                                                                                                           |

À retenir :

- **Tailwind (poids 3).** Le conflit est confirmé : les styles d'Emotion (CSS non rangé en couche) battent les classes Tailwind, qui sont rangées en couche. C'est la cause des `!` dans stuff-finder.
- **Poids (poids 2).** Pour seulement un bouton et une modale, C coûte environ le double de JS compressé. L'écart se creuserait avec plus de composants, mais ce n'est pas mesuré.
- **Là où C est meilleur.** Moins de code à écrire au départ (49 lignes contre 95) et aucun composant à construire : cohérent avec les poids que tu as donnés (effort initial 0, maintenance 3). Il n'a pas été mesuré sur la maintenance dans le temps.
- **`cssVariables: true` de MUI** fonctionne : `--mui-palette-primary-main` est bien exposé sur `:root`. Non testé : l'utiliser depuis des classes Tailwind.
- **Option D ajoutée à la demande de Romain : Mantine 9.9**. Même bouton et même modale, thémés par les mêmes variables CSS que A. JS ajouté : +31,8 Ko gzip (A +23,8, C +51,1). CSS : **41 Ko gzip** (toute la feuille de Mantine), contre 2,3 à 2,9 Ko pour A et C, soit environ 73 Ko au total contre 27 (A) et 53 (C). Pas de conflit avec Tailwind une fois l'ordre des couches CSS fixé (`layers.css`, 2 lignes), mais ce réglage est à connaître. 92 lignes de couche partagée.
- **Option E ajoutée à la demande de Romain : HeroUI 3.2**. Conçue pour Tailwind 4, sans CSS-in-JS. Thème par redéfinition de ses variables CSS, plus quelques règles sur ses classes. JS ajouté : +47,1 Ko gzip, CSS : 43,6 Ko gzip, soit environ **91 Ko au total** (A 27, C 53, D 73). 52 lignes de couche partagée. Pas de conflit avec Tailwind (elle l'utilise). Un détail d'identité à régler : la couleur du texte des boutons secondaires suit une variable de plus (`--accent-soft-foreground`).
- **Option F ajoutée à la demande de Romain : Ant Design 6.7**. CSS-in-JS à l'exécution comme MUI, thème par jetons. JS ajouté : **+79,4 Ko gzip**, le plus lourd des cinq ; CSS 2,1 Ko ; environ 81 Ko au total. 63 lignes de couche partagée. Deux écarts d'identité non corrigés (bordure du bouton principal, ombre de la modale).
- **Variante G de A : Headless UI 2.2**, demandée par Romain. Même thème et mêmes classes que A, seules les primitives changent (Headless UI au lieu de Radix). JS ajouté : +28,2 Ko gzip (A : +23,8), CSS 2,8 Ko, soit environ 31 Ko au total ; 96 lignes. Elle reste une option A (composants possédés, style shadcn) : le choix des primitives se fait à l'intérieur de A, composant par composant, sans changer les apps. Je n'ai pas ajouté de colonne : les notes sont celles de A, avec la même réserve sur la maintenance. Correction après vérification des paquets : Headless UI a des infobulles, des menus, des listes et des onglets ; il lui manque seulement les toasts (à compléter avec une autre bibliothèque).
- **Variante H de A : Base UI 1.9**, demandée par Romain. Même principe que G : mêmes styles que A, primitives de Base UI. JS ajouté : +30,6 Ko gzip (A : +23,8, G : +28,2), CSS 2,8 Ko, soit environ 33 Ko au total ; 90 lignes. Contrairement à Headless UI, Base UI a des toasts et des infobulles, ce qui couvre mieux les besoins listés. À noter : la forme de l'API change (`render` à la place de `asChild`, état désactivé par `data-disabled`), donc le `button.tsx` de what-now ne se recopie pas tel quel. Même statut que G : une façon de construire A, notes de A inchangées.
- Les sources des spikes (dossier `docs/spikes/`, jamais commité) ont été supprimées le 2026-12-12 : seuls les résultats écrits dans ce plan subsistent. Les spikes sont refaisables à partir des méthodes décrites ici.
- Deux critères de la première version du tableau (la classe Tailwind `rounded-none` et la couleur `oklch`) ont été retirés à la demande de Romain : ils ne comptent pas pour lui. Le second n'avait de toute façon pas pu être vérifié.

## Architecture cible (décidée)

Objectifs exprimés :

- Partager les mêmes outils de base : Vite, lint, tests vitest, e2e Playwright.
- Partager des composants (par exemple un `Button`).
- Un seul framework : **React partout**. Les apps Preact (flood-it, jozzo) et Vue (ging) sont à réécrire, en dernière vague.
- Chaque projet n'apporte que son métier et un thème : le même composant garde le même comportement, mais prend l'apparence propre à chaque app.

Décisions :

- Chaque app **garde son Vite**, et vit dans le monorepo sous `apps/<nom>`.
- `packages/config` : presets partagés (Vite, vitest avec seuil de couverture, Playwright, règles de lint), étendus par chaque app en quelques lignes.
- `packages/ui` : composants fonctionnels partagés (comportement, accessibilité), sans aucune couleur en dur.
- **Thème par app** via des jetons de design : le composant utilise des rôles (`bg-primary`, `rounded-control`), et chaque app définit leurs valeurs dans son propre `theme.css`. Tailwind 4 (`@theme`) expose déjà ces jetons en variables CSS.
- Astro reste le site du portfolio uniquement.

**Thème (tranché le 2026-12-12) :** le thème de base de `packages/ui` expose les couleurs, le rayon, la largeur de bordure et le décalage d'ombre, avec des valeurs par défaut neutres. Chaque app hérite de la base et n'écrase que ce qui change. Les variables supplémentaires s'ajoutent à la base au fil des besoins. Cela préserve l'identité de stuff-finder.

## Poids donnés par Romain (registre)

Échelle : 3 = essentiel, 2 = utile mais pas décisif, 1 = peu important, 0 = je m'en fiche.

| Critère                                               |    Poids     | Remarque                                                                     |
| ----------------------------------------------------- | :----------: | ---------------------------------------------------------------------------- |
| PWA installable et offline-first (D4)                 |      3       | Exigence posée                                                               |
| Maintenance continue des composants (D8)              |      3       |                                                                              |
| Système de style unique, Tailwind (D8)                |      3       | Corrigé : noté 1 par erreur, la réponse était 3                              |
| Liberté d'identité visuelle par app (D8)              |      2       |                                                                              |
| Poids et vitesse des apps (D8)                        |      2       |                                                                              |
| Accessibilité prête à l'emploi (D8)                   |      2       |                                                                              |
| Convergence vers une base commune                     |      2       | Remplacée par l'objectif « React partout »                                   |
| Risque de rupture aux montées majeures (D8)           |      1       | Ancien critère, à remplacer par le discriminant 1 ci-dessous                 |
| Discriminant 2 : qui fait la mise à jour (D8)         |      1       | Peu important, 2026-12-11. Fusion manuelle du code shadcn                    |
| Discriminant 1 : fréquence des versions majeures (D8) |      2       | Utile mais pas décisif, 2026-12-11. Données npm                              |
| Discriminant 3 : santé du projet (D8)                 |      2       | Utile mais pas décisif, 2026-12-11. Versions sur 12 mois                     |
| Discriminant 4 : adoption (D8)                        |      2       | Utile mais pas décisif, 2026-12-11. Téléchargements npm                      |
| Discriminant 5 : profondeur de personnalisation (D8)  |      2       | Utile mais pas décisif, 2026-12-11. Jetons ou code à soi                     |
| Composants fournis (D8)                               |      2       | Utile mais pas décisif, 2026-12-11. Seuils 🟢 ≥70, 🟡 30–69, 🟠 <30          |
| Toast (D8)                                            |      1       | Peu important, 2026-12-11                                                    |
| Animation (D8)                                        |      2       | Utile mais pas décisif, 2026-12-11. Deux valeurs oui/non                     |
| Discriminant 6 : facilité à créer un thème (D8)       |      3       | Essentiel, 2026-12-11 (était 1)                                              |
| Effort de test des composants partagés (D8)           |      1       |                                                                              |
| Fidélité du comportement (liens profonds, retour)     |      1       | Corrigé : noté 3 par erreur, la réponse était 1                              |
| Aucun conflit avec Tailwind (D8)                      | Éliminatoire | Décidé le 2026-12-11 : élimine C (MUI) et F (Ant Design)                     |
| Composants stylés par défaut (D8)                     | Éliminatoire | Décidé le 2026-12-11 : élimine G (Headless UI), I (React Aria) et J (Ark UI) |
| Contrôle total du code (D8)                           |      0       |                                                                              |
| Effort initial du socle (D8)                          |      0       |                                                                              |
| Effort de migration de chaque app                     |      0       |                                                                              |
| Navigation et cadre folio autour des apps             |      0       |                                                                              |
| Couplage du build avec le site                        |      0       |                                                                              |

## Risques et performances

- **Dev.** Le serveur de dev de Vite compile à la demande. Avec un Vite par app, le dev quotidien se fait sur une app seule.
- **Build.** Chaque app se construit à part, un déploiement par site. Les temps de build et les limites du plan Netlify Starter sont **non mesurés**.
- **Lint et format.** oxlint et oxfmt passent à l'échelle, peu de risque.
- **Tests unitaires.** Vitest gère plusieurs projets dans un workspace.
- **Tests e2e.** Playwright demande un serveur, un par app. Avec les sous-domaines, les e2e visent l'app seule, sans chemin de base différent.
- **CI.** Turbo met en cache par paquet, et `--filter=...[origin/master]` permet de n'exécuter que les apps touchées.
- **Conflits de versions.** Le catalogue impose une version par dépendance : une montée majeure (React, MUI, Tailwind) touche toutes les apps à la fois. Aujourd'hui les apps mélangent `~` et `^`.
- **Règles du projet** : 100 % de couverture imposé par vitest. Les apps migrées devront soit l'atteindre, soit avoir un seuil par paquet, à décider.

## Spike Netlify : sous-domaines en conditions réelles (fait, 2026-12-10)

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
- un déploiement unique depuis le monorepo avec un répertoire de base (`base`) par site ;
- les limites du plan Starter (nombre de sites, minutes de build) ;
- la migration des données locales quand l'adresse d'une app change (voir D6).

### Nettoyage (fait le 2026-12-11)

Les ressources de test ont été supprimées via l'interface Netlify (aucun outil de la session ne supprime un site Netlify, la suppression s'est faite en pilotant Chrome) :

- Les 4 sites Netlify de test (équipe `shuunen`) : `folio-spike-app-a`, `folio-spike-app-b`, `folio-spike-app-c`, `folio-spike-portfolio`. Vérifié : plus aucun projet `folio-spike*` dans le compte, et les adresses `*.netlify.app` répondent 404.
- Les 4 enregistrements DNS `test`, `test-a`, `test-b`, `test-c` ont disparu de la zone `romain.cloud` avec les sites (aucune suppression manuelle n'a été nécessaire). La zone est revenue à son état d'origine : `couchdb`, `nomad`, `omv`, la racine et `www`. Les 4 sous-domaines ne résolvent plus.
- La racine `romain.cloud` et le site `humacode` n'ont pas été touchés, la racine répond toujours 200.
- Les sources des mini-apps étaient dans le dossier temporaire de la session de Claude Code (non durable) : elles se recréent en quelques lignes si un nouveau test est nécessaire.

## Environnement

- Node v26.15.0 est installé dans `C:\Program Files\nodejs` et déjà dans le PATH machine. Les outils `pnpm` et `bun` viennent de `C:\ProgramData\chocolatey\bin`.
- La session de Claude Code de la session 1 avait un PATH périmé (anciens dossiers `nvm` et `~\.npm-global\bin`, pas de `nodejs`). **Relancer Claude Code depuis un terminal récent** pour que `node`, `pnpm` et `bun` soient disponibles directement.
- Optionnel : `~/.profile`, ligne 13, ajoute `~/.npm-global/bin` au PATH de Git Bash. Ce dossier n'existe plus, c'est inoffensif mais inutile.
- Ce document est formaté avec `oxfmt` (`pnpm exec oxfmt docs/plan.md`, vérifié). `pnpm check` n'a pas été lancé sur le dépôt, seul `docs/plan.md` a changé. L'extension markdownlint de l'éditeur signale des avertissements MD060 sur l'alignement des tableaux avec emojis : ils viennent de la largeur des emojis, `oxfmt` fait foi.

## Inventaire des composants génériques (2026-12-12)

Décision de Romain (2026-12-12) : **migration hybride, une app à la fois, en commençant par regex-converter.** Les composants génériques vont dans `packages/ui`, les composants spécifiques à une seule app restent dans l'app. Seuil de partage : un composant utilisé par une deuxième app est déplacé dans `packages/ui`. Cet inventaire sert à savoir, avant la première migration, quoi partager.

Méthode : liste des fichiers de composants des 11 apps (`src/**/*.tsx` et `*.vue`, hors tests), puis lecture complète d'une dizaine de fichiers représentatifs (offline-warning, icon-owl, progress, paragraph, export-actions…) et comparaison des noms, des tailles et des dépendances pour le reste. **Les autres n'ont pas été lus en entier** : leur classement est une estimation à confirmer à la migration.

### Composants génériques (présents dans au moins deux apps)

| Composant                            | Où il existe aujourd'hui                                                                                                                                              | Remarque                                                                                                                            | Migration                                                                    |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Button                               | what-now, recipes, regex-converter, image-compare, logo-tester (cva, 29 à 42 lignes), stuff-finder (`AppButton` sur MUI), goals (`add-button`, `remove-button`), ging | Le plus répété : 8 apps. Le `button.tsx` de what-now est le point de départ prévu                                                   | Avec regex-converter                                                         |
| IconOwl                              | recipes, regex-converter, logo-tester                                                                                                                                 | Même SVG de 8 à 10 lignes copié trois fois                                                                                          | Avec regex-converter                                                         |
| Input, Textarea, Switch              | regex-converter ; équivalents dans stuff-finder (`app-form-field-*`), invest (`form/*`), what-now (`text-setting`, `night-setting`)                                   | Les champs de formulaire existent sous trois formes                                                                                 | Avec regex-converter pour les trois premiers, champs de formulaire plus tard |
| Card                                 | regex-converter (8 lignes), stuff-finder (`app-card`, `app-page-card`)                                                                                                |                                                                                                                                     | Avec regex-converter                                                         |
| Offline warning                      | stuff-finder, invest, what-now                                                                                                                                        | Même `role="status"` et même idée, seul le texte (traduit dans invest) et la couleur changent ; what-now y ajoute l'état de synchro | Une 2e app                                                                   |
| Modale (coque, en-tête, actions)     | what-now (`ui/modal`), invest (4 modales, `modal-header`, `modal-actions`), goals (`settings-modal`), ging (`add-step-modal`, `delete-*-modal`)                       | Seul le cadre est générique, le contenu reste à l'app                                                                               | Une 2e app                                                                   |
| Toast                                | what-now (`ui/toast`, `toast-viewport`), goals (`toast`), ging (`app-toast`)                                                                                          | stuff-finder : non vérifié                                                                                                          | Une 2e app                                                                   |
| Titre et paragraphe                  | logo-tester (`title`, `paragraph` avec variantes), image-compare (`title`, `paragraph`), stuff-finder (`app-page-title`, `app-page-subtitle`)                         | La version de logo-tester est la plus complète                                                                                      | Une 2e app                                                                   |
| Barre de progression                 | goals (`progress-bar`, accessible), invest (`view/progress-bar`)                                                                                                      | La `progress` de what-now est invisible (webhook), ce n'est pas un composant d'interface                                            | Une 2e app                                                                   |
| Boutons d'import et d'export         | what-now (57 lignes), invest (186), goals (`import-actions` 41, `export-actions` 32)                                                                                  | Trois logiques voisines, à comparer avant de fusionner                                                                              | Une 2e app, à étudier                                                        |
| Infobulle et popover                 | logo-tester (`tooltip`), what-now (`popover`), invest (`similarity-popover`)                                                                                          |                                                                                                                                     | Une 2e app                                                                   |
| Menu flottant                        | what-now (`floating-menu`), stuff-finder (`app-floating-dock`, `app-speed-dial`)                                                                                      | À comparer                                                                                                                          | Une 2e app, à étudier                                                        |
| Page de démonstration (kitchen sink) | stuff-finder, what-now                                                                                                                                                | Deviendra la page de démonstration de `packages/ui`, utile pour le test visuel de la casse silencieuse du thème                     | Avec regex-converter ou juste après                                          |
| Icônes                               | lucide-react (6 apps), stuff-finder en `@mui/icons-material`, goals avec ses propres SVG (plus, corbeille, crayon, engrenage, poignée, fermer)                        | Règle à décider : lucide-react exposé par `packages/ui`                                                                             | Au fil des migrations                                                        |

### Candidats à vérifier (présents dans plusieurs apps, mais liés à la mise en page de chaque app)

- **En-tête, barre de navigation, pied de page** : stuff-finder `app-header`, invest `navbar` et `page-header`, logo-tester `footer`, ging `app-navbar` et `app-footer`.
- **Chargement, état vide, erreur** : stuff-finder `app-loader` et `page-error`, invest `empty`, `asset-table-skeleton` et `error-boundary`.
- **Onglets** : image-compare (`tabs/*`).

### Spécifiques, ils restent dans leur app (utilisés par une seule app)

- **stuff-finder** : codes-barres, tiroirs de boîte, étiquettes d'emplacement, métriques, impression, recherche rapide, sons, ruban, vague, fondu.
- **what-now** : tâches, citations, écran de veille, assistant de planification, palette de commandes, champ d'heure.
- **invest** : tableau d'actifs, graphiques, métriques, similarités, changeurs de thème et de langue, animations de texte.
- **goals** : liste triable, texte éditable, grille de choix, compteur de taille, illustrations.
- **recipes** : menu et lecteur de recettes, séparateur.
- **regex-converter** : convertisseur, règles, effet de machine à écrire.
- **image-compare** : curseur, visionneuse, lecteur vidéo, boutons de décalage.
- **logo-tester** : critères, envoi de fichier.
- **flood-it, jozzo, ging** : voir ci-dessous.

### Limites d'un partage entre frameworks

- **flood-it et jozzo (Preact)** : 1 à 3 fichiers de composants chacun, convergence sur React prévue (phase 5). Rien à partager avant.
- **ging (Vue)** : ses composants Vue ne se partagent pas avec React. Ils entrent dans la liste du tableau ci-dessus uniquement comme besoin (modale, toast, bouton), à reconstruire en React lors de la convergence.

### Conséquence pour regex-converter

Ses six composants (Button, Card, Input, Switch, Textarea, IconOwl) sont tous génériques : la première migration fait naître `packages/ui` avec eux, plus la page de démonstration et le thème de base. Le convertisseur, les règles et l'effet de machine à écrire restent dans l'app.

## Phases (provisoires)

1. **Cadrage** : fait (décisions du 2026-12-12).
2. **Spikes** : composants (D8) faits ; restent à tester pendant la mise en œuvre le déploiement monorepo avec `base` par site, la méthode d'import avec historique, et le hors-ligne réel.
3. **Fondations** : `apps/*` dans le workspace, catalogue complété, `packages/config` et `packages/ui`, CI.
4. **Migration hybride, une app à la fois**, en commençant par regex-converter : les composants génériques naissent dans `packages/ui`, les spécifiques restent dans l'app. Cette branche (`feat/astro`) ne migre que regex-converter.
5. **Convergence sur React** : réécrire flood-it, jozzo et ging.
6. **Portfolio** : page d'accueil, cartes projets (vignettes selon `docs/export.md`), liens vers les apps.
7. **Nettoyage** : reconnexion des sites Netlify existants à folio, mise en place du miroir quotidien vers les anciens dépôts (qui ne sont pas archivés), désactivation de Renovate chez eux, suppression des sites de test.

## Étapes de la branche `feat/astro` (2026-12-12)

Chaque étape se termine par `pnpm check` au vert et se vérifie dans Chrome quand elle touche l'interface (y compris survol et état désactivé). Les étapes 1 à 4 se suivent ; le portfolio (5) est indépendant de 2 à 4 et peut se faire avant, après ou en parallèle. Les étapes 6 et 7 agissent hors du dépôt (Netlify, GitHub) : chacune demande ton accord explicite juste avant.

1. **Workspace.** Ajouter `apps/*` et `packages/*` à `pnpm-workspace.yaml`. **Fait le 2026-12-12**, `pnpm install` et `pnpm check` passent. Constat : le catalogue ne peut pas être complété à l'avance, car knip (`lint:knip`, dans `pnpm check`) signale toute entrée du catalogue qu'aucun paquet n'utilise ; les dépendances entrent donc dans le catalogue avec l'app, à l'étape 2.
2. **Import de regex-converter avec historique et catalogue. Fait le 2026-12-12.** `git subtree add --prefix=apps/regex-converter` (méthode A, voir D1), dépendances de l'app ajoutées au catalogue (avec les `overrides` `glob` et `minimatch`) et passées en `catalog:`. Supprimés dans l'app : `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `turbo.json`, `renovate.json`, `.repo-checker.json`, `knip.json`, `.github/`, `.vscode/` ; ses scripts `check`, `lint`, `lint:install`, `lint:repo`, `lint:knip` et `up:deps` aussi. Dans folio : tâches Turbo des paquets (`lint:types`, `lint:format`, `lint:issues`, `lint:md`, `test:unit`, `build:tsc`, `build:vite`), ajoutées à `pnpm check` ; `oxlint` du racine lancé avec `--disable-nested-config` et `apps` et `packages` dans ses `ignorePatterns` (le fichier `.oxlintrc.json` de l'app a des options réservées à la racine). Knip du racine couvre l'app (vérifié en y glissant un fichier inutilisé, détecté). L'app garde ses propres `tsconfig`, `.oxlintrc.json` et `.oxfmtrc.jsonc` : leur unification relève de l'étape 3. _Vérifié :_ `pnpm check` passe (16 tâches), couverture de l'app à 100 %, build de l'app, et dans Chrome l'app s'affiche et convertit (la règle 3 activée préfixe les lignes par un tiret). _Non vérifié :_ survol des boutons, hors-ligne, installation PWA.
3. **`packages/config`. Fait le 2026-12-12.** Paquet `@shuunen/config` : `defineAppConfig({ previewPort, serverPort })` (React, Tailwind, PWA, couverture à 100 %, ports dédiés) avec les plugins `cspNonce` et `uniqueMark` déplacés depuis l'app (avec leurs tests, plus de nouveaux tests pour `uniqueMark`), et les bases `tsconfig.app.json` et `tsconfig.node.json`. `vite.config.ts` de l'app tient en 3 lignes, ses `tsconfig` étendent le paquet. L'app a aussi reçu l'en-tête `Content-Type: application/manifest+json` du manifeste dans son `_headers`. _Reste dupliqué :_ la config `oxlint` (copie dans l'app et dans le paquet : `extends` ne reprend pas les `globals` dans ma tentative) et `.oxfmtrc.jsonc` de l'app ; à unifier plus tard. _Vérifié :_ `pnpm check` passe (19 tâches), build de l'app avec le preset.
4. **`packages/ui`. Fait le 2026-12-12.** Paquet `@shuunen/ui` : Button, Card, Input, Switch (Base UI), Textarea, IconOwl, `cn`, thème de base `theme.css` (couleurs neutres, rayon ; l'app ne surcharge que primaire, secondaire, info), tests à 100 %, page de démonstration (`pnpm dev` dans `packages/ui`, port 5100). L'app n'importe plus que depuis `@shuunen/ui` ; `radix-ui`, `class-variance-authority`, `clsx` et `tailwind-merge` ont quitté ses dépendances et le catalogue perd `radix-ui`. Règle d'import appliquée par `no-restricted-imports` dans la config oxlint de l'app. _Vérifié dans Chrome :_ démo (bascule du switch, survol d'un bouton, bouton et switch désactivés) et app inchangée (switch Base UI, couleur primaire bleue). _Limite :_ la largeur de bordure et le décalage d'ombre ne sont pas encore des variables du thème (les composants gardent `border` et `shadow-sm`), à ajouter quand une app en aura besoin.
5. **Portfolio (version minimale). Fait le 2026-12-12.** Une page par langue, `/en/` et `/fr/`, avec sections accueil, parcours, études, applications (regex-converter), projets, autres projets (liens vers leur GitHub d'origine) et contact (liens GitHub, LinkedIn, e-mail), sans aucun style : le design viendra ensuite. Le contenu vient des deux CV JSON (`src/site/content.ts`, testé). La racine `/` redirige selon la langue du navigateur, anglais par défaut. Les CV HTML et PDF ont été déplacés de `data/` vers `public/fr/cv/` et `public/en/cv/`, les logos copiés dans `public/cv/icons/` (chemin absolu `/cv/icons/…`). _Vérifié dans Chrome :_ les deux pages, les liens, le CV français avec ses 13 images chargées, la redirection de `/`. _Non vérifié :_ la redirection vers `/fr/` avec un navigateur en français (couverte par un test unitaire seulement). _Reste :_ lien de retour du CV vers le portfolio (non fait), copie des logos à garder à jour à la main avec `data/icons/`, page de contact détaillée, un vrai design.
6. **Déploiement Netlify. Préparé le 2026-12-12, à finir avec Romain.** Les `netlify.toml` du portfolio (racine) et de regex-converter (`apps/regex-converter`, base à régler sur le site) sont committés. Rien n'a été changé chez Netlify : le site `regex-converter` existe (`regex-converter.netlify.app`, id `29de93e3-0b27-4334-a347-8f12b0db55c2`) et sert l'app actuelle ; le reconnecter à folio, créer le site du portfolio, brancher `romain.cloud` et `regex-converter.romain.cloud` modifie des sites en ligne et le DNS, d'où l'accord explicite à demander avant. Romain exporte d'abord ses données de regex-converter. `netlify.toml` de regex-converter avec son `base`, reconnexion du site existant à folio, domaine `regex-converter.romain.cloud`, portfolio sur `romain.cloud`. **Tu exportes tes données de regex-converter avant.** _Fin :_ les deux sites répondent en HTTPS.
7. **Miroir.** Script de miroir à sens unique, test à blanc local, workflow GitHub planifié quotidien, jeton d'écriture sur le dépôt `regex-converter`. Désactiver Renovate et la CI chez lui, ajouter son `README` « miroir en lecture seule de folio ». _Fin :_ un changement dans `apps/regex-converter` arrive sur le dépôt d'origine en avance rapide, sans force.
8. **Clôture. Faite le 2026-12-12.** Version 5.1.0 (`package.json`, `VERSION`), entrée de `CHANGELOG.md`, plan mis à jour. Reste ouvertes les étapes 6 (finir) et 7 (miroir, pas commencée : elle demande un jeton d'écriture sur le dépôt `regex-converter`).

## Questions tranchées et points restants

1. **D8 : décidée le 2026-12-12**, shadcn sur Base UI (voir D8). Plus de question en attente sur ce point.
2. **Thème, étape 1 : décidée le 2026-12-12.** Le thème de base de `packages/ui` expose les couleurs, le rayon, la largeur de bordure et le décalage d'ombre, avec des valeurs par défaut neutres. Chaque app hérite du thème de base et n'écrase que ce qui change (parfois deux couleurs seulement). Ajouter une variable à la base ne demande rien aux apps ; renommer une variable casse sans message les apps qui l'écrasaient.
3. **Ordre de migration (question 15) : décidée le 2026-12-12.** Hybride, une app à la fois, en commençant par regex-converter ; voir l'inventaire des composants génériques.
4. **Construction de chaque app (question 12) : décidée le 2026-12-12.** Un Vite par app, avec un preset partagé dans `packages/config` (React, Tailwind, PWA, alias, en-tête du manifeste). Une app simple comme regex-converter se réduit à un `index.html`, un `main.tsx`, un `vite.config.ts` de quelques lignes et un `netlify.toml` avec son `base`. Pas d'Astro pour les apps : il n'apporte rien à des SPA et ajouterait une seconde chaîne de build.
5. **D1 : décidée le 2026-12-12.** Workflow de miroir **quotidien** pour commencer ; il passera en hebdomadaire s'il pose problème (trop lourd, trop lent ou tout autre souci). Méthode d'import testée : `git subtree add` (voir D1).
6. **D6 : décidée le 2026-12-12.** `romain.cloud` et `<app>.romain.cloud`, données migrées par Romain, sites Netlify existants réutilisés et reconnectés à folio, `humacode` écrasable.
7. **D5 : décidée le 2026-12-12.** Un déploiement Convex par app, proxy d'invest laissé tel quel (outil local), aucune variable de build à unifier (voir D5).
8. **D7 : décidée le 2026-12-12** (projets hors app web listés dans le portfolio, lien vers leur GitHub d'origine, code non hébergé).
9. **Portfolio : contenu décidé le 2026-12-12** (voir Portfolio). Page de contact et URL (préfixe `/en` et `/fr`) décidées. Racine `/` et intégration du CV décidées. Reste à la mise en œuvre : les points à vérifier listés dans la section Portfolio.
10. **Priorités des apps :** Romain décide lui-même, au fil de l'eau, quelle app il migre et quand. Rien à planifier ici.

### Points restants, à tester ou à préciser pendant la mise en œuvre

Aucun n'est une question de cadrage ; ils se règlent en travaillant.

- **Import de regex-converter** : méthode testée le 2026-12-12, voir D1 : `git subtree add` (méthode A), qui garde les empreintes d'origine et permet un miroir sans push forcé. Reste à faire l'import réel, à nettoyer les fichiers de racine de l'ancien dépôt (lockfile, workspace, turbo, CI) dans `apps/regex-converter/`, et à tester le premier push du miroir sur GitHub.
- **Déploiement monorepo** : un site Netlify par app depuis folio avec `base`, et reconnexion d'un site existant à un autre dépôt sans perdre ses déploiements (jamais essayé).
- **Règle d'import** : moyen de la faire respecter (règle de lint, ou contrôle des dépendances déclarées par app), et qui déplace un composant dans `packages/ui` quand une deuxième app l'utilise.
- **Test visuel du thème** : la page de démonstration de `packages/ui` sert à détecter une casse silencieuse des règles de thème.
- **Couverture** : seuil de 100 % à appliquer ou non aux apps migrées et à `packages/ui` (stuff-finder exclut aujourd'hui ses fichiers `.tsx`).
- **CV** : chemins des logos et des photos, contrôle de fraîcheur du HTML versionné, lien de retour vers le portfolio, origine des HTML et PDF de `data/`.
- **Portfolio** : coordonnées de contact à fournir, et la redirection de `/` selon la langue du navigateur (non testée sur Netlify).
- **Miroir** : jeton d'écriture sur les dépôts d'origine, durée de `git subtree split`, réécriture éventuelle de `package.json` pour que le miroir s'installe.
- **Données locales** : Romain migre ses données lui-même avant de poser les domaines ; comportement d'une PWA installée sur l'ancienne adresse à vérifier.
