# Architecture de Veillup

**Statut du dossier** — Approuvé le 19 décembre 2026 pour le périmètre de démarrage. Les choix techniques consignés comme acceptés résultent des échanges des 16 et 19 décembre 2026.

## Objectif et périmètre

Veillup permet de découvrir des publications technologiques dans une application Android. Le [MVP approuvé](../MVP.md) couvre onze fonctionnalités, de l’accès au compte à la collecte des sources auprès de leurs auteurs, en passant par le fil, les thématiques suivies, les filtres, les favoris et le masquage. L’expérience de référence est le [contrat UX approuvé](../ux/UX-CONTRACT.json) et sa [galerie](../ux/mockups/index.html). Les termes métier suivent le [glossaire](../../../GLOSSARY.md).

Le dépôt contient actuellement les spécifications fonctionnelles et la galerie UX. Le code de l’application, le serveur, les données, les infrastructures et les contrôles d’exécution sont des cibles à construire. Le [design technique du MVP](TECHNICAL-DESIGN.md) précise les interfaces, données, dépendances, preuves attendues et décisions ouvertes.

Le 19 décembre 2026, l’utilisateur a approuvé un périmètre de démarrage comprenant la préparation de son environnement Windows, les fondations techniques et l’intégration des quatre listes OpenAI et Anthropic. Le classement sera examiné à partir des premières intégrations. Le [périmètre de démarrage](TECHNICAL-DESIGN.md#périmètre-de-démarrage-approuvé) précise les résultats vérifiables des travaux initiaux. Les onze fonctionnalités et les critères de réussite du MVP restent ceux de [MVP.md](../MVP.md).

## Contexte et topologie cible

```mermaid
flowchart LR
    Personne[Personne] --> Android[APK Android · Expo / React Native]
    Android -->|HTTPS JSON| Caddy[Caddy · adresse Duck DNS]
    subgraph OCI[Oracle Cloud · VM Linux]
        Caddy --> API[API Fastify · Better Auth]
        API --> PG[(PostgreSQL)]
        Timer[Planification systemd] --> Collecte[Collecteur Node.js]
        Collecte --> PG
        PG --> Export[Export PostgreSQL planifié]
    end
    Collecte -->|Accès directs autorisés| Auteurs[Auteurs de publications]
    API -->|E-mails de récupération| Brevo[Brevo]
    Export --> Stockage[(OCI Object Storage privé)]
    Android -->|Ouverture / partage| Auteurs
```

L’application lit et modifie les données du compte via l’API. La collecte est exécutée indépendamment du serveur HTTP à partir d’une même base de code. PostgreSQL garantit les invariants partagés. Une panne temporaire d’un auteur laisse disponibles les données collectées et permet de poursuivre les autres accès. Le collecteur ne possède pas de route publique d’exécution.

## Choix techniques acceptés

| Sujet | Choix et justification |
| --- | --- |
| Client | APK Android, React Native et TypeScript avec Expo et génération du projet natif (CNG). La compilation locale et le build de développement donnent accès à l’émulateur et à ADB. Cette configuration réduit l’entretien natif face à une gestion directe avec Community CLI. |
| Serveur | Node.js LTS, TypeScript, Fastify. Une application serveur modulaire et un processus de collecte indépendant permettent de réutiliser les règles métier et d’isoler les exécutions. |
| Base de données | PostgreSQL, Drizzle ORM avec `pg` et Drizzle Kit. Les relations, transactions et contraintes d’unicité servent l’identité du veillup et la continuité des données du compte. Les migrations SQL sont versionnées et vérifiables. |
| Contrat client | API REST/HTTP JSON documentée avec OpenAPI et validation côté Fastify. Le contrat explicite est testable depuis le terminal et évolue en tenant compte des APK installés. |
| Identité | Better Auth intégré à Fastify et PostgreSQL, e-mail et mot de passe, récupération d’accès par e-mail. L’intégration Expo utilise le stockage sécurisé du système et conserve la continuité de l’identifiant du compte. |
| Collecte | Accès directs choisis au cas par cas avec priorité aux flux ou API des auteurs. OpenAI et Anthropic sont les premiers auteurs à intégrer. L’identité stable du veillup est rattachée à l’URL originale et aux alias attestés. Cadence par défaut de six heures, adaptable par accès. |
| Fil | Ordre des identifiants admissibles établi au début d’un parcours, puis chargement progressif. Les modifications de l’état vu influent sur les parcours suivants. |
| Hébergement | Oracle Cloud Always Free avec objectif de 0 € par mois. Docker Engine et Docker Compose sur une VM Linux, planification via systemd. La capacité, les quotas et la région doivent être confirmés avant provisionnement. Une VM Ampere A1 implique des images et dépendances compatibles ARM64. |
| HTTPS | Sous-domaine Duck DNS gratuit et Caddy avec renouvellement TLS automatique. Le nom disponible et l’association Android App Links seront vérifiés avant distribution. |
| E-mails | Brevo Free pour les premiers envois. L’adresse d’expédition peut être temporairement réécrite par Brevo. Authentification d’un domaine d’envoi lorsqu’un domaine sera disponible. La délivrance réelle et la sécurité des liens restent à vérifier. |
| Sauvegardes | Export PostgreSQL quotidien vers Oracle Object Storage privé, sept derniers exports réussis dans la limite du quota, export avant migration et purge automatique. La procédure de restauration doit être testée. |
| Développement et distribution | Maestro, ADB et Logcat depuis le poste Windows. GitHub Actions dans les quotas gratuits pour les contrôles rapides et les tests d’intégration. APK autonome signé diffusé via GitHub Releases aux destinataires autorisés. |

Les versions exactes des dépendances seront choisies dans les versions stables maintenues et compatibles avec la version Expo et Node.js LTS sélectionnées. Le design détaillé conserve les options de migration et de vérification. La méthode de classement par thématique est différée à la demande de l’utilisateur jusqu’à l’observation des premières collectes.

## Alternatives examinées et références

- Android natif Kotlin et une application web installable ont été examinés pour le client. Le choix React Native en TypeScript avec Expo répond à l’APK demandé et permet des tests locaux, avec la contrainte de compatibilité du SDK Expo. La Community CLI reste une piste si les personnalisations natives essentielles l’exigent. [Compilation locale Expo](https://docs.expo.dev/guides/local-app-development/) · [CNG](https://docs.expo.dev/workflow/continuous-native-generation/)
- Une API regroupant collecte et HTTP dans le même processus simplifierait le démarrage, avec un cycle de vie commun aux requêtes et collectes. La séparation approuvée conserve la simplicité d’un serveur modulaire et permet les exécutions indépendantes. SQLite demande une coordination des écritures sur un même hôte. PostgreSQL permet les contraintes relationnelles et les accès concurrents nécessaires. Drizzle a été choisi avec son schéma TypeScript et migrations SQL inspectables face à Prisma ou à la gestion directe du SQL. [Contraintes PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html) · [Drizzle migrations](https://orm.drizzle.team/docs/migrations)
- Authentification hébergée Supabase et Firebase ont été comparées à Better Auth intégré à la pile existante. La décision préserve l’identité dans PostgreSQL et les preuves locales, avec exploitation des sessions et des e-mails par Veillup. REST et OpenAPI ont été retenus face à tRPC et GraphQL en raison du contrat HTTP explicite testable et des besoins déterminés des écrans. [Better Auth Expo](https://better-auth.com/docs/integrations/expo) · [Fastify OpenAPI](https://github.com/fastify/fastify-swagger)
- Les plateformes d’hébergement gratuites Northflank et Google Cloud Run avec Neon ont été comparées à Oracle. L’utilisateur a choisi Oracle malgré la charge d’exploitation d’une VM. Docker Compose facilite les reproductions locales face à des services Linux installés individuellement ou Podman/Quadlet. OCI indique des plafonds propres aux comptes Always Free et des conditions de récupération des VM inactives. Vérifier les quotas réellement disponibles. [Oracle Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) · [Docker Compose](https://docs.docker.com/compose/how-tos/production/)
- Brevo a été retenu après comparaison avec Resend et SMTP2GO dans le contexte où l’utilisateur ne possède pas encore de domaine. Le fournisseur documente la réécriture temporaire de l’adresse expéditrice, dont les conditions doivent être vérifiées. Le nom DNS gratuit Duck DNS et Caddy facilitent les premiers accès HTTPS, avec dépendance au nom fourni. [Brevo Free](https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan) · [Expéditeurs réécrits](https://help.brevo.com/hc/en-us/articles/14925263522578-Comply-with-Gmail-Yahoo-and-Microsoft-s-requirements-for-email-senders) · [Duck DNS](https://www.duckdns.org/about.jsp) · [Caddy HTTPS](https://caddyserver.com/docs/automatic-https)
- L’export logique quotidien PostgreSQL permet une récupération indépendante du disque de la VM et portable sur une autre instance. L’archivage continu WAL devient pertinent selon les objectifs de perte de données et de reprise. [Export PostgreSQL](https://www.postgresql.org/docs/18/app-pgdump.html) · [Restauration](https://www.postgresql.org/docs/18/app-pgrestore.html) · [Archivage continu](https://www.postgresql.org/docs/current/continuous-archiving.html)
- Maestro est préféré pour des scénarios Android déterministes depuis le terminal Windows, avec captures et rapports, face à Detox, Appium et e2e/agent-device. GitHub Actions permet des contrôles sur des environnements Linux propres, dans les limites de gratuité à contrôler. La distribution directe de l’APK signé par GitHub Releases évite les frais d’inscription Google Play pour les premiers essais, sous les conditions applicables de vérification développeur Android. [Maestro Windows](https://docs.maestro.dev/maestro-cli/how-to-install-maestro-cli) · [Tarifs et budgets Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions) · [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) · [Vérification Android](https://developer.android.com/developer-verification)

## Modules et responsabilités

| Module | Responsabilité | Interfaces et dépendances |
| --- | --- | --- |
| Client Android | Navigation, affichage principal du fil, lecture, gestes, actions, stockage sécurisé de session et gestion des états d’interface | Appelle le compte et l’API métier. Ouvre et partage le lien original via le système Android. |
| Compte | Identité, sessions, récupération et autorisation des requêtes | Better Auth, PostgreSQL, Brevo. Fournit l’identité authentifiée aux fonctions métier. |
| Collecte | Catalogue des auteurs et accès, normalisation, droits d’affichage, identité de source, déduplication et reprise | Accès directs, stockage partagé. Expose les publications admissibles à la consultation et les informations éditoriales disponibles à la personnalisation. |
| Personnalisation | Thématiques suivies par compte et critères ponctuels Auteur et Catégorie | Compte, catalogue et associations thématiques. La méthode de classement reste à établir. |
| Actions sur les publications | Enregistrement du vu, favoris, masquage, rétablissement par compte | Compte et identité stable du veillup. Le fil consulte les états via ce module. |
| Fil | Sélection admissible, ordre de parcours et pagination, présentation des données et chapitres disponibles | Compte, collecte, personnalisation, actions. Sert les représentations REST. |

Les modules serveur partagent PostgreSQL, avec responsabilité d’écriture explicite. Les règles d’accès à un compte sont vérifiées côté serveur. Les adaptateurs de collecte répondent à une interface commune pour permettre plusieurs modes d’accès et des essais déterministes.

## Données, sécurité et exploitation

- L’URL d’origine validée identifie la source. Un identifiant interne stable maintient le lien entre le veillup et les états utilisateur. Les alias ne sont rapprochés que lorsque leur équivalence est attestée. Les accès et leur provenance sont conservés pour permettre le diagnostic.
- Le titre, l’auteur, la date de publication originale et le lien sont obligatoires pour l’admission au fil. Les descriptions, images, texte et chapitres originaux ne sont exploités qu’en fonction de leur disponibilité et des droits de réutilisation. Le texte est rendu avec les caractères, la langue et l’ordre des chapitres de la source, au moyen d’une représentation de lecture sûre.
- Les favoris, le vu, le masquage et le suivi des thématiques dépendent de l’identifiant du compte vérifié par la session. PostgreSQL stocke les comptes, états et données du catalogue. Les listes de parcours sont temporaires et isolées par compte.
- Caddy constitue l’entrée HTTPS. Fastify et PostgreSQL résident dans le réseau des services. Les secrets serveur et de signature restent hors du dépôt et de l’APK. Les ports et identités d’administration sont restreints.
- Les sauvegardes sont stockées hors de la VM, dans un bucket privé, avec contrôle d’intégrité, purge et restauration testée. Une perte d’accès au compte OCI nécessite une copie de secours chiffrée hors de ce compte, selon un mécanisme à définir avant exploitation réelle.
- Les logs de l’API et de la collecte, la santé des services, la réussite de chaque accès de collecte et la dernière sauvegarde valide permettent de diagnostiquer les incidents. Les informations privées et secrets sont exclus des logs. La VM gratuite peut être indisponible ou récupérée par le fournisseur, et le délai réel de restauration reste à mesurer.

## Environnement et contrôle de livraison

Les commandes de projet doivent permettre à Codex de démarrer et arrêter un environnement isolé, appliquer les migrations, générer des données synthétiques, déclencher une collecte, tester l’API et exécuter des scénarios Android. Les outils de poste à prévoir sont Android Studio, SDK Android, émulateur, `adb`, JDK compatible, Node.js LTS, Maestro CLI et un moteur Docker avec Compose. Le premier ticket de préparation du poste Windows a été explicitement demandé par l’utilisateur. Le design technique détaille les preuves attendues et les dépendances.

Le contrat de l’API est documenté et vérifié par les tests serveur. Les contrôles de types, lint, migrations, tests des composants et intégrations sont automatisables sur GitHub Actions dans les quotas gratuits. Les vérifications Android sont exécutables sur l’émulateur local avec Maestro et complétées d’essais physiques. La distribution d’un APK signé nécessite un identifiant Android stable, une gestion sûre de la clé de signature et le respect des exigences de vérification du développeur au moment de la diffusion.

## État de la conception

La [conception technique](TECHNICAL-DESIGN.md) et le [contrat machine](ARCHITECTURE-CONTRACT.json) ont été approuvés pour le périmètre de démarrage. Le périmètre de démarrage approuvé comprend les vérifications de faisabilité des quatre accès. Les choix d’accès spécifiques sont des résultats attendus de ces intégrations, avec activation conditionnée aux preuves. La sélection des autres auteurs et le classement seront examinés après observation de plusieurs accès. Le modèle de données et les interfaces permettent cette progression. La planification peut organiser le périmètre de démarrage et identifier les dépendances des travaux ultérieurs. Les fonctionnalités nécessitant une décision ultérieure restent à détailler. Aucune version logicielle ni affectation de release n’est définie à ce stade.
