---
title: Resurse de identitate vizuală
description: Sigla cu numele și pictograma Panel Assistant, disponibile la adrese stabile, în formatele și dimensiunile uzuale, cu regulile de alăturare.
---

Sigla cu numele și pictograma Panel Assistant sunt disponibile la `https://panel-assistant.io/brand/` ca set fix de fișiere, la adrese previzibile. Orice serviciu, pagină sau aplicație le poate folosi direct. Aplicația și integrarea Home Assistant își preiau propriile pictograme și sigle din acest set.

![Sigla cu numele Panel Assistant pe fundal alb](/brand/wordmark-on-light-96.jpg)

![Sigla cu numele Panel Assistant pe fundal închis](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Fișiere

Adresa fiecărui fișier începe cu `/brand/` și se termină cu unul dintre numele de mai jos. `N` este una dintre valorile 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 și 1024. Indică lățimea unei pictograme sau înălțimea simbolului din sigla cu nume. Fișierele PNG și WEBP au fundal transparent. JPEG nu acceptă transparența, așa că versiunile JPEG au fundal alb sau închis (`#0F1113`).

| Element                                                                                                  | Transparent                                                                    | Cu fundal                                                 |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Pictogramă fără margini: rama dispozitivului, 4:3                                                        | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Pictogramă pătrată: rama într-un pătrat cu o margine îngustă                                             | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Pictogramă de avatar: rama în cercul înscris, cu spațiu liber de jur împrejur pentru decuparea circulară | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Siglă pentru fundal închis: nume în culoare deschisă                                                     | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (pe fundal închis)               |
| Siglă pentru fundal deschis: nume în culoare închisă                                                     | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (pe fundal alb)                 |

Pictograma fără margini, la lățimea `N`, măsoară `N` pe `0.75 N`. Sigla cu nume are o lățime de aproximativ `6.67 N` când simbolul are înălțimea `N`.

<a id="the-lock-up"></a>

## Alăturarea simbolului și a numelui

Numele se scrie cu [Sora](https://fonts.google.com/specimen/Sora), la grosimea 500 și cu spațiere redusă între litere (−1,5 px la 40 px). Se așază la dreapta simbolului, cu linia de bază aliniată la muchia de jos a casei. Pentru un simbol cu înălțimea `H`:

- numele are înălțimea `0.71 H` (40 lângă 56);
- distanța dintre simbol și nume este `0.18 H` (10 la 56);
- simbolul coboară cu `0.233 H` sub linia de bază. Aceasta este porțiunea ramei de sub casă. În CSS, simbolul plasat lângă nume folosește `vertical-align: -0.233 × H`.

În fișierele cu sigla completă, numele este deja așezat astfel. Dacă îl așezați separat, păstrați proporțiile și fontul, fără să ajustați alinierea după ochi.

<a id="the-icon"></a>

## Pictograma

Simbolul constă din rama dispozitivului în `#607D8B`, o linie fină în `#CFD8DC` în jurul ecranului în `#10284A` și casa suprapusă peste ecran. Folosiți-l ca atare, fără să îi schimbați culorile, să îi adăugați un contur sau să îl puneți pe o formă proprie, cu umplere. Pentru un avatar circular, folosiți fișierele de avatar, care lasă loc pentru decupare.

<a id="taking-a-copy"></a>

## Păstrarea unei copii

La fiecare compilare a site-ului, fișierele sunt generate din fișierele sursă ale site-ului, `src/brand/icon.svg` și `src/brand/name.svg`. Pentru a putea reproduce o copie exactă, notați versiunea site-ului care a furnizat-o. [/build.json](https://panel-assistant.io/build.json) indică revizia din [depozitul de cod](https://github.com/panel-assistant/panel-assistant.io) din care se pot genera aceleași fișiere.

Pictograma include simbolul Home Assistant, care rămâne proprietatea proiectului Home Assistant și nu este acoperit de licența proiectului Panel Assistant. Sora este publicat sub licența SIL Open Font Licence 1.1. Literele numelui sunt furnizate ca forme vectoriale, astfel încât niciun fișier de aici nu redistribuie fontul.
