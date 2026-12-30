---
title: Shelly Wall Display X1i
description: Maskinvareopplysninger om Shelly Wall Display X1i, et 4-tommers panel med RK3326-S, Android 11 og kodenavnet Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 tommer, 720 × 720
support: Ikke testet
root: Ikke fastslått på denne modellen
webview_ships_with: 'Ikke fastslått'
webview_can_reach: 'Ikke fastslått. Ingen verifisert måte å oppdatere WebView-implementeringen på denne modellen.'
released: '2026-07 (anslått)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Behold fastvare 2.8.5 eller eldre]
**Ikke oppgrader til fastvare 2.8.6 eller nyere ennå.**

Versjon 2.8.6 og 2.8.7 erstatter Panel Assistant med Shellys startskjerm. Dette skjer hver gang Shellys startapp kjører eller startappen endres. Disse versjonene fjerner også **Avinstaller alle oppdateringer**, så du kan ikke gå tilbake til en eldre versjon fra Shellys innstillinger.

Se [Gjeldende fastvare og kompatibilitet](/nb/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Ingen enheter av denne modellen er testet.**

<a id="initial-debugging-access"></a>

## Slik får du tilgang til feilsøking

Det er ikke bekreftet hvordan du aktiverer USB-feilsøking på X1i.

1. Spør Shelly hvordan du aktiverer USB-feilsøking på din modell og fastvareversjon. [Fremgangsmåten for å låse opp X2i](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er bare bekreftet på X2i.
2. Når USB-feilsøking og datatilkobling via USB fungerer, bruker du [USB-installasjonsprogrammet](/nb/install/install-over-usb/).

**ADB over nettverket på TCP-port 5555 uten datamaskin er ikke bekreftet.**

<a id="what-to-expect"></a>

## Hva du kan forvente

Fra og med versjon 1.0.10 av panelappen har X1i en egen profil basert på [X2i](/nb/hardware/panels/shelly/wall-display-x2i/). Ingen av punktene nedenfor er bekreftet på en X1i:

- Skjermen kan slås helt av uten root.
- Tilbake og Hjem fungerer. Det finnes ingen knapp for Nylige apper.
- Opptil to reléer (styrte utganger) er tilgjengelige når appen kan lese fra og skrive til reléfilene uten root. Ellers bruker du [Shelly-integrasjonen i Home Assistant](/nb/hardware/panels/shelly/#built-in-sensors-and-relay).

<a id="hardware"></a>

## Maskinvare

|                       |                                                                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kodenavn for fastvare | **Cally**                                                                                                                                            |
| SoC                   | Rockchip **RK3326-S**, Cortex-A35                                                                                                                    |
| Skjerm                | **Kvadratisk, 720×720**, 4 tommer                                                                                                                    |
| Android               | 11                                                                                                                                                   |
| ABI                   | arm64-v8a                                                                                                                                            |
| Fastvarekanal         | **WallDisplayV2**, med innebygd AppStore                                                                                                             |
| Lyd                   | **Mikrofon** og **høyttaler** på 1 W er dokumentert. Talefunksjoner er ikke testet.                                                                  |
| Sensorer              | Sensorer for omgivelseslys og nærhet er dokumentert. Det er ikke bekreftet om apper kan lese av sensorene. Ingen temperatur- eller fuktighetssensor. |
| Relé                  | Utskiftbar sokkel med 1 utgang som standard. Sokkel med 2 utganger er tilvalg.                                                                       |
| Root                  | Ikke fastslått                                                                                                                                       |

<a id="source"></a>

## Kilde

[Shellys kunnskapsbase for Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
