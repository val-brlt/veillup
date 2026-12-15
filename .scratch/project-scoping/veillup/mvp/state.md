# Cadrage fonctionnel initial de Veillup

- Identifiant du périmètre — `mvp`.
- Type — `initial_scope`.
- Étape — cadrage fonctionnel approuvé et terminé. Commit publié et vérifié sur `origin/main`.
- Source produit — brief Veillup fourni dans le message d’invocation de `project-scoping`.
- Sources du dépôt — `AGENTS.md`, `docs/agents/issue-tracker.md` et conventions de `project-scoping`. Journal local `.scratch/toolkit-feedback.md` consulté.
- Référence fonctionnelle approuvée — aucune repérée. Aucun `PROJECT.md`, `MVP.md`, catalogue de fonctionnalités, glossaire ou document de version trouvé dans le dépôt.
- Livraison — aucune preuve de livraison ni affectation de version approuvée repérée.

## Objectif

Permettre à des développeurs, ingénieurs et passionnés de technologie de découvrir des publications utiles dans un fil vertical mobile-first, de les conserver en favoris et, s’ils le souhaitent, d’ouvrir les publications d’origine. Le MVP fonctionne sans modèle d’intelligence artificielle. Le temps passé dans l’application ne constitue pas un critère de réussite.

## Exigences exprimées dans le brief

- Fil vertical avec une publication par écran, métadonnées d’origine, image si disponible, accès à l’original, chargement progressif et gestion des contenus déjà consultés.
- Gestion des sources et flux RSS personnalisés, suivi de thématiques et filtres par source ou catégorie.
- Favoris, historique, marquage comme lu, masquage et partage.
- Collecte périodique, normalisation, déduplication, gestion des erreurs et des limites, et conservation des métadonnées nécessaires. Privilégier RSS, Atom et API officielles. Chaque source doit pouvoir être intégrée indépendamment et son usage respecter ses conditions.
- Les noms de sources donnés constituent une liste envisagée. Le catalogue initial reste à décider et la faisabilité de ses intégrations reste à vérifier ultérieurement.
- Les enrichissements par IA, collections, notifications intelligentes, statistiques d’apprentissage, synchronisation multi-appareils, extension à d’autres domaines et fonctions communautaires figurent parmi les évolutions envisagées. Clarifier la différence entre le suivi de thématiques du MVP et l’évolution décrite comme « suivi de sujets ».

## Critères de réussite à affiner

- Sur téléphone, une personne peut découvrir un contenu technique, identifier sa provenance et ouvrir la publication d’origine.
- Elle peut retrouver un contenu conservé lors d’une visite précédente et agir sur les contenus qui composent son fil.
- Le fil reçoit de nouvelles publications, traite les doublons selon une règle observable et reste utilisable lorsqu’une source devient indisponible.
- Les scénarios indispensables fonctionnent sans modèle d’IA.

Ces critères sont des propositions tirées du brief. Leurs conditions précises dépendent des arbitrages de l’entretien.

## Premier tour — décisions et questions restantes

Provenance — réponses numérotées de l’utilisateur au premier tour d’entretien.

| Question | Décision et suites |
| --- | --- |
| Q1 — Accès et continuité | Système d’authentification demandé. Proposition d’accès sans compte requis refusée. Le point auquel la connexion devient obligatoire et le périmètre des fonctions de compte restent à préciser. |
| Q2 — Fil disponible dès l’arrivée | Sélection initiale de sources actives approuvée. La liste du brief reste une liste de candidates. Le moment auquel le fil devient accessible dépend de la règle de connexion. |
| Q3 — Nom de l’unité du fil | « Contenu » rejeté comme nom produit. L’utilisateur souhaite un nom distinctif comparable à Reels ou Shorts. Le nom et le détail des publications admissibles restent ouverts. |
| Q4 — Ordre du fil | Ordre décroissant par date de publication approuvé pour les contenus admissibles. |
| Q5 — Thématiques | Suivre une thématique définit une préférence persistante sur les contenus admissibles dans le fil. Le filtre resserre ponctuellement le fil. Les thématiques du MVP sont des catégories à suivre. Les règles de combinaison restent à préciser. |
| Q6 — Consultation et lecture | Ouverture de l’original optionnelle. Proposition liant consultation et historique au clic refusée. Marquage comme lu écarté pour le MVP. Favoris souhaités et navigation de type TikTok confirmée. Définition d’une publication vue et sort de l’historique consultable à décider. |
| Q7 — Identité et doublons | Règle approuvée. Deux entrées qui renvoient à la même publication d’origine représentent une seule publication dans Veillup. Deux publications originales distinctes sur le même sujet restent distinctes. |
| Q8 — Langue des publications | Affichage dans la langue d’origine sans restriction de langue à l’admission approuvé. Traduction avec l’IA reportée après le MVP. |

## Deuxième tour — décisions et questions restantes

