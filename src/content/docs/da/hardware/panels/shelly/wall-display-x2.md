---
title: 'Shelly Wall Display X2'
description: 'Hardwareoplysninger om Shelly Wall Display X2, et SC7731E-panel på 6,9 tommer med Android 8.1 og kodenavnet Pegasus.'
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: '6,9 tommer, 1440 × 720'
support: 'Ikke testet'
root: 'Ikke fastslået på denne model'
webview_ships_with: 'Ikke fastslået'
webview_can_reach: 'Ikke fastslået. Ingen verificeret metode til at opdatere WebView-implementeringen på denne model'
released: '2025-01 (anslået)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Ingen enhed af denne model er testet.** Spørg Shelly, hvordan du slår USB-fejlfinding til på din model med din firmware. Når USB-fejlfinding er slået til, skal du bruge [USB-installationsprogrammet](/da/install/install-over-usb/) med et USB-datakabel.

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

[Fremgangsmåden til at låse X2i op](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er kun bekræftet på X2i. Det er ikke fastslået, om du kan installere uden en computer via netværks-ADB på TCP-port 5555 på X2.

<a id="panel-profile"></a>

## Panelprofil

Fra version 1.0.10 af panelappen har X2 sin egen profil, som er baseret på Shellys firmware og endnu ikke bekræftet på et fysisk panel. Appen vælger profilen ud fra kodenavnet eller modelnummeret nedenfor. Et panel, der kun oplyser navnet på sit printkort, `e500_7731e`, får den fælles profil til ældre Shelly-modeller.

<a id="specifications"></a>

## Specifikationer

|              |                                                                                                                            |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Modelnummer  | SAWD-2A1XX10EU1                                                                                                            |
| Kodenavn     | Pegasus                                                                                                                    |
| Enheds-id    | e500_7731e_32u_o                                                                                                           |
| SoC          | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                   |
| Skærm        | **1440×720**, 6,9 tommer                                                                                                   |
| Android      | 8.1                                                                                                                        |
| ABI          | armeabi-v7a                                                                                                                |
| Lyd          | **Mikrofon** og **højttaler** på 0,8 W er dokumenteret. Stemmefunktioner er ikke testet                                    |
| Sensorer     | Temperatur, luftfugtighed, omgivelseslys og nærhed er dokumenteret. Det er ikke verificeret, om apps kan aflæse sensorerne |
| Relæ         | 1 udgang. Se [relæstyring](/da/hardware/panels/shelly/#built-in-sensors-and-relay)                                         |
| Root         | Ikke fastslået                                                                                                             |
| Firmwarespor | **WallDisplay** (ældre)                                                                                                    |
| Udgivet      | Januar 2025 (estimat)                                                                                                      |

Se [Wall Display-serien](/da/hardware/panels/shelly/) for oplysninger om firmwareopdateringer og adgang.

<a id="source"></a>

## Kilde

- [Shellys vidensbase om Shelly Wall Display X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shellys presseside om CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
