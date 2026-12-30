---
title: Shelly Wall Display XL
description: Maskinvareopplysninger om Shelly Wall Display XL, et 10,1-tommers panel med RK3566, Android 11 og kodenavnet Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 tommer
support: Ikke testet
root: Ikke fastslått på denne modellen
webview_ships_with: 'Google WebView 131.0.6778.105 på fastvaren eieren rapporterte'
webview_can_reach: 'Ikke fastslått. Det er fortsatt ubekreftet hvem som har signert den installerte WebView-versjonen, og hvordan den kan oppdateres.'
released: '2025-09 (anslått)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Behold fastvare 2.8.5 eller eldre]
**Ikke oppgrader til fastvare 2.8.6 eller nyere ennå.** Versjon 2.8.6 og 2.8.7 erstatter startskjermen du har valgt, med Shellys startskjerm. Dette skjer hver gang Shellys app kjører eller startappen endres.

Du kan ikke angre oppgraderingen fra Shellys innstillingsmeny fordi **Avinstaller alle oppdateringer** er fjernet. Se [fastvareadvarselen](/nb/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installer Panel Assistant

<a id="initial-debugging-access"></a>

### Få tilgang til feilsøking

Installasjonen krever USB-feilsøking, og ingen har bekreftet hvordan du aktiverer den på XL. ADB over nettverket på TCP-port 5555 uten datamaskin er heller ikke bekreftet.

1. Spør Shelly hvordan du aktiverer USB-feilsøking på din modell med din fastvare. [Fremgangsmåten for X2i](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), et mindre Shelly-panel, er bare bekreftet på den modellen.
2. Når USB-feilsøking fungerer via en USB-datatilkobling, bruker du [USB-installasjonsprogrammet](/nb/install/install-over-usb/).

<a id="what-to-expect"></a>

## Hva du kan forvente

Ingen har ennå bekreftet at knappehandlinger, vekking ved nærhet eller reléstyring fungerer på en XL.

- **Knapper og vekking ved nærhet:** Støtte finnes i panelapp 1.0.1 og nyere. Funksjonene krever [tilgjengelighetstjenesten](/nb/install/installing-ha-paneld/#on-the-panel), som appen aktiverer når den starter.
- **Relé (den innebygde bryteren):** Krever panelapp 1.1. Appen tilbyr bare reléstyring når den kan lese og skrive til reléfilen uten root. Releet virker ikke når panelet får strøm via USB.
- **Skjerm:** [Funnene på X2i](/nb/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) viser at skjermen kan slås helt av uten root, og at panelet har knappene Tilbake og Hjem, men ingen knapp for Nylige apper. Dette er ikke sjekket på en XL.
- **Omstart:** Det er ikke fastslått om Panel Assistant kan starte panelet på nytt uten root eller et hjelpeprogram med utvidede privilegier.
- **Shellys innebygde Home Assistant-nettleser:** Den hadde [visningsproblemer](https://github.com/home-assistant/frontend/issues/28755) med Home Assistant-grensesnittet 2025.12 og en forhåndsversjon av 2026.1. En app som brukte systemets WebView, viste grensesnittet riktig.

<a id="specifications"></a>

## Spesifikasjoner

[Shellys kunnskapsbase](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|               |                                                                                                                                              |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **RK3566**, Cortex-A55                                                                                                              |
| Skjerm        | 10,1 tommer, 1280×800                                                                                                                        |
| Android       | 11                                                                                                                                           |
| ABI           | arm64-v8a                                                                                                                                    |
| WebView       | Google WebView 131.0.6778.105 på den rapporterte fastvaren                                                                                   |
| Fastvarekanal | **WallDisplayV2**, med innebygd AppStore                                                                                                     |
| Lyd           | **Fire mikrofoner** og to **høyttalere** på 2 W er dokumentert. Ingen stemmetest er registrert.                                              |
| Sensorer      | Lyssensor og nærhetssensor med vekking                                                                                                       |
| Relé          | 1 utgang                                                                                                                                     |
| Root          | Ikke fastslått                                                                                                                               |
| Lansert       | [Lansert i Europa rundt 10. september 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Maskinvare rapportert av eiere

Basert på [diagnostikk og registrerte inndata fra eiere](https://github.com/panel-assistant/android/issues/165). Panelet identifiserer seg som **Shelly Blake**.

| Inndataenhet   | Rapporterte hendelser | Det som er fastslått                                       |
| -------------- | --------------------- | ---------------------------------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`     | Fire knapper på forsiden, i rekkefølge ovenfra og ned      |
| `rk805 pwrkey` | `KEY_F10`             | Av/på-knapp for skjermen                                   |
| `gpio_keys`    | `KEY_F5`, `KEY_F6`    | Bevegelseshendelser. F5 antas å bety nær og F6 langt unna. |

- **Lyssensor:** Gir måleverdier uten at det kreves tillatelse.
- **Nærhetssensor:** Oppført i sensorlisten. Krever ingen tillatelse. Kalibrerte måleverdier og hvordan vekking fungerer, er ikke bekreftet.
- **Fil med rådata fra nærhetssensoren:** `/sys/class/st_psensor/psensor_value` fantes ikke.
- **Reléfil:** `/sys/class/strelay/relay1`, med omvendt logikk (`0` slår på releet).
