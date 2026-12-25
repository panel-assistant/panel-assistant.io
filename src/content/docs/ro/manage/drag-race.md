---
title: Cursa de viteză
description: Două panouri de perete identice, același tablou de bord și aceleași atingeri în același timp. Pe unul rulează aplicația Home Assistant Companion cu motorul web din firmware, iar pe celălalt Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant a răspuns la șapte atingeri în aproximativ jumătate din timpul necesar aplicației Home Assistant Companion. Am folosit două panouri Sonoff NSPanel Pro 86 pentru test. Pentru a măsura performanța propriului panou după ce Panel Assistant rulează pe el, urmează instrucțiunile din [Performanță](/ro/manage/performance/).

<a id="rendering"></a>

## Randare

![Filmarea A: cele două panouri pornesc simultan în cursă, primul cu aplicația Companion, al doilea cu Panel Assistant](/screenshots/drag-race-film-a.gif)

Cele șapte atingeri includ trei schimbări de pagină, o revenire la pagina de pornire și trei atingeri pe cardul unei lumini. Fiecare filmare arată încercarea cu rezultatul median dintre cele trei.

|                                                  | Aplicația Companion, motorul web din firmware | Panel Assistant, motorul web propriu |
| ------------------------------------------------ | --------------------------------------------- | ------------------------------------ |
| Șapte atingeri, mediana a trei încercări         | 11,7 s                                        | 6,4 s                                |
| Șapte atingeri, cu panourile schimbate între ele | 14,3 s                                        | 6,1 s                                |
| Consum CPU al proceselor de randare              | 1,3–1,5 nuclee                                | 0,4–0,6 nuclee                       |
| Frecvența cadrelor pe tabloul de bord în repaus  | 5 cadre pe secundă                            | 59 de cadre pe secundă               |
| Entități urmărite de pagină                      | 4.118                                         | 54                                   |

[Filtrul de entități](/ro/manage/performance/) din Panel Assistant era activ, așa că pagina urmărea doar entitățile afișate. Difereau atât motorul web, cât și motorul de randare a tabloului de bord, așa că timpii măsurați compară configurațiile în ansamblu, nu doar aplicațiile.

Pentru a doua filmare, panourile și-au schimbat rolurile.

![Filmarea B: panourile și-au schimbat rolurile, al doilea rulează aplicația Companion, iar primul Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Prima atingere

Când un panou reacționează lent, crezi că ai ratat butonul și apeși din nou. Panoul înregistrează ambele atingeri, așa că lumina se aprinde și se stinge imediat. În toate cele trei încercări cu Panel Assistant, lumina a apărut ca aprinsă la 0,3 s după o singură atingere.

![Apăsarea dublă: se atinge aceeași lumină pe ambele panouri, după regula firească de a apăsa din nou dacă nu apare nicio reacție timp de o secundă](/screenshots/drag-race-double-press.gif)

Pe ambele panouri se atinge cardul aceleiași lumini. Dacă după o secundă nu s-a schimbat nimic, se atinge din nou, până la trei atingeri în total.

| Timp până când lumina a apărut ca aprinsă | Aplicația Companion                                             | Panel Assistant        |
| ----------------------------------------- | --------------------------------------------------------------- | ---------------------- |
| Încercarea filmată                        | 15,2 s, după trei atingeri                                      | 0,3 s, după o atingere |
| Altă încercare                            | 7 s, după o atingere                                            | 0,3 s, după o atingere |
| Altă încercare                            | Nu apărea ca aprinsă după trei atingeri, pagina încă se încărca | 0,3 s, după o atingere |

<a id="how-it-was-measured"></a>

## Cum am măsurat

- **Data:** 25 octombrie 2026.
- **Panouri:** două panouri Sonoff NSPanel Pro 86, fiecare cu un procesor Rockchip PX30 cu patru nuclee și un ecran de 480 × 480.
- **Home Assistant:** o singură instanță de producție cu aproximativ 4.100 de entități și în jur de 20 de schimbări de stare pe secundă.
- **Tablou de bord:** două copii identice, cu excepția luminii controlate de un card.
- **Aplicația Companion:** versiunea 2026.6.5 cu motorul web din firmware, Chromium 107.
- **Panel Assistant:** un motor web compatibil, Chromium 138.
- **Cronometrare:** de la atingerea simultană a ambelor panouri până când imaginea de pe ecran nu se mai schimbă.
- **Am omis:** un card muzical care prelua versuri de pe internet și pagina cu imaginea live a camerei.
