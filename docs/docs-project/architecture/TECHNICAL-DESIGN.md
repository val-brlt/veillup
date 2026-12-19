# Conception technique du MVP de Veillup

**État** — Approuvé le 19 décembre 2026 pour le périmètre de démarrage du `mvp`. La conception se fonde sur le [MVP approuvé](../MVP.md), le [glossaire](../../../GLOSSARY.md), le [résumé UX](../ux/UX-SUMMARY.md), le [contrat UX v2](../ux/UX-CONTRACT.json) et la [galerie r2](../ux/mockups/index.html). L’[architecture globale](ARCHITECTURE.md) conserve les choix de pile acceptés. Les travaux applicatifs restent à construire.

## Objectifs du design et découpage

Les six modules sont nouveaux au regard de l’état du dépôt. Les identifiants techniques ci-dessous sont définis par ce dossier de conception. Ils servent au [contrat d’architecture](ARCHITECTURE-CONTRACT.json).

| Module | Responsabilité et données | Dépendances techniques |
| --- | --- | --- |
| `MOD-android` | Interface mobile conforme à la galerie, navigation, session sécurisée, lecture et gestes, état local de parcours et filtres | Compte, fil, personnalisation, actions via HTTP |
| `MOD-account` | Compte, session et récupération Better Auth. Fournit le contexte du compte autorisé | PostgreSQL, Brevo |
| `MOD-collection` | Auteurs, accès directs, collecte, provenance, métadonnées et lecture autorisée, identité stable de source | Auteurs, PostgreSQL |
| `MOD-personalization` | Catégories, préférences suivies et correspondances. Règles de classification à établir | Compte, collecte |
| `MOD-actions` | Vu, favoris, masquage et rétablissement | Compte, collecte |
| `MOD-feed` | Sélection, ordre, pagination et représentations du fil | Compte, collecte, personnalisation, actions |

Une base de code serveur TypeScript permet de lancer séparément API et collecteur. L’API compose les interfaces des modules. Les adaptateurs d’accès direct réutilisent les règles de normalisation et d’admission communes, avec des tests d’échantillons synthétiques propres à chaque auteur. Le collecteur conserve les métadonnées éditoriales disponibles pour soutenir la future décision de classement, sans déterminer aujourd’hui les règles ni les catégories.

## Périmètre de démarrage approuvé

Le 19 décembre 2026, à la proposition de préparer son environnement, le socle technique et les quatre listes OpenAI et Anthropic en premier, l’utilisateur a répondu « je valide ». Ces travaux constituent le périmètre de démarrage de l’objectif MVP. Les résultats ci-dessous définissent les preuves attendues et les dépendances techniques nécessaires à la préparation des travaux.

| Résultat vérifiable | Critères techniques | Dépendances |
| --- | --- | --- |
| Poste Windows préparé pour le développement et les tests | Les outils installés par l’utilisateur sont accessibles dans Codex, notamment Node LTS, JDK, SDK Android, émulateur, `adb`, Maestro, Docker Compose et Python 3 pour le Toolkit. Vérifier les versions et l’accès à l’émulateur et au moteur Docker. | Premier ticket de préparation demandé par l’utilisateur. Débloque le build mobile et l’environnement serveur local. |
| Socle serveur et base de test reproductibles | Démarrer Fastify et PostgreSQL dans un environnement isolé, appliquer les migrations Drizzle, vérifier les schémas HTTP et les règles de session Better Auth avec données et e-mails de test. | Poste prêt et versions compatibles. |
| Socle Android testable | Compiler et installer un premier build de développement Expo, atteindre l’API de test selon la configuration locale, lancer un scénario Maestro et lire les logs et captures. | Poste prêt, avec API de test pour le scénario intégré. |
| Collecte directe et déduplication sur les premières listes | Établir pour chaque liste la méthode d’accès autorisée et sa couverture, valider les métadonnées originales, tester un rejeu, la panne d’un accès et la déduplication de la même source. Exercer les deux flux observés et établir l’accès approprié aux compléments OpenAI Publications et Anthropic News. | Socle serveur et base, règles d’identité et validation des conditions de chaque accès. |
| Vérification des publications collectées | Retrouver les veillups admissibles dans un parcours général de test, vérifier l’URL originale, le titre, la date et l’auteur, conserver les signaux éditoriaux disponibles pour examiner ultérieurement le classement. | Collectes autorisées et dédupliquées, socles serveur et Android. |

