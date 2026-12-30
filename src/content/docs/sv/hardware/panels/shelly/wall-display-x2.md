---
title: Shelly Wall Display X2
description: Hårdvarufakta om Shelly Wall Display X2, en 6,9-tumspanel med SC7731E, Android 8.1 och kodnamnet Pegasus.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 tum, 1440 × 720
support: Otestad
root: Rootåtkomst har inte bekräftats på den här modellen
webview_ships_with: 'Obekräftat'
webview_can_reach: 'Obekräftat. Det finns ingen verifierad väg att uppdatera WebView-implementationen på den här modellen.'
released: '2025-01 (uppskattat)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
---

**Inget exemplar av modellen har testats.** Fråga Shelly hur du aktiverar USB-felsökning för din modell och firmwareversion. När USB-felsökning är aktiverad använder du [USB-installationsprogrammet](/sv/install/install-over-usb/) med en USB-datakabel.

<a id="initial-debugging-access"></a>

## Få åtkomst till felsökning för första gången

[Förfarandet för att låsa upp X2i](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) är bara verifierat på X2i. För X2 är det inte bekräftat att det går att installera utan dator via ADB över nätverket på TCP-port 5555.

<a id="panel-profile"></a>

## Panelprofil

Från och med version 1.0.10 av panelappen har X2 en egen profil som bygger på Shellys firmware. Profilen har ännu inte verifierats på en fysisk panel. Appen väljer profilen utifrån kodnamnet eller modellnumret nedan. En panel som bara rapporterar kretskortets namn `e500_7731e` får den äldre gemensamma Shelly-profilen.

<a id="specifications"></a>

## Specifikationer

|              |                                                                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Modellnummer | SAWD-2A1XX10EU1                                                                                                                    |
| Kodnamn      | Pegasus                                                                                                                            |
| Enhets-ID    | e500_7731e_32u_o                                                                                                                   |
| SoC          | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                           |
| Skärm        | **1440×720**, 6,9 tum                                                                                                              |
| Android      | 8.1                                                                                                                                |
| ABI          | armeabi-v7a                                                                                                                        |
| Ljud         | **Mikrofon** och **högtalare** på 0,8 W finns dokumenterade. Röstfunktioner har inte testats.                                      |
| Sensorer     | Sensorer för temperatur, luftfuktighet, omgivningsljus och närhet finns dokumenterade. Det är obekräftat om appar kan läsa av dem. |
| Relä         | 1 utgång, se [relästyrning](/sv/hardware/panels/shelly/#built-in-sensors-and-relay)                                                |
| Root         | Obekräftat                                                                                                                         |
| Firmwaregren | **WallDisplay** (äldre)                                                                                                            |
| Lansering    | Januari 2025 (uppskattat)                                                                                                          |

Firmwareuppdateringar och åtkomst beskrivs på [seriesidan för Wall Display](/sv/hardware/panels/shelly/).

<a id="source"></a>

## Källa

- [Shellys kunskapsbas om Wall Display X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shellys pressida för CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
