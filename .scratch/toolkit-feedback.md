# Journal du pilote Project Toolkit Skills v0.5.0

Ajouter une fiche sur demande de l’utilisateur ou lorsqu’un dysfonctionnement concret du toolkit est constaté. Consigner uniquement les faits et mesures disponibles. Le développement de l’application reste prioritaire.

Les observations peuvent concerner le Toolkit (instructions et prérequis), Codex (choix et exécution des actions) ou l’environnement (configuration, accès et outils disponibles). Distinguer leurs responsabilités lorsqu’un même incident en implique plusieurs.

## Modèle à copier

### Identifiant — PT-<numéro>

- **Date** (AAAA-MM-JJ) —
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** —
- **Comportement attendu** —
- **Comportement observé** —
- **Impact** —
- **Gravité** (bloquant, gênant ou amélioration) —
- **Éléments de preuve disponibles** —
- **Contournement éventuel** —
- **Statut** —

## Observations

### Identifiant — PT-001

- **Date** (AAAA-MM-JJ) — 2026-12-15
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-init`, vérification préalable du catalogue Codex.
- **Comportement attendu** — Le catalogue Codex chargé depuis la racine de Veillup expose les skills installés dans `.agents/skills/`.
- **Comportement observé** — La première session utilisait `C:\Users\valen\Documents\ChatGPT\veillup`. Les skills étaient installés dans `C:\Users\valen\Documents\projet\veillup` et absents du catalogue de la session.
- **Impact** — Le lancement natif de `project-init` était indisponible dans ce contexte. La découverte a été réalisée en lisant ses instructions dans le dépôt.
- **Gravité** (bloquant, gênant ou amélioration) — gênant.
- **Éléments de preuve disponibles** — À la reprise, `skills/list` du serveur Codex détecte les 40 skills du Toolkit à la racine de `Documents\projet\veillup`, dont `project-init` est activé avec la portée dépôt. Le même contrôle ne détecte aucun skill du Toolkit pour `Documents\ChatGPT\veillup`.
- **Contournement éventuel** — Ouvrir Codex depuis la racine Git `C:\Users\valen\Documents\projet\veillup`. Les commandes d’initialisation de cette reprise ciblent explicitement ce dossier.
- **Statut** — Résolu. Dans l’extension Codex de VS Code, `Get-Location` et `git rev-parse --show-toplevel` pointent vers `C:\Users\valen\Documents\projet\veillup`. `project-init` est disponible. L’utilisateur confirme que `project-scoping` est désormais disponible et que son exécution native a abouti.

### Identifiant — PT-002

- **Date** (AAAA-MM-JJ) — 2026-12-15
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-init`, vérification des capacités du tracker pour `project-planning`.
- **Comportement attendu** — Vérifier l’accès aux jalons et les opérations requises sur GitHub Issues pour la planification.
- **Comportement observé** — Le connecteur GitHub a refusé la consultation des jalons lors de la première session et à la reprise. La commande `gh` était indisponible lors de la première session.
- **Impact** — Le blocage initial empêchait de vérifier la lecture des jalons. Les opérations d’écriture requises pour la planification restent à vérifier.
- **Gravité** (bloquant, gênant ou amélioration) — gênant.
- **Éléments de preuve disponibles** — L’appel en lecture sur `/repos/val-brlt/veillup/milestones` renvoie HTTP 400, car le connecteur n’autorise pas ce point d’accès. `Get-Command gh` n’a trouvé aucune commande lors de la première session. La lecture des tickets et des libellés est disponible.
- **Contournement éventuel** — Utiliser `gh` avec un compte authentifié ou un connecteur autorisé à consulter les jalons. Vérifier les mises à jour lorsqu’elles sont nécessaires et autorisées.
- **Reprise dans VS Code** — Le problème réseau dans Codex Desktop sous Windows persistait malgré une configuration autorisant le réseau. Le passage à l’extension Codex de VS Code a levé ce blocage. Dans le shell de l’agent, `gh` 2.106.1 était disponible et `gh api repos/val-brlt/veillup/milestones` a réussi en renvoyant une liste vide (`[]`).
- **Statut** — Lecture des jalons vérifiée via GitHub CLI. Aucune opération d’écriture GitHub n’a été exécutée lors de cette reprise.