Les questions portant sur les méthodes d’accès et leur couverture correspondent à des résultats de vérification des premières intégrations. Un accès dont les conditions restent indéterminées reste en attente d’activation pendant que les autres avancent. La collecte et la restitution générale des publications précèdent le choix des catégories, l’intégration d’autres auteurs pour couvrir les trois domaines, et les vérifications complètes des parcours de personnalisation. Le MVP conserve l’ensemble de ses fonctionnalités. La planification déterminera les travaux détaillés, les affectations de release et leurs dépendances ; le périmètre de démarrage approuvé porte sur l’ordre de réalisation et les résultats initiaux.

## Modèle de données logique

| Identifiant | Donnée et propriétaire | Relations et invariants |
| --- | --- | --- |
| `DATA-account` | Identité et sessions, Compte | Identifiant stable de compte. Sessions validées et révocables, liens de récupération expirables à usage unique. |
| `DATA-author` | Auteur, Collecte | Identité de l’organisation éditrice et nom commun à l’affichage et au filtre, statut d’activation. |
| `DATA-access` | Accès de collecte, Collecte | Plusieurs accès possibles par auteur. URL, mode d’accès, état d’activation, cadence, limites d’usage, provenance, conditions d’affichage et dernier succès. |
| `DATA-veillup` | Source d’origine et veillup, Collecte | Un identifiant stable par original, URL d’origine validée, auteur, titre et date d’origine. Descriptions, image et texte optionnels selon les droits. |
| `DATA-source-alias` | Adresses équivalentes et observations, Collecte | Un lien validé désigne au plus un veillup, provenance par accès et preuve d’équivalence le cas échéant. |
| `DATA-chapter` | Chapitres ou texte disponible, Collecte | Rattachés au veillup, titre et ordre originaux lorsque structurés. Page Article quand texte autorisé sans chapitres. |
| `DATA-topics` | Catégories et rattachements, Personnalisation | Associations plusieurs à plusieurs entre veillups et catégories. Liste et attribution à définir après observation des accès. |
| `DATA-followed-topics` | Suivi de thématiques, Personnalisation | Associations uniques compte-catégorie. La liste vide signifie sélection générale des auteurs actifs. |
| `DATA-user-state` | Vu, favori et masquage, Actions | États distincts par paire compte-veillup. Masquer préserve le favori. Répéter une action conserve le même résultat. |
| `DATA-feed-journey` | Parcours du fil, Fil | Ordre des identifiants figé au début du parcours, compte propriétaire, filtres courants et continuation. Identifiants uniques dans le parcours. |

Le modèle logique laisse l’organisation physique des tables et index à l’implémentation. PostgreSQL fait respecter les contraintes d’unicité et d’intégrité, y compris lors de collectes simultanées. Les relations vers le compte et le veillup reposent sur leurs identifiants stables. Un rapprochement d’URL attesté conserve les références aux actions existantes. Des signaux contradictoires exigent une vérification avant rapprochement.

## Interfaces partagées

Le contrat métier REST utilisera JSON et OpenAPI, avec schémas de validation et de sérialisation Fastify. Les chemins ci-dessous sont des propositions de conception pour fixer les opérations entre modules. Better Auth fournit les routes et le protocole de session documentés par son intégration Expo. Les identifiants exposés sont opaques et les dates distinguent publication, collecte et événements utilisateur. Les réponses privées sont servies dans le contexte du compte authentifié.

| Interface | Opérations et représentations | Autorité et erreurs |
| --- | --- | --- |
| `IFACE-auth` | Création, connexion, récupération et déconnexion via Better Auth. Identité stable et session vérifiable | Compte. Réponse de récupération générique, expiration du lien, invalidation de session. Accès refusé si session invalide. |
| `IFACE-feed` | Création d’un parcours avec filtres, page suivante à l’aide du jeton de continuation, lecture des pages d’un veillup. Données de présentation, chapitres autorisés, état du veillup et lien d’origine | Fil. Parcours lié au compte et aux critères d’origine. Erreur rejouable au chargement, fin de parcours explicite. |
| `IFACE-preferences` | Lire les catégories et auteurs disponibles, lire et enregistrer les thématiques suivies. Filtre ponctuel fourni lors de la création du parcours | Personnalisation. Association au compte de session, validation des catégories existantes. Le classement reste à définir. |
| `IFACE-actions` | Déclarer le veillup vu, définir favori actif/inactif, définir masquage actif/inactif, lire favoris et veillups masqués | Actions. État cible idempotent. Aucun identifiant de compte fourni par le client ne détermine l’autorité. |
| `IFACE-collection` | Déclencher un accès échu ou un accès précis depuis l’exploitation, produire une observation normalisée et un résultat d’exécution, exposer les veillups admissibles aux modules de consultation | Collecte. Autorisation d’accès distincte du client public. Erreurs isolées par accès, rejeu possible, publication admise après validation. |
| `IFACE-selection` | Fournir les critères de sélection et les associations thématiques applicables au fil à la création du parcours | Personnalisation. Les thématiques partagent une logique OU. Les filtres restreignent cette sélection. Liste vide et résultat vide sont distincts. |

