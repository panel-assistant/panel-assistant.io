---
title: Materiały graficzne marki
description: Logotyp i ikona Panel Assistant we wszystkich typowych formatach i rozmiarach.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Z tych plików może korzystać dowolna usługa, strona lub aplikacja. Możesz podawać linki do plików pod adresem `https://panel-assistant.io/brand/` lub pobierać je stamtąd. Ścieżki plików są stałe.

![Logotyp Panel Assistant na białym tle](/brand/wordmark-on-light-96.jpg)

![Logotyp Panel Assistant na ciemnym tle](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Pliki

Do `/brand/` dopisz nazwę pliku, na przykład `/brand/icon-square-256.png`.

Logotyp to ikona z nazwą obok. `N` oznacza szerokość ikony lub wysokość ramki urządzenia w logotypie. Użyj wartości 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 lub 1024.

Ciemne tło w plikach JPEG ma kolor `#0F1113`.

| Materiał graficzny                       | Z przezroczystym tłem                                                          | Na białym lub ciemnym tle                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Ciasno przycięta ikona, 4:3              | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Kwadratowa ikona z niewielkim marginesem | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Ikona awatara z zapasem na okrągły kadr  | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logotyp na ciemne tło                    | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (na ciemnym tle)                 |
| Logotyp na jasne tło                     | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (na białym tle)                 |

Logotyp ma szerokość około `6.67 N`.

<a id="the-icon"></a>

## Ikona

Nie zmieniaj kolorów ikony, nie dodawaj jej obrysu ani nie umieszczaj jej na osobnym kształcie z wypełnieniem.

Ramka urządzenia ma kolor `#607D8B` i cienką linię w kolorze `#CFD8DC`. Ekran ma kolor `#10284A`, a na nim widnieje dom.

<a id="setting-the-name-yourself"></a>

## Samodzielny skład nazwy

Gotowe pliki logotypu są już zgodne z tymi zasadami. Jeśli składasz nazwę samodzielnie, użyj kroju [Sora](https://fonts.google.com/specimen/Sora) o grubości 500 z odstępem między literami wynoszącym -1,5 px przy rozmiarze 40 px. Umieść nazwę po prawej stronie sygnetu (ramki urządzenia), tak aby linia bazowa nazwy pokrywała się z dolną krawędzią domu.

Dla sygnetu o wysokości `H` zachowaj następujące proporcje:

- **Rozmiar pisma:** `0.71 H`. Wielkie litery mają wtedy wysokość około `0.53 H`.
- **Odstęp między sygnetem a nazwą:** `0.18 H`.
- **Część sygnetu poniżej linii bazowej:** `0.233 H`. W CSS użyj `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Przypinanie wersji

Przy każdym budowaniu witryny pliki są generowane od nowa. Aby powiązać kopię z konkretną wersją, zapisz identyfikator commitu, który wskazuje [/build.json](https://panel-assistant.io/build.json) w chwili pobierania kopii. Z tego commitu [repozytorium](https://github.com/panel-assistant/panel-assistant.io) możesz wygenerować te same pliki.

Pliki wzorcowe to `src/brand/icon.svg` i `src/brand/name.svg`.

<a id="licences"></a>

## Licencje

Ikona zawiera znak Home Assistant, który pozostaje własnością projektu Home Assistant. [Licencja Apache 2.0](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) projektu Panel Assistant nie obejmuje tego znaku.

Krój Sora jest udostępniany na licencji SIL Open Font Licence 1.1. Pliki logotypu zawierają nazwę w postaci krzywych, a nie font.
