---
title: Sonoff NSPanel Pro Gen2 86
description: Maskinvareopplysninger om Sonoff NSPanel Pro Gen2 86, varianten med to releer på samme Rockchip-plattform og fastvareserie som 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 tommer, 480 × 480
support: Kun eierrapport
root: Ja, userdebug-bygg med su (eierrapport)
webview_ships_with: '131.0.6778.200 på fastvare 4.10.0 (ifølge én eier)'
webview_can_reach: '155.0.8059.39 med adb install (ifølge én eier)'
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
        notes: Rapporten gjelder maskinvaren og nærhetsmålingen. Dashbordet er ikke omtalt.
      - behavior: proximity
        outcome: fails
        notes: Fungerte som en binær Android-sensor med profilen for første generasjon av NSPanel Pro. Etter at 1.0.6 flyttet begge enhetene til Gen2-profilen, kunne den lagrede kalibreringen ikke lenger brukes, og det veiledede oppsettet lot seg ikke fullføre. Råverdien i /sys/class/st_psensor/psensor_value endrer seg med avstanden.
    limitations:
      - Da Sonoffs egen panelapp startet, fjernet den tjenesten Panel Assistant bruker for tilgjengelighet. Eieren lar derfor Sonoff-appen være deaktivert.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Første tilgang til feilsøking

1. Slå på **eWeLink Developer Mode** i eWeLink-appen på telefonen, ikke på panelet. Følg [fremgangsmåten for fastvare 1.3.2 og nyere](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access), siden det ikke er dokumentert hvor USB-porten på Gen2 sitter.
2. Dette aktiverer **nettverks-ADB på TCP-port 5555** og USB-feilsøking. Begge aktiveres igjen etter hver omstart.
3. [Installer via nettverket](/nb/install/installing-ha-paneld/#over-the-network).

Feilsøkingsmetoden ble bekreftet ved å undersøke de internasjonale fastvareversjonene `4.8.0` til `4.9.6`, uten testing på et panel. Paneleiere har bare rapportert om testing av denne feilsøkingsmetoden på fysiske paneler med `4.6.0` og `4.7.0`. Hvis panelet låser seg, se [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Dette fungerer

- **Installasjon:** En eier rapporterte at installasjonen gikk problemfritt og fungerte før panelapp 1.0.5. En eier har også 1.0.6 installert på to paneler.
- **Releer:** Panelappen til Panel Assistant fra versjon 1.0.5 gjenkjenner Gen2 og styrer begge releene. De vises som `switch.<panel>_relay_1` og `_relay_2`.
- **Zigbee:** Panelappen har ingen Zigbee-styring på Gen2. Du mister [bryteren for Zigbee-ruteren](/nb/hardware/panels/sonoff/#zigbee-gateway) som på 86P lar deg utvide et Zigbee-nettverk.
- **Nærhet (skjermen våkner når du nærmer deg):** Bruk panelapp 1.0.7 eller nyere, og kjør deretter [veiledet oppsett](/nb/manage/adaptive-proximity/#guided-setup). Denne versjonen legger til lys- og nærhetssensorene i Gen2-profilen og kan gjenbruke en kompatibel lagret kalibrering.
- **Nærhet i 1.0.6:** En eier kunne ikke fullføre oppsettet på to paneler etter byttet fra førstegenerasjonsprofilen. Ingen av eierrapportene her dekker 1.0.7.

Hvis din Gen2 oppfører seg annerledes, kan du sende inn en [feilrapport eller støtterapport](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Spesifikasjoner

Selges til EU-veggbokser på 86 mm som NSPanel Pro Gen2 i svart (NSPanel86PB-Relay) og hvitt (NSPanel86PW-Relay). Den eldre 86P kjører Android 8.1.

|          |                                                                                                                                            |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC      | Rockchip **RK3326-S**, 4 × Cortex-A35 opptil 1,5 GHz, Mali-G31 (ifølge produsenten)                                                        |
| Skjerm   | **Kvadratisk, 480×480**, 3,95 tommer (ifølge produsenten)                                                                                  |
| RAM      | 2 GB (ifølge produsenten)                                                                                                                  |
| Lagring  | 32 GB eMMC (ifølge produsenten)                                                                                                            |
| Android  | **11** (API 30), `userdebug`-bygg med `su`, SELinux i permissiv modus (eierrapport)                                                        |
| Releer   | **To**, 5 A per kanal, 10 A samlet resistiv last (ifølge produsenten)                                                                      |
| Radioer  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, mens [86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/) har MG21), tobånds Wi-Fi, Bluetooth LE |
| Lyd      | **Mikrofon** og **høyttaler** (ifølge produsenten). Mikrofonen besto taletesten på begge enhetene til en eier                              |
| Sensorer | Lys og nærhet (ifølge produsenten)                                                                                                         |
| Kilde    | [Sonoffs produktside](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)            |

<a id="reported-by-an-owner"></a>

## Rapportert av en eier

I [android #227](https://github.com/panel-assistant/android/issues/227) rapporterte fxsml disse opplysningene fra to enheter.

|                                                           | Gen2 86 (begge enhetene)                                                                                |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Fastvare                                                  | `ns_relay_4.6.0` på den ene, `ns_relay_4.7.0` på den andre                                              |
| Produkt                                                   | `PX30_Android11`                                                                                        |
| Lys og nærhet                                             | `2-0048`: `ls_stk3acx` og `ps_stk3acx` (Sensortek)                                                      |
| Berøring                                                  | `1-002e`: `chsc_cap_touch`                                                                              |
| Nærhetssignal                                             | Binært 0 eller 1 via Android-sensoren. Råverdi med flere nivåer i `/sys/class/st_psensor/psensor_value` |
| [System WebView](/nb/hardware/guides/update-the-webview/) | 131.0.6778.200 installert                                                                               |

Hvileverdien for nærhetsmålingen varierer fra enhet til enhet. Derfor er det bare endringen fra hvileverdien som betyr noe.

En annen eier, pete1, [melder på eWeLink-forumet](https://forum.ewelink.cc/t/209666) at fastvare `4.10.0` leveres med WebView 131.0.6778.200. Eieren erstattet den med 155.0.8059.39 ved hjelp av `adb install`, og Home Assistant-appen sluttet å krasje.
