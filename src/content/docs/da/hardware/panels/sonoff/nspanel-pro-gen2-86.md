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
webview_ships_with: '131.0.6778.200 på firmware 4.10.0 (ifølge én ejer)'
webview_can_reach: '155.0.8059.39 med adb install (ifølge én ejer)'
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
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

1. Slå **eWeLink Developer Mode** til i eWeLink-appen på telefonen, ikke på panelet. Følg [vejledningen til firmware 1.3.2 og nyere](/da/hardware/panels/sonoff/#gaining-adb-and-root-access), da placeringen af USB-porten på Gen2 ikke er dokumenteret.
2. Det aktiverer **netværks-ADB på TCP-port 5555** og USB-fejlfinding. Begge aktiveres igen efter hver genstart.
3. [Installer via netværket](/da/install/installing-ha-paneld/#over-the-network).

Fremgangsmåden er bekræftet ved gennemgang af den internationale firmware fra `4.8.0` til `4.9.6` uden test på et panel. Kun ejere med `4.6.0` og `4.7.0` har rapporteret at have afprøvet denne fejlfindingsprocedure på fysiske paneler. Hvis panelet låser sig, så se [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Det virker

- **Installation:** En ejer rapporterede, at installationen gik problemfrit og virkede med en version af panelappen før 1.0.5. En ejer har også installeret 1.0.6 på to paneler.
- **Relæer:** Panel Assistants panelapp 1.0.5 eller nyere genkender Gen2 og kan slå begge relæer til og fra. De vises som `switch.<panel>_relay_1` og `_relay_2`.
- **Zigbee:** Panelappen kan ikke styre Zigbee på Gen2. Du mister den [kontakt til Zigbee-routeren](/da/hardware/panels/sonoff/#zigbee-gateway), som på 86P gør det muligt at udvide et Zigbee-netværk.
- **Nærhedsregistrering (panelet vågner, når du nærmer dig):** Brug panelapp 1.0.7 eller nyere, og kør derefter [den guidede opsætning](/da/manage/adaptive-proximity/#guided-setup). Version 1.0.7 føjer lys- og nærhedssensorerne til Gen2-profilen og kan genbruge en kompatibel gemt kalibrering.
- **Nærhedsregistrering i 1.0.6:** En ejer kunne ikke gennemføre opsætningen på to paneler, efter at de var skiftet fra profilen til første generation. Ingen af ejerrapporterne her dækker 1.0.7.

Hvis din Gen2 opfører sig anderledes, så send en [fejlrapport eller supportrapport](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Specifikationer

Sælges til EU-vægdåser på 86 mm som NSPanel Pro Gen2 i sort (NSPanel86PB-Relay) og hvid (NSPanel86PW-Relay). Den ældre 86P kører Android 8.1.

|          |                                                                                                                                                       |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**, 4 × Cortex-A35 op til 1,5 GHz, Mali-G31 (ifølge producenten)                                                                   |
| Skærm    | **Kvadratisk, 480×480**, 3,95 tommer (ifølge producenten)                                                                                             |
| RAM      | 2 GB (ifølge producenten)                                                                                                                             |
| Lager    | 32 GB eMMC (ifølge producenten)                                                                                                                       |
| Android  | **11** (API 30), `userdebug`-build med `su`, SELinux i permissiv tilstand (ejerrapport)                                                               |
| Relæer   | **To**, 5 A pr. kanal, 10 A samlet resistiv belastning (ifølge producenten)                                                                           |
| Radioer  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, hvor [86P](/da/hardware/panels/sonoff/nspanel-pro-86p/) har MG21), Wi-Fi på to frekvensbånd, Bluetooth LE |
| Lyd      | **Mikrofon** og **højttaler** (ifølge producenten). Mikrofonen bestod stemmetesten på begge enheder hos en ejer                                       |
| Sensorer | Lys og nærhed (ifølge producenten)                                                                                                                    |
| Kilde    | [Sonoffs produktside](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                       |

<a id="reported-by-an-owner"></a>

## Oplysninger fra en ejer

I [android #227](https://github.com/panel-assistant/android/issues/227) rapporterede fxsml disse oplysninger fra to enheder.

|                                                           | Gen2 86 (begge enheder)                                                                                   |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Firmware                                                  | `ns_relay_4.6.0` på den ene, `ns_relay_4.7.0` på den anden                                                |
| Produkt                                                   | `PX30_Android11`                                                                                          |
| Lys og nærhed                                             | `2-0048`: `ls_stk3acx` og `ps_stk3acx` (Sensortek)                                                        |
| Berøring                                                  | `1-002e`: `chsc_cap_touch`                                                                                |
| Nærhedssignal                                             | Binært 0 eller 1 via Android-sensoren. Råværdi med flere niveauer i `/sys/class/st_psensor/psensor_value` |
| [System WebView](/da/hardware/guides/update-the-webview/) | 131.0.6778.200 installeret                                                                                |

Nærhedssensorens hvileværdi varierer fra enhed til enhed. Derfor er det kun ændringen fra hvileværdien, der betyder noget.

En anden ejer, pete1, [oplyser på eWeLink-forummet](https://forum.ewelink.cc/t/209666), at firmware `4.10.0` leveres med WebView 131.0.6778.200. Ejeren erstattede den med 155.0.8059.39 via `adb install`, hvorefter Home Assistant-appen holdt op med at gå ned.
