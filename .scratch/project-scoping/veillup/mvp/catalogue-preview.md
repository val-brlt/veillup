# Aperçu du catalogue et du manifeste de Veillup

- Entrée — [résumé fonctionnel approuvé](scoping-summary.md). L’approbation et l’empreinte de l’instantané figurent dans [l’état du cadrage](state.md).
- Mode — `preview`.
- Périmètre — `scope_id: mvp`, `scope_kind: mvp`.
- Racine documentaire proposée pour ce nouveau catalogue — `docs/docs-project/`.
- Delta global — création du premier catalogue fonctionnel. Les fichiers du manifeste sont tous des ajouts. Aucun texte fonctionnel existant à réviser n’a été repéré.

## Fonctionnalités indispensables

Les onze fonctionnalités sont nouvelles et de périmètre `mvp`. Leur décision fonctionnelle est `approved` par l’approbation du résumé. Pour chaque fiche, les champs proposés sont `planned_versions: []`, `development_status: unknown` et `delivery_status: unknown`. Les dépendances du tableau sont fonctionnelles. Les références aux questions proviennent de l’entretien consigné dans le résumé.

| ID et module | Fonctionnalité | Critères d’acceptation issus du résumé | Provenance | Dépendances fonctionnelles |
| --- | --- | --- | --- | --- |
| `FEAT-001` · `account` | Créer un compte et accéder à Veillup | Le fil exige une connexion. La personne peut créer un compte, se connecter, se déconnecter et retrouver l’accès au même compte. À la première connexion, le fil est alimenté. Une reconnexion au même compte retrouve les préférences et favoris. | Q2, Q9, Q23. | Fil préalimenté dès la première connexion, dont les données proviennent de `FEAT-010`. La connexion elle-même est indépendante de la collecte. |
| `FEAT-002` · `feed` | Parcourir le fil de veillups | Sur mobile, une personne connectée parcourt un fil vertical, un veillup par écran, avec chargement progressif. Elle voit le titre, la date et la source ainsi que la description d’origine et l’image si fournies. Le contenu reste en langue d’origine. Une entrée privée d’une donnée obligatoire reste hors du fil, par exemple si sa date d’origine manque. | Brief, Q8, Q9, Q10, Q21, Q25, Q26. | `FEAT-001` pour l’accès au compte et `FEAT-011` pour disposer de veillups uniques issus de la collecte. |
| `FEAT-003` · `feed` | Donner la priorité aux veillups jamais vus | L’affichage comme veillup principal le rend vu, y compris sans ouverture de l’original. Les veillups jamais vus et admissibles passent en premier, suivis des veillups vus auparavant qui peuvent réapparaître. Chaque groupe est trié du plus récent au plus ancien. Un veillup apparaît au plus une fois par parcours. | Q4, Q6, Q11, Q18. | `FEAT-002` pour l’affichage qui rend le veillup vu et `FEAT-001` pour le contexte du compte. |
| `FEAT-004` · `personalization` | Suivre des thématiques | Le suivi d’une thématique persiste. Un veillup qui correspond à au moins une thématique suivie peut apparaître. Sans thématique suivie, le fil part des publications collectées via les canaux actifs. Le classement en thématiques est disponible sans IA. | Q5, Q9, Q13, Q19, résumé des dépendances. | `FEAT-001` pour conserver le suivi, `FEAT-002` pour l’appliquer au fil. Le classement en thématiques est un préalable fonctionnel. |
| `FEAT-005` · `personalization` | Filtrer le fil par source et par catégorie | Le filtre réduit ponctuellement la sélection. Le nom dans le filtre source correspond à celui de la source affichée. Un article Cloudflare relayé par Hacker News apparaît et se filtre sous Cloudflare. Un filtre sans résultat reste actif et le fil signale le résultat vide. | Brief, Q5, Q13, Q19, Q22, Q26. | `FEAT-002` pour la sélection et la source affichée, `FEAT-004` lorsque la sélection est déjà réduite par le suivi de thématiques. |
| `FEAT-006` · `publication-actions` | Ouvrir et partager la publication d’origine | Ouvrir l’original depuis un veillup est facultatif. Le partage transmet son lien d’origine. Le destinataire peut suivre le lien partagé sans compte Veillup. | Brief, Q6, Q16, Q21, Q25. | `FEAT-002` pour le veillup sélectionné et son lien issu de la collecte. |
| `FEAT-007` · `publication-actions` | Conserver des veillups en favoris | La personne peut ajouter un veillup à ses favoris, le retrouver en se reconnectant au même compte et le retirer volontairement. Un masquage du fil préserve le favori existant. | Q6, Q9, Q12, Q15. | `FEAT-001` pour le compte, `FEAT-002` pour la découverte du veillup. La préservation lors d’un masquage relève aussi de `FEAT-008`. |
| `FEAT-008` · `publication-actions` | Masquer et rétablir un veillup | Le masquage retire le veillup du fil de la personne. Il reste dans ses favoris si elle l’y a ajouté. Une personne peut annuler le masquage. Le veillup redevient admissible selon les règles ordinaires de sélection et d’ordre. | Q15, Q24. | `FEAT-002` pour le fil. L’interaction avec `FEAT-007` s’applique quand le veillup a été ajouté aux favoris. |
| `FEAT-009` · `collection` | Gérer le catalogue des canaux de collecte | Veillup gère l’ajout, le retrait, l’activation et la désactivation des canaux du catalogue. La sélection active alimente le fil dès la première connexion et couvre l’IA, le développement logiciel et l’infrastructure. Les canaux sont intégrables indépendamment et utilisés selon leurs conditions. | Brief, Q2, Q19, Q27. | Accès à des publications exploitables dans les trois domaines selon les modalités autorisées. Les canaux nommés dans le brief restent candidats. |
| `FEAT-010` · `collection` | Collecter et normaliser les publications | La collecte est automatique et périodique. Elle accepte les articles, billets, annonces techniques et publications de recherche. Un relais qui fournit explicitement l’original peut alimenter la collecte. Les règles d’admission utilisent le titre, la source, la date de publication et le lien d’origine. Description d’origine et image sont reprises quand disponibles. En cas d’indisponibilité temporaire d’un canal, les veillups déjà collectés restent disponibles et les autres canaux continuent d’alimenter le fil. Les limites des canaux sont respectées. | Brief, Q20, Q22, Q25, Q26. | `FEAT-009` pour les canaux gérés par Veillup. Priorité aux canaux fondés sur RSS, Atom et API officielles. |
| `FEAT-011` · `collection` | Dédupliquer les publications d’origine | Deux collectes qui renvoient à la même publication originale donnent un seul veillup. Deux publications originales distinctes sur le même sujet restent distinctes. | Q7, Q20 et résumé des dépendances. | `FEAT-010` pour disposer des entrées et de leur lien d’origine. |

