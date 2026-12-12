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
---

:::note
Denne side og panelappens profil `zx-smt97` bygger på [en ejers hardwarerapport](https://github.com/panel-assistant/ha-integration/issues/37). Profilen følger med panelappens version 1.0.5. Relæunderstøttelsen bygger på ejerens beskrivelse af producentens relægrænseflade og er endnu ikke bekræftet på en enhed, der kører Panel Assistant.
:::

SMT97T er et 9,7-tommers vægpanel med Android 13 fra **Electron** (ELC). Det rapporterer præcis samme model- og enhedsidentifikator, `rk3566_t`, som [SMT156](/da/hardware/panels/electron/smt156/). Panelappen skelner derfor mellem dem ved hjælp af firmwarens buildstreng, `ro.build.display.id`, som begynder med `ZX-SMT97`.

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

**ADB via netværket på TCP-port 5555 uden computer er ikke fastslået.** Ejerrapporten viser ikke, hvordan fejlfinding aktiveres første gang på et nyt panel.

**Fremgangsmåden til at aktivere USB-fejlfinding første gang er heller ikke fastslået.** Bed leverandøren om en vejledning til fejlfinding på netop din firmwareversion og om at bekræfte, at der er en USB-port til data. Hvis panelet understøtter USB-fejlfinding, skal du bruge [USB-installationsværktøjet](/da/install/install-over-usb/).

Kontrol af rootadgang kræver en ADB-forbindelse, der allerede virker. Rootadgang og den første adgang til fejlfinding er to forskellige spørgsmål.

<a id="what-the-owner-reported"></a>

## Hvad ejeren rapporterede

|                       |                                                                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens kendetegn   | Model og enhed `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                          |
| SoC                   | Rockchip rk3566                                                                                                                         |
| Android               | 13 (API 33), `userdebug`-build, SELinux i permissiv tilstand                                                                            |
| Betjeningspanel       | Virker i stående format, også med et kamerakort med livebillede                                                                         |
| Lysstyrke og dvale    | Virker fra Home Assistant. Den fysiske tænd/sluk-knap rapporteres endnu ikke til Home Assistant                                         |
| RGB-LED               | Virker, også med farver og effekter                                                                                                     |
| Lyssensor             | Rapporterer kun værdier i grove trin                                                                                                    |
| Nærhedssensor         | Ingen målinger. Panelet vågner ikke, når man vinker med hånden                                                                          |
| Højttaler og mikrofon | Virker, også med lokalt aktiveringsord                                                                                                  |
| Relæer                | **To**, GPIO 4 og 5 på producentens enhed `/dev/gpio_control`, som en almindelig app kan bruge. Panelappen styrer dem fra version 1.0.5 |

<a id="relays"></a>

## Relæer

Relæerne udgør ikke en sysfs-klasse som relæerne på [NSPanel Pro Gen2](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/). Producentens relæapp skifter dem med et ioctl-kald på `/dev/gpio_control` med GPIO-nummeret som argument. Relæ 1 er GPIO 4, og relæ 2 er GPIO 5. Enhedsnoden kan læses og skrives af alle, så panelappen styrer den med sin egen native kode uden rootadgang eller et hjælpeprogram. Relæerne vises kun i Home Assistant, når noden findes, og SMT97-profilen kan ikke vælges på anden hardware.

Hvis du har et SMT97T, kan du hjælpe med en [fejlrapport eller supportrapport](https://github.com/panel-assistant/android/issues/new/choose). Det er især nyttigt at få bekræftet, at begge relæer skifter og rapporterer deres tilstand.
