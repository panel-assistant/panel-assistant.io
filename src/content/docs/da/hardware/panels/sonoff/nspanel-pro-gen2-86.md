---
title: Sonoff NSPanel Pro Gen2 86
description: Hardwareoplysninger om Sonoff NSPanel Pro Gen2 86, modellen med to relæer på samme Rockchip-platform og firmwarelinje som 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 tommer, 480 × 480
support: Kun ejerrapport
root: Ja, userdebug-build med su (ejerrapport)
webview_ships_with: '131.0.6778.200 på to enheder hos en ejer. Det er ikke fastslået, om versionen var fabriksinstalleret.'
webview_can_reach: 'Ikke fastslået for denne model'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: Rapporten beskriver hardware og nærhedsregistrering. Den omtaler ikke betjeningspanelet.
      - behavior: proximity
        outcome: fails
        notes: Virkede som binær Android-sensor med profilen til første generation af NSPanel Pro. Da 1.0.6 flyttede begge enheder til Gen2-profilen, kunne den gemte kalibrering ikke længere bruges, og den guidede opsætning kunne ikke gennemføres. Råværdien i /sys/class/st_psensor/psensor_value ændrer sig med afstanden.
    limitations:
      - Ved opstart fjernede Sonoffs egen panelapp den tjeneste, som Panel Assistant bruger til tilgængelighed. Derfor lader ejeren Sonoffs app være deaktiveret.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
---

:::note
**Sælges som et nyt produkt på samme platform.** Gen2 86 er modellen med to relæer i [NSPanel Pro-serien](/da/hardware/panels/sonoff/). Den følger samme firmwarelinje som [86P](/da/hardware/panels/sonoff/nspanel-pro-86p/), men kører Android 11 i stedet for 8.1. Fra panelapp 1.0.5 har den sin egen NSPanel Pro Gen2-profil, der genkender Gen2-produktet `PX30_Android11` og styrer de to relæer. Ejeren fxsml har installeret Panel Assistant 1.0.6 på to Gen2-enheder og rapporteret oplysningerne nedenfor. Tak til fxsml. Hvis din Gen2 afviger, kan du hjælpe med en [fejlrapport eller supportrapport](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff sælger NSPanel Pro Gen2 86 som et nyt panel til EU-vægdåser på 86 mm i sort (NSPanel86PB-Relay) og hvid (NSPanel86PW-Relay). Sammenlignet med 86P er platformen den samme, mens hardwaren har to relæer, en nyere Zigbee-radio og RK3326-S-varianten af Rockchip-chippen. Start på [seriesiden](/da/hardware/panels/sonoff/) for oplysninger om alt fra root-adgang og WebView-opdateringer til Zigbee-gatewayen. Meld gerne forskelle, du finder på Gen2.

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

De undersøgte internationale firmwareversioner (`4.8.0` til `4.9.6`) bruger samme fremgangsmåde med eWeLink Developer Mode som [de oprindelige 86P og 120P på 4.x](/da/hardware/panels/sonoff/#gaining-adb-and-root-access). Når Developer Mode slås til, aktiveres **netværks-ADB på TCP-port 5555** og USB-fejlfinding. Indstillingen gemmes i Rockchips `vendor_storage` og anvendes igen ved hver genstart.

Oplysningerne om fysisk hardware stammer stadig fra ejerrapporter for `4.6.0` og `4.7.0`. Adfærden på `4.8.0` til `4.9.6` er bekræftet ved gennemgang af firmwaren, uden test på fysisk hardware. Hvis panelet låser sig, så se [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Sælges også som

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type.

|          |                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**, 4 × Cortex-A35 op til 1,5 GHz, Mali-G31 (ifølge producenten)                                             |
| Skærm    | **Kvadratisk, 480×480**, 3,95 tommer (ifølge producenten)                                                                       |
| RAM      | 2 GB (ifølge producenten)                                                                                                       |
| Lager    | 32 GB eMMC (ifølge producenten)                                                                                                 |
| Android  | **11** (API 30), `userdebug`-build med `su`, SELinux i permissiv tilstand (ejerrapport)                                         |
| Relæer   | **To**, 5 A pr. kanal, 10 A samlet resistiv belastning (ifølge producenten). Styres af Gen2-profilen fra panelapp 1.0.5         |
| Radioer  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, hvor 86P har MG21), Wi-Fi på to frekvensbånd, Bluetooth LE                          |
| Sensorer | Lys og nærhed, højttaler og mikrofon (ifølge producenten)                                                                       |
| Kilde    | [Sonoffs produktside](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type) |

<a id="reported-by-an-owner"></a>

## Oplysninger fra en ejer

I [android #227](https://github.com/panel-assistant/android/issues/227) rapporterede fxsml disse oplysninger fra to Gen2 86-enheder med relæer, én med firmware `ns_relay_4.6.0` og én med `ns_relay_4.7.0`. Oplysningerne stemmer overens på begge enheder og adskiller sig på flere punkter fra den [oprindelige NSPanel Pro](/da/hardware/panels/sonoff/).

|                   | Gen2 86 (begge enheder)                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| Firmware          | `ns_relay_4.6.0` og `ns_relay_4.7.0`                                                                              |
| Android           | 11 (API 30), `userdebug`, `su` tilgængelig, SELinux i permissiv tilstand                                          |
| Produkt           | `PX30_Android11`                                                                                                  |
| Lys og nærhed     | `2-0048`: `ls_stk3acx` og `ps_stk3acx` (Sensortek). De oprindelige paneler bruger `2-0046` med `stk3a5x`          |
| Berøring          | `1-002e`: `chsc_cap_touch`                                                                                        |
| Nærhedssignal     | Binært 0 eller 1 via Android-sensoren. Råværdi med flere niveauer i `/sys/class/st_psensor/psensor_value`         |
| Systemets WebView | 131.0.6778.200 er installeret. Det er ikke fastslået, om versionen var fabriksinstalleret eller er en opdatering. |

Udgangspunktet for nærhedsmålingen er forskelligt på de to enheder, ligesom på de oprindelige paneler. Derfor er det kun ændringen fra udgangspunktet, der betyder noget. På enheden med version 4.7.0 var råværdien ca. 5.780 uden nogen foran panelet, ca. 7.950 med en person stående i normal betjeningsafstand og 28.000 til 36.000 med en hånd ca. 10 cm fra panelet.

På 1.0.6 kunne den guidede nærhedsopsætning ikke gennemføres på nogen af de to enheder, efter at begge paneler var skiftet fra profilen til første generation af NSPanel Pro til Gen2-profilen. Panelapp 1.0.7 leveres med Gen2-profilrevision 1.0.2, der angiver mikrofonen og lys- og nærhedssensorerne. Appen kan også genbruge en kompatibel nærhedskalibrering, der er gemt for samme sensor under den tidligere profil. Rapporten om de to enheder er fra før disse ændringer.

<a id="what-carries-over-from-the-86p"></a>

## Det har Gen2 86 til fælles med 86P

Sonoff bruger én firmwarelinje til både Gen2 og de oprindelige paneler. Version 4.7.0 dækker begge. Før panelapp 1.0.5 genkendte appens NSPanel Pro-profil panelet ud fra printkortnavnet RK3326. Derfor fungerer installation, betjeningspanel, skærmstyring og fælles NSPanel Pro-funktioner som på 86P, hvilket en ejer har bekræftet på en Gen2. Fra 1.0.5 har Gen2 sin egen profil, der også omfatter relæerne. Android-versionen, sensorchippen og touchcontrolleren adskiller sig fra 86P som beskrevet ovenfor.