Les références réciproques entre favoris et masquage expriment un cas d’interaction. Le cas se vérifie avec un veillup déjà favori puis masqué. Le catalogue ne fixe pas d’ordre de livraison pour ces deux capacités.

## Backlog proposé

Les fiches suivantes sont nouvelles, de périmètre `future` et de décision `proposed`. Pour chacune, `planned_versions: []`, `development_status: unknown` et `delivery_status: unknown`. Les références vers le MVP indiquent le point de départ fonctionnel. Les critères d’acceptation et dépendances de ces concepts restent à cadrer lors d’une demande d’évolution.

| ID et module | Besoin futur ou différé | Provenance et lien fonctionnel |
| --- | --- | --- |
| `FEAT-012` · `publication-actions` | Consulter l’historique des veillups vus | Souhait de pouvoir revoir la liste des veillups affichés, reporté en Q11 et Q12. Prolonge l’état vu de `FEAT-003`. |
| `FEAT-013` · `personalization` | Personnaliser durablement ses sources | Gestion individuelle persistante et ajout de flux RSS personnels différés en Q14 et Q19. Prolonge `FEAT-005` et `FEAT-009`. |
| `FEAT-014` · `feed` | Découvrir des discussions et des dépôts | Formats de publication différés en Q17 et Q20. Prolonge `FEAT-002` et `FEAT-010`. |
| `FEAT-015` · `enrichment` | Enrichir les publications avec l’IA | Résumés, extraction d’informations, traduction et explication de concepts. Brief et Q8. Prolonge `FEAT-002`. |
| `FEAT-016` · `enrichment` | Classer et recommander des veillups avec l’IA | Classification, score de pertinence personnalisé et recommandations. Brief. Prolonge `FEAT-003` et `FEAT-004`. |
| `FEAT-017` · `enrichment` | Rechercher des veillups par le sens | Recherche sémantique envisagée dans le brief. |
| `FEAT-018` · `learning` | Recevoir des récapitulatifs périodiques | Digests quotidiens ou hebdomadaires envisagés dans le brief. |
| `FEAT-019` · `publication-actions` | Organiser des collections personnelles | Piste du brief, distincte de la liste de favoris du MVP `FEAT-007`. |
| `FEAT-020` · `learning` | Recevoir des notifications intelligentes | Piste du brief. |
| `FEAT-021` · `learning` | Consulter des statistiques d’apprentissage | Piste du brief. |
| `FEAT-022` · `account` | Synchroniser sa veille entre appareils | Piste du brief. Complète le retour au même compte de `FEAT-001`. |
| `FEAT-023` · `feed` | Découvrir des publications d’autres domaines | Piste du brief, au-delà de la couverture technologique initiale de `FEAT-009`. |
| `FEAT-024` · `community` | Participer à des fonctionnalités communautaires | Piste du brief. Le comportement attendu reste à cadrer. |

