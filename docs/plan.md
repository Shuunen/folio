# Plan : rapatrier les projets web dans folio

> Statut : **brouillon de discussion, session 1 terminée le 2026-12-10**. Peu de décisions fermes, plusieurs orientations, plusieurs questions en attente. La section « Questions en attente » donne l'ordre pour reprendre.

## Comment reprendre

1. Lire « Où on en est » et « Questions en attente ».
2. Répondre aux questions une par une. Format des pondérations : **le chiffre répondu est le poids** (3 = essentiel, 2 = utile mais pas décisif, 1 = peu important, 0 = je m'en fiche). Une erreur de lecture sur ce format a faussé deux poids pendant la session 1, corrigés ci-dessous.
3. Les ressources de test Netlify ont déjà été supprimées (voir « Nettoyage »). Un nouveau test de sous-domaines demanderait de les recréer.
4. Node : la session de Claude Code doit être relancée depuis un terminal ouvert après la réinstallation de Node, sinon son PATH est périmé (voir « Environnement »).

## Objectif

Réduire le temps et l'énergie passés à maintenir une vingtaine de dépôts séparés (dépendances, CI, Renovate, lint, déploiement, tout en double).

Idée de départ : folio, l'application Astro, héberge le portfolio de Romain Racamier-Lafon et devient le point d'entrée des projets web.

**Évolution de l'idée au fil de la discussion :** au départ, les apps devaient être des sous-pages (`folio/stuff-finder`). Le spike Netlify a montré qu'un **sous-domaine par app** (`stuff-finder.<domaine>`) fonctionne très bien et isole les PWA. Folio reste donc le site du portfolio, et chaque app est un site déployé séparément, issu du même monorepo.

## Où on en est

| Sujet                                           | État                  | Résumé                                                                                             |
| ----------------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------- |
| D4. PWA et service workers                      | **Tranchée**          | Toutes les PWA gardées, offline-first (poids 3), un sous-domaine par app                           |
| Sous-domaines Netlify                           | **Validé (spike)**    | Domaines, HTTPS, isolation PWA mesurés sur 4 sites de test                                         |
| Thème par variables CSS, par étapes             | **Tranché**           | Étape 1 couleurs, étape 2 autres variables au fil des besoins (réserve : identité de stuff-finder) |
| Cible technique : React partout, outils communs | **Objectif posé**     | Vite, lint, vitest, Playwright, composants partagés, un thème par app                              |
| D2. Chaque app utilisable seule                 | Sans objet (orienté)  | Chaque app garde son Vite : à confirmer avec la question 12                                        |
| D3. Construction et déploiement de chaque app   | À redéfinir (orienté) | Chaque app garde son Vite et se déploie sur son sous-domaine : à valider                           |
| D1. Monorepo avec historique, ou copie simple   | **Ouverte**           | Hésitation, l'architecture cible suppose un monorepo `apps/*`                                      |
| D8. Socle des composants partagés               | **Ouverte**           | A (style shadcn) en tête avec 81 %, à valider par un petit spike                                   |
| D5, D6, D7                                      | Ouvertes              | Backends, hébergement détaillé, classement des libs                                                |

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

### Hors périmètre « app web » (à classer, voir D7)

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

Pour chacun : à migrer, à lister seulement dans le portfolio avec un lien vers son dépôt, ou à laisser tel quel.

### État de folio

- Astro 7 quasi vide (`src/pages/index.astro` est celui du gabarit).
- pnpm workspace avec un `catalog:` unique, et `src/themes/*` comme paquets.
- Turbo orchestre `pnpm check`.
- Les CV JSON Resume sont rendus à part dans `dist/resumes`, le site Astro sort dans `dist/site`.

## Décisions

Légende des notes : 🟢 très bon · 🟡 correct · 🟠 faible · 🔴 mauvais. Points : 🟢 = 3, 🟡 = 2, 🟠 = 1, 🔴 = 0. Les notes sont mes estimations, les poids viennent de Romain.

### D1. Comment intégrer le code des apps ? (ouverte)

**Option A : monorepo pnpm, historique conservé (`git subtree`).**
Chaque app vit dans `apps/<nom>/` avec son propre `package.json`, dont les dépendances pointent vers `catalog:`. Une CI, un catalogue, un Renovate. Les anciens dépôts sont archivés.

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

### D2. Chaque app reste-t-elle utilisable seule ? (sans objet, orienté)

Cette décision portait sur un montage des apps sous Astro. Avec un sous-domaine par app et des apps qui gardent leur Vite, chaque app reste utilisable seule par construction (`pnpm --filter <app> dev`). À confirmer avec la question 12.

### D3. Comment chaque app est-elle construite et déployée ? (redéfinie, orientée)

La version initiale (montage sous `/<nom>` du site folio : page catch-all, routes Astro natives, builds copiés) est abandonnée : les sous-domaines (D4) suppriment le `basename`, les conflits de routeur et le couplage du build. Le tableau de scores initial a été supprimé. Une erreur de lecture y avait fait noter le poids de la fidélité du comportement à 3 au lieu de 1.

Orientation actuelle, à valider :

- Chaque app **garde son Vite** et son routeur, et vit dans le monorepo sous `apps/<nom>`.
- Chaque app est un **site Netlify distinct** sur son sous-domaine, déployé depuis le monorepo avec un répertoire de base (`base` dans `netlify.toml`). À tester : ce déploiement unique depuis un monorepo n'a pas encore été essayé.
- Astro reste le site du portfolio uniquement.
- Question 12 en attente : chaque app garde son Vite, ou passe sous Astro. Constat : Astro n'apporte presque rien à des SPA 100 % côté navigateur (stuff-finder en est une), et les plugins qui transforment `index.html` (`cspNonce`, `uniqueMark`) seraient à adapter. La convergence voulue (config, composants) passe par des paquets partagés, pas par Astro.

### D4. PWA et service workers (tranchée)

Chaque app reste une PWA installable et offline-first (poids 3), avec **un sous-domaine par app**, qui isole les service workers et les données locales par origine. Validé par le spike Netlify (voir plus bas).

Réserve : un cookie posé avec `Domain=.<domaine>` serait partagé entre sous-domaines, à éviter dans les apps. Netlify sert `manifest.webmanifest` en `application/octet-stream` : prévoir un en-tête `Content-Type: application/manifest+json` dans chaque app.

### D5. Backends et données (ouverte)

stuff-finder et what-now utilisent Convex, invest un proxy local. Ces parties ne vivent pas dans le build des apps.

À décider :

- les déploiements Convex restent-ils séparés, un par app ?
- les variables d'environnement par app (build-time) dans un seul pipeline ;
- le sort du proxy d'invest.

### D6. Hébergement, domaine et déploiement (ouverte, état des lieux fait)

Relevé en lecture seule sur Netlify (équipe `shuunen`, 2026-12-10) : toutes les apps sont déjà hébergées sur Netlify, un site par app, en `<nom>.netlify.app` (what-now, regex-converter, logo-tester, shuunen-goals, shuunen-ging, image-compare, shuunen-invest, stuff-finder, jozzo, flood-it, recettes-shuunen, pokemon-gba-hack-comparison). Seul le site `humacode` a un domaine personnalisé (`romain.cloud`). Le compte contient aussi d'autres sites anciens ou hors périmètre (vet-web-app, c-est-donne, finga, musiblox, etc.).

**Risque à traiter : les données locales.** Une app offline-first stocke ses données (IndexedDB, localStorage) sur son origine actuelle (`<nom>.netlify.app`). Si l'adresse change, les données déjà présentes sur les appareils ne suivent pas automatiquement. À tester, avec un plan de migration des données si besoin (par exemple garder l'ancienne adresse active le temps d'un export et d'un import).

