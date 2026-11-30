---
title: Markenmaterialien
description: Die Wortmarke und das Icon von Panel Assistant, bereitgestellt unter stabilen Pfaden in allen üblichen Formaten und Größen, mit der Regel für ihre gemeinsame Anordnung.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

Die Wortmarke und das Icon von Panel Assistant werden unter `https://panel-assistant.io/brand/` als fester Satz von Dateien unter vorhersehbaren Pfaden bereitgestellt, damit jeder Dienst, jede Seite und jede App sie verwenden kann, ohne eigene zeichnen zu müssen. Die App und die Integration für Home Assistant kopieren ihre eigenen Icons und Wortmarken aus diesem Satz.

![Die Wortmarke von Panel Assistant auf weißem Hintergrund](/brand/wordmark-on-light-96.jpg)

![Die Wortmarke von Panel Assistant auf dunklem Hintergrund](/brand/wordmark-on-dark-96.jpg)

## Dateien

Jeder Dateipfad besteht aus `/brand/`, gefolgt von einem dieser Namen. `N` ist einer der Werte 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 und 1024: die Breite eines Icons oder die Höhe des Bildzeichens in einer Wortmarke. PNG- und WEBP-Dateien sind transparent; ein JPEG kann das nicht sein, daher wird es auf weißem oder dunklem Hintergrund (`#0F1113`) gezeichnet.

| Markenelement                                                                                                                   | Transparent                                                                    | Auf einem Hintergrund                                     |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Icon, eng zugeschnitten: der Geräterahmen, 4:3                                                                                  | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Icon, quadratisch: der Rahmen in einem Quadrat mit einem kleinen Rand                                                           | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Icon, Avatar: der Rahmen innerhalb des einbeschriebenen Kreises mit einem freien Ringbereich, für einen kreisförmigen Zuschnitt | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Wortmarke mit heller Schrift für einen dunklen Hintergrund                                                                      | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (auf dunklem Hintergrund)        |
| Wortmarke mit dunkler Schrift für einen hellen Hintergrund                                                                      | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (auf weißem Hintergrund)        |

Das eng zugeschnittene Icon mit der Breite `N` hat die Maße `N` mal `0.75 N`. Die Wortmarke mit einer Bildzeichenhöhe von `N` ist etwa `6.67 N` breit.

## Die Kombination aus Bildzeichen und Name

Der Name ist in [Sora](https://fonts.google.com/specimen/Sora) mit Schriftstärke 500 und enger Laufweite (-1.5 px bei 40 px) gesetzt und steht rechts neben dem Bildzeichen, wobei seine Grundlinie an der Unterkante des Hauses liegt. Neben einem Bildzeichen mit der Höhe `H` gilt:

- der Name ist `0.71 H` hoch (40 neben 56);
- der Abstand zwischen Bildzeichen und Name beträgt `0.18 H` (10 bei 56);
- das Bildzeichen ragt `0.233 H` unter die Grundlinie; das ist der Teil des Rahmens unter dem Haus, daher erhält das Bildzeichen neben dem Namen in CSS `vertical-align: -0.233 × H`.

In den Wortmarkendateien ist der Name bereits so gesetzt. Wenn du den Namen selbst setzt, behalte diese Verhältnisse und die Schriftart bei; passe das Verhältnis zwischen den beiden nicht nach Augenmaß an.

## Das Icon

Das Bildzeichen besteht aus einem Geräterahmen in `#607D8B` mit einer Haarlinie in `#CFD8DC` um einen Bildschirm in `#10284A` und dem Haus darauf. Verwende es so, wie es ist: Färbe es nicht um, versieh es nicht mit einer Kontur und setze es nicht auf eine eigene gefüllte Form. Verwende für einen kreisförmigen Avatar die Avatar-Dateien, die Platz für den Zuschnitt lassen.

## Eine Kopie anlegen

Jede Datei wird bei jedem Build der Website aus den Originalvorlagen im Website-Repository, `src/brand/icon.svg` und `src/brand/name.svg`, erzeugt. Um eine Kopie auf einen bestimmten Stand festzulegen, notiere den Website-Build, der sie bereitgestellt hat: [/build.json](https://panel-assistant.io/build.json) nennt den Commit, und dieselben Dateien lassen sich aus diesem Commit [des Repositorys](https://github.com/panel-assistant/panel-assistant.io) erzeugen.

Das Icon enthält das Bildzeichen von Home Assistant, das Eigentum des Projekts Home Assistant bleibt und nicht unter die Lizenz dieses Projekts fällt. Sora wird unter der SIL Open Font Licence 1.1 veröffentlicht; der Name wird als Konturen bereitgestellt, sodass die Schriftart hier an keiner Stelle weiterverbreitet wird.
