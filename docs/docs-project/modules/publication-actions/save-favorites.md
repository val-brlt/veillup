---
id: FEAT-007
module: publication-actions
decision_status: approved
scope: mvp
planned_versions: []
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-007 — Conserver des veillups en favoris

## Objectif utilisateur

Mettre volontairement des veillups de côté pour les retrouver.

## Comportement attendu

Les favoris sont rattachés au compte. La personne peut ajouter un veillup, consulter ses favoris et retirer volontairement un veillup de la liste.

## Critères d'acceptation validés

- Après avoir ajouté un veillup, la personne le retrouve dans ses favoris lorsqu’elle se reconnecte au même compte.
- Si elle masque ce veillup du fil, elle le retrouve toujours dans ses favoris.
- Si elle retire le veillup des favoris, il disparaît de sa liste de favoris.

## Dépendances fonctionnelles

[FEAT-001 — Créer un compte et accéder à Veillup](../../modules/account/access-account.md) pour le compte, [FEAT-002 — Parcourir le fil de veillups](../../modules/feed/browse-feed.md) pour la découverte du veillup. La préservation lors d’un masquage relève aussi de [FEAT-008 — Masquer et rétablir un veillup](../../modules/publication-actions/hide-and-restore.md).

## Questions ouvertes

Les décisions fonctionnelles de cette fiche sont couvertes par le résumé.

## Traçabilité

Q6, Q9, Q12, Q15. [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
