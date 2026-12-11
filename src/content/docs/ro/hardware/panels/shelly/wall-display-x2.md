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
released: '2025-01 (estimativ)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Nu a fost testat niciun exemplar al acestui model.** Panel Assistant îi atribuie profilul inclus pentru modelele Shelly mai vechi. Niciun X2 nu a rulat încă cu acest profil. Vezi [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru surse, mecanismul de actualizare OTA a firmware-ului, modul de acces și observațiile despre securitate comune întregii game.
:::

Wall Display X2, cu numele de cod de firmware **Pegasus**, are un ecran de 6,9 inchi, 1440×720, un Spreadtrum/UNISOC SC7731E (Cortex-A7) și Android 8.1. Folosește ramura OTA mai veche **WallDisplay** (armeabi-v7a), ca și [modelul original](/ro/hardware/panels/shelly/wall-display/).

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

**ADB prin rețea pe portul TCP 5555 fără computer nu a fost verificat pe acest model.** Nici activarea inițială a depanării prin USB și nici deblocarea din meniul producătorului nu au fost verificate pe acest model. [Procedura pentru X2i](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) este confirmată doar pe X2i. Firmware-ul comun nu dovedește că funcționează și aici. Cere de la Shelly procedura pentru modelul și firmware-ul tău. Folosește [programul de instalare prin USB](/ro/install/install-over-usb/) abia după ce ai acces la depanarea prin USB și la o conexiune USB de date. O versiune de firmware care permite acces root nu activează singură depanarea.

<a id="also-sold-as"></a>

## Alte denumiri

Shelly Wall Display X2, SAWD-2A1XX10EU1, nume de cod de firmware Pegasus, ID de dispozitiv e500_7731e_32u_o.

|         |                                                                                                                                                                                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC     | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                                                                                                                               |
| Ecran   | **1440×720**, 6,9 inchi                                                                                                                                                                                                                                |
| Android | 8.1                                                                                                                                                                                                                                                    |
| ABI     | armeabi-v7a                                                                                                                                                                                                                                            |
| Senzori | Sunt documentați senzori de temperatură, umiditate, lumină ambiantă și proximitate. Accesul prin API-ul Android nu a fost verificat.                                                                                                                   |
| Releu   | 1 ieșire                                                                                                                                                                                                                                               |
| Root    | Accesul root nu a fost confirmat pe acest model. Nu există dovezi specifice acestui model privind tipul compilării OTA.                                                                                                                                |
| Lansare | Aproximativ în ianuarie 2025. A fost anunțat împreună cu gama Shelly Gen4 la CES 2025 ([comunicatul Shelly pentru CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)). |

Vezi [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru explicația completă a modului de acces, adresele de actualizare OTA (ramura `WallDisplay`) și istoricul versiunilor de firmware.

<a id="source"></a>

## Sursă

[Baza de cunoștințe pentru Shelly Wall Display X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2).
