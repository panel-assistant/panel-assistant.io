---
title: Resurse de identitate vizuală
description: Sigla completă și pictograma Panel Assistant, în toate formatele și dimensiunile uzuale.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Orice serviciu, pagină sau aplicație poate folosi aceste fișiere. Puteți crea linkuri către ele sau le puteți descărca de la `https://panel-assistant.io/brand/`. Căile către fișiere sunt fixe.

![Sigla completă Panel Assistant pe fundal alb](/brand/wordmark-on-light-96.jpg)

![Sigla completă Panel Assistant pe fundal închis](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Fișiere

Adăugați un nume de fișier la `/brand/`, de exemplu `/brand/icon-square-256.png`.

Sigla completă cuprinde pictograma și numele alăturat. `N` indică lățimea unei pictograme sau înălțimea ramei dispozitivului dintr-o siglă completă. Folosiți 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 sau 1024.

Fundalul închis al fișierelor JPEG este `#0F1113`.

| Element                                                   | Transparent                                                                    | Pe fundal alb sau închis                                  |
| --------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Pictogramă fără margini, 4:3                              | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Pictogramă pătrată, cu margine îngustă                    | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Pictogramă de avatar, cu spațiu pentru decupare circulară | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Siglă completă pentru fundal închis                       | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (pe fundal închis)               |
| Siglă completă pentru fundal deschis                      | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (pe fundal alb)                 |

Sigla completă are o lățime de aproximativ `6.67 N`.

<a id="the-icon"></a>

## Pictograma

Nu schimbați culorile pictogramei, nu îi adăugați un contur și nu o așezați pe o formă geometrică umplută cu o culoare.

Rama dispozitivului are culoarea `#607D8B`, cu o linie fină de culoare `#CFD8DC`. Ecranul are culoarea `#10284A`, iar pe el apare casa.

<a id="setting-the-name-yourself"></a>

## Așezarea manuală a numelui

Fișierele cu sigla completă respectă deja aceste reguli. Dacă poziționați manual numele, folosiți [Sora](https://fonts.google.com/specimen/Sora) la grosimea 500, cu o spațiere între litere de -1,5 px la o dimensiune a fontului de 40 px. Așezați numele la dreapta simbolului (rama dispozitivului), cu linia de bază aliniată la muchia de jos a casei.

Pentru un simbol cu înălțimea `H`, păstrați următoarele proporții:

- **Dimensiunea fontului:** `0.71 H`. Majusculele au astfel o înălțime de aproximativ `0.53 H`.
- **Distanța dintre simbol și nume:** `0.18 H`.
- **Porțiunea simbolului de sub linia de bază:** `0.233 H`. În CSS, `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Fixarea unei versiuni

Fișierele sunt generate din nou la fiecare compilare a site-ului. Pentru a păstra o anumită versiune, notați revizia indicată în [/build.json](https://panel-assistant.io/build.json) în momentul descărcării. Puteți genera aceleași fișiere din acea revizie a [depozitului de cod](https://github.com/panel-assistant/panel-assistant.io).

Fișierele sursă sunt `src/brand/icon.svg` și `src/brand/name.svg`.

<a id="licences"></a>

## Licențe

Pictograma include simbolul Home Assistant, care rămâne proprietatea proiectului Home Assistant. [Licența Apache 2.0](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) a acestui proiect nu acoperă simbolul respectiv.

Fontul Sora este publicat sub licența SIL Open Font Licence 1.1. Fișierele cu sigla conțin contururile literelor numelui, nu fontul.
