---
title: Markenmaterialien
description: Die Wortmarke und das Icon von Panel Assistant in allen üblichen Formaten und Größen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jeder Dienst, jede Seite und jede App kann diese Dateien verwenden. Unter `https://panel-assistant.io/brand/` kannst du sie verlinken oder herunterladen. Die Dateipfade bleiben gleich.

![Die Wortmarke von Panel Assistant auf weißem Hintergrund](/brand/wordmark-on-light-96.jpg)

![Die Wortmarke von Panel Assistant auf dunklem Hintergrund](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Dateien

Hänge einen Dateinamen an `/brand/` an, zum Beispiel `/brand/icon-square-256.png`.

Eine Wortmarke besteht aus dem Icon und dem Namen daneben. `N` ist die Breite eines Icons oder die Höhe des Geräterahmens in einer Wortmarke. Verwende 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 oder 1024.

Der dunkle JPEG-Hintergrund hat die Farbe `#0F1113`.

| Markenelement                                           | Transparent                                                                    | Auf weißem oder dunklem Hintergrund                       |
| ------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Eng zugeschnittenes Icon, 4:3                           | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Quadratisches Icon mit kleinem Rand                     | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Avatar-Icon mit Platz für einen kreisförmigen Zuschnitt | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Wortmarke für einen dunklen Hintergrund                 | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (auf dunklem Hintergrund)        |
| Wortmarke für einen hellen Hintergrund                  | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (auf weißem Hintergrund)        |

Eine Wortmarke ist etwa `6.67 N` breit.

<a id="the-icon"></a>

## Das Icon

Färbe das Icon nicht um, versieh es nicht mit einer Kontur und setze es nicht auf eine eigene gefüllte Form.

Der Geräterahmen hat die Farbe `#607D8B` und eine dünne Linie in `#CFD8DC`. Der Bildschirm hat die Farbe `#10284A` und zeigt das Haus.

<a id="setting-the-name-yourself"></a>

## Den Namen selbst setzen

Die fertigen Wortmarkendateien erfüllen diese Regeln bereits. Wenn du den Namen selbst setzt, verwende [Sora](https://fonts.google.com/specimen/Sora) mit Schriftstärke 500 und einem Zeichenabstand von -1,5 px bei einer Schriftgröße von 40 px. Setze den Namen rechts neben das Bildzeichen (den Geräterahmen). Die Grundlinie des Namens liegt auf der Unterkante des Hauses.

Halte bei einem Bildzeichen der Höhe `H` diese Verhältnisse ein:

- **Schriftgröße:** `0.71 H`. Großbuchstaben sind dann etwa `0.53 H` hoch.
- **Abstand zwischen Bildzeichen und Namen:** `0.18 H`.
- **Teil des Bildzeichens unter der Grundlinie:** `0.233 H`. In CSS gilt `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Eine Version festlegen

Bei jedem Build der Website werden die Dateien neu erzeugt. Um eine Kopie auf einen bestimmten Stand festzulegen, notiere beim Herunterladen den Commit, den [/build.json](https://panel-assistant.io/build.json) nennt. Aus diesem Commit [des Repositorys](https://github.com/panel-assistant/panel-assistant.io) kannst du dieselben Dateien erzeugen.

Die Originalvorlagen sind `src/brand/icon.svg` und `src/brand/name.svg`.

<a id="licences"></a>

## Lizenzen

Das Icon enthält das Bildzeichen von Home Assistant, das Eigentum des Projekts Home Assistant bleibt. Die [Apache-2.0-Lizenz](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) von Panel Assistant gilt nicht für dieses Bildzeichen.

Sora wird unter der SIL Open Font Licence 1.1 veröffentlicht. Die Wortmarkendateien enthalten den Namen als Konturen, nicht die Schriftart.
