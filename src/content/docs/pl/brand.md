---
title: Materiały graficzne marki
description: Logotyp i ikona Panel Assistant, udostępniane pod stałymi ścieżkami we wszystkich typowych formatach i rozmiarach, wraz z zasadą ich wspólnego układu.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

Logotyp i ikona Panel Assistant są udostępniane pod adresem `https://panel-assistant.io/brand/` jako stały zestaw plików pod przewidywalnymi ścieżkami, dzięki czemu dowolna usługa, strona lub aplikacja może z nich korzystać bez rysowania własnych. Aplikacja i integracja z Home Assistant kopiują swoje ikony i logotypy z tego zestawu.

![Logotyp Panel Assistant na białym tle](/brand/wordmark-on-light-96.jpg)

![Logotyp Panel Assistant na ciemnym tle](/brand/wordmark-on-dark-96.jpg)

## Pliki

Ścieżka każdego pliku składa się z `/brand/` i jednej z poniższych nazw. `N` to jedna z wartości: 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 i 1024 — szerokość ikony lub wysokość sygnetu w logotypie. Pliki PNG i WEBP mają przezroczyste tło; JPEG nie może go mieć, więc grafika jest rysowana na białym lub ciemnym tle (`#0F1113`).

| Materiał graficzny                                                                                   | Z przezroczystym tłem                                                          | Na tle                                                    |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Ikona, ciasno przycięta: ramka urządzenia, 4:3                                                       | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Ikona, kwadratowa: ramka w kwadracie z niewielkim marginesem                                         | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Ikona awatara do przycięcia w koło, z wolną przestrzenią między ramką urządzenia a wpisanym okręgiem | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logotyp na ciemne tło: jasna nazwa                                                                   | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (na ciemnym tle)                 |
| Logotyp na jasne tło: ciemna nazwa                                                                   | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (na białym tle)                 |

Ciasno przycięta ikona o szerokości `N` ma wymiary `N` na `0.75 N`. Logotyp, w którym sygnet ma wysokość `N`, ma szerokość około `6.67 N`.

## Układ sygnetu i nazwy

Nazwa jest złożona krojem [Sora](https://fonts.google.com/specimen/Sora) o grubości 500 ze zmniejszonymi odstępami między literami (-1.5 px przy 40 px) i znajduje się po prawej stronie sygnetu, z linią bazową na dolnej krawędzi domu. Przy sygnecie o wysokości `H`:

- nazwa ma wysokość `0.71 H` (40 przy sygnecie o wysokości 56);
- odstęp między sygnetem a nazwą wynosi `0.18 H` (10 przy wysokości 56);
- sygnet wystaje o `0.233 H` poniżej linii bazowej — jest to część ramki pod domem, więc w CSS sygnet obok nazwy otrzymuje `vertical-align: -0.233 × H`.

W plikach logotypu nazwa jest już ułożona w ten sposób. Jeśli składasz nazwę samodzielnie, zachowaj te proporcje i krój pisma; nie koryguj wzajemnych proporcji sygnetu i nazwy na oko.

## Ikona

Sygnet przedstawia ramkę urządzenia w kolorze `#607D8B` z cienką linią w kolorze `#CFD8DC` wokół ekranu w kolorze `#10284A` oraz domem na ekranie. Używaj go w tej postaci: nie zmieniaj jego kolorów, nie dodawaj obrysu ani nie umieszczaj go na osobnym wypełnionym kształcie. Do okrągłego awatara użyj plików awatara, które zostawiają miejsce na przycięcie.

## Pobieranie kopii

Każdy plik jest generowany z plików wzorcowych w repozytorium witryny, `src/brand/icon.svg` i `src/brand/name.svg`, przy każdym budowaniu witryny. Aby powiązać kopię z konkretną wersją, zapisz identyfikator kompilacji witryny, która udostępniła plik. Plik [/build.json](https://panel-assistant.io/build.json) wskazuje commit. Z tego commitu [repozytorium](https://github.com/panel-assistant/panel-assistant.io) można wygenerować te same pliki.

Ikona zawiera znak Home Assistant, który pozostaje własnością projektu Home Assistant i znajduje się poza zakresem licencji projektu Panel Assistant. Sora jest publikowana na licencji SIL Open Font Licence 1.1. Nazwa jest udostępniana w postaci krzywych, co pozwala uniknąć redystrybucji fontu w tych materiałach.
