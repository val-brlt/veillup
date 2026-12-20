---
id: FEAT-010
module: collection
decision_status: approved
scope: mvp
planned_versions: [0.1.0]
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-010 — Collecter et normaliser les sources

## Objectif utilisateur

Recevoir régulièrement des publications techniques exploitables dans le fil.

## Comportement attendu

Veillup récupère automatiquement les sources directement auprès des auteurs actifs du catalogue, en privilégiant leurs flux RSS ou Atom et leurs API officielles. La collecte est périodique, traite les erreurs, respecte les limites d’usage, normalise les entrées et conserve les métadonnées nécessaires.

Lorsque l’auteur fournit le texte original et en autorise l’affichage, la collecte peut aussi fournir ce texte au veillup. Si le texte comporte des chapitres, leurs titres et leur ordre sont conservés.

## Critères d'acceptation validés

- Un article, un billet, une annonce technique ou une publication de recherche obtenu directement auprès de son auteur peut être retenu si le nom de l’auteur, le titre, la date de publication et le lien de la source sont disponibles.
- Une publication connue uniquement par un lien relayé par un agrégateur reste hors du fil du MVP.
- Lorsque la description d’origine et l’image sont disponibles, elles peuvent être reprises dans le veillup.
- Une source qui fournit un texte dont l’affichage est autorisé peut alimenter la lecture intégrée. Lorsque la source structure ce texte en chapitres, leurs titres et leur ordre sont disponibles pour le veillup. Une source sans texte autorisé reste admissible si les données requises sont disponibles.
- Lorsqu’un flux ou une API est temporairement indisponible, les veillups déjà collectés restent disponibles et les autres accès actifs continuent d’alimenter le fil.

## Dépendances fonctionnelles

[FEAT-009 — Gérer le catalogue des auteurs](../../modules/collection/manage-collection-catalog.md) pour les auteurs et leurs accès de collecte gérés par Veillup.

## Questions ouvertes

La fréquence et les modalités de collecte, de normalisation et de traitement des erreurs restent à définir.

## Traçabilité

Brief, Q20, Q22, Q25 et Q26, précisés par la [revue du périmètre MVP](../../MVP.md#source-de-cadrage). [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
