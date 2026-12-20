---
id: FEAT-011
module: collection
decision_status: approved
scope: mvp
planned_versions: [0.1.0]
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-011 — Dédupliquer les sources

## Objectif utilisateur

Retrouver un seul veillup pour une même source, même si Veillup la collecte plusieurs fois.

## Comportement attendu

La source est la référence de la déduplication. Plusieurs entrées pointant vers la même source représentent le même veillup.

## Critères d'acceptation validés

- Si deux flux d’un auteur pointent vers le même article d’origine, le fil comporte un seul veillup pour cet article.
- Deux articles originaux distincts consacrés à la même annonce restent deux veillups.

## Dépendances fonctionnelles

[FEAT-010 — Collecter et normaliser les sources](../../modules/collection/collect-publications.md) pour disposer des entrées et du lien de leur source.

## Questions ouvertes

Les modalités d’identification des liens d’origine restent à définir.

## Traçabilité

Q7 et résumé des dépendances. Le scénario de collecte suit la [revue du périmètre MVP](../../MVP.md#source-de-cadrage). [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
