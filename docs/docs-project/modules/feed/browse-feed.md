---
id: FEAT-002
module: feed
decision_status: approved
scope: mvp
planned_versions: [0.1.0]
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-002 — Parcourir le fil de veillups

## Objectif utilisateur

Découvrir des publications techniques à son rythme depuis un téléphone.

## Comportement attendu

Le fil vertical présente un veillup par écran et charge progressivement les suivants. Chaque veillup présente une source dans sa langue d’origine. Le titre, le nom de l’auteur, la date de publication et le lien de la source sont requis.

Lorsque l’auteur fournit le texte original et en autorise l’affichage, le veillup propose un carrousel horizontal. La première page présente le veillup. Les pages suivantes affichent le texte original dans la langue et l’ordre de la source, à raison d’une page par chapitre disponible. Un texte sans chapitres apparaît sur une page « Article ». La lecture d’une page longue permet de défiler dans cette page. Les commandes du carrousel permettent de changer de page pendant cette lecture.

## Critères d'acceptation validés

- La personne peut parcourir plusieurs veillups successifs, puis atteindre la suite du fil lorsqu’il reste des résultats.
- Un veillup présente le titre, le nom de l’auteur et la date. La description d’origine et l’image apparaissent lorsqu’elles sont fournies.
- Une publication peut apparaître avec une description ou une image manquante. Une publication privée d’une donnée obligatoire, par exemple la date de l’original, reste hors du fil.
- Si le texte original et ses chapitres sont disponibles et autorisés, la personne peut avancer et revenir entre la présentation et les chapitres du même veillup. Le défilement vertical du fil permet de passer à un autre veillup.
- Si le texte original est disponible et autorisé mais dépourvu de chapitres, il apparaît sur une page « Article » dédiée.
- Si le texte original est indisponible pour la lecture intégrée, le veillup reste admissible selon les données requises et permet d’ouvrir la source.

## Dépendances fonctionnelles

[FEAT-001 — Créer un compte et accéder à Veillup](../../modules/account/access-account.md) pour l’accès au compte, [FEAT-010 — Collecter et normaliser les sources](../../modules/collection/collect-publications.md) pour le texte disponible et [FEAT-011 — Dédupliquer les sources](../../modules/collection/deduplicate-publications.md) pour disposer de veillups uniques issus de la collecte.

## Questions ouvertes

Le format des dates récentes, inspiré de formulations comme « il y a 3 heures », et la composition des veillups seront précisés en UX.

## Traçabilité

Brief, Q8, Q9, Q10, Q21, Q25, Q26. [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
