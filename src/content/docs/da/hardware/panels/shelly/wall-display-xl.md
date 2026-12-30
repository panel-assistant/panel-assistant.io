---
title: Shelly Wall Display XL
description: Hardwareoplysninger om Shelly Wall Display XL, et RK3566-panel på 10,1 tommer med Android 11 og kodenavnet Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: '10,1 tommer'
support: Ikke testet
root: Ikke fastslået på denne model
webview_ships_with: 'Google WebView 131.0.6778.105 på firmwaren i ejerrapporten'
webview_can_reach: 'Ikke fastslået. Hverken den installerede versions underskriver eller opdateringsmetoden er verificeret'
released: '2025-09 (anslået)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Behold firmware 2.8.5 eller ældre]
**Opgrader endnu ikke til firmware 2.8.6 eller nyere.** Version 2.8.6 og 2.8.7 erstatter den startskærm, du har valgt, med Shellys. Det sker, hver gang Shellys app kører, eller startappen ændres.

Du kan ikke fortryde opgraderingen fra Shellys indstillingsmenu, fordi **Afinstaller alle opdateringer** er fjernet. Se [firmwareadvarslen](/da/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installer Panel Assistant

<a id="initial-debugging-access"></a>

### Første adgang til fejlfinding

Installationen kræver USB-fejlfinding, og det er endnu ikke bekræftet, hvordan du slår det til på XL. Det er heller ikke fastslået, om du kan bruge netværks-ADB på TCP-port 5555 uden en computer.

1. Spørg Shelly, hvordan du slår USB-fejlfinding til på din model og firmware. [Fremgangsmåden for X2i](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), et mindre Shelly-panel, er kun bekræftet på den model.
2. Når USB-fejlfinding virker via en USB-dataforbindelse, skal du bruge [USB-installationsprogrammet](/da/install/install-over-usb/).

<a id="what-to-expect"></a>

## Hvad du kan forvente

Ingen har endnu bekræftet, at knaphandlinger, vækning ved nærhed eller relæstyring virker på en XL.

- **Knapper og vækning ved nærhed:** Funktionerne understøttes fra version 1.0.1 af panelappen. De kræver [tilgængelighedstjenesten](/da/install/installing-ha-paneld/#on-the-panel), som appen slår til, når den starter.
- **Relæ (den indbyggede kontakt):** Kræver version 1.1 af panelappen. Appen tilbyder kun relæstyring, når den kan læse og skrive til relæets fil uden root. Relæet virker ikke, mens panelet får strøm via USB.
- **Skærm:** [Erfaringerne med X2i](/da/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) viser, at skærmen kan slukkes helt uden root, og at der er knapper til Tilbage og Start, men ingen til Seneste apps. Det er ikke undersøgt på en XL.
- **Genstart:** Det er ikke fastslået, om Panel Assistant kan genstarte panelet uden root eller en hjælper med udvidede rettigheder.
- **Shellys indbyggede Home Assistant-browser:** Den havde [visningsproblemer](https://github.com/home-assistant/frontend/issues/28755) med Home Assistant-frontend 2025.12 og en forhåndsversion af 2026.1. En app, der brugte systemets WebView, viste siden korrekt.

<a id="specifications"></a>

## Specifikationer

[Shellys vidensbase](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|              |                                                                                                                                                 |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC          | Rockchip **RK3566**, Cortex-A55                                                                                                                 |
| Skærm        | 10,1 tommer, 1280×800                                                                                                                           |
| Android      | 11                                                                                                                                              |
| ABI          | arm64-v8a                                                                                                                                       |
| WebView      | Google WebView 131.0.6778.105 på den rapporterede firmware                                                                                      |
| Firmwarespor | **WallDisplayV2** med den indbyggede AppStore                                                                                                   |
| Lyd          | **Fire mikrofoner** og to **højttalere** på 2 W er dokumenteret. Ingen stemmetest er registreret                                                |
| Sensorer     | Lyssensor og nærhedssensor til vækning                                                                                                          |
| Relæ         | 1 udgang                                                                                                                                        |
| Root         | Ikke fastslået                                                                                                                                  |
| Udgivet      | [Lanceret i Europa omkring 10. september 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Hardware ifølge ejerrapporter

Oplysningerne stammer fra [diagnostik og inputregistreringer fra ejere](https://github.com/panel-assistant/android/issues/165). Panelet identificerer sig som **Shelly Blake**.

| Inputenhed     | Rapporterede hændelser | Hvad der er fastslået                                                          |
| -------------- | ---------------------- | ------------------------------------------------------------------------------ |
| `adc-keys`     | `KEY_F1`–`KEY_F4`      | Fire knapper på forsiden, oppefra og ned                                       |
| `rk805 pwrkey` | `KEY_F10`              | Skærmens tænd/sluk-knap                                                        |
| `gpio_keys`    | `KEY_F5`, `KEY_F6`     | Bevægelseshændelser. Registreringerne tyder på F5 ved nærhed og F6 ved afstand |

- **Lyssensor:** Kræver ingen tilladelse for at give målinger.
- **Nærhedssensor:** Står på listen og kræver ingen tilladelse. Det er ikke fastslået, om målingerne er kalibrerede, eller hvordan vækning fungerer.
- **Fil med rå nærhedsdata:** `/sys/class/st_psensor/psensor_value` fandtes ikke.
- **Relæfil:** `/sys/class/strelay/relay1`, med omvendt logik (`0` tænder relæet).
