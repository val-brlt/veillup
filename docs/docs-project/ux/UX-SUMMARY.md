---
version: mvp
status: approved
scope: MVP.md
---

# Conception UX/UI du MVP de Veillup

## Objectifs et parcours principaux

- **Accéder à sa veille.** La création et la connexion ouvrent un fil déjà alimenté. Le retour au même compte conserve les thématiques et les favoris, y compris après récupération de l’accès.
- **Découvrir et cibler.** Le fil mobile privilégie les veillups admissibles jamais vus. Le suivi de thématiques s’enregistre sur le compte. Les filtres Auteur et Catégorie affinent la sélection du fil et restent modifiables quand le résultat est vide.
- **Garder et rétablir.** Favori conserve le veillup. Le masquage le retire du fil en préservant le favori. Compte donne accès aux veillups masqués et à leur rétablissement.

Le fil illustre les effets visibles de la collecte. La première sélection couvre l’IA, le développement logiciel et l’infrastructure. Un incident sur un accès de collecte laisse les veillups existants disponibles. Une même source apparaît une seule fois.

## Navigation et décisions de conception

Le geste vertical passe d’un veillup au suivant. Le geste horizontal, ou un point du carrousel, change de page dans le même veillup. La couverture affiche le titre et la description en haut. L’auteur, la date et le lien « Ouvrir la source » restent en bas à gauche. Les filtres se superposent en haut à droite et les actions du veillup sont à droite. Les icônes du bas donnent accès au fil, aux favoris et au compte.

Le compteur indique la position dans le carrousel. Après la couverture, les chapitres reprennent le texte original fourni et autorisé et suivent l’ordre de la source. Un texte sans chapitres occupe une page « Article ». Quand le texte intégré est indisponible, le lien vers la source reste accessible. Le partage transmet ce même lien.

## Maquettes validées

Galerie r2 approuvée le 16 décembre 2026 pour les trois groupes de parcours. La maquette s’ouvre sur le fil d’un compte fictif. Le guide de la galerie décrit les scénarios, dont les filtres vides, la reprise après une erreur et la collecte partielle. [Ouvrir les maquettes HTML](mockups/index.html)

Le contrat UX décrit les onze fonctionnalités du [MVP approuvé](../MVP.md), quatre parcours et neuf écrans. L’objectif MVP reste ouvert et aucune tranche de livraison n’est approuvée. [Consulter le contrat UX](UX-CONTRACT.json)

## Identité visuelle et conventions partagées

La direction Plein écran conserve un fond sombre, des commandes lisibles sur l’image et un fond uni pour les chapitres. La zone de lecture défile entre les espaces réservés au compteur et aux points. Le visuel de couverture est une illustration fictive générée avec ImageGen. [Conventions](DESIGN-GUIDELINES.md) · [Tokens](DESIGN-TOKENS.json)

## Anticipation des évolutions futures (hors périmètre)

Les favoris pourront accueillir des collections ou donner accès à un historique. Les réglages du compte pourront accueillir les flux personnels. Le fil pourra accueillir de nouveaux formats et enrichissements. Ces pistes restent dans le [backlog](../BACKLOG.md).

## Accessibilité, limites et questions ouvertes

Les flèches du clavier parcourent les deux axes lorsque le fil a le focus. Les icônes et les points du carrousel ont des noms accessibles. Les états de filtre et les retours d’action restent perceptibles au clavier. Le défilement programmé respecte la préférence de réduction des animations.

Les parcours ont été vérifiés dans Chrome hors ligne, à 320, 390, 768 et 1 440 px. Les essais ont couvert le clavier, les gestes simulés à 390 px, les filtres sans résultat, la reprise après une erreur et un carrousel de 14 pages à 320 px. Le détecteur Impeccable est indisponible dans cet environnement. Les gestes sur téléphone physique et l’utilisation avec un lecteur d’écran restent à vérifier.

Le compte, la récupération d’accès, les auteurs et les publications de la galerie servent à la démonstration. Les modalités de connexion et de récupération, les auteurs retenus et les modalités de collecte restent à définir.
