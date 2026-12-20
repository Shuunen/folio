# Portfolio

> Statut : mis à jour le 2026-12-20. Décisions du 2026-12-12, reprises de l'ancien plan de rapatriement des projets. Certains détails ont évolué depuis : les logos des entreprises vivent dans `public/cv/icons/` et sont partagés par les CV et le site, et les liens de projet vers un outil hébergé par le site pointent vers `/<lang>/apps/<nom>/` (voir `docs/apps.md`).

## D7. Ce qui est lib ou outil (décidée)

**Décision (Romain, 2026-12-12).** Les projets qui ne sont pas des apps web (libs, outils, comparatifs, userscripts…) sont **listés dans le portfolio**, avec des captures d'écran, des explications et un lien vers leur dépôt GitHub d'origine. Leur code source n'est pas hébergé dans folio : shuutils et repo-checker, publiés avec leurs propres releases, restent dans leurs dépôts. Le classement exact de chaque projet hors app web (liste dans « Hors périmètre ») reste à faire quand on remplira le portfolio.

## Portfolio (décidé le 2026-12-12)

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
