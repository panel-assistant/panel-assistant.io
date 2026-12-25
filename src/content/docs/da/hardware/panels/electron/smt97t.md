---
title: SMT97T
description: Hardwareoplysninger om Electron SMT97T, et 9,7-tommers vægpanel med Rockchip rk3566, to relæer og en RGB-LED, som appen styrer direkte. Panelet identificeres via buildstrengen ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 tommer
support: Kun ejerrapport
root: Ikke fastslået
webview_ships_with: 'Ikke fastslået'
webview_can_reach: 'Ikke fastslået'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Spørg leverandøren, hvordan du aktiverer USB-fejlfinding på netop din firmwareversion. Bed leverandøren bekræfte, at panelet har en USB-port til data. En opladningsport kan muligvis ikke overføre data.

Hvis USB-fejlfinding er tilgængelig, skal du bruge [USB-installationsværktøjet](/da/install/install-over-usb/) med en computer og et USB-datakabel.

Panelet kræver version 1.0.5 eller nyere af panelappen. Version 1.0.5 tilføjer panelets profil `zx-smt97`.

Disse oplysninger om panelet på 9,7 tommer fra **Electron** (ELC) stammer fra [en ejers hardwarerapport](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

- **ADB via netværket på TCP-port 5555 uden computer:** Ikke fastslået. Der er endnu ingen kendt fremgangsmåde.
- **Fremgangsmåde til at aktivere USB-fejlfinding første gang:** Ikke fastslået. Spørg leverandøren.
- **Rootadgang:** Ikke fastslået. Kontrol af rootadgang kræver en ADB-forbindelse, der allerede virker.

<a id="what-the-owner-reported"></a>

## Hvad ejeren rapporterede

|                       |                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------- |
| Profilens kendetegn   | Model og enhed `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                  |
| SoC                   | Rockchip rk3566                                                                                 |
| Android               | 13 (API 33), `userdebug`-build, SELinux i permissiv tilstand                                    |
| Betjeningspanel       | Virker i stående format, også med et kamerakort med livebillede                                 |
| Lysstyrke og dvale    | Virker fra Home Assistant. Den fysiske tænd/sluk-knap rapporteres endnu ikke til Home Assistant |
| RGB-LED               | Virker, også med farver og effekter                                                             |
| Lyssensor             | Rapporterer kun værdier i grove trin                                                            |
| Nærhedssensor         | Ingen målinger. Panelet vågner ikke, når man vinker med hånden                                  |
| Højttaler og mikrofon | Virker, også med lokalt aktiveringsord                                                          |
| Relæer                | **To**, GPIO 4 (relæ 1) og GPIO 5 (relæ 2) på `/dev/gpio_control`                               |

[SMT156](/da/hardware/panels/electron/smt156/) rapporterer samme model- og enhedsidentifikator. På SMT97T begynder firmwarenavnet (`ro.build.display.id`) med `ZX-SMT97`.

<a id="relays"></a>

## Relæer

Fra version 1.0.5 kan panelappen skifte begge relæer uden rootadgang eller et hjælpeprogram. Ingen har endnu bekræftet dette på et SMT97T-panel, der kører Panel Assistant. Relæerne vises kun i Home Assistant, når producentens relægrænseflade `/dev/gpio_control` findes.

[Fortæl os gerne](https://github.com/panel-assistant/android/issues/new/choose), om begge relæer skifter og rapporterer deres tilstand.
