---
title: Shelly Wall Display X1i
description: Hårdvarufakta om Shelly Wall Display X1i, en panel på 4 tum med RK3326-S och Android 11, med kodnamnet Cally.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 tum, 720 × 720
support: Otestad
root: Rootåtkomst har inte bekräftats på den här modellen
webview_ships_with: 'Obekräftat'
webview_can_reach: 'Obekräftat. Det finns ingen verifierad väg att uppdatera WebView-implementationen på den här modellen.'
released: '2026-07 (uppskattat)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
---

:::danger[Behåll firmware 2.8.5 eller äldre]
**Vänta med att uppgradera till firmware 2.8.6 eller senare.**

Versionerna 2.8.6 och 2.8.7 ersätter Panel Assistant med Shellys startskärm. Det sker varje gång Shellys startapp körs eller startappen ändras. De tar också bort **Avinstallera alla uppdateringar**, så du kan inte återgå till en tidigare version via Shellys inställningar.

Se [Aktuell firmware och kompatibilitet](/sv/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Inget exemplar av modellen har testats.**

<a id="initial-debugging-access"></a>

## Kom igång med felsökning

Det är inte verifierat hur du aktiverar USB-felsökning på X1i.

1. Fråga Shelly hur du aktiverar USB-felsökning på din modell och firmwareversion. [Upplåsningsmetoden för X2i](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) är bara verifierad på X2i.
2. När USB-felsökning och en USB-anslutning för dataöverföring fungerar använder du [USB-installationsprogrammet](/sv/install/install-over-usb/).

**ADB via nätverket på TCP-port 5555 utan dator har inte bekräftats.**

<a id="what-to-expect"></a>

## Vad du kan förvänta dig

Från och med version 1.0.10 av panelappen har X1i en egen profil baserad på [X2i](/sv/hardware/panels/shelly/wall-display-x2i/). Inget av följande har bekräftats på en X1i:

- Skärmen kan stängas av helt utan rootåtkomst.
- Tillbaka och Hem fungerar. Det finns ingen knapp för Senaste appar.
- Upp till två reläer (styrbara utgångar) är tillgängliga om appen kan läsa och skriva reläfilerna utan rootåtkomst. Använd annars [Shelly-integrationen i Home Assistant](/sv/hardware/panels/shelly/#built-in-sensors-and-relay).

<a id="hardware"></a>

## Hårdvara

|                      |                                                                                                                                                           |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kodnamn för firmware | **Cally**                                                                                                                                                 |
| SoC                  | Rockchip **RK3326-S**, Cortex-A35                                                                                                                         |
| Skärm                | **Kvadratisk, 720 × 720**, 4 tum                                                                                                                          |
| Android              | 11                                                                                                                                                        |
| ABI                  | arm64-v8a                                                                                                                                                 |
| Firmwaregren         | **WallDisplayV2**, med inbyggd AppStore                                                                                                                   |
| Ljud                 | **Mikrofon** och **högtalare** på 1 W finns dokumenterade. Röstfunktioner har inte testats.                                                               |
| Sensorer             | Sensorer för omgivningsljus och närhet finns dokumenterade. Det är inte verifierat om appar kan läsa av dem. Temperatur- och luftfuktighetssensor saknas. |
| Relä                 | Utbytbar bas med 1 utgång som standard. En bas med 2 utgångar finns som tillval.                                                                          |
| Root                 | Obekräftat                                                                                                                                                |

<a id="source"></a>

## Källa

[Shellys kunskapsbas om Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