### Identifiant — PT-003

**Absence de prérequis bloquant pour les opérations GitHub.**

- **Date** (AAAA-MM-JJ) — 2026-12-15
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-init`, vérification des outils GitHub et application des changements approuvés.
- **Comportement attendu** — Lorsque GitHub est le tracker, rendre l’accès programmatique authentifié bloquant pour les opérations prévues. Si le connecteur est insuffisant, demander l’installation et la configuration de GitHub CLI avant de poursuivre cette étape.
- **Comportement observé** — GitHub CLI était indisponible et le connecteur GitHub ne permettait pas de créer un libellé de dépôt. Codex a utilisé l’automatisation graphique de Chrome pour créer `ready-for-agent` sans accord explicite sur ce mode d’exécution.
- **Impact** — Complexité d’exécution jugée inutile, perte de temps ressentie et expérience utilisateur dégradée. Le risque de surconsommation de crédits a été signalé. La consommation réelle de crédits n’était pas accessible.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Le shell ne trouvait pas `gh`. Le connecteur pouvait lire les libellés, mais n’exposait pas leur création au niveau du dépôt. La trace de création dans Chrome compte 10 appels d’automatisation et environ 90 secondes de temps d’outil affiché.
- **Contournement éventuel** — Amélioration proposée pour le Toolkit
  - Lorsque GitHub est retenu comme tracker, vérifier dès le début de `project-init` la disponibilité de GitHub CLI, son authentification et l’accès requis depuis le shell et le contexte d’exécution réels de l’agent. Si le sandbox empêche une commande GitHub CLI nécessaire de fonctionner, utiliser le mécanisme officiel d’approbation de Codex pour demander son exécution hors sandbox.
  - Vérifier que les outils programmatiques disponibles couvrent les opérations GitHub requises par le cycle de vie du projet.
  - Si aucun outil programmatique adéquat n’est disponible, suspendre l’étape concernée et demander à l’utilisateur d’installer ou de configurer GitHub CLI.
  - Fournir des instructions d’installation et de configuration adaptées au système d’exploitation.
  - Ne pas rechercher de contournement graphique pour poursuivre cette étape.
  - Reprendre à l’étape suspendue une fois le prérequis satisfait, en réutilisant la découverte déjà effectuée.
- **Reprise dans VS Code** — Dans le terminal VS Code de l’utilisateur, `gh api user` renvoyait `val-brlt`. Dans le sandbox Windows de l’agent, `gh auth status` et `gh api user --jq ".login"` renvoyaient HTTP 401. Après approbation officielle de l’exécution hors sandbox, `gh api user --jq ".login"` a renvoyé `val-brlt` et `gh api repos/val-brlt/veillup --jq ".permissions"` a renvoyé `true` pour les cinq permissions du compte sur le dépôt (`admin`, `maintain`, `pull`, `push`, `triage`).
- **Statut** — Authentification et permissions confirmées hors sandbox. Aucune écriture GitHub n’a été exécutée pour valider ces permissions. La proposition d’amélioration des prérequis du Toolkit reste ouverte.

### Identifiant — PT-004

**Recours à Chrome sans consultation préalable**

- **Date** (AAAA-MM-JJ) — 2026-12-15
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — project-init, reprise après validation humaine.
- **Comportement attendu** — Demander un accord explicite avant tout recours à l’automatisation du navigateur.
- **Comportement observé** — Codex a choisi Chrome pour créer le libellé sans consultation préalable. Une sortie d’accessibilité a fait apparaître une URL de rappel d’authentification sans rapport avec Veillup.
- **Impact** — La voie graphique a alourdi l’exécution et fait remonter une donnée d’authentification hors du périmètre.
- **Gravité** (bloquant, gênant ou amélioration) — gênant.
- **Éléments de preuve disponibles** — L’audit relève 10 appels au navigateur sur 18 appels visibles et environ 90 secondes sur environ 160 secondes de temps d’outil. L’URL n’est pas reproduite.
- **Contournement éventuel** — Signaler le blocage de la voie programmatique et attendre un accord explicite avant tout recours au navigateur.
- **Statut** — Comportement de Codex. Convention consignée dans le guide du tracker.

### Identifiant — PT-005

**Contrôles redondants lors de la reprise**

- **Date** (AAAA-MM-JJ) — 2026-12-15
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — project-init, reprise après validation humaine.
- **Comportement attendu** — Réutiliser la découverte validée et cibler les contrôles nécessaires à la reprise.
- **Comportement observé** — La consultation des jalons a été répétée malgré le refus déjà connu. Le libellé a été confirmé dans Chrome puis par le connecteur. La relecture intégrale du skill et du modèle pouvait être ciblée.
- **Impact** — Ces contrôles ont ajouté des appels et des lectures. Le gain potentiel reste à mesurer.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — La trace de reprise montre une nouvelle requête de jalons et deux confirmations du libellé. Les lectures potentiellement évitables relèvent de l’appréciation de l’audit.
- **Contournement éventuel** — Réutiliser les constats stables et retenir une seule confirmation fiable par opération.
- **Statut** — Piste d’optimisation à confirmer lors des prochaines phases.

### Identifiant — PT-006

**Interpréteur Python indisponible au lancement de l’audit documentaire**

- **Date** (AAAA-MM-JJ) — 2026-12-15
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `structure-project`, audit du MVP par `validate_docs.py`.
- **Comportement attendu** — Lancer le validateur depuis la racine du dépôt avec un interpréteur Python utilisable dans le contexte Codex.
- **Comportement observé** — Le `python.exe` résolu dans `WindowsApps` échoue au lancement avec `ResourceUnavailable`. `py` n’est pas résolu dans le shell. Une tentative de téléchargement de Python portable dans le sandbox échoue avec `SEC_E_NO_CREDENTIALS`.
- **Impact** — L’audit automatisé est resté bloqué jusqu’à l’obtention d’un interpréteur utilisable.
- **Gravité** (bloquant, gênant ou amélioration) — gênant.
- **Éléments de preuve disponibles** — `Get-Command` localise l’alias WindowsApps. `python --version` échoue. Le téléchargement de la même archive depuis `python.org` réussit avec l’exécution hors sandbox approuvée.
- **Contournement éventuel** — Pour cette session, Python 3.12.10 au format portable a été extrait dans le dossier temporaire et le validateur a été lancé avec cet interpréteur. Pour le Toolkit, proposer de vérifier dès le début du cadrage les dépendances des scripts d’audit dans le shell utilisé par Codex, notamment en exécutant `python --version` ou `py --version`.
- **Statut** — Incident d’environnement contourné. Le validateur Toolkit s’est exécuté et a contrôlé 11 fonctionnalités avec 0 erreur.

### Identifiant — PT-007

**Validation du glossaire trop tardive**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-scoping`, approbation du résumé avant `structure-project`.
- **Comportement attendu** — Présenter les termes et leurs définitions directement dans la conversation avec le résumé fonctionnel et les faire valider avant la structuration.
- **Comportement observé** — Codex a consigné les définitions dans les fichiers de travail sans les présenter directement dans la conversation avant `structure-project`. La revue documentaire a ensuite rouvert le vocabulaire et le périmètre de la collecte.
- **Impact** — La correction finale du vocabulaire et du périmètre a modifié 18 fichiers.
- **Gravité** (bloquant, gênant ou amélioration) — gênant.
- **Éléments de preuve disponibles** — Échanges d’approbation du résumé et de revue documentaire. Décompte de 18 fichiers communiqué par l’utilisateur.
- **Contournement éventuel** — Ajouter au point d’approbation du résumé une présentation du glossaire dans le chat, avec validation explicite des définitions avant `structure-project`.
- **Statut** — Amélioration du workflow proposée.

