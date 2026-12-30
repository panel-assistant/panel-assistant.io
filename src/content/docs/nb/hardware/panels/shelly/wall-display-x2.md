---
title: Shelly Wall Display X2
description: Maskinvareopplysninger om Shelly Wall Display X2, et 6,9-tommers panel med SC7731E, Android 8.1 og kodenavnet Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 tommer, 1440 × 720
support: Ikke testet
root: Ikke fastslått på denne modellen
webview_ships_with: 'Ikke fastslått'
webview_can_reach: 'Ikke fastslått. Ingen verifisert måte å oppdatere WebView-implementeringen på denne modellen.'
released: '2025-01 (anslått)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Ingen enheter av denne modellen er testet.** Spør Shelly hvordan du aktiverer USB-feilsøking for din modell og fastvare. Når USB-feilsøking er aktivert, bruker du [USB-installasjonsprogrammet](/nb/install/install-over-usb/) med en USB-datakabel.

<a id="initial-debugging-access"></a>

## Første tilgang til feilsøking

[Fremgangsmåten for å låse opp X2i](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er bare bekreftet på X2i. Det er ikke bekreftet at du kan installere uten datamaskin via ADB over nettverket på TCP-port 5555 på X2.

<a id="panel-profile"></a>

## Panelprofil

Fra og med versjon 1.0.10 av panelappen har X2 en egen profil. Den er basert på Shellys fastvare og er ikke bekreftet på et fysisk panel. Appen velger profilen ut fra kodenavnet eller modellnummeret nedenfor. Et panel som bare oppgir navnet på kretskortet, `e500_7731e`, får den eldre, felles Shelly-profilen.

<a id="specifications"></a>

## Spesifikasjoner

|               |                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Modellnummer  | SAWD-2A1XX10EU1                                                                                                          |
| Kodenavn      | Pegasus                                                                                                                  |
| Enhets-ID     | e500_7731e_32u_o                                                                                                         |
| SoC           | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                 |
| Skjerm        | **1440×720**, 6,9 tommer                                                                                                 |
| Android       | 8.1                                                                                                                      |
| ABI           | armeabi-v7a                                                                                                              |
| Lyd           | **Mikrofon** og **høyttaler** på 0,8 W er dokumentert. Talefunksjonen er ikke testet.                                    |
| Sensorer      | Temperatur, luftfuktighet, omgivelseslys og nærhet er dokumentert. Det er ikke bekreftet om apper kan lese av sensorene. |
| Relé          | 1 utgang. Se [reléstyring](/nb/hardware/panels/shelly/#built-in-sensors-and-relay)                                       |
| Root          | Ikke fastslått                                                                                                           |
| Fastvarekanal | **WallDisplay** (eldre kanal)                                                                                            |
| Lansert       | Januar 2025 (anslag)                                                                                                     |

Fastvareoppdateringer og tilgang: [Wall Display-serien](/nb/hardware/panels/shelly/).

<a id="source"></a>

## Kilder

- [Shellys kunnskapsbase for Wall Display X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shellys presseside for CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