L’API retourne des erreurs structurées distinguant requête invalide, session absente ou expirée, ressource inaccessible, limitation et erreur temporaire. Une modification échouée peut être répétée en transmettant l’état cible ou le même identifiant de parcours. La lecture d’éléments d’un autre compte est refusée. Les représentations et comportements utilisés par les APK installés sont préservés pendant les mises à jour compatibles. Les incompatibilités feront l’objet d’une décision de migration documentée.

## Parcours principaux

### FLOW-001 — Accès au compte et premier fil

SCREEN-001, SCREEN-002, SCREEN-003, SCREEN-004 et SCREEN-007, avec ACT-001 à ACT-004. Better Auth crée et valide la session. L’identité du compte demeure stable après récupération. Le catalogue est alimenté en amont pour donner un premier fil exploitable. L’API et le collecteur ont des cycles de vie indépendants. Une erreur de connexion reste récupérable conformément à l’UX.

La récupération envoie un lien depuis Brevo via une URL de confiance, expire le jeton et permet l’accès au même compte. Le point d’entrée HTTPS avec Android App Links devra prouver l’association du domaine et de l’APK. Le mot de passe mis à jour révoque les sessions selon une configuration à vérifier. Le secret de session reste dans le stockage sécurisé Android, et la déconnexion invalide la session côté serveur. Les favoris et thématiques subsistent lors d’une reconnexion autorisée.

### FLOW-002 — Collecte, ordre et lecture du fil

SCREEN-004, ACT-005 à ACT-010. Le collecteur interroge chaque accès autorisé à son échéance ou lors d’un déclenchement manuel. L’adaptateur détecte la publication d’origine, extrait les métadonnées, valide les champs nécessaires et applique la politique d’affichage. Les requêtes conditionnelles sont employées lorsque disponibles. Les erreurs, limites HTTP et délais des auteurs sont pris en compte sans supprimer les veillups existants.

Les quatre listes initiales choisies par l’utilisateur sont les suivantes.