Provenance — réponses numérotées de l’utilisateur au deuxième tour d’entretien.

| Question | Décision et suites |
| --- | --- |
| Q9 — Accès au fil et compte | Connexion requise pour accéder au fil. Le fil est alimenté dès la première connexion et la personne retrouve ses préférences et favoris lorsqu’elle se reconnecte au même compte. |
| Q10 — Nom produit | « Up » refusé. L’utilisateur demande d’autres noms originaux. « Publication » sert de terme descriptif provisoire dans l’entretien. |
| Q11 — Publication vue | Une publication est vue lorsqu’elle s’affiche comme publication principale du fil, même sans ouverture de l’original. L’utilisateur propose que les publications vues puissent réapparaître après les non-vues. Les conditions de réapparition restent à préciser. |
| Q12 — Historique consultable | Historique des vues consultable reporté après le MVP, après clarification de la réponse à Q11 sur le souhait d’un historique dans les paramètres. Les favoris restent accessibles dans le MVP. |
| Q13 — Combinaison des thématiques | Une publication correspondant à au moins une des thématiques suivies peut apparaître. Sans thématique suivie, afficher les publications des sources actives. Un filtre réduit cette sélection. |
| Q14 — Gestion des sources | L’utilisateur précise que Veillup seul gère les sources au lancement. L’ajout de RSS personnel est donc reporté. Reste à confirmer si les filtres par source suffisent ou si le MVP inclut une désactivation persistante par compte. |
| Q15 — Masquage et favoris | Masquage confirmé au MVP. Une publication masquée disparaît du fil de la personne et reste dans ses favoris jusqu’au retrait volontaire du favori. |
| Q16 — Partage | Partage du lien de la publication d’origine approuvé. Le destinataire peut suivre le lien sans compte Veillup. |
| Q17 — Publications admissibles | L’inclusion des discussions et dépôts comme publications n’est pas approuvée pour le MVP. L’utilisateur évoque une évolution avec IA et signale que le scénario demande clarification. Critère d’admission et usage de sources qui relaient des articles à confirmer. |

## Troisième tour — décisions et questions restantes

Provenance — réponses de l’utilisateur au troisième tour d’entretien.

| Question | Décision et suites |
| --- | --- |
| Q10 — Nom produit | L’utilisateur choisit « un veillup » pour nommer l’unité de publication du fil. |
| Q18 — Réapparition | Règle approuvée. Les veillups jamais vus et admissibles passent en premier. Les veillups vus auparavant peuvent suivre, dans chaque groupe du plus récent au plus ancien. Un même veillup ne défile qu’une fois par parcours. |
| Q19 — Sources au lancement | Veillup gère seul le catalogue et ses sources. Chaque compte peut filtrer par source et suivre des thématiques. Gestion persistante des sources par compte et ajout de flux RSS personnels reportés. |
| Q20 — Publications admises | Articles, billets, annonces techniques et publications de recherche admis. Discussions et dépôts reportés comme formats de publication à part entière. Une entrée qui fournit directement le lien de la publication d’origine peut servir à sa collecte. |
| Q21 — Métadonnées et présentation | L’utilisateur souhaite une présentation par veillup inspirée de TikTok, où le nom de la source tient la place du nom du compte, avec la date dans la description et une formulation relative pour les dates récentes. Le lien original est maintenu. Son emplacement reste ouvert pour l’UX. Q21 ne tranche pas le cas des métadonnées manquantes ni l’identité affichée en cas de relais. |
| Q22 — Fil vide et source indisponible | Règle approuvée. Signaler une sélection vide en conservant les filtres. En cas d’indisponibilité temporaire d’une source, maintenir ses publications déjà collectées et le fil des autres sources. |
| Q23 — Fonctions du compte | Création de compte, connexion, déconnexion et récupération de l’accès au même compte approuvées. |
| Q24 — Réversibilité du masquage | Rétablissement d’une publication masquée approuvé. Les règles ordinaires de sélection et d’ordre s’appliquent après rétablissement. |

## Quatrième tour — décisions

Provenance — réponses « oui » de l’utilisateur aux questions 25, 26 et 27.

| Question | Décision |
| --- | --- |
| Q25 — Métadonnées manquantes | Approuvé. Le titre, la source affichable, la date de publication de l’original et le lien d’origine sont indispensables. Description d’origine et image facultatives. Si la date de l’original manque, le veillup reste hors du fil. |
| Q26 — Attribution | Approuvé. Afficher et filtrer le site ou l’organisation qui publie l’original. Un service qui transmet le lien peut être un canal de collecte distinct. Exemple — un original Cloudflare repéré via Hacker News apparaît et se filtre sous Cloudflare. |
| Q27 — Couverture éditoriale initiale | Approuvé. Le catalogue initial couvre l’IA, le développement logiciel et l’infrastructure. Les sources nommées dans le brief restent candidates. La sélection dépend de la disponibilité des contenus et du droit d’usage des flux et API. |

