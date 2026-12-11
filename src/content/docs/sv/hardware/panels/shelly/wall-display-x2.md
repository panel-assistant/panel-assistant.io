---
title: Shelly Wall Display X2
description: Hårdvarufakta om Shelly Wall Display X2, en panel på 6,9 tum med SC7731E och Android 8.1, med kodnamnet Pegasus.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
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

:::note
**Inget exemplar av modellen har testats.** Panel Assistant matchar modellen med den medföljande profilen för äldre Shelly-paneler. Den profilen har ännu inte körts på en X2. På [seriesidan för Wall Display](/sv/hardware/panels/shelly/) finns källor och gemensamma uppgifter om OTA-uppdateringar, åtkomst och säkerhet.
:::

Wall Display X2, med kodnamnet **Pegasus** i firmware, har en skärm på 6,9 tum och 1440 × 720, Spreadtrum/UNISOC SC7731E (Cortex-A7) och Android 8.1. Den använder den äldre OTA-grenen **WallDisplay** (armeabi-v7a), precis som [originalmodellen](/sv/hardware/panels/shelly/wall-display/).

<a id="initial-debugging-access"></a>

## Första åtkomst till felsökning

**ADB via nätverket på TCP-port 5555 utan dator har inte bekräftats på den här modellen.** Det är också obekräftat om USB-felsökning kan aktiveras för första gången och om tillverkarens meny kan låsas upp. [Förfarandet för X2i](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) är bara verifierat på X2i. Gemensam firmware visar inte att det fungerar här. Fråga Shelly hur du gör med just din modell och firmwareversion. Använd [USB-installationsprogrammet](/sv/install/install-over-usb/) först när USB-felsökning och en USB-anslutning för dataöverföring är tillgängliga. Att ett bygge stöder root räcker inte för att aktivera felsökning.

<a id="also-sold-as"></a>

## Säljs även som

Shelly Wall Display X2, SAWD-2A1XX10EU1, kodnamn Pegasus i firmware, enhets-ID e500_7731e_32u_o.

|           |                                                                                                                                                                                                                                                                            |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                                                                                                                                                   |
| Skärm     | **1440 × 720**, 6,9 tum                                                                                                                                                                                                                                                    |
| Android   | 8.1                                                                                                                                                                                                                                                                        |
| ABI       | armeabi-v7a                                                                                                                                                                                                                                                                |
| Sensorer  | Temperatur, luftfuktighet, omgivningsljus och närhet finns dokumenterade. Åtkomst via Androids API är obekräftad.                                                                                                                                                          |
| Relä      | 1 utgång                                                                                                                                                                                                                                                                   |
| Root      | Rootåtkomst har inte bekräftats på den här modellen. Det saknas även belägg för vilken typ av bygge som används i modellens OTA-paket.                                                                                                                                     |
| Lansering | Omkring januari 2025 (uppskattat). Modellen presenterades tillsammans med Shellys Gen4-serie på CES 2025 ([Shellys pressmeddelande om CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)). |

På [seriesidan för Wall Display](/sv/hardware/panels/shelly/) beskrivs åtkomstmodellen närmare. Där finns också adresserna för OTA-uppdateringar (grenen `WallDisplay`) och versionshistoriken för firmware.

<a id="source"></a>

## Källa

[Shellys kunskapsbas om Wall Display X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2).
