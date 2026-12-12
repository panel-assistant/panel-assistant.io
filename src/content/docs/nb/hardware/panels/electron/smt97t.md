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
---

:::note
Denne siden og panelappens `zx-smt97`-profil bygger på [en eiers maskinvarerapport](https://github.com/panel-assistant/ha-integration/issues/37). Profilen følger med fra panelapp 1.0.5. Reléstøtten bygger på eierens beskrivelse av leverandørens relégrensesnitt og er ennå ikke bekreftet på en enhet som kjører Panel Assistant.
:::

SMT97T er et 9,7-tommers veggpanel med Android 13 fra **Electron** (ELC). Det rapporterer nøyaktig samme modell og enhet, `rk3566_t`, som [SMT156](/nb/hardware/panels/electron/smt156/). Panelappen skiller derfor modellene ved hjelp av fastvarens byggstreng, `ro.build.display.id`, som begynner med `ZX-SMT97`.

<a id="initial-debugging-access"></a>

## Første tilgang til feilsøking

**ADB over nettverket på TCP-port 5555 uten en datamaskin er ikke bekreftet.** Eierrapporten viser ikke hvordan feilsøking slås på første gang på et nytt panel.

**Fremgangsmåten for å slå på USB-feilsøking første gang er heller ikke fastslått.** Be leverandøren om feilsøkingsinstruksjoner for akkurat din fastvare og en bekreftelse på at panelet har en USB-port for data. Hvis panelet har USB-feilsøking, bruker du [USB-installasjonsprogrammet](/nb/install/install-over-usb/).

Kontroll av root-tilgang krever at ADB-forbindelsen allerede fungerer. Root-tilgang og første tilgang til feilsøking er to separate spørsmål.

<a id="what-the-owner-reported"></a>

## Dette rapporterte eieren

|                         |                                                                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Profilens kjennetegn    | modell og enhet `rk3566_t`, fastvare `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                              |
| SoC                     | Rockchip rk3566                                                                                                              |
| Android                 | 13 (API 33), `userdebug`-bygg, SELinux i permissiv modus                                                                     |
| Dashbord                | fungerer i stående format, også med et kamerakort med direktevisning                                                         |
| Lysstyrke og hvilemodus | fungerer fra Home Assistant. Trykk på den fysiske av/på-knappen rapporteres ennå ikke til Home Assistant                     |
| RGB-lysdiode            | fungerer, inkludert farger og effekter                                                                                       |
| Lyssensor               | rapporterer bare grove trinn                                                                                                 |
| Nærhet                  | ingen målinger. Panelet våkner ikke når du vinker foran det                                                                  |
| Høyttaler og mikrofon   | fungerer, også med lokalt vekkeord                                                                                           |
| Releer                  | **to**, GPIO 4 og 5 på leverandørens enhet `/dev/gpio_control`, som en vanlig app kan bruke. Panelappen styrer dem fra 1.0.5 |

<a id="relays"></a>

## Releer

Releene bruker ikke en sysfs-klasse slik releene på [NSPanel Pro Gen2](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) gjør. Leverandørens reléapp veksler dem med et ioctl-kall til `/dev/gpio_control`, med GPIO-nummeret som argument. Relé 1 er GPIO 4, og relé 2 er GPIO 5. Alle kan lese og skrive til enhetsnoden, så panelappen styrer releene med egen nativ kode, uten root eller et hjelpeprogram. Releene vises bare i Home Assistant når noden finnes, og SMT97-profilen kan ikke velges på annen maskinvare.

Har du en SMT97T, er en [feilrapport eller støtterapport](https://github.com/panel-assistant/android/issues/new/choose) nyttig, særlig hvis den bekrefter at begge releene veksler og rapporterer tilstanden.
