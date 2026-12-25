---
title: The drag race
description: Two identical wall panels, the same dashboard, the same touches at the same moment. One runs the Home Assistant Companion app on the panels’ firmware web engine. The other runs Panel Assistant.
---

Panel Assistant finished seven touches in about half the time the Home Assistant Companion app took. The test used two Sonoff NSPanel Pro 86 panels. To measure your own panel once it runs Panel Assistant, follow [Performance](/manage/performance/).

## Rendering

![Film A: the first panel on the Companion app, the second on Panel Assistant, racing at the same moment](/screenshots/drag-race-film-a.gif)

The seven touches are three page changes, a return home and three taps on a light card. Each film shows the middle result of three runs.

|                                         | Companion app, firmware web engine | Panel Assistant, its own web engine |
| --------------------------------------- | ---------------------------------- | ----------------------------------- |
| Seven touches, middle of three runs     | 11.7 s                             | 6.4 s                               |
| Seven touches, panels swapped           | 14.3 s                             | 6.1 s                               |
| Processor used by the drawing processes | 1.3 to 1.5 cores                   | 0.4 to 0.6 cores                    |
| Dashboard frame rate when idle          | 5 frames a second                  | 59 frames a second                  |
| Entities the page tracked               | 4,118                              | 54                                  |

Panel Assistant's [entity filter](/manage/performance/) was on, so the page tracked only the entities it showed. The web engine and dashboard renderer differed too, so the times compare whole setups, not the apps alone.

The panels then swapped roles for the second film.

![Film B: the panels swapped, the second on the Companion app, the first on Panel Assistant](/screenshots/drag-race-film-b.gif)

## The first tap

When a panel reacts slowly, you think you missed and tap again. Both taps then count, so the light comes on and goes straight off again. On Panel Assistant, the light showed on 0.3 s after one tap in all three takes.

![The double press: the same tap on the same light on both panels, with the human rule of tapping again after a second with no reaction](/screenshots/drag-race-double-press.gif)

The same light is tapped on both panels. If nothing has changed after a second, it is tapped again, up to three times.

| Time until the light showed on | Companion app                               | Panel Assistant      |
| ------------------------------ | ------------------------------------------- | -------------------- |
| Filmed take                    | 15.2 s, after three taps                    | 0.3 s, after one tap |
| Another take                   | 7 s, after one tap                          | 0.3 s, after one tap |
| Another take                   | Not on after three taps, page still loading | 0.3 s, after one tap |

## How it was measured

- **Date:** 25 October 2026.
- **Panels:** two Sonoff NSPanel Pro 86, with a four-core Rockchip PX30 and a 480 by 480 screen.
- **Home Assistant:** one production system with about 4,100 entities and some 20 state changes a second.
- **Dashboard:** two copies, identical apart from the light behind one card.
- **Companion app:** version 2026.6.5 on the firmware's web engine, Chromium 107.
- **Panel Assistant:** a compatible web engine, Chromium 138.
- **Timing:** from a simultaneous touch on both panels until the screen stops changing.
- **Left out:** a music card that fetched lyrics from the internet, and the live camera page.