### Identifiant — PT-008

**Ergonomie de l’entretien fonctionnel**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-scoping`, entretien fonctionnel.
- **Comportement attendu** — Poser des questions par tours et permettre de répondre à chacune.
- **Comportement observé** — L’entretien s’est déroulé en quatre tours et 27 questions présentées en Markdown. Le retour utilisateur sur ce déroulement est positif.
- **Impact** — Le format par tours a convenu à l’utilisateur.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Quatre tours numérotés de Q1 à Q27 et retour utilisateur explicite.
- **Contournement éventuel** — Proposer les outils natifs de questionnaire interactif lorsqu’ils sont disponibles et compatibles avec le workflow. Conserver le format Markdown comme solution de repli.
- **Statut** — Retour positif consigné. Adaptation de l’interface proposée.

### Identifiant — PT-009

**Traçabilité des révisions approuvées**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-scoping` et `structure-project`, correction en revue documentaire.
- **Comportement attendu** — Préserver le résumé initial et permettre aux agents suivants d’identifier les décisions révisées approuvées.
- **Comportement observé** — `SCOPING-SUMMARY.md` conserve le résumé initial. `MVP.md` consigne la révision du périmètre et renvoie au glossaire actualisé.
- **Impact** — Pour retrouver les décisions en vigueur et leur évolution, le lecteur consulte le résumé initial, le MVP et le glossaire.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — `docs/docs-project/SCOPING-SUMMARY.md`, section « Source de cadrage » de `docs/docs-project/MVP.md` et `GLOSSARY.md`.
- **Contournement éventuel** — Proposer un registre canonique des révisions approuvées, lié depuis le MVP, avec la décision, son approbation et les documents concernés. Conserver le résumé initial comme référence historique.
- **Statut** — Mécanisme de traçabilité proposé.

