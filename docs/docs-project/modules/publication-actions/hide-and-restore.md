---
id: FEAT-008
module: publication-actions
decision_status: approved
scope: mvp
planned_versions: []
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-008 — Masquer et rétablir un veillup

## Objectif utilisateur

Retirer un veillup de son fil et pouvoir le rétablir.

## Comportement attendu

Le masquage s’applique au fil de la personne. Le rétablissement remet le veillup parmi les candidats traités par les règles courantes du fil.

## Critères d'acceptation validés

- Lorsqu’une personne masque un veillup, il disparaît de son fil.
- Si le veillup masqué était déjà en favori, il reste dans les favoris de cette personne.
- Après annulation du masquage, le veillup peut réapparaître selon les règles de sélection et d’ordre.

## Dépendances fonctionnelles

[FEAT-002 — Parcourir le fil de veillups](../../modules/feed/browse-feed.md) pour le fil. L’interaction avec [FEAT-007 — Conserver des veillups en favoris](../../modules/publication-actions/save-favorites.md) s’applique quand le veillup a été ajouté aux favoris.

## Questions ouvertes

La manière d’accéder au rétablissement d’un veillup masqué reste à définir en UX.

## Traçabilité

Q15, Q24. [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
