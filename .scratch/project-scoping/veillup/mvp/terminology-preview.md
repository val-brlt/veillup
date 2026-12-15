# Révision du vocabulaire pendant la revue documentaire

La demande de revue renomme la publication d’origine en **source** et le site ou l’organisation qui la publie en **auteur**. La définition du **canal de collecte** ci-dessous précise la provenance du lien sans modifier le rôle convenu en Q20 et Q26.

| Dans le cas d’un article Cloudflare repéré sur Hacker News | Terme |
| --- | --- |
| L’article original | Source |
| Cloudflare, le site qui publie l’article | Auteur |
| Hacker News, par lequel Veillup a trouvé le lien | Canal de collecte |

Le comportement convenu en Q26 s’exprime avec le nouveau vocabulaire. Le nom Cloudflare s’affiche et sert au filtrage par **auteur**. Le lien du veillup ouvre l’article, sa **source**. La collecte peut découvrir cette source via plusieurs canaux, et la déduplication continue de produire un seul veillup pour cette source.

## Diff proposé du glossaire

```diff
--- a/GLOSSARY.md
+++ b/GLOSSARY.md
@@ -12,11 +12,11 @@
-**Original Publication**:
-*FR* — publication d’origine.
-Publication externe représentée dans le fil et prise comme référence pour la déduplication et le partage.
-
 **Source**:
 *FR* — source.
-Site ou organisation qui a publié l’original, utilisé pour l’attribution et les filtres.
+Publication d’origine représentée par un veillup. Elle sert de référence pour la déduplication et le partage.
+
+**Author**:
+*FR* — auteur.
+Site ou organisation qui publie la source. Son nom apparaît sur le veillup et sert au filtrage.
 
 **Collection Channel**:
 *FR* — canal de collecte.
-Moyen d’obtenir l’entrée de publication ou le lien vers l’original. Un service qui relaie un article peut jouer ce rôle.
+Site, flux ou API par lequel Veillup trouve une publication ou le lien vers elle.
```

## Corrections proposées aux documents en brouillon

Le manifeste approuvé conserve 37 chemins. Les changements proposés portent sur les textes suivants. Le résumé approuvé reste conservé à l’identique. La note de vocabulaire dans `MVP.md` rattache ses anciens termes aux termes courants.

| Fichier | Correction proposée |
| --- | --- |
| `GLOSSARY.md` | Appliquer les changements ci-dessus. |
| `docs/docs-project/PROJECT.md` | Introduire « source » pour la publication d’origine que représente un veillup. |
| `docs/docs-project/MVP.md` | Renommer le filtre par auteur, préciser les termes utilisés dans le résumé historique et employer « sélection personnelle et flux RSS » pour le besoin différé. |
| `docs/docs-project/BACKLOG.md` | Reporter les deux nouveaux noms de fiches ci-dessous. |
| `docs/docs-project/modules/personalization/MODULE.md` | Employer « filtre par auteur ou catégorie » et reporter les deux nouveaux noms des fiches. |
| `docs/docs-project/modules/personalization/filter-feed.md` | Renommer `FEAT-005` en « Filtrer le fil par auteur et par catégorie » et faire correspondre le filtre au nom de l’auteur affiché. |
| `docs/docs-project/modules/personalization/manage-personal-sources.md` | Renommer `FEAT-013` en « Gérer sa sélection personnelle et ses flux RSS », avec la même piste de sélection persistante et d’ajout de RSS personnels. |
| `docs/docs-project/modules/feed/browse-feed.md` | Employer « auteur » pour l’attribution affichée et « source » pour la publication d’origine. |
| `docs/docs-project/modules/collection/collect-publications.md` | Employer « auteur » pour la métadonnée obligatoire, en conservant le lien de la source et les mêmes règles d’admission. |

Les identifiants, les états, l’appartenance au MVP, les critères établis et les chemins restent ceux du [catalogue approuvé](catalogue-preview.md). Après approbation de la révision, appliquer les corrections et relancer l’audit avant de présenter les brouillons corrigés.
