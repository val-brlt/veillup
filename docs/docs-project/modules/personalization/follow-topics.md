---
id: FEAT-004
module: personalization
decision_status: approved
scope: mvp
planned_versions: []
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-004 — Suivre des thématiques

## Objectif utilisateur

Retrouver dans le fil des publications qui correspondent à ses centres d’intérêt.

## Comportement attendu

Une thématique est une catégorie que la personne peut suivre. Le suivi persiste sur le compte, et le classement des veillups en thématiques est disponible sans modèle d’intelligence artificielle.

## Critères d'acceptation validés

- Une personne qui suit IA et Sécurité peut retrouver dans son fil un veillup relevant de Sécurité, même si ce veillup ne relève pas aussi de l’IA.
- Lorsqu’aucune thématique n’est suivie, le fil part des sources collectées auprès des auteurs actifs du catalogue.
- La personne retrouve les thématiques suivies en se reconnectant au même compte.

## Dépendances fonctionnelles

[FEAT-001 — Créer un compte et accéder à Veillup](../../modules/account/access-account.md) pour conserver le suivi, [FEAT-002 — Parcourir le fil de veillups](../../modules/feed/browse-feed.md) pour l’appliquer au fil. Le classement en thématiques est un préalable fonctionnel.

## Questions ouvertes

Les modalités de classement et la liste initiale des thématiques restent à définir.

## Traçabilité

Q5, Q9, Q13, Q19, résumé des dépendances. [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