## Vocabulaire

- Glossaire canonique — aucun fichier repéré. Si le contexte reste unique, proposer `GLOSSARY.md` à la racine pour les termes validés.
- Termes et sens convenus — « veillup », unité du fil représentant une publication d’origine (Q10). « Thématique », catégorie dont le suivi influence durablement la sélection du fil (Q5, Q13). « Publication d’origine », publication externe qui sert de référence pour identifier les doublons et partager le lien (Q7, Q16). « Favori », veillup mis de côté volontairement par la personne (Q6, Q15). « Veillup vu », veillup déjà affiché comme élément principal du fil à la personne (Q11, Q18). Équivalents anglais de travail proposés pour le futur glossaire — `Veillup`, `Topic`, `Original Publication`, `Favorite`, `Seen Veillup`.
- Termes écartés — « contenu » comme nom de l’unité du fil (Q3), « Up » (Q10) et « lu » comme état marqué par la personne au MVP (Q6).
- Distinction initiale — « Source » désignait l’auteur affiché et le canal pouvait relayer le lien (Q20, Q26). Cette formulation reste dans l’instantané initial pour la traçabilité.
- Distinction issue de la revue — `Source` (*FR* source) désigne la publication d’origine. `Author` (*FR* auteur) désigne le site ou l’organisation qui la publie, affiché sur le veillup et utilisé dans le filtre. `Collection Channel` est retiré du glossaire courant. Les documents nomment les flux ou API des auteurs.
- Collecte directe retenue pour le MVP. La collecte via des agrégateurs est reportée au backlog comme évolution de `FEAT-010`. La [révision du périmètre](scoping-summary-revision.md) est acceptée par la réponse « ok tu peux répercuter ce changement de nom de glossaire dans les docs ducoup » à la demande de validation de la révision du MVP. Cette réponse autorise la propagation dans les documents du manifeste existant.
- La différence entre thématique et « suivi de sujets » pourra être précisée lors du cadrage de cette évolution.

## Points à reprendre

- Direction artistique, détail de la navigation, composition d’un veillup, format relatif de la date, emplacement du lien d’origine et plateformes prises en charge à reprendre en UX. Choix techniques, modalités d’intégration et fréquence de collecte à préciser dans les phases compétentes selon les besoins validés.

## Approbations et fichiers

- Résumé — `scoping-summary.md` approuvé par la réponse « oui » à « Approuves-tu ce résumé comme périmètre fonctionnel du MVP ? ». Instantané conservé tel que présenté. SHA-256 `7AB40787CBD6B1C3434FF9D3D79DB3CB376F77EA48653A7F1A0C8A27A56DE4C0`.
- Catalogue, manifeste de 37 fichiers et diff du glossaire — `catalogue-preview.md` approuvé par la réponse « j'approuve » à la demande portant sur ces trois livrables. `structure-project` appliqué pour `scope_id: mvp`, `scope_kind: mvp`, `DOCS_ROOT: docs/docs-project/`.
- Documents fonctionnels — 37 ajouts correspondant au manifeste, approuvés par réponse « oui » à « Approuves-tu les documents révisés pour passer le MVP à `approved` ? ». Seule la ligne `status: draft` a été remplacée par `status: approved` dans `MVP.md` après cette approbation. Le résumé canonique et le résumé initial approuvé ont la même empreinte SHA-256.
- Audit — `validate_docs.py docs/docs-project --scope MVP.md` exécuté avec Python portable 3.12.10. Résultat après révision et après passage du statut à `approved` — 11 fonctionnalités, 0 erreur. Cohérence vérifiée dans les documents courants entre le glossaire, l’attribution de l’auteur, la collecte directe, la déduplication et le backlog. L’incident de disponibilité initial de Python est consigné au journal local (PT-006).
- Fichiers modifiés pour ce cadrage — les 37 fichiers du manifeste et les documents de travail locaux, dont `terminology-preview.md`, `scoping-summary-revision.md` et `documents.diff`. Le diff documentaire révisé contient 37 ajouts de fichiers et 1 174 lignes ajoutées. Aucun fichier indexé.
- Modifications préexistantes relevées au démarrage — `.agents/`, `.gitignore`, `AGENTS.md`, `docs/` et `skills-lock.json`, signalés comme non suivis par Git.
- Autorisations Git — commit `docs(scoping): validate mvp functional scope` autorisé par réponse « oui », créé sur `main` et vérifié sous `7022d13fb36170163da928562ae43d99523c6fd3`. Les 37 fichiers correspondent au manifeste. Push de ce commit vers `origin/main` (`val-brlt/veillup` sur GitHub) autorisé séparément par réponse « oui ». Le push a réussi et `git ls-remote --exit-code origin refs/heads/main` confirme l’empreinte exacte.