| Auteur | Liste | État observé le 16 décembre 2026 |
| --- | --- | --- |
| OpenAI | [Actualités](https://openai.com/fr-FR/news/) | Flux RSS direct `https://openai.com/news/rss.xml` répondu 200, 1 472 entrées. Couverture et droits d’affichage à vérifier. |
| OpenAI | [Publications de recherche](https://openai.com/fr-FR/research/index/publication/) | Certaines publications retrouvées dans le RSS précédent. Deux liens exacts de cartes système absents du relevé. Complément direct à établir. |
| Anthropic | [News](https://www.anthropic.com/news) | HTML répondu 200. Accès officiel RSS/Atom non confirmé. Adapter le mode d’accès aux conditions de l’auteur. |
| Anthropic | [Articles Claude](https://claude.com/fr/resources/articles) | Flux `https://claude.com/resources/articles/rss.xml` répondu 200, 46 entrées. Deux liens comparés à la liste française et retrouvés. |

Les contrôles HTTP étaient ponctuels. Les flux fournissent une piste pour mutualiser le parseur RSS/Atom TypeScript (Feedsmith candidat). Les intégrations spécifiques s’ouvrent au cas par cas, en fonction de la couverture et des droits établis. La route RSSHub Anthropic News constitue une référence technique à examiner avec sa licence et les conditions du site. L’utilisation directe et les quatre listes constituent les choix approuvés. La couverture globale doit inclure aussi le développement logiciel et l’infrastructure. Le contenu intégré reste conditionné aux droits de réutilisation.

Après validation ou déduplication, le veillup conserve son identité stable. Un lien identique ou un alias attesté converge vers le même veillup, y compris lors de deux collectes concurrentes. Deux originaux sur la même annonce restent distincts. Les entrées invalides sont exclues de la sélection, et l’information disponible lors de la collecte permet le diagnostic.

Le serveur commence un parcours en établissant la liste admissible des identifiants après filtres et état de masquage. Les jamais vus précèdent les vus, chaque groupe est trié par date de publication décroissante et identifiant stable en cas d’égalité. Les pages suivantes se réfèrent à cet ordre. Le client charge la présentation et la lecture selon les besoins du parcours. Seul l’affichage principal déclenche l’enregistrement du vu. Une relance de chargement reprend la continuation connue. Les nouvelles publications et les changements du vu influent sur le parcours suivant. Un masquage retire immédiatement le veillup du parcours en cours. Les contrôles du carrousel restent disponibles pendant la lecture du texte long. L’ouverture et le partage utilisent la même URL originale. Les paramètres de taille, expiration et nettoyage des parcours seront fixés avec la mesure de volume.

### FLOW-003 — Suivi de thématiques et filtres

SCREEN-004, SCREEN-005, SCREEN-007, SCREEN-008 et ACT-011 à ACT-013. Les thématiques suivies sont conservées sur le compte. Le fil général part du catalogue actif lorsque le suivi est vide. Une sélection avec thématiques utilise l’union des veillups associés à ces thématiques. Les filtres Auteur et Catégorie réduisent la sélection d’un nouveau parcours et restent affichés lorsque la sélection est vide. Le nom d’auteur est unique dans le sens métier, cohérent entre la présentation et le filtre.

Le classement et la liste des catégories restent à définir après intégration de plusieurs accès, selon la décision explicite de l’utilisateur. Le module de personnalisation pourra exploiter les informations éditoriales collectées. Le suivi et le filtre Catégorie restent nécessaires au MVP, et leur preuve dépend de cette décision. Le filtre Auteur et le fil général peuvent être vérifiés indépendamment.

### FLOW-004 — Favoris et masquage

SCREEN-004, SCREEN-006, SCREEN-007, SCREEN-009 et ACT-014 à ACT-017. L’ajout et le retrait d’un favori modifient l’état correspondant du compte. La liste des favoris conserve les veillups masqués. Le masquage retire immédiatement le veillup du fil et permet une action de rétablissement. Les veillups masqués restent accessibles depuis le compte. Après rétablissement, le veillup suit les règles d’admissibilité et d’ordre courantes. Les opérations sont répétables et leurs erreurs permettent de rétablir l’état effectif confirmé par le serveur.

## Sécurité, exploitation et coût

L’API est exposée en HTTPS via Caddy sur la VM Oracle. Les services internes et les ports de PostgreSQL restent privés. Les accès directs de collecte doivent être validés par configuration, avec contrôle des destinations et redirections afin de limiter les requêtes vers des ressources internes. Les documents issus des auteurs sont des données non fiables. La représentation intégrée utilise une lecture sûre et préserve le texte autorisé ; les scripts et comportements exécutables des documents restent désactivés. Les secrets serveur, clés de signature et identifiants d’exploitation sont conservés dans un stockage approprié et exclus du client et du dépôt.

Les requêtes privées sont autorisées à partir de la session, y compris les curseurs du fil et les listes utilisateurs. Les logs d’exploitation peuvent inclure identifiants de corrélation, accès de collecte, résultat et dernière exécution réussie, avec rédaction des mots de passe, jetons et données personnelles. Le dispositif de récupération et ses protections contre les abus, la durée de session et ses configurations restent à éprouver avec Better Auth. Les questions de droits et de traitement des données sont à vérifier pour les usages effectifs.

Le job systemd planifie la collecte par défaut toutes les six heures, avec cadence propre à chaque accès, limitation des chevauchements et traitement des reprises. L’API reste indépendante. Une VM gratuite éligible et une région sont à confirmer. Les ressources et frais éventuels sont vérifiés avant création. Les services Compose s’appuient sur les versions compatibles avec Linux ARM64 si Ampere A1 est retenue.

Une sauvegarde PostgreSQL est exportée chaque nuit et avant chaque migration. Les sept derniers exports quotidiens réussis sont conservés dans la limite du stockage gratuit, avec prise en compte des exports de migration. La purge supprime les archives anciennes éligibles après contrôle des points de restauration valides et de l’espace disponible. Une insuffisance de marge sans suppression sûre signale un échec. La procédure protège la dernière sauvegarde valide, contrôle l’intégrité du transfert, et vérifie une restauration isolée incluant comptes, états utilisateurs et catalogue. Prendre en compte l’invalidation des sessions lors d’une reprise. Les durées de restauration et la taille réelle des archives seront mesurées. En conditions normales de sauvegardes réussies, la cadence quotidienne vise environ une journée maximale d’écritures perdues. La copie de secours hors compte OCI, sa cadence et son stockage restent à préciser.

## Préparation et vérification autonome

| Capacité | État constaté | Cible et preuve attendue |
| --- | --- | --- |
| Poste Windows et Android | Versions Node 26.15.0, npm 12.2.3 et Java Corretto 25.0.2 observées le 16 décembre 2026. `adb` non résolu, SDK et Android Studio non trouvés aux emplacements vérifiés. Compatibilité à établir. Le 19 décembre, `python.exe` WindowsApps échoue et `py` est absent ; le validateur Toolkit a réussi via Python 3 portable déjà présent. | Première issue à la demande de l’utilisateur. Préparer Android Studio, plateforme et outils SDK compatibles Expo, AVD, JDK et Node LTS compatibles, variables `ANDROID_HOME` et `JAVA_HOME`, `adb`, Maestro et Docker Compose. Rendre Python 3 maintenu accessible pour les validateurs du Toolkit. Depuis un nouveau terminal Codex, vérifier les versions, l’émulateur démarré (`adb devices -l` et démarrage terminé), lecture Logcat, Maestro accessible, Docker Engine Linux accessible et Compose exécutable. |
| Construction mobile et gestes | Application absente, UX r2 approuvée après contrôles de la galerie | Build de développement Expo installé et lancé sur l’émulateur, scénario Maestro de gestes, captures et journaux. APK autonome de distribution signé, essai sur appareil physique et lecture avec TalkBack. |
| Environnement serveur | Aucun runtime applicatif ni base Veillup configurés | Services de test démarrables via commandes documentées, base synthétique, migration sur base vide et existante, job de collecte manuel, arrêt et restauration déterministes. |
| API et comptes | Aucun contrat exécutable ni intégration Better Auth | Tests de routes Fastify, validation des schémas, session expirée, accès à un autre compte refusé, récupération par e-mail capturé localement. Vérifier la délivrance réelle et Android App Links séparément. |
| Collecte et résilience | Deux flux observés et accès spécifiques restant à confirmer | Tests de normalisation à partir d’échantillons autorisés, champs manquants, droits de lecture, échec d’un accès, reprise, redirection inattendue, rejeu et concurrence. Preuve de couverture des listes retenues et de la couverture MVP. |
| CI et qualité | Aucun workflow CI ni test actif identifié | Commandes de lint, vérification des types, tests serveur et client, PostgreSQL éphémère, vérification des contrats et migrations. GitHub Actions dans les quotas gratuits, contrôles d’échec et de succès, tests Maestro locaux et CI Android sélective après mesure. |
| Reprise et distribution | Aucun serveur déployé, sauvegarde créée ni APK construit | Sauvegarde, purge, restauration sur base isolée, reprise de VM, vérification des règles HTTPS, signature et mise à jour de l’APK. Contrôles de quotas et confirmation des exigences Android de distribution. |

Les preuves seront produites progressivement par les travaux de développement. Les versions sélectionnées, les commandes d’installation, démarrage, arrêt, réinitialisation de données synthétiques et diagnostic seront documentées après exécution. Les recommandations de tests natives sont `fastify.inject()` et tests Node pour le serveur, Jest avec `jest-expo` et React Native Testing Library pour le client, Maestro pour les parcours Android. Les tests qui portent sur les contraintes, transactions ou concurrence emploient PostgreSQL, avec des fixtures contrôlées. Les tests évitent les comptes et secrets réels.

## Traçabilité et dépendances

| Fonctionnalité | Modules responsables et parcours | Vérification clé |
| --- | --- | --- |
| FEAT-001 | Compte, Android, Fil, FLOW-001 | Compte créé et fil déjà alimenté, reconnexion et récupération au même identifiant, session révoquée. |
| FEAT-002 | Fil, Collecte, Android, FLOW-002 | Affichage d’un veillup par écran, pagination, texte et chapitres disponibles, admissibilité avec données facultatives manquantes. |
| FEAT-003 | Fil, Actions, Android, FLOW-002 | Principal vu, ordre stable sans doublon pendant un parcours, priorité jamais vu à la reprise. |
| FEAT-004 | Personnalisation, Compte, Fil, Android, FLOW-003 | Choix persistants, logique OU des thèmes, catalogue actif en absence de suivi. Classement en attente. |
| FEAT-005 | Personnalisation, Fil, Android, FLOW-003 | Nom d’auteur cohérent, intersection avec sélection, résultat vide avec filtres actifs. Filtre Catégorie dépend du classement. |
| FEAT-006 | Fil, Android, FLOW-002 | Même URL d’origine ouverte et partagée, accessible sans compte Veillup. |
| FEAT-007 | Actions, Compte, Android, FLOW-004 | Favori persistant, conservé après masquage, retrait volontaire. |
| FEAT-008 | Actions, Fil, Android, FLOW-004 | Masquage immédiat, préservation du favori, rétablissement avec les règles courantes. |
| FEAT-009 | Collecte, Fil, FLOW-001 et FLOW-002 | Auteurs actifs couvrant les trois domaines et fil préalimenté. |
| FEAT-010 | Collecte, Fil, FLOW-002 | Collecte directe et périodique, métadonnées obligatoires, lecture autorisée, panne isolée. |
| FEAT-011 | Collecte, Fil, FLOW-002 | Même publication unique, publications originales distinctes conservées. |

Les fondations de poste, serveur, base et tests débloquent les intégrations initiales. Le catalogue et la collecte fournissent les publications du premier fil. L’identité stable débloque la persistance des actions. Les états du compte et la sélection fondent le parcours du fil. Le classement dépend de l’observation des accès et débloque le suivi et le filtre Catégorie. La préparation des premiers accès et du fil général présente un sous-ensemble technique vérifiable, tandis que le MVP approuvé exige toutes ses fonctionnalités. Aucune affectation de version ni ticket n’est créée à ce stade.

## Décisions ouvertes

| Identifiant | Question | Impact |
| --- | --- | --- |
| `Q-classification` | Mode de classement sans IA et liste initiale de thématiques, explicitement différés jusqu’à l’observation des premières collectes | Préalable à l’implémentation du classement, du suivi FEAT-004 et du filtre Catégorie de FEAT-005, FLOW-003. Le modèle d’associations et les interfaces restent compatibles avec ce choix à venir. |
| `Q-initial-access` | Accès direct suffisamment couvert et autorisé aux quatre listes choisies, notamment publications OpenAI absentes du RSS et Anthropic News | Résultat de vérification des intégrations au cas par cas. Conditionne l’activation et la validation de chaque accès. Les deux flux observés constituent une base de vérification. |
| `Q-catalogue` | Choix et preuve de couverture des auteurs actifs dans les trois domaines, plus disponibilité d’un exemple de texte original autorisé | Préalable à la validation complète de FEAT-009 et du scénario de lecture intégrée de FEAT-002. La première phase porte sur les quatre listes retenues ; l’extension du catalogue suivra une décision explicite. |
| `Q-deployment-proof` | Région, disponibilité VM et nom, quotas OCI/Brevo/GitHub, délivrance, TLS et vérification Android, test des sauvegardes et récupération hors compte OCI | Conditions de mise en service à démontrer. La cible technique est choisie. |
| `Q-versions` | Versions cohérentes Expo, SDK Android/JDK, Node LTS, PostgreSQL et bibliothèques, appareils cibles et limites opérationnelles | Choix de mise en œuvre à vérifier lors des fondations, sur versions maintenues et environnement réel. |

**État du handoff** — Le dossier exact est approuvé pour le périmètre de démarrage le 19 décembre 2026. Les trois premières questions sont des dépendances de réalisation des intégrations et des fonctionnalités concernées. L’accord explicite sur le périmètre de démarrage permet d’en préparer la planification à partir de cette architecture. Les fonctionnalités et tâches qui dépendent de décisions ultérieures restent à détailler et à assigner après ces décisions. Les preuves de fonctionnement et de livraison restent attendues. Le contrat porte `approved`, `planning_ready: true` pour la planification bornée, sans release assignée.
