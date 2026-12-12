---
title: Arculati anyagok
description: A Panel Assistant szólogója és ikonja állandó elérési utakon, a szokásos formátumokban és méretekben, az együttes használat szabályaival.
---

A Panel Assistant szólogója és ikonja rögzített fájlkészletként érhető el, kiszámítható útvonalakon a `https://panel-assistant.io/brand/` címen. Így bármely szolgáltatás, oldal vagy alkalmazás használhatja őket saját grafika készítése nélkül. A panelalkalmazás és a Home Assistant-integráció is ebből a készletből veszi az ikonjait és szólogóit.

![A Panel Assistant szólogója fehér alapon](/brand/wordmark-on-light-96.jpg)

![A Panel Assistant szólogója sötét alapon](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Fájlok

A fájlok útvonala a `/brand/` előtagból és az alábbi fájlnevek egyikéből áll. Az `N` lehetséges értékei 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 és 1024. Az érték az ikon szélességét, illetve a szólogóban lévő jel magasságát adja meg. A PNG- és WEBP-fájlok átlátszó hátterűek. A JPEG nem támogatja az átlátszóságot, ezért fehér vagy sötét (`#0F1113`) háttérrel készült.

| Grafika                                                                                        | Átlátszó háttér                                                                | Háttérrel                                                 |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Szűkre vágott ikon, az eszköz kerete 4:3 arányban                                              | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Négyzetes ikon, a keret kis margóval a négyzetben                                              | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profilképhez való ikon, a keret a beírt körben, körülötte szabad sávval a kör alakú kivágáshoz | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Szólogó sötét háttérhez, világos felirattal                                                    | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (sötét alapon)                   |
| Szólogó világos háttérhez, sötét felirattal                                                    | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (fehér alapon)                  |

Az `N` szélességű, szűkre vágott ikon mérete `N` × `0.75 N`. Ha a jel magassága `N`, a szólogó szélessége körülbelül `6.67 N`.

<a id="the-lock-up"></a>

## A jel és a felirat elrendezése

A felirat betűtípusa a [Sora](https://fonts.google.com/specimen/Sora), 500-as vastagsággal és szoros betűközzel (-1.5 px 40 px-nél). A felirat a jeltől jobbra helyezkedik el, alapvonala a ház alsó éléhez igazodik. Ha a jel magassága `H`, az arányok a következők.

- A felirat magassága `0.71 H` (40, ha a jel magassága 56).
- A jel és a felirat közötti távolság `0.18 H` (10, ha a jel magassága 56).
- A jel `0.233 H`-val nyúlik az alapvonal alá. Ez a keret ház alatti része. CSS-ben ezért a felirat mellett a jelhez a `vertical-align: -0.233 × H` beállítás tartozik.

A szólogófájlokban a felirat már így van elhelyezve. Ha saját magad helyezed el, tartsd meg az arányokat és a betűtípust. Szemre ne igazítsd át a jel és a felirat viszonyát.

<a id="the-icon"></a>

## Az ikon

A jel egy `#607D8B` színű eszközkeret, benne egy `#10284A` színű kijelző, körülötte hajszálvékony `#CFD8DC` vonallal. A kijelzőn a ház látható. Használd változtatás nélkül. Ne színezd át, ne kontúrozd, és ne tedd külön kitöltött alakzatra. Kör alakú profilképhez használd a ráhagyást tartalmazó profilképfájlokat.

<a id="taking-a-copy"></a>

## Másolat készítése

A webhely minden összeállításakor az összes fájl a webhely kódtárában lévő `src/brand/icon.svg` és `src/brand/name.svg` forrásfájlból készül. Egy másolat pontos rögzítéséhez jegyezd fel az azt kiszolgáló webhelybuildet. A [/build.json](https://panel-assistant.io/build.json) megadja a commitot. [A kódtár](https://github.com/panel-assistant/panel-assistant.io) ebből a commitjából ugyanazok a fájlok újra előállíthatók.

Az ikon tartalmazza a Home Assistant jelét. A jel továbbra is a Home Assistant projekt tulajdona, és erre a jelre a Panel Assistant licence nem terjed ki. A Sora betűtípus a SIL Open Font Licence 1.1 alatt érhető el. A felirat görbékké alakítva kerül a fájlokba, így azok nem terjesztik tovább a betűtípust.