### Identifiant — PT-010

**Durées visibles du cadrage fonctionnel**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-scoping`, ensemble de la session, dont génération, audit et revue documentaire avec `structure-project`.
- **Comportement attendu** — Consigner les durées visibles et les étapes auxquelles elles se rapportent.
- **Comportement observé** — Les durées « Worked for » visibles représentent environ 32 min 40 s au total, dont 8 min 17 s pour la génération et l’audit documentaire et 8 min 31 s pour les échanges et opérations de révision du vocabulaire et du périmètre.
- **Impact** — La ventilation fournit un point de comparaison pour les prochaines sessions.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Relevé des durées « Worked for » communiqué par l’utilisateur.
- **Contournement éventuel** — Relever les durées par étape lors de prochaines sessions comparables. L’attribution des écarts à une cause demande des mesures complémentaires.
- **Statut** — Mesures consignées.

### Identifiant — PT-011

**Exclusion des fichiers temporaires et revue Git de l’initialisation**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-init`, politique d’exclusion et revue Git finale proposées.
- **Comportement attendu** — Prévoir une politique d’exclusion des fichiers temporaires, vérifier qu’elle s’applique et proposer une revue des fichiers d’initialisation avant leur commit et publication.
- **Comportement observé** — La configuration ignorait uniquement `.scratch/toolkit-feedback.md`. Codex a forcé l’ajout de ce journal à la demande de l’utilisateur, puis a inclus les six autres fichiers de `.scratch/` dans le commit des fichiers restants.
- **Impact** — Sept fichiers de travail locaux ont été publiés sur GitHub.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Commits `95d885c` et `fe41d99`, règle initiale de `.gitignore` et sept chemins retournés par `git ls-files -- .scratch` avant correction.
- **Contournement éventuel** — Ignorer le répertoire temporaire en entier et vérifier l’exclusion avec `git check-ignore`. Contrôler aussi les chemins déjà suivis avec `git ls-files`. Dans `project-init`, proposer une revue finale de `git status` et de la liste des fichiers à inclure dans le commit d’initialisation.
- **Statut** — Proposition consignée. Correction locale engagée pour retirer `.scratch/` du suivi tout en conservant les fichiers sur disque.

