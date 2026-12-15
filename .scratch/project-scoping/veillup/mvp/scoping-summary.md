# Résumé du cadrage fonctionnel du MVP de Veillup

**Résumé soumis à approbation. Couverture fonctionnelle complète pour le périmètre cadré.**

## Objectif et point de départ

Veillup transforme une session de défilement en découverte de publications technologiques utiles. Le MVP `mvp` s’adresse en priorité aux développeurs, ingénieurs et passionnés de technologie. Il propose sur mobile un fil vertical où chaque écran présente un **veillup**, l’unité qui représente une publication d’origine. La personne peut parcourir le fil, conserver un veillup et ouvrir l’original si elle le souhaite. Le temps passé dans l’application ne constitue pas un critère de réussite.

Il s’agit du périmètre initial (`initial_scope`). Toutes les capacités décrites sont nouvelles. Le dépôt ne contient pas de référence fonctionnelle approuvée, de preuve de livraison ni d’affectation de version repérée lors de l’état des lieux. Le brief initial et les réponses aux quatre tours d’entretien sont les sources de ce résumé. Les références aux questions renvoient à l’état local `.scratch/project-scoping/veillup/mvp/state.md`.

## Périmètre et critères observables

| Besoin | Règle établie pendant l’entretien | Critère observable |
| --- | --- | --- |
| Accéder et retrouver sa veille | Le compte est obligatoire pour accéder au fil. Création de compte, connexion, déconnexion et récupération de l’accès sont prévues. Le fil est alimenté dès la première connexion et les préférences et favoris sont associés au compte (Q2, Q9, Q23). | Une tentative d’accès au fil sans session demande une connexion. Au premier accès après connexion, la personne trouve un fil alimenté. En se reconnectant au même compte, elle retrouve ses préférences et favoris. |
| Découvrir des veillups | Le fil vertical présente un veillup par écran et se charge progressivement. Les publications restent en langue d’origine. Un veillup affiche le titre, le nom de la source et la date de publication, ainsi que la description d’origine et l’image lorsqu’elles sont fournies. Le lien d’origine reste accessible (brief, Q8, Q10, Q21, Q25, Q26). | La personne peut parcourir les veillups successifs et identifier leur titre, leur source et leur date. Une publication sans description ou sans image peut apparaître. Une publication privée d’une donnée obligatoire, par exemple la date de publication d’origine, reste hors du fil. |
| Donner la priorité à la découverte | L’affichage comme veillup principal le rend vu. Les veillups jamais vus et admissibles précèdent les veillups vus auparavant. Dans chaque groupe, les plus récents passent en premier. Un veillup apparaît au plus une fois par parcours (Q4, Q6, Q11, Q18). | Une personne passe au veillup suivant sans ouvrir le lien. Au parcours suivant, les veillups admissibles jamais vus apparaissent d’abord. Celui déjà vu peut réapparaître à leur suite. |
| Personnaliser la sélection | Veillup gère le catalogue. Le compte peut suivre des thématiques et filtrer par source ou catégorie. Le suivi persiste. Un veillup correspondant à au moins une thématique suivie peut apparaître. Sans suivi de thématique, les publications collectées via les canaux actifs alimentent le fil. Les filtres réduisent la sélection. Le nom utilisé dans le filtre source correspond au nom affiché sur le veillup (brief, Q5, Q13, Q19, Q22, Q26). | Avec IA et Sécurité suivies, une publication qui relève de Sécurité peut apparaître. Un filtre qui ne renvoie aucun résultat est conservé et le fil signale le résultat vide. Un article Cloudflare repéré via Hacker News apparaît et se filtre sous le nom Cloudflare. |
| Garder ou masquer | Les favoris sont accessibles et le masquage est réversible. Le masquage retire le veillup du fil et préserve le favori existant jusqu’à son retrait volontaire (Q6, Q12, Q15, Q24). | Une personne retrouve dans ses favoris un veillup qu’elle a masqué. Une fois le masquage annulé, les règles ordinaires du fil s’appliquent au veillup. |
| Ouvrir et partager l’original | Ouverture facultative et partage du lien d’origine (brief, Q6, Q16, Q21). | La personne ouvre l’original depuis son veillup. Le destinataire du lien partagé peut suivre ce lien sans compte Veillup. |
| Maintenir une collecte utile | Collecte automatique et périodique, normalisation, déduplication, traitement des erreurs et conservation des métadonnées nécessaires. Priorité à RSS, Atom et aux API officielles, dans les limites et conditions des canaux de collecte. Chaque intégration est indépendante. Les articles, billets, annonces techniques et publications de recherche sont admissibles. La sélection initiale couvre l’IA, le développement logiciel et l’infrastructure (brief, Q7, Q20, Q22, Q27). | Une publication provenant de deux collectes ne produit qu’un veillup. Deux publications originales distinctes sur le même sujet restent distinctes. Si un canal devient temporairement indisponible, les veillups déjà collectés restent disponibles et les autres canaux continuent d’alimenter le fil. |

