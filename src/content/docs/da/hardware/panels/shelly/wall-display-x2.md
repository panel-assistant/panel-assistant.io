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
released: '2025-01 (estimat)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ingen enhed af denne model er testet.** Panel Assistant vælger den medfølgende profil til ældre Shelly-modeller. Den har endnu ikke kørt på en X2. [Siden om Wall Display-serien](/da/hardware/panels/shelly/) beskriver, hvor panelerne fås, hvordan OTA-opdateringerne fungerer, hvordan du får adgang, og hvilke sikkerhedsforhold der gælder for serien.
:::

Wall Display X2 har firmwarekodenavnet **Pegasus**. Det er et 6,9-tommers panel på 1440×720 med Spreadtrum/UNISOC SC7731E (Cortex-A7) og Android 8.1. Det følger det ældre OTA-spor **WallDisplay** (armeabi-v7a) sammen med [originalmodellen](/da/hardware/panels/shelly/wall-display/).

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

**Netværks-ADB på TCP-port 5555 uden en computer er ikke fastslået på denne model.** Hverken den første adgang via USB-fejlfinding eller oplåsning af producentens menu er verificeret på modellen. Fremgangsmåden for [X2i](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er kun bekræftet på X2i. Fælles firmware viser ikke, at den virker her. Spørg Shelly om fremgangsmåden til din model og firmware. Brug først [USB-installationsprogrammet](/da/install/install-over-usb/), når USB-fejlfinding og en USB-dataforbindelse er tilgængelige. Et build med mulighed for root slår ikke i sig selv fejlfinding til.

<a id="also-sold-as"></a>

## Sælges også som

Shelly Wall Display X2, SAWD-2A1XX10EU1, firmwarekodenavn Pegasus, enheds-id e500_7731e_32u_o.

|          |                                                                                                                                                                                                                                                            |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                                                                                                                                   |
| Skærm    | **1440×720**, 6,9 tommer                                                                                                                                                                                                                                   |
| Android  | 8.1                                                                                                                                                                                                                                                        |
| ABI      | armeabi-v7a                                                                                                                                                                                                                                                |
| Sensorer | Temperatur, luftfugtighed, omgivelseslys og nærhed er dokumenteret. Adgang via Androids API er ikke verificeret                                                                                                                                            |
| Relæ     | 1 udgang                                                                                                                                                                                                                                                   |
| Root     | Root er ikke fastslået på denne model. Der er ingen oplysninger om buildtypen i OTA-pakken til netop denne model                                                                                                                                           |
| Udgivet  | Ca. januar 2025 (estimat). Modellen blev præsenteret sammen med Shellys Gen4-serie på CES 2025 ([Shellys presseside om CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)) |

Se [siden om Wall Display-serien](/da/hardware/panels/shelly/) for baggrunden for adgangsmetoden, OTA-adresserne til sporet `WallDisplay` og oversigten over firmwareversioner.

<a id="source"></a>

## Kilde

[Shellys vidensbase om Shelly Wall Display X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2).
