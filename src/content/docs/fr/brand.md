---
title: Éléments de marque
description: Le logotype et l’icône de Panel Assistant dans tous les formats et toutes les tailles d’usage courant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Tout service, toute page ou toute application peut utiliser ces fichiers. Créez des liens vers ces fichiers ou téléchargez-les depuis `https://panel-assistant.io/brand/`. Les chemins des fichiers sont fixes.

![Le logotype de Panel Assistant sur une surface blanche](/brand/wordmark-on-light-96.jpg)

![Le logotype de Panel Assistant sur une surface sombre](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Fichiers

Ajoutez un nom de fichier à `/brand/`, par exemple `/brand/icon-square-256.png`.

Le logotype associe l’icône au nom placé à côté. `N` correspond à la largeur d’une icône ou à la hauteur du cadre de l’appareil dans un logotype. Utilisez 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 ou 1024.

Le fond sombre des fichiers JPEG est de couleur `#0F1113`.

| Élément                                                      | Transparent                                                                    | Sur fond blanc ou sombre                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Icône au cadrage serré, format 4:3                           | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Icône carrée avec une petite marge                           | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Icône pour avatar avec une marge pour un recadrage en cercle | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logotype pour fond sombre                                    | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (sur fond sombre)                |
| Logotype pour fond clair                                     | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (sur fond blanc)                |

Un logotype mesure environ `6.67 N` de large.

<a id="the-icon"></a>

## L’icône

Ne changez pas les couleurs de l’icône, ne lui ajoutez pas de contour et ne la placez pas sur une forme pleine qui lui serait propre.

Le cadre de l’appareil est de couleur `#607D8B`, avec un fin filet `#CFD8DC`. La maison apparaît sur l’écran de couleur `#10284A`.

<a id="setting-the-name-yourself"></a>

## Mettre en forme le nom vous-même

Les fichiers du logotype prêts à l’emploi respectent déjà ces règles. Pour mettre en forme le nom vous-même, utilisez [Sora](https://fonts.google.com/specimen/Sora) de graisse 500, avec un espacement des lettres de -1,5 px à 40 px. Placez le nom à droite du symbole (le cadre de l’appareil) et alignez sa ligne de base sur le bord inférieur de la maison.

Pour un symbole de hauteur `H`, conservez ces proportions :

- **Taille de police :** `0.71 H`. Les majuscules mesurent alors environ `0.53 H` de haut.
- **Espace entre le symbole et le nom :** `0.18 H`.
- **Dépassement du symbole sous la ligne de base :** `0.233 H`. En CSS, `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Figer une version

Les fichiers sont régénérés à chaque compilation du site. Pour figer une copie, notez le commit indiqué dans [/build.json](https://panel-assistant.io/build.json) au moment du téléchargement. Vous pouvez générer les mêmes fichiers à partir de ce commit du [dépôt](https://github.com/panel-assistant/panel-assistant.io).

Les fichiers originaux sont `src/brand/icon.svg` et `src/brand/name.svg`.

## Licences

L’icône comprend le symbole Home Assistant, qui reste la propriété du projet Home Assistant. La [licence Apache 2.0](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) du projet Panel Assistant ne couvre pas ce symbole.

Sora est publiée sous la licence SIL Open Font Licence 1.1. Les fichiers du logotype contiennent le nom sous forme de tracés, sans la police.
