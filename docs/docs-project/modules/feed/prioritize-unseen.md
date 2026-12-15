---
id: FEAT-003
module: feed
decision_status: approved
scope: mvp
planned_versions: []
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-003 — Donner la priorité aux veillups jamais vus

## Objectif utilisateur

Découvrir en priorité les publications qui n’ont pas encore été vues.

## Comportement attendu

Un veillup devient vu lorsqu’il s’affiche comme élément principal du fil pour la personne. Le fil présente d’abord les veillups admissibles jamais vus. Les veillups vus auparavant peuvent suivre. Les deux groupes sont chacun triés de la publication la plus récente à la plus ancienne.

## Critères d'acceptation validés

- Quand une personne passe au veillup suivant sans ouvrir le lien d’origine, le veillup qui occupait l’écran principal est considéré comme vu.
- Lors d’un parcours suivant, une publication admissible jamais vue apparaît avant une publication déjà vue, même si cette dernière est plus récente.
- Dans un même parcours, une publication apparaît au plus une fois.

## Dépendances fonctionnelles

[FEAT-002 — Parcourir le fil de veillups](../../modules/feed/browse-feed.md) pour l’affichage qui rend le veillup vu et [FEAT-001 — Créer un compte et accéder à Veillup](../../modules/account/access-account.md) pour le contexte du compte.

## Questions ouvertes

Les décisions fonctionnelles de cette fiche sont couvertes par le résumé.

## Traçabilité

Q4, Q6, Q11, Q18. [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
