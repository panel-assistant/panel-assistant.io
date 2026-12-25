---
title: Das Wettrennen
description: Zwei identische Wandpanels, dasselbe Dashboard und dieselben Berührungen im selben Moment. Auf einem läuft die Home Assistant Companion-App mit der Web-Engine der Panel-Firmware, auf dem anderen Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant brauchte für sieben Berührungen etwa halb so lange wie die Home Assistant Companion-App. Getestet wurde mit zwei Sonoff NSPanel Pro 86. Sobald Panel Assistant auf deinem eigenen Panel läuft, kannst du dessen Leistung wie unter [Leistung](/de/manage/performance/) beschrieben messen.

<a id="rendering"></a>

## Darstellung

![Film A: Das erste Panel mit der Companion-App und das zweite mit Panel Assistant treten gleichzeitig gegeneinander an](/screenshots/drag-race-film-a.gif)

Die sieben Berührungen umfassen drei Seitenwechsel, eine Rückkehr zur Startseite und dreimaliges Tippen auf eine Lichtkarte. Jeder Film zeigt das mittlere Ergebnis aus drei Durchläufen.

|                                                 | Companion-App, Web-Engine der Firmware | Panel Assistant, eigene Web-Engine |
| ----------------------------------------------- | -------------------------------------- | ---------------------------------- |
| Sieben Berührungen, Median aus drei Durchläufen | 11,7 s                                 | 6,4 s                              |
| Sieben Berührungen, Panels vertauscht           | 14,3 s                                 | 6,1 s                              |
| CPU-Nutzung der Darstellungsprozesse            | 1,3 bis 1,5 Kerne                      | 0,4 bis 0,6 Kerne                  |
| Bildrate des Dashboards im Leerlauf             | 5 Bilder pro Sekunde                   | 59 Bilder pro Sekunde              |
| Von der Seite verfolgte Entitäten               | 4.118                                  | 54                                 |

Der [Entitätsfilter](/de/manage/performance/) von Panel Assistant war aktiviert. Daher verfolgte die Seite nur die angezeigten Entitäten. Auch die Web-Engine und der Dashboard-Renderer unterschieden sich. Die Zeiten vergleichen also die gesamten Konfigurationen, nicht nur die Apps.

Für den zweiten Film tauschten die Panels dann die Rollen.

![Film B: Die Panels haben getauscht, das zweite mit der Companion-App und das erste mit Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Das erste Tippen

Wenn ein Panel langsam reagiert, denkst du, du hättest nicht getroffen, und tippst erneut. Dann zählen beide Berührungen, und das Licht geht an und sofort wieder aus. Bei Panel Assistant wurde das Licht in allen drei Aufnahmen 0,3 s nach einmaligem Tippen als eingeschaltet angezeigt.

![Doppeltes Tippen: Auf beiden Panels wird dasselbe Licht angetippt. Wie man es üblicherweise macht, wird nach einer Sekunde ohne Reaktion erneut getippt.](/screenshots/drag-race-double-press.gif)

Auf beiden Panels wird dasselbe Licht angetippt. Wenn sich nach einer Sekunde nichts geändert hat, wird erneut getippt, insgesamt bis zu dreimal.

| Zeit, bis das Licht als eingeschaltet angezeigt wurde | Companion-App                                              | Panel Assistant              |
| ----------------------------------------------------- | ---------------------------------------------------------- | ---------------------------- |
| Gezeigte Aufnahme                                     | 15,2 s nach dreimaligem Tippen                             | 0,3 s nach einmaligem Tippen |
| Weitere Aufnahme                                      | 7 s nach einmaligem Tippen                                 | 0,3 s nach einmaligem Tippen |
| Weitere Aufnahme                                      | Nach dreimaligem Tippen noch nicht an, die Seite lädt noch | 0,3 s nach einmaligem Tippen |

<a id="how-it-was-measured"></a>

## Wie gemessen wurde

- **Datum:** 25. Oktober 2026.
- **Panels:** zwei Sonoff NSPanel Pro 86 mit je einem Vierkernprozessor Rockchip PX30 und einem Bildschirm mit 480 mal 480 Pixeln.
- **Home Assistant:** ein Produktivsystem mit etwa 4.100 Entitäten und rund 20 Zustandsänderungen pro Sekunde.
- **Dashboard:** zwei Kopien, identisch bis auf das Licht hinter einer Karte.
- **Companion-App:** Version 2026.6.5 mit der Web-Engine der Firmware, Chromium 107.
- **Panel Assistant:** eine kompatible Web-Engine, Chromium 138.
- **Zeitmessung:** von der gleichzeitigen Berührung beider Panels bis zu dem Moment, in dem sich die Bildschirmanzeige nicht mehr ändert.
- **Ausgelassen:** eine Musikkarte, die Liedtexte aus dem Internet lud, und die Live-Kameraseite.
