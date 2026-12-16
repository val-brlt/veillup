---
scope_id: mvp
scope_kind: mvp
status: approved
source: SCOPING-SUMMARY.md
---
# Objectif MVP

Permettre à une personne connectée de découvrir des publications technologiques dans un fil vertical sur mobile, de sélectionner les thématiques qui l’intéressent et de retrouver les veillups qu’elle a conservés. Le MVP fonctionne sans modèle d’intelligence artificielle.

## Objectifs et critères de réussite

- Dès la première connexion, une personne peut parcourir des veillups, identifier leur auteur et accéder à leur source si elle le souhaite.
- Une personne peut lire l’article dans le veillup lorsque l’auteur fournit le texte original et en autorise l’affichage. Le fil présente le texte par chapitre lorsque la source est structurée en chapitres.
- Le fil place les veillups admissibles jamais vus en premier. La personne peut adapter sa sélection et retrouve ses thématiques et favoris en se reconnectant au même compte.
- La collecte couvre l’IA, le développement logiciel et l’infrastructure. Veillup récupère les sources directement auprès de leurs auteurs. Une source collectée plusieurs fois donne un seul veillup, et le fil reste utilisable si un flux ou une API est temporairement indisponible.

## Fonctionnalités incluses

- [FEAT-001 — Créer un compte et accéder à Veillup](modules/account/access-account.md)
- [FEAT-002 — Parcourir le fil de veillups](modules/feed/browse-feed.md)
- [FEAT-003 — Donner la priorité aux veillups jamais vus](modules/feed/prioritize-unseen.md)
- [FEAT-004 — Suivre des thématiques](modules/personalization/follow-topics.md)
- [FEAT-005 — Filtrer le fil par auteur et par catégorie](modules/personalization/filter-feed.md)
- [FEAT-006 — Ouvrir et partager la source](modules/publication-actions/open-and-share.md)
- [FEAT-007 — Conserver des veillups en favoris](modules/publication-actions/save-favorites.md)
- [FEAT-008 — Masquer et rétablir un veillup](modules/publication-actions/hide-and-restore.md)
- [FEAT-009 — Gérer le catalogue des auteurs](modules/collection/manage-collection-catalog.md)
- [FEAT-010 — Collecter et normaliser les sources](modules/collection/collect-publications.md)
- [FEAT-011 — Dédupliquer les sources](modules/collection/deduplicate-publications.md)

## Dépendances et décisions ouvertes

- Le compte permet l’accès au fil et la continuité des préférences. La sélection initiale dépend de flux et d’API d’auteurs compatibles avec les exigences de couverture, de métadonnées et d’usage. Voir [FEAT-001 — Créer un compte et accéder à Veillup](modules/account/access-account.md) et [FEAT-009 — Gérer le catalogue des auteurs](modules/collection/manage-collection-catalog.md).
- La date de publication, l’état vu et le classement par thématique alimentent la sélection et l’ordre du fil. Voir [FEAT-003 — Donner la priorité aux veillups jamais vus](modules/feed/prioritize-unseen.md) et [FEAT-004 — Suivre des thématiques](modules/personalization/follow-topics.md).
- Le lien de la source sert à l’ouverture, au partage et à la déduplication. Voir [FEAT-006 — Ouvrir et partager la source](modules/publication-actions/open-and-share.md) et [FEAT-011 — Dédupliquer les sources](modules/collection/deduplicate-publications.md).
- La lecture intégrée dépend du texte et des chapitres que l’auteur fournit et autorise Veillup à afficher. Le lien vers la source reste accessible depuis le veillup. Voir [FEAT-002 — Parcourir le fil de veillups](modules/feed/browse-feed.md) et [FEAT-010 — Collecter et normaliser les sources](modules/collection/collect-publications.md).
- Les modalités de connexion, de classement et de collecte restent à définir. La composition des veillups, le format des dates récentes et l’emplacement du lien d’origine seront examinés en UX.

## Limites et exclusions

Veillup gère le catalogue des auteurs au lancement. La collecte via des agrégateurs, l’historique des vues consultable, la sélection persistante par compte, les flux RSS personnels et les discussions et dépôts comme formats de publication sont des évolutions. Le marquage comme lu est écarté du MVP. Les enrichissements par IA, dont la traduction, figurent au [backlog fonctionnel](BACKLOG.md).

## Avancement de l’objectif MVP

L’objectif MVP est ouvert. Son atteinte requiert des preuves de réussite pour les critères ci-dessus et la livraison de chacune des onze fonctionnalités indispensables. Leur développement et leur livraison restent à établir.

## Source de cadrage

[Résumé de cadrage approuvé](SCOPING-SUMMARY.md)

La revue documentaire a limité le MVP à la collecte directe auprès des auteurs. Le [glossaire](../../GLOSSARY.md) désigne la publication d’origine par « source » et le site ou l’organisation qui la publie par « auteur ». Le filtre décrit dans le résumé s’applique à l’auteur. La collecte via les agrégateurs est reportée au [backlog](BACKLOG.md).
