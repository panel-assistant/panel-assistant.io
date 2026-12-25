---
title: Arculati anyagok
description: A Panel Assistant szólogója és ikonja minden szokásos formátumban és méretben.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bármely szolgáltatás, oldal vagy alkalmazás használhatja ezeket a fájlokat. A `https://panel-assistant.io/brand/` címen hivatkozhatsz rájuk, vagy le is töltheted őket. A fájlok elérési útja állandó.

![A Panel Assistant szólogója fehér alapon](/brand/wordmark-on-light-96.jpg)

![A Panel Assistant szólogója sötét alapon](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Fájlok

Írd a fájlnevet a `/brand/` után, például `/brand/icon-square-256.png`.

A szólogó az ikonból és a mellette lévő névből áll. Az `N` az ikon szélességét, illetve a szólogóban az eszközkeret magasságát adja meg. A lehetséges értékek 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 vagy 1024.

A JPEG-fájlok sötét hátterének színe `#0F1113`.

| Grafika                                                    | Átlátszó háttér                                                                | Fehér vagy sötét háttér                                   |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Szűkre vágott ikon, 4:3                                    | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Négyzetes ikon kis margóval                                | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profilképhez való ikon, ráhagyással a kör alakú kivágáshoz | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Szólogó sötét háttérhez                                    | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (sötét alapon)                   |
| Szólogó világos háttérhez                                  | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (fehér alapon)                  |

A szólogó szélessége körülbelül `6.67 N`.

<a id="the-icon"></a>

## Az ikon

Ne színezd át az ikont, ne kontúrozd, és ne tedd külön kitöltött alakzatra.

Az eszközkeret színe `#607D8B`, rajta vékony `#CFD8DC` színű vonal fut. A kijelző színe `#10284A`, rajta a ház látható.

<a id="setting-the-name-yourself"></a>

## A név kézi elhelyezése

A kész szólogófájlok már megfelelnek ezeknek a szabályoknak. Ha magad helyezed el a nevet, használd a [Sora](https://fonts.google.com/specimen/Sora) betűtípust 500-as vastagsággal, 40 px-es betűméretnél -1.5 px-es betűközzel. A nevet a jeltől (az eszközkerettől) jobbra helyezd el, az alapvonalát igazítsd a ház alsó éléhez.

Ha a jel magassága `H`, tartsd meg a következő arányokat:

- **Betűméret:** `0.71 H`. A nagybetűk magassága ekkor körülbelül `0.53 H`.
- **A jel és a név közötti távolság:** `0.18 H`.
- **A jel alapvonal alá nyúló része:** `0.233 H`. CSS-ben `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Verzió rögzítése

A webhely minden összeállításakor újra létrejönnek a fájlok. Ha rögzíteni szeretnéd a másolat verzióját, letöltéskor jegyezd fel a [/build.json](https://panel-assistant.io/build.json) fájlban megadott commitot. [A kódtár](https://github.com/panel-assistant/panel-assistant.io) ebből a commitjából ugyanazokat a fájlokat állíthatod elő.

A forrásfájlok a `src/brand/icon.svg` és a `src/brand/name.svg`.

<a id="licences"></a>

## Licencek

Az ikon tartalmazza a Home Assistant jelét, amely továbbra is a Home Assistant projekt tulajdona. A Panel Assistant projekt [Apache 2.0 licence](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) nem terjed ki erre a jelre.

A Sora betűtípus a SIL Open Font Licence 1.1 alatt érhető el. A szólogófájlok a nevet görbékké alakítva tartalmazzák, magát a betűtípust nem.
