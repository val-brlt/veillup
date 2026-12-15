---
id: FEAT-002
module: feed
decision_status: approved
scope: mvp
planned_versions: []
development_status: unknown
delivery_status: unknown
source: SCOPING-SUMMARY.md
---

# FEAT-002 — Parcourir le fil de veillups

## Objectif utilisateur

Découvrir des publications techniques à son rythme depuis un téléphone.

## Comportement attendu

Le fil vertical présente un veillup par écran et charge progressivement les suivants. Chaque veillup présente une source dans sa langue d’origine. Le titre, le nom de l’auteur, la date de publication et le lien de la source sont requis.

## Critères d'acceptation validés

- La personne peut parcourir plusieurs veillups successifs, puis atteindre la suite du fil lorsqu’il reste des résultats.
- Un veillup présente le titre, le nom de l’auteur et la date. La description d’origine et l’image apparaissent lorsqu’elles sont fournies.
- Une publication peut apparaître avec une description ou une image manquante. Une publication privée d’une donnée obligatoire, par exemple la date de l’original, reste hors du fil.

## Dépendances fonctionnelles

[FEAT-001 — Créer un compte et accéder à Veillup](../../modules/account/access-account.md) pour l’accès au compte et [FEAT-011 — Dédupliquer les publications d’origine](../../modules/collection/deduplicate-publications.md) pour disposer de veillups uniques issus de la collecte.

## Questions ouvertes

Le format des dates récentes, inspiré de formulations comme « il y a 3 heures », et la composition des veillups seront précisés en UX.

## Traçabilité

Brief, Q8, Q9, Q10, Q21, Q25, Q26. [Résumé de cadrage approuvé](../../SCOPING-SUMMARY.md)