À décider :

- quel domaine définitif pour les apps et pour le portfolio (le test s'est fait sur `romain.cloud`, qui sert déjà au site `humacode`) ;
- le portfolio sur le domaine principal ou sur un sous-domaine ;
- les anciennes URLs `*.netlify.app` doivent-elles rediriger vers les nouvelles ?
- le sort des anciens dépôts (archivage, README de redirection).

### D7. Ce qui est lib ou outil (ouverte)

shuutils et repo-checker sont publiés et ont des releases propres. Probablement à laisser dans leurs dépôts, mais à confirmer.

### D8. Quel socle pour les composants partagés ? (ouverte)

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

| Critère                                | Poids | A : style shadcn |  B : maison   | C : bibliothèque |
| -------------------------------------- | :---: | :--------------: | :-----------: | :--------------: |
| Maintenance continue (mises à jour)    |   3   |        🟠        |      🔴       |        🟢        |
| Système de style unique (Tailwind)     |   3   |        🟢        |      🟢       |        🟠        |
| Liberté d'identité visuelle par app    |   2   |        🟢        |      🟢       |        🟡        |
| Poids et vitesse (PWA offline-first)   |   2   |        🟢        |      🟢       |        🟠        |
| Accessibilité prête à l'emploi         |   2   |        🟢        |      🔴       |        🟢        |
| Risque de rupture aux montées majeures |   1   |        🟡        |      🟢       |        🟠        |
| Effort de test (couverture 100 %)      |   1   |        🟡        |      🟡       |        🟢        |
| Contrôle total du code                 |   0   |        🟢        |      🟢       |        🟠        |
| Effort initial                         |   0   |        🟡        |      🔴       |        🟢        |
| **Score (sur 42)**                     |       |  **34 (81 %)**   | **26 (62 %)** |  **28 (67 %)**   |

Notes :

- **C et Tailwind.** Material UI et Ant Design utilisent leur propre moteur de style, qui cohabite mal avec Tailwind. Certaines bibliothèques récentes s'appuient sur Tailwind : à regarder au cas par cas.
- **C et identité.** Les thèmes permettent de changer couleurs et arrondis, mais leur langage visuel reste très marqué. Une identité forte demande un bloc de surcharge par composant utilisé, à refaire pour chaque app.
- **C et montées majeures.** Une version majeure de MUI toucherait toutes les apps à la fois via le catalogue.
- **A : coût réel.** Les correctifs des primitives se reportent à la main, et `packages/ui` est à construire. Les widgets complexes passent par des bibliothèques sans style (`@tanstack/react-table` dans invest, `@dnd-kit` dans goals).
- **Test.** Dans stuff-finder, les fichiers `.tsx` sont exclus du seuil de couverture à 100 %. À décider pour `packages/ui` : appliquer le même seuil ou l'exclure.
- **Sensibilité.** Si les notes de C sur Tailwind (poids 3) et sur le poids des apps (poids 2) passaient de 🟠 à 🟡, C gagnerait 5 points et monterait à 33 (79 %), presque à égalité avec A. Ces deux notes sont à mesurer en priorité.
- À vérifier : le mode `cssVariables: true` de MUI avec Tailwind 4, et le poids réel de MUI + Emotion (chunk `theme.utils` de stuff-finder : 144 Ko, probablement MUI, non confirmé).

**Spike proposé pour D8 :** construire le même bouton et la même modale dans A et dans C, avec le thème de stuff-finder, puis comparer le résultat, le code nécessaire et le poids. Quelques heures.

## Architecture cible (orientation, à confirmer)

Objectifs exprimés :

- Partager les mêmes outils de base : Vite, lint, tests vitest, e2e Playwright.
- Partager des composants (par exemple un `Button`).
- Un seul framework : **React partout**. Les apps Preact (flood-it, jozzo) et Vue (ging) sont à réécrire, en dernière vague.
- Chaque projet n'apporte que son métier et un thème : le même composant garde le même comportement, mais prend l'apparence propre à chaque app.

Orientation proposée :

- Chaque app **garde son Vite**, et vit dans le monorepo sous `apps/<nom>`.
- `packages/config` : presets partagés (Vite, vitest avec seuil de couverture, Playwright, règles de lint), étendus par chaque app en quelques lignes.
- `packages/ui` : composants fonctionnels partagés (comportement, accessibilité), sans aucune couleur en dur.
- **Thème par app** via des jetons de design : le composant utilise des rôles (`bg-primary`, `rounded-control`), et chaque app définit leurs valeurs dans son propre `theme.css`. Tailwind 4 (`@theme`) expose déjà ces jetons en variables CSS.
- Astro reste le site du portfolio uniquement.

**Thème par étapes (tranché) :** certaines apps utiliseront les composants tels quels, d'autres changeront l'apparence de certains composants. On n'anticipe pas : on expose des variables CSS au fil des besoins réels.

- **Étape 1** : toutes les apps sont migrées et partagent le même rendu, avec des variables CSS pour les couleurs du thème.
- **Étape 2** : on ajoute des variables selon les besoins (arrondis, ombres, etc.), app par app.

**Réserve non traitée :** l'identité de stuff-finder repose aussi sur la largeur de bordure, le décalage d'ombre et le rayon. Si l'étape 1 ne porte que sur les couleurs, stuff-finder perd son identité. Il faut décider si ces variables entrent dans l'étape 1, au moins pour lui (question en attente n°2).

## Poids donnés par Romain (registre)

Échelle : 3 = essentiel, 2 = utile mais pas décisif, 1 = peu important, 0 = je m'en fiche.

| Critère                                           | Poids | Remarque                                        |
| ------------------------------------------------- | :---: | ----------------------------------------------- |
| PWA installable et offline-first (D4)             |   3   | Exigence posée                                  |
| Maintenance continue des composants (D8)          |   3   |                                                 |
| Système de style unique, Tailwind (D8)            |   3   | Corrigé : noté 1 par erreur, la réponse était 3 |
| Liberté d'identité visuelle par app (D8)          |   2   |                                                 |
| Poids et vitesse des apps (D8)                    |   2   |                                                 |
| Accessibilité prête à l'emploi (D8)               |   2   |                                                 |
| Convergence vers une base commune                 |   2   | Remplacée par l'objectif « React partout »      |
| Risque de rupture aux montées majeures (D8)       |   1   |                                                 |
| Effort de test des composants partagés (D8)       |   1   |                                                 |
| Fidélité du comportement (liens profonds, retour) |   1   | Corrigé : noté 3 par erreur, la réponse était 1 |
| Contrôle total du code (D8)                       |   0   |                                                 |
| Effort initial du socle (D8)                      |   0   |                                                 |
| Effort de migration de chaque app                 |   0   |                                                 |
| Navigation et cadre folio autour des apps         |   0   |                                                 |
| Couplage du build avec le site                    |   0   |                                                 |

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

## Phases (provisoires)

1. **Cadrage** : trancher les questions en attente, classer les projets de l'inventaire.
2. **Spikes** : composants A contre C (D8), déploiement monorepo avec `base` par site, hors-ligne réel, migration des données locales.
3. **Fondations** : `apps/*` dans le workspace, catalogue complété, `packages/config` et `packages/ui`, CI.
4. **Migration par vagues** : les apps les plus simples d'abord (déménagement), puis adoption des composants partagés (ordre à trancher, question 15).
5. **Convergence sur React** : réécrire flood-it, jozzo et ging.
6. **Portfolio** : page d'accueil, cartes projets (vignettes selon `docs/export.md`), liens vers les apps.
7. **Nettoyage** : redirections, archivage des anciens dépôts, suppression de leurs branches (`git fetch --prune`), suppression des sites de test.

## Questions en attente (dans l'ordre conseillé pour la prochaine session)

1. **D8, que fait-on ?** Valider l'option A (composants possédés, style shadcn, 81 %), faire d'abord le spike A contre C, ou laisser ouvert. Recommandation : le spike (quelques heures), car l'écart repose sur mes notes.
2. **Thème, étape 1 :** couleurs seulement, ou aussi largeur de bordure, décalage d'ombre et rayon pour préserver l'identité de stuff-finder ? Recommandation : inclure ces trois variables dès l'étape 1.
3. **Ordre de migration (question 15) :** deux temps (déménagement d'abord, composants partagés ensuite), un seul temps app par app, ou hybride (le socle naît des composants de la première app migrée). Recommandation : deux temps, ou hybride. Elle dépend de D8.
4. **Construction de chaque app (question 12) :** chaque app garde son Vite (recommandé, cohérent avec l'architecture cible), toutes passent sous Astro, ou cas par cas.
5. **D1 :** monorepo avec `git subtree` (option A) ou copie simple (option B). À peser avec des poids, comme D8. Aucun poids donné pour l'instant.
6. **D6 :** quel domaine définitif, quel sort pour les anciennes adresses `*.netlify.app`, et comment migrer les données locales des PWA ?
7. **D5 :** Convex séparé par app, variables d'environnement, proxy d'invest.
8. **D7 :** que faire des libs, outils et comparatifs hors apps web.
9. **Portfolio :** une carte par projet, avec quelles informations ? Place des CV JSON Resume dans le nouveau site.
10. **Priorités :** quelles apps migrer en premier, lesquelles jamais ? Faut-il garder la possibilité de publier une app seule, hors folio ?
