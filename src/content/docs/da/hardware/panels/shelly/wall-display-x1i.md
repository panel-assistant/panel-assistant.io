---
title: 'Shelly Wall Display X1i'
description: 'Hardwareoplysninger om Shelly Wall Display X1i, et RK3326-S-panel på 4 tommer med Android 11 og kodenavnet Cally.'
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: '4 tommer, 720 × 720'
support: 'Ikke testet'
root: 'Ikke fastslået på denne model'
webview_ships_with: 'Ikke fastslået'
webview_can_reach: 'Ikke fastslået. Ingen verificeret metode til at opdatere WebView-implementeringen på denne model'
released: '2026-07 (anslået)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Behold firmware 2.8.5 eller ældre]
**Opgrader endnu ikke til firmware 2.8.6 eller nyere.**

Version 2.8.6 og 2.8.7 erstatter Panel Assistant med Shellys startskærm. Det sker, hver gang Shellys startapp kører, eller startappen ændres. De fjerner også **Afinstaller alle opdateringer**, så du ikke kan gå tilbage til en tidligere version via Shellys indstillinger.

Se [Aktuel firmware og kompatibilitet](/da/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Ingen enhed af denne model er testet.**

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

Det er ikke verificeret, hvordan du slår USB-fejlfinding til på X1i.

1. Spørg Shelly, hvordan du slår USB-fejlfinding til på din model med din firmwareversion. [Fremgangsmåden til at låse X2i op](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er kun bekræftet på X2i.
2. Når USB-fejlfinding og en USB-dataforbindelse fungerer, skal du bruge [USB-installationsprogrammet](/da/install/install-over-usb/).

**Det er ikke fastslået, om netværks-ADB på TCP-port 5555 fungerer uden en computer.**

<a id="what-to-expect"></a>

## Hvad du kan forvente

Fra version 1.0.10 af panelappen har X1i sin egen profil baseret på [X2i](/da/hardware/panels/shelly/wall-display-x2i/). Intet af følgende er bekræftet på en X1i:

- Skærmen kan slukkes helt uden root.
- Tilbage og Start fungerer. Der er ingen knap til Seneste apps.
- Du kan bruge op til to relæer (styrede udgange), hvis appen kan læse fra og skrive til relæfilerne uden root. Ellers skal du bruge [Shelly-integrationen i Home Assistant](/da/hardware/panels/shelly/#built-in-sensors-and-relay).

## Hardware

|                  |                                                                                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Firmwarekodenavn | **Cally**                                                                                                                                        |
| SoC              | Rockchip **RK3326-S**, Cortex-A35                                                                                                                |
| Skærm            | **720×720, kvadratisk**, 4 tommer                                                                                                                |
| Android          | 11                                                                                                                                               |
| ABI              | arm64-v8a                                                                                                                                        |
| Firmwarespor     | **WallDisplayV2** med den indbyggede AppStore                                                                                                    |
| Lyd              | **Mikrofon** og **højttaler** på 1 W er dokumenteret. Stemmefunktioner er ikke testet                                                            |
| Sensorer         | Omgivelseslys og nærhed er dokumenteret. Det er ikke verificeret, om apps kan aflæse sensorerne. Ingen sensor til temperatur eller luftfugtighed |
| Relæ             | Udskiftelig base med 1 udgang som standard og mulighed for en base med 2 udgange                                                                 |
| Root             | Ikke fastslået                                                                                                                                   |

<a id="source"></a>

## Kilde

[Shellys vidensbase om Shelly Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