Entrées complémentaires du `BACKLOG.md`, liées aux fiches existantes dans le manifeste.

| Entrée | Décision | Référence |
| --- | --- | --- |
| Déduplication sémantique | `proposed`, amélioration future de la déduplication sans IA approuvée pour le MVP. | Brief, `FEAT-011`. |
| Suivi de sujets | `unresolved`, clarification ultérieure de l’écart avec le suivi de thématiques. | Brief, `FEAT-004`. |
| Accès anonyme au fil | `rejected` pour le MVP. | Q1 et Q9, `FEAT-001`. |
| Marquage comme lu | `rejected` pour le MVP. | Q6, `FEAT-003`. |

## Manifeste exact proposé

Toutes les lignes désignent des fichiers à ajouter. `MVP.md` aura le statut `draft` après application. `SCOPING-SUMMARY.md` reproduira l’instantané approuvé octet pour octet. `PROJECT.md` reliera le MVP et les index de modules, `MVP.md` reliera les onze fiches indispensables et `BACKLOG.md` reliera les treize fiches futures et les entrées complémentaires.

```text
GLOSSARY.md
docs/docs-project/PROJECT.md
docs/docs-project/MVP.md
docs/docs-project/SCOPING-SUMMARY.md
docs/docs-project/BACKLOG.md
docs/docs-project/modules/account/MODULE.md
docs/docs-project/modules/account/access-account.md             FEAT-001
docs/docs-project/modules/account/sync-across-devices.md        FEAT-022
docs/docs-project/modules/feed/MODULE.md
docs/docs-project/modules/feed/browse-feed.md                    FEAT-002
docs/docs-project/modules/feed/prioritize-unseen.md             FEAT-003
docs/docs-project/modules/feed/discover-discussions-and-repos.md FEAT-014
docs/docs-project/modules/feed/expand-subject-areas.md           FEAT-023
docs/docs-project/modules/personalization/MODULE.md
docs/docs-project/modules/personalization/follow-topics.md       FEAT-004
docs/docs-project/modules/personalization/filter-feed.md        FEAT-005
docs/docs-project/modules/personalization/manage-personal-sources.md FEAT-013
docs/docs-project/modules/publication-actions/MODULE.md
docs/docs-project/modules/publication-actions/open-and-share.md FEAT-006
docs/docs-project/modules/publication-actions/save-favorites.md FEAT-007
docs/docs-project/modules/publication-actions/hide-and-restore.md FEAT-008
docs/docs-project/modules/publication-actions/view-history.md   FEAT-012
docs/docs-project/modules/publication-actions/manage-collections.md FEAT-019
docs/docs-project/modules/collection/MODULE.md
docs/docs-project/modules/collection/manage-collection-catalog.md FEAT-009
docs/docs-project/modules/collection/collect-publications.md    FEAT-010
docs/docs-project/modules/collection/deduplicate-publications.md FEAT-011
docs/docs-project/modules/enrichment/MODULE.md
docs/docs-project/modules/enrichment/enrich-publications.md     FEAT-015
docs/docs-project/modules/enrichment/classify-and-recommend.md  FEAT-016
docs/docs-project/modules/enrichment/semantic-search.md          FEAT-017
docs/docs-project/modules/learning/MODULE.md
docs/docs-project/modules/learning/receive-digests.md           FEAT-018
docs/docs-project/modules/learning/receive-smart-notifications.md FEAT-020
docs/docs-project/modules/learning/view-learning-statistics.md  FEAT-021
docs/docs-project/modules/community/MODULE.md
docs/docs-project/modules/community/community-features.md       FEAT-024
```

