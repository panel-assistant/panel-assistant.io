---
title: Éléments de marque
description: Le logotype et l’icône de Panel Assistant sont accessibles via des chemins stables dans tous les formats et toutes les tailles d’usage courant, avec la règle à suivre pour les associer.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

Le logotype et l’icône de Panel Assistant sont proposés sous forme d’un ensemble fixe de fichiers accessibles par des chemins prévisibles depuis `https://panel-assistant.io/brand/`. Tout service, toute page ou toute application peut les utiliser sans avoir à dessiner ses propres versions. L’application et l’intégration Home Assistant copient leurs propres icônes et logotypes à partir de cet ensemble.

![Le logotype de Panel Assistant sur une surface blanche](/brand/wordmark-on-light-96.jpg)

![Le logotype de Panel Assistant sur une surface sombre](/brand/wordmark-on-dark-96.jpg)

## Fichiers

Le chemin de chaque fichier est `/brand/` suivi de l’un de ces noms. `N` vaut 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 ou 1024 : c’est la largeur d’une icône ou la hauteur du symbole dans un logotype. Les fichiers PNG et WEBP sont transparents ; un JPEG ne peut pas l’être, il est donc dessiné sur un fond blanc ou sombre (`#0F1113`).

| Élément                                                                                                        | Transparent                                                                    | Sur une surface                                           |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Icône, cadrage serré : le cadre de l’appareil, au format 4:3                                                   | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Icône, carrée : le cadre dans un carré avec une petite marge                                                   | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Icône pour avatar à recadrer en cercle, avec un espace libre entre le cadre de l’appareil et le cercle inscrit | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logotype pour une surface sombre : nom clair                                                                   | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (sur fond sombre)                |
| Logotype pour une surface claire : nom sombre                                                                  | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (sur fond blanc)                |

L’icône au cadrage serré de largeur `N` mesure `N` sur `0.75 N`. Le logotype dont le symbole a une hauteur de `N` mesure environ `6.67 N` de large.

## La composition

Le nom est composé en [Sora](https://fonts.google.com/specimen/Sora), de graisse 500, avec une approche serrée (-1.5 px à 40 px), et se place à droite du symbole, sa ligne de base alignée sur le bord inférieur de la maison. À côté d’un symbole de hauteur `H` :

- le nom a une hauteur de `0.71 H` (40 à côté de 56) ;
- l’espace entre le symbole et le nom est de `0.18 H` (10 pour 56) ;
- le symbole dépasse de `0.233 H` sous la ligne de base, ce qui correspond à la partie du cadre sous la maison ; en CSS, le symbole prend donc `vertical-align: -0.233 × H` à côté du nom.

Dans les fichiers du logotype, le nom est déjà mis en forme ainsi. Pour mettre le nom en forme vous-même, conservez ces proportions et cette police ; ne rééquilibrez pas les deux éléments à l’œil.

## L’icône

Le symbole représente un cadre d’appareil en `#607D8B` avec un fin filet `#CFD8DC` autour d’un écran `#10284A`, sur lequel figure la maison. Utilisez-le tel quel : ne changez pas ses couleurs, ne lui ajoutez pas de contour et ne le placez pas sur une forme pleine qui lui serait propre. Pour un avatar circulaire, utilisez les fichiers d’avatar, qui laissent de la place pour le recadrage.

## Obtenir une copie

Chaque fichier est généré à partir des originaux du dépôt du site web, `src/brand/icon.svg` et `src/brand/name.svg`, à chaque compilation du site. Pour figer une copie, notez l’identifiant de la version compilée du site qui a servi le fichier. [/build.json](https://panel-assistant.io/build.json) indique le commit correspondant. Les mêmes fichiers peuvent être générés à partir de ce commit du [dépôt](https://github.com/panel-assistant/panel-assistant.io).

L’icône comprend le symbole Home Assistant, qui reste la propriété du projet Home Assistant et se trouve hors du périmètre de la licence du projet Panel Assistant. Sora est publiée sous la licence SIL Open Font Licence 1.1. Le nom est fourni sous forme de tracés, ce qui évite de redistribuer la police dans ces ressources.
