---
title: Shelly Wall Display X2
description: Date hardware pentru Shelly Wall Display X2, un panou de 6,9 inchi cu SC7731E și Android 8.1, cu numele de cod Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 inchi, 1440 × 720
support: Netestat
root: Acces root neconfirmat pe acest model
webview_ships_with: 'Neconfirmat'
webview_can_reach: 'Neconfirmat. Nu a fost verificată nicio metodă de actualizare a furnizorului WebView pe acest model'
released: '2025-01 (estimare)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Nu a fost testat niciun exemplar al acestui model.** Întreabă la Shelly cum să activezi depanarea prin USB pentru modelul și versiunea ta de firmware. După activare, folosește [programul de instalare prin USB](/ro/install/install-over-usb/) cu un cablu USB de date.

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

[Procedura de deblocare pentru X2i](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) este confirmată doar pe X2i. Instalarea fără computer, prin ADB în rețea pe portul TCP 5555, nu a fost confirmată pe X2.

<a id="panel-profile"></a>

## Profilul panoului

Începând cu versiunea 1.0.10 a aplicației pentru panou, X2 are un profil propriu, bazat pe firmware-ul Shelly și neconfirmat pe un panou real. Aplicația îl selectează după numele de cod sau numărul de model de mai jos. Un panou care raportează doar numele plăcii, `e500_7731e`, primește profilul comun pentru modelele Shelly mai vechi.

<a id="specifications"></a>

## Specificații

|                 |                                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Număr de model  | SAWD-2A1XX10EU1                                                                                                                    |
| Nume de cod     | Pegasus                                                                                                                            |
| ID dispozitiv   | e500_7731e_32u_o                                                                                                                   |
| SoC             | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                           |
| Ecran           | **1440×720**, 6,9 inchi                                                                                                            |
| Android         | 8.1                                                                                                                                |
| ABI             | armeabi-v7a                                                                                                                        |
| Audio           | **Microfon** și **difuzor** de 0,8 W documentate. Funcțiile vocale nu au fost testate.                                             |
| Senzori         | Sunt documentați senzori de temperatură, umiditate, lumină ambiantă și proximitate. Nu s-a verificat dacă aplicațiile îi pot citi. |
| Releu           | 1 ieșire. Vezi [controlul releului](/ro/hardware/panels/shelly/#built-in-sensors-and-relay)                                        |
| Root            | Neconfirmat                                                                                                                        |
| Ramură firmware | **WallDisplay** (veche)                                                                                                            |
| Lansare         | Ianuarie 2025 (estimativ)                                                                                                          |

Actualizări de firmware și acces: [familia Wall Display](/ro/hardware/panels/shelly/).

<a id="source"></a>

## Sursă

- [Baza de cunoștințe pentru Shelly X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Pagina de presă Shelly pentru CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