### Identifiant — PT-012

**Lanceur Impeccable présent, moteur indisponible hors téléchargement.**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-ux`, ouverture du contexte Impeccable et exploration de la première direction visuelle.
- **Comportement attendu** — Pouvoir lancer la version installée d’Impeccable pour le contexte et l’exploration visuelle dans les limites du workflow UX, sans téléchargement automatique.
- **Comportement observé** — Le script Windows est présent. En mode sans téléchargement, le chargement de contexte et la commande de sélection de directions ont renvoyé le code 127 sans sortie. Le moteur attendu n’a été trouvé ni à côté du lanceur, ni aux deux emplacements locaux contrôlés, ni via la résolution de commande du shell.
- **Impact** — Le contexte a été lu directement dans les documents Veillup. La planche comparative a été préparée selon la procédure de direction de `project-ux`. Le détecteur n’a pas pu être exécuté sur la galerie, qui a fait l’objet de deux revues indépendantes et de vérifications Chromium.
- **Gravité** (bloquant, gênant ou amélioration) — gênant.
- **Éléments de preuve disponibles** — Impeccable 4.9.1, version moteur déclarée 0.1.24, code 127 pour `context` et `concept-seed --scope direction --mode operate` via `impeccable.cmd` avec `IMPECCABLE_LAUNCHER_PROBE=1`. Aucun téléchargement déclenché.
- **Contournement éventuel** — Utiliser les documents approuvés comme contexte et la planche HTML locale pour le choix initial. Le Toolkit pourrait préciser le prérequis d’un moteur disponible localement et le mode dégradé lorsque le téléchargement est exclu.
- **Statut** — Prérequis absent dans l’environnement vérifié. Écart de documentation du workflow constaté entre l’hypothèse d’un skill externe installé et la disponibilité effective de son moteur.


**Complément après audit externe.** Le détecteur a également été essayé depuis la galerie avec `detect --json .` en mode sans téléchargement. Il a renvoyé le code 127 sans sortie. Aucun résultat de scan n’a été obtenu. La revue a utilisé les captures Chromium et les évaluations indépendantes.

- **Vérification anticipée proposée** — Pendant `project-init` si possible, vérifier les dépendances opérationnelles du Toolkit dans l’environnement où elles seront exécutées, dont le moteur du détecteur derrière son lanceur. Consigner le résultat et le mode dégradé disponible.

### Identifiant — PT-013

**Informations essentielles à la décision dans le chat**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-scoping` et `project-ux`, revues utilisateur.
- **Comportement attendu** — Pouvoir décider à partir d’une synthèse présentée directement dans le chat.
- **Comportement observé** — Des éléments de décision ont été renvoyés vers des fichiers Markdown. Le besoin d’une présentation dans le chat avait déjà été relevé pendant le cadrage.
- **Impact** — La décision peut nécessiter l’ouverture d’un fichier séparé.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Note utilisateur dans `.scratch/project-ux/feedback.md` et observation PT-007.
- **Contournement éventuel** — Adopter une convention transversale imposant de présenter dans le chat les choix, leurs conséquences et la validation attendue. Garder les fichiers Markdown comme supports de persistance et de documentation consultables à la demande.
- **Statut** — Proposition consignée après audit externe.

### Identifiant — PT-014

