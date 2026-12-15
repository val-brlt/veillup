# Révision du MVP — collecte directe auprès des auteurs

**Résumé révisé soumis à approbation.** Périmètre `mvp`, au stade de la revue documentaire. Le [résumé initial approuvé](scoping-summary.md) établit le point de départ. Le présent texte porte sur la limite de la collecte et le vocabulaire directement concernés par la demande de révision.

## Collecte et provenance

Veillup démarre avec des publications récupérées directement auprès de leur auteur, en privilégiant ses flux RSS ou Atom et ses API officielles. La publication sur sa page d’origine est la **source**. La source sert de référence pour l’ouverture, le partage et la déduplication. L’**auteur** est le site ou l’organisation qui publie cette source. Son nom apparaît sur le veillup et sert au filtrage.

La collecte à partir de sites qui référencent et regroupent des liens vers les publications d’autres auteurs est reportée après le MVP. Cette décision révise la possibilité d’importer des liens relayés évoquée en Q20 et remplace le scénario Hacker News de Q26 pour la collecte initiale. La sélection des auteurs pour les trois domaines du MVP et l’accès à leurs flux et API restent à vérifier selon les exigences d’admission et leurs conditions d’usage.

## Scénarios observables

- Un article Cloudflare récupéré directement via un flux de Cloudflare peut apparaître dans le fil si les métadonnées requises sont disponibles. Le veillup affiche **Cloudflare** et le filtre **Auteur** permet de le retrouver.
- Si le seul lien connu vers cet article provient d’un agrégateur comme Hacker News, ce lien n’alimente pas le fil du MVP.
- Si la même publication est recueillie deux fois directement auprès de son auteur, par exemple via deux flux, elle donne un seul veillup. Deux publications d’origine distinctes restent distinctes.

## Glossaire proposé

- `Source` (*FR* source) — publication d’origine représentée par un veillup.
- `Author` (*FR* auteur) — site ou organisation qui publie la source.
- Retirer `Collection Channel` (*FR* canal de collecte) du glossaire du MVP. Les fiches de collecte parlent des flux ou API des auteurs quand elles décrivent la récupération des publications.

Provenance — demandes de l’utilisateur pendant la revue de `GLOSSARY.md` et des documents du MVP. Le premier aperçu `terminology-preview.md` devient historique et ses références à la collecte par relais sont remplacées par cette révision. La rédaction de l’aperçu documentaire révisé intervient après approbation de ce résumé.