**Réussite du MVP.** Une personne connectée peut découvrir un veillup technique et accéder à son original, retrouver un favori lors d’une autre visite, et personnaliser son fil. Le fil présente d’abord les découvertes admissibles, traite les doublons et continue de fonctionner lorsque l’une des sources devient temporairement indisponible. Tous ces scénarios fonctionnent sans modèle d’intelligence artificielle.

## Exclusions et suites envisagées

- Écartés du MVP — accès anonyme au fil (Q1, Q9) et marquage comme lu (Q6). La notion de veillup vu découle de son affichage dans le fil.
- Reportés — historique des vues consultable, gestion persistante des sources par compte, flux RSS personnels, discussions et dépôts comme formats de publication à part entière (Q12, Q19, Q20).
- Évolutions envisagées — traduction, résumés, extraction d’informations, classification et recommandation personnalisées, recherche et déduplication sémantiques, explications et digests. L’IA enrichirait une expérience qui fonctionne déjà sans elle. Les collections personnelles, notifications, statistiques d’apprentissage, suivi de sujets, synchronisation multi-appareils, nouveaux domaines et fonctions communautaires restent des pistes distinctes (brief, Q8 et Q17).
- Préférences à reprendre en UX — navigation de type TikTok, sobriété inspirée de Linear, source présentée comme le nom d’un compte et date relative pour les publications récentes, par exemple « il y a 3 heures ». L’emplacement du lien d’origine reste ouvert (brief, Q21).

## Dépendances et décisions à reprendre dans les phases suivantes

- Dépendances établies — l’accès au fil dépend du compte et de la sélection initiale de sources. L’ordre du fil dépend de la date de publication et de l’état vu. Le partage et la déduplication s’appuient sur la publication d’origine. Le suivi de thématiques dépend d’un classement des veillups disponible sans IA.
- Hypothèse de livraison — des sources appropriées fournissent des publications dans les trois domaines retenus via leurs flux ou API autorisés. Les noms cités dans le brief restent des candidats. L’existence, les métadonnées, les limites et les conditions d’usage de ces accès sont à vérifier avant de choisir les intégrations initiales (Q27).
- Choix à reprendre — modalités de connexion et de récupération d’accès, modalités de classement et de collecte, rendu du fil et du lien d’origine. Les versions et modalités de livraison restent à déterminer dans la phase de planification.

## Vocabulaire

Le glossaire proposé pour le contexte produit est `GLOSSARY.md` à la racine. Termes convenus pendant l’entretien, à promouvoir avec le manifeste documentaire approuvé.

| Terme | Sens convenu | Provenance |
| --- | --- | --- |
| Veillup | Unité du fil qui représente une publication d’origine. | Q10 |
| Publication d’origine | Publication externe représentée dans le fil et prise comme référence pour la déduplication et le partage. | Q7, Q16 |
| Source | Site ou organisation qui a publié l’original, utilisé pour l’attribution et les filtres. | Q21, Q26 |
| Canal de collecte | Moyen d’obtenir l’entrée de publication ou le lien vers l’original. Un service qui relaie un article peut jouer ce rôle. | Q20, Q26 |
| Thématique | Catégorie dont le suivi influence durablement la sélection du fil. | Q5, Q13 |
| Favori | Veillup mis de côté volontairement par la personne. | Q6, Q15 |
| Veillup vu | Veillup qui a été affiché comme élément principal du fil pour la personne. | Q11, Q18 |

Le terme « lu » correspond au marquage écarté du MVP. Le suivi de sujets reste une piste dont le sens sera précisé si elle fait l’objet d’un cadrage.