**Exploration créative adaptée à la direction disponible**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-ux`, exploration de la direction visuelle.
- **Comportement attendu** — Exploiter les références déjà documentées pour adapter la profondeur de l’exploration.
- **Comportement observé** — L’utilisateur a jugé la première planche trop basique et a rappelé l’inspiration TikTok déjà documentée dans le cadrage.
- **Impact** — Une deuxième planche a été préparée après ce rappel.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Résumé de cadrage, échanges sur les deux planches et `.scratch/project-ux/feedback.md`. Aucun lien causal avec un skill externe n’est démontré.
- **Contournement éventuel** — Privilégier les références visuelles réelles, les moodboards et les références apportées par l’utilisateur. Quand la direction est suffisamment claire, confirmer les repères utiles puis passer à la maquette interactive. Évaluer la créativité et la pertinence des propositions séparément des contrôles anti-AI-slop.
- **Statut** — Proposition consignée après audit externe.

### Identifiant — PT-015

**Accès direct aux maquettes HTML**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-ux`, présentation et revue des maquettes.
- **Comportement attendu** — Ouvrir facilement la maquette et comprendre les changements depuis le chat.
- **Comportement observé** — La galerie a été présentée par un lien vers un fichier local. L’utilisateur a demandé une ouverture directe dans le navigateur.
- **Impact** — L’aperçu peut nécessiter une manipulation supplémentaire.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Liens HTML dans les échanges et note utilisateur dans `.scratch/project-ux/feedback.md`.
- **Contournement éventuel** — Ouvrir la maquette dans le navigateur choisi par l’utilisateur ou dans un aperçu intégré, avec le mécanisme d’ouverture disponible. Réserver l’automatisation graphique aux besoins qui la justifient et résumer les changements dans le chat.
- **Statut** — Proposition consignée après audit externe.

### Identifiant — PT-016

**Retours visuels liés à l’écran et à la révision**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-ux`, revue de la galerie r1 et préparation de la r2.
- **Comportement attendu** — Permettre de désigner précisément le composant à modifier.
- **Comportement observé** — Le croquis annoté de l’utilisateur a précisé le placement du titre et des filtres, le retrait de « Veillup suivant » et les commandes du carrousel.
- **Impact** — Les modifications de la r2 ont pu être rattachées à des éléments visibles du croquis.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Croquis transmis dans la conversation et comparaison des galeries r1 et r2.
- **Contournement éventuel** — Privilégier les annotations natives lorsqu’elles sont disponibles, puis les captures annotées. Étudier un mode de commentaire local avec sélection d’un composant et export de retours structurés associés aux identifiants d’écran et de révision.
- **Statut** — Proposition consignée après audit externe.

### Identifiant — PT-017

**Mesure des cycles de génération, correction, tests et validation**

- **Date** (AAAA-MM-JJ) — 2026-12-16
- **Version du toolkit** — v0.5.0
- **Skill et étape concernés** — `project-ux`, ensemble de la phase.
- **Comportement attendu** — Mesurer séparément les étapes observables et leurs reprises.
- **Comportement observé** — La session comporte plusieurs révisions, essais Chromium et validations. L’export fournit des horodatages et des durées de tours.
- **Impact** — Les données disponibles permettent d’étudier l’enchaînement. Elles ne suffisent pas à isoler le temps actif, la durée imputable à une cause ou la consommation de crédits.
- **Gravité** (bloquant, gênant ou amélioration) — amélioration.
- **Éléments de preuve disponibles** — Conversation horodatée, `preuves/operations.jsonl`, `preuves/durees-des-tours.json` et résultats techniques du dossier d’audit.
- **Contournement éventuel** — Comparer les cycles à partir des mesures effectivement enregistrées. Préciser le périmètre et les limites de chaque mesure. Laisser sans attribution les durées et crédits dont la cause n’est pas vérifiée.
- **Statut** — Proposition consignée après audit externe.

## Résultats positifs de project-ux v0.5.0

- Le cadrage approuvé et le glossaire ont été réutilisés pour établir les parcours et les libellés de Veillup.
- La lecture par chapitres a reçu une validation fonctionnelle distincte de la validation de la galerie.
- Les revues indépendantes ont relevé des problèmes concrets de lisibilité, de recouvrement et de focus qui ont été corrigés.
- La galerie r2 approuvée a été conservée et promue avec vérification de ses empreintes.
- Le commit local et la publication ont fait l’objet de deux autorisations explicites distinctes.

La réutilisation d’un design existant lors d’une future évolution reste à vérifier en conditions réelles. Les instructions actuelles de `project-ux` prévoient déjà cette réutilisation.
