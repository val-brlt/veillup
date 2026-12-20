# Feuille de route de Veillup

Périmètre `mvp`. La première affectation a été approuvée le 20 décembre 2026 pour la livraison interne 0.1.0. Les huit tickets détaillés et leurs dépendances ont été approuvés. Le contrat porte l'état de la revue du package et de la publication.

Sources de référence : [MVP](../MVP.md), [backlog](../BACKLOG.md), [UX approuvée](../ux/UX-SUMMARY.md), [architecture](../architecture/ARCHITECTURE.md), [conception technique](../architecture/TECHNICAL-DESIGN.md), [contrat de planification](PLANNING-CONTRACT.json). Le dépôt cible est [val-brlt/veillup](https://github.com/val-brlt/veillup). Aucune version livrée identifiée, aucun état de développement ni de livraison déduit.

## 0.1.0 — Premier parcours technique de bout en bout

Version initiale planifiée (SemVer, baseline inconnue). Le résultat attendu est une livraison interne reproductible, testable sur l'émulateur Android avec serveur et base de test locaux, collectes directes admissibles et fil général accessible après connexion. Les contrôles intermédiaires sont les résultats vérifiables des tickets. L'accès réellement autorisé à chaque liste conditionne son activation.

| Changement | Résultat de livraison | Dépendances |
| --- | --- | --- |
| `CHANGE-poste` | Node/JDK/SDK compatibles, émulateur, ADB/Logcat, Maestro, Docker Compose et Python joignables depuis Codex | — |
| `CHANGE-socle-serveur` | Fastify/PostgreSQL testables, migrations et données synthétiques, accès et récupération du compte en test, contrat REST/OpenAPI et vérifications reproductibles | `CHANGE-poste` |
| `CHANGE-socle-android` | Build de développement Expo installé, API de test atteignable, preuve Maestro | `CHANGE-poste`, `CHANGE-socle-serveur` |
| `CHANGE-collecte-initiale` | Résultat documenté pour les quatre listes OpenAI/Anthropic, collecte autorisée, normalisation, déduplication, rejeu, concurrence, isolation des pannes et provenance | `CHANGE-socle-serveur` |
| `CHANGE-fil-general` | Un compte de test parcourt les veillups réellement collectés et peut ouvrir leur source. La suite se charge sans répétition sur un parcours et le résultat d'une collecte partielle reste utilisable. | `CHANGE-socle-android`, `CHANGE-collecte-initiale` |

Cette livraison défend les tranches vérifiables de FEAT-001, FEAT-002, FEAT-006, FEAT-009, FEAT-010 et FEAT-011. Les couvertures complètes restent celles de leurs fiches canoniques. Les références aux parcours, écrans et interactions ainsi que les critères de changement et de tickets figurent dans le [contrat](PLANNING-CONTRACT.json).

### Tickets détaillés

| Ticket | Dépendances directes | Issue |
| --- | --- | --- |
| 1. Préparer l’environnement de développement Windows | — | https://github.com/val-brlt/veillup/issues/1 |
| 2. Démarrer le serveur de test et vérifier l’accès au compte | 1 | https://github.com/val-brlt/veillup/issues/2 |
| 3. Compiler et tester le premier client Android connecté | 2 | https://github.com/val-brlt/veillup/issues/3 |
| 4. Collecter les actualités OpenAI avec une identité de source stable | 2 | https://github.com/val-brlt/veillup/issues/4 |
| 5. Vérifier et intégrer les publications de recherche OpenAI | 4 | https://github.com/val-brlt/veillup/issues/5 |
| 6. Intégrer les articles Claude d’Anthropic | 4 | https://github.com/val-brlt/veillup/issues/6 |
| 7. Vérifier et intégrer les actualités Anthropic | 4 | https://github.com/val-brlt/veillup/issues/7 |
| 8. Parcourir sur Android les veillups réellement collectés | 3, 5, 6, 7 | https://github.com/val-brlt/veillup/issues/8 |

Les tickets 3 et 4 deviennent candidats lorsque le socle serveur est réalisé. Les trois intégrations complémentaires partagent les règles introduites dans le ticket 4. Chaque résultat de faisabilité est indépendant et le dernier ticket réunit les preuves des quatre listes. Au moment de la planification, le ticket 1 est seul candidat sans prédécesseur. Les outils et accès du poste restent à vérifier en développement.

Jalon de version GitHub : https://github.com/val-brlt/veillup/milestone/1. Project : https://github.com/users/val-brlt/projects/2. Les dépendances natives et le label `ready-for-agent` font partie de la publication et de sa réconciliation.

## Suites du MVP sans affectation

- **Après les premières collectes.** Décider du mode de classification et de la liste de catégories (`Q-classification`) et des auteurs couvrant IA, développement logiciel et infrastructure (`Q-catalogue`). Démontrer la disponibilité d'un texte original dont la lecture est autorisée. Ces décisions conditionnent notamment FEAT-004, le filtre Catégorie de FEAT-005 et l'extension du catalogue de FEAT-009/010.
- **Parcours restants.** Achever FEAT-001, FEAT-002 et FEAT-006 (récupération et reconnexion complète, parcours de lecture autorisée et partage) et les actions et préférence persistantes de FEAT-003, FEAT-004, FEAT-005, FEAT-007 et FEAT-008. Les dépendances fonctionnelles sont celles du MVP et des contrats approuvés : compte et identité stable, fil et état vu pour l'ordre, classement avant suivi et filtrage Catégorie, préservation des favoris lors du masquage.
- **Mise en service.** Vérifier les conditions réelles d'hébergement OCI et quotas, adresse HTTPS et Android App Links, délivrance Brevo, sauvegarde/purge/restauration et copie hors OCI, distribution de l'APK signé, essais sur téléphone physique et TalkBack. Voir `Q-deployment-proof` et `Q-versions` du contrat d'architecture.

Les fonctionnalités et contrôles restants conservent leur périmètre approuvé, sans numéro de version ou ticket d'exécution fixé. Les évolutions futures figurent dans le [backlog fonctionnel](../BACKLOG.md).

## Jalon MVP

Le jalon fonctionnel MVP reste ouvert. Son achèvement exige la livraison des onze fonctionnalités indispensables et la preuve de tous les [critères de réussite](../MVP.md#objectifs-et-crit%C3%A8res-de-r%C3%A9ussite) : fil alimenté après connexion, lecture du texte original autorisé, priorité des veillups jamais vus, préférences et favoris persistants, collecte directe couvrant les trois domaines avec déduplication et continuité en cas d'incident. Le MVP fonctionne sans modèle d'intelligence artificielle.

Le contrat REST/JSON consommé par l'APK installé et les comportements utilisés par les personnes constituent les frontières de compatibilité décrites dans l'architecture. Les versions initiales de la série `0.x.y` restent en développement et les critères de stabilité de `1.0.0` seront soumis à une décision humaine spécifique.

## Risques et conditions connues

- Les accès directs OpenAI Actualités et Articles Claude ont répondu ponctuellement le 16 décembre. Couverture et conditions à vérifier ; la méthode appropriée pour les compléments OpenAI Publications et Anthropic News reste un résultat des tickets. Les accès sans preuve demeurent désactivés.
- Le poste ne présente actuellement ni ADB, émulateur, Maestro ni Docker résolus dans le shell et l'alias Python WindowsApps échoue. Les versions Node et Java disponibles restent à mettre en cohérence avec la pile choisie. Aucun contrôle de l'application n'a encore été démontré.
- Les preuves de disponibilité, gratuité, délivrance, sauvegarde et distribution doivent être réunies avant mise en service externe. Aucun coût ou délai de réalisation estimé.