## Diff proposé du glossaire

Sept termes convenus repris de la section Vocabulaire du résumé. `Source` et `Collection Channel` gardent notamment la distinction approuvée en Q26. Le glossaire contient les sens convenus et les équivalents français de l’interface et de la documentation.

```diff
--- /dev/null
+++ b/GLOSSARY.md
@@ -0,0 +1,35 @@
+# Veillup
+
+Veillup permet de découvrir des publications technologiques dans un fil personnalisé.
+
+## Language
+
+**Veillup**:
+*FR* — veillup.
+Unité du fil qui représente une publication d’origine.
+_Avoid_: Up, contenu (comme nom de l’unité)
+
+**Original Publication**:
+*FR* — publication d’origine.
+Publication externe représentée dans le fil et prise comme référence pour la déduplication et le partage.
+
+**Source**:
+*FR* — source.
+Site ou organisation qui a publié l’original, utilisé pour l’attribution et les filtres.
+
+**Collection Channel**:
+*FR* — canal de collecte.
+Moyen d’obtenir l’entrée de publication ou le lien vers l’original. Un service qui relaie un article peut jouer ce rôle.
+
+**Topic**:
+*FR* — thématique.
+Catégorie dont le suivi influence durablement la sélection du fil.
+
+**Favorite**:
+*FR* — favori.
+Veillup mis de côté volontairement par la personne.
+
+**Seen Veillup**:
+*FR* — veillup vu.
+Veillup qui a été affiché comme élément principal du fil pour la personne.
+_Avoid_: Lu, consulté
```

## Hypothèses et points à reprendre

- Faisabilité des canaux de collecte et vérification de leurs conditions d’accès. Les trois domaines de couverture sont approuvés. Le choix des canaux exacts reste ouvert.
- Modalités d’identification, rattachement des publications à des thématiques et configuration de la collecte. Les comportements fonctionnels convenus servent d’entrée aux phases suivantes.
- Format de la date, composition d’un veillup et emplacement du lien d’origine à reprendre en UX à partir des préférences consignées.
- Aucun conflit entre les termes approuvés et un glossaire préexistant n’a été repéré. Aucun texte fonctionnel approuvé antérieur n’est touché par le manifeste.
