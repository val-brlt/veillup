# Suivi des tickets

[GitHub Issues de val-brlt/veillup](https://github.com/val-brlt/veillup/issues) est le tracker de référence. Le connecteur GitHub de Codex permet de consulter les tickets et les libellés de ce dépôt. La convention de préparation des tickets figure dans les [libellés de triage](triage-labels.md).

Utiliser les [dépendances natives de GitHub](https://docs.github.com/fr/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies) pour indiquer qu’un ticket en bloque un autre et les [sous-tickets natifs](https://docs.github.com/fr/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues) pour décomposer un ticket parent.

## Accès à GitHub

- Privilégier GitHub CLI ou un connecteur GitHub programmatique couvrant l’opération demandée.
- Vérifier les prérequis dans le shell et le contexte d’exécution réels de l’agent. Utiliser `gh --version` pour vérifier la disponibilité de GitHub CLI, `gh api user --jq ".login"` pour confirmer le compte et `gh api repos/val-brlt/veillup --jq ".permissions"` pour consulter les permissions sur le dépôt.
- Si une commande `gh` nécessaire échoue dans le sandbox alors que l’authentification fonctionne dans le terminal utilisateur, demander son exécution hors sandbox via le mécanisme officiel d’approbation de Codex (`require_escalated` lorsqu’il est disponible). Vérifier le résultat dans le contexte approuvé.
- Si aucun outil programmatique adéquat n’est disponible, signaler le blocage et demander la résolution du prérequis, par exemple l’installation et la configuration de GitHub CLI.
- Ne pas utiliser l’automatisation du navigateur sans accord explicite de l’utilisateur.
- Toute écriture GitHub reste soumise aux autorisations applicables.

## Prérequis pour la planification

La lecture des tickets et des libellés a été vérifiée. Le connecteur refuse la consultation des jalons. Dans l’extension Codex de VS Code, `gh api repos/val-brlt/veillup/milestones` a réussi et renvoyé une liste vide. GitHub CLI a confirmé hors sandbox l’authentification et les cinq permissions du compte sur le dépôt. Aucune opération d’écriture n’a été exécutée lors de cette vérification.

Avant d’utiliser `project-planning`, vérifier les accès nécessaires dans le contexte d’exécution de l’agent. Vérifier les opérations de mise à jour sur les tickets, les jalons, les dépendances et les sous-tickets lorsqu’elles sont nécessaires et autorisées. Le Project Veillup dédié est identifié par le champ `tracker.project_url` du [contrat de planification](../docs-project/planning/PLANNING-CONTRACT.json). Le jalon de chaque issue porte sa version cible. Vérifier le scope OAuth `project` et les accès de lecture et de mise à jour avant toute opération Project autorisée.
