---
title: The drag race
description: Two identical wall panels, the same dashboard, the same touches at the same moment. One runs the Home Assistant Companion app on the panels’ firmware web engine. The other runs Panel Assistant.
---

In this test, Panel Assistant finished seven touches in about half the time the Home Assistant Companion app took. To check your own panel, open **Dashboard** in its web interface and follow [Performance](/manage/performance/).

## Rendering

![Film A: the first panel on the Companion app, the second on Panel Assistant, racing at the same moment](/screenshots/drag-race-film-a.gif)

The seven touches are three page changes, a return home and three taps on a light card. Each film shows the median of three runs.

|                                         | Companion app, firmware web engine | Panel Assistant, its own web engine |
| --------------------------------------- | ---------------------------------- | ----------------------------------- |
| First orientation, median of three runs | 11.7 s                             | 6.4 s                               |
| Second orientation, panels swapped      | 14.3 s                             | 6.1 s                               |
| Processor used by the drawing processes | 1.3 to 1.5 cores                   | 0.4 to 0.6 cores                    |
| Idle frame rate                         | 5 frames a second                  | 59 frames a second                  |
| Entities tracked                        | 4,118                              | 54                                  |

The setups used different renderers and web engines, so compare each setup as a whole.

The panels then swapped roles for the second film.

![Film B: the panels swapped, the second on the Companion app, the first on Panel Assistant](/screenshots/drag-race-film-b.gif)

## The first tap

![The double press: the same tap on the same light on both panels, with the human rule of tapping again after a second with no reaction](/screenshots/drag-race-double-press.gif)

The same light is tapped on both panels. If nothing has changed after a second, it is tapped again, up to three times.

|                                      | Companion app                                                  | Panel Assistant                     |
| ------------------------------------ | -------------------------------------------------------------- | ----------------------------------- |
| Light visibly on after the first tap | 15.2 s, after three taps                                       | 0.3 s, after one tap                |
| The other two takes                  | 7 s after one tap; still loading its page, three taps, nothing | 0.3 s after one tap, every time     |

## How it was measured

- **Date:** 25 October 2026.
- **Panels:** two Sonoff NSPanel Pro 86, with a four-core Rockchip PX30 and a 480 by 480 screen.
- **Home Assistant:** one production system with about 4,100 entities and some 20 state changes a second.
- **Dashboard:** two copies, identical apart from the light behind one card.
- **Companion app:** version 2026.6.5 on the firmware's web engine, Chromium 107.
- **Panel Assistant:** a compatible WebView, Chromium 138.
- **Timing:** from a simultaneous touch on both panels until the screen stops changing.
- **Left out:** a music card that fetched lyrics from the internet, and the live camera page.
