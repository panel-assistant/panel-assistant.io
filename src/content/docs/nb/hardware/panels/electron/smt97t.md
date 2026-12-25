---
title: SMT97T
description: Maskinvareopplysninger om Electron SMT97T, et 9,7-tommers veggpanel med Rockchip rk3566, to releer og en RGB-lysdiode som appen styrer direkte. Panelet identifiseres med byggstrengen ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 tommer
support: Kun eierrapport
root: Ikke fastslått
webview_ships_with: 'Ikke fastslått'
webview_can_reach: 'Ikke fastslått'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Spør leverandøren hvordan du slår på USB-feilsøking for akkurat din fastvare. Be leverandøren bekrefte at panelet har en USB-port for data. Det er ikke sikkert at en ladeport kan overføre data.

Hvis USB-feilsøking er tilgjengelig, bruker du [USB-installasjonsprogrammet](/nb/install/install-over-usb/) med en datamaskin og en USB-datakabel.

Dette panelet krever versjon 1.0.5 eller nyere av panelappen, som fra denne versjonen har profilen `zx-smt97`.

Disse opplysningene om 9,7-tommerspanelet fra **Electron** (ELC) kommer fra [en eiers maskinvarerapport](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Første tilgang til feilsøking

- **ADB over nettverket på TCP-port 5555 uten datamaskin:** Ikke fastslått. Ingen kjent fremgangsmåte ennå.
- **Fremgangsmåte for å slå på USB-feilsøking første gang:** Ikke fastslått. Spør leverandøren.
- **Root-tilgang:** Ikke fastslått. Kontroll av root-tilgang krever at ADB-forbindelsen allerede fungerer.

<a id="what-the-owner-reported"></a>

## Dette rapporterte eieren

|                         |                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------- |
| Profilens kjennetegn    | modell og enhet `rk3566_t`, fastvare `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106` |
| SoC                     | Rockchip rk3566                                                                 |
| Android                 | 13 (API 33), `userdebug`-bygg, SELinux i permissiv modus                        |
| Dashbord                | fungerer i stående format, også med et kamerakort med direktevisning            |
| Lysstyrke og hvilemodus | fungerer fra Home Assistant. Av/på-knappen rapporteres ennå ikke der            |
| RGB-lysdiode            | fungerer, inkludert farger og effekter                                          |
| Lyssensor               | rapporterer bare grove trinn                                                    |
| Nærhet                  | ingen målinger. Panelet våkner ikke når du vinker foran det                     |
| Høyttaler og mikrofon   | fungerer, også med lokalt vekkeord                                              |
| Releer                  | **to**, GPIO 4 (relé 1) og GPIO 5 (relé 2) på `/dev/gpio_control`               |

[SMT156](/nb/hardware/panels/electron/smt156/) rapporterer samme modell og enhet. På SMT97T begynner fastvarenavnet (`ro.build.display.id`) med `ZX-SMT97`.

<a id="relays"></a>

## Releer

Fra versjon 1.0.5 kan panelappen slå begge releene av og på uten root-tilgang eller et hjelpeprogram. Ingen har ennå bekreftet dette på en SMT97T som kjører Panel Assistant. Releene vises bare i Home Assistant når leverandørens relégrensesnitt, `/dev/gpio_control`, finnes.

[Gi oss beskjed](https://github.com/panel-assistant/android/issues/new/choose) om begge releene slår seg av og på og rapporterer tilstanden sin.
