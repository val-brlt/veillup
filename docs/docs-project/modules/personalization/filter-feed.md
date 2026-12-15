---
id: FEAT-005
module: personalization
decision_status: approved
scope: mvp
planned_versions: []
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-005 — Filtrer le fil par auteur et par catégorie

## Objectif utilisateur

Cibler ponctuellement les publications d’un auteur ou d’une catégorie.

## Comportement attendu

Un filtre réduit la sélection courante du fil. Le nom utilisé dans le filtre Auteur correspond au nom de l’auteur affiché sur le veillup.

## Critères d'acceptation validés

- Un article admis dans le fil et récupéré depuis un flux de Cloudflare affiche Cloudflare comme auteur et se retrouve sous ce nom dans le filtre.
- Si le fil tient déjà compte des thématiques suivies, appliquer un filtre réduit cette sélection.
- Quand un filtre donne une sélection vide, il reste actif et Veillup signale le résultat vide.

## Dépendances fonctionnelles

[FEAT-002 — Parcourir le fil de veillups](../../modules/feed/browse-feed.md) pour la sélection et le nom de l’auteur affiché, [FEAT-004 — Suivre des thématiques](../../modules/personalization/follow-topics.md) lorsque la sélection est déjà réduite par le suivi de thématiques.

## Questions ouvertes

Les commandes de filtrage et la présentation du résultat vide restent à définir en UX.

## Traçabilité

Brief, Q5, Q13, Q19, Q22 et Q26, précisé par la [revue du périmètre MVP](../../MVP.md#source-de-cadrage). [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
