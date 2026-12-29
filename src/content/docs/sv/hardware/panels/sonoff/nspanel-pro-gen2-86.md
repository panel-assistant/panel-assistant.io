---
title: Sonoff NSPanel Pro Gen2 86
description: Maskinvarufakta för Sonoff NSPanel Pro Gen2 86, en NSPanel Pro med två reläer på samma Rockchip-plattform och firmwaregren som 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 tum, 480 × 480
support: Endast ägarrapport
root: Ja, userdebug-version med su (ägarrapport)
webview_ships_with: '131.0.6778.200 på firmware 4.10.0 (enligt en ägare)'
webview_can_reach: '155.0.8059.39 med adb install (enligt en ägare)'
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
        notes: Rapporten gäller maskinvara och närhetssensorn. Den beskriver inte kontrollpanelen.
      - behavior: proximity
        outcome: fails
        notes: Fungerade som en binär Android-sensor med profilen för första generationens NSPanel Pro. När båda enheterna bytte till Gen2-profilen i 1.0.6 gick den sparade kalibreringen inte längre att använda, och den guidade konfigurationen kunde inte slutföras. Råvärdet i /sys/class/st_psensor/psensor_value ändras med avståndet.
    limitations:
      - Sonoffs egen panelapp tog bort Panel Assistants tillgänglighetstjänst när appen startade, så ägaren låter appen vara inaktiverad.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Aktivera felsökning för första gången

1. Aktivera **eWeLink Developer Mode** i eWeLink-appen på telefonen, inte på panelen. Följ [stegen för firmware 1.3.2 och senare](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access) eftersom det inte finns dokumenterat var USB-porten sitter på Gen2.
2. Då aktiveras **nätverks-ADB på TCP-port 5555** och USB-felsökning. Båda aktiveras igen efter varje omstart.
3. [Installera via nätverket](/sv/install/installing-ha-paneld/#over-the-network).

Felsökningsförfarandet har bekräftats genom granskning av internationell firmware `4.8.0` till `4.9.6`, utan test på en panel. Panelägare har rapporterat tester av just detta felsökningsförfarande på fysiska paneler endast för `4.6.0` och `4.7.0`. Om panelen har fastnat, se [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Vad som fungerar

- **Installation:** En ägare rapporterade att installationen gick smidigt och fungerade före panelappens version 1.0.5. En ägare har också 1.0.6 installerad på två paneler.
- **Reläer:** Panel Assistants panelapp från version 1.0.5 känner igen Gen2 och styr båda reläerna. De visas som `switch.<panel>_relay_1` och `_relay_2`.
- **Zigbee:** Panelappen saknar Zigbee-styrning på Gen2. Du går miste om [reglaget för Zigbee-routern](/sv/hardware/panels/sonoff/#zigbee-gateway) på 86P, som gör det möjligt att utöka ett Zigbee-nätverk.
- **Närhet (panelen vaknar när du närmar dig):** Använd panelappens version 1.0.7 eller senare och kör sedan den [guidade konfigurationen](/sv/manage/adaptive-proximity/#guided-setup). Den versionen lägger till ljus- och närhetssensorerna i Gen2-profilen och kan återanvända en kompatibel sparad kalibrering.
- **Närhet i 1.0.6:** En ägare kunde inte slutföra konfigurationen på två paneler efter bytet från profilen för första generationen. Ingen ägarrapport här gäller 1.0.7.

Om din Gen2 beter sig annorlunda får du gärna skicka en [felrapport eller supportrapport](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Specifikationer

Säljs som NSPanel Pro Gen2 för europeiska väggdosor på 86 mm i svart (NSPanel86PB-Relay) och vitt (NSPanel86PW-Relay). Den äldre 86P kör Android 8.1.

|          |                                                                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**: 4× Cortex-A35 med upp till 1,5 GHz, Mali-G31 (enligt produktspecifikationen)                                                     |
| Skärm    | **Kvadratisk, 480×480**, 3,95 tum (enligt produktspecifikationen)                                                                                       |
| RAM      | 2 GB (enligt produktspecifikationen)                                                                                                                    |
| Lagring  | 32 GB eMMC (enligt produktspecifikationen)                                                                                                              |
| Android  | **11** (API 30), `userdebug`-version med `su`, SELinux i tillåtande läge (ägarrapport)                                                                  |
| Reläer   | **Två**, 5 A per kanal och totalt 10 A resistiv last (enligt produktspecifikationen)                                                                    |
| Radio    | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, medan [86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/) har MG21), Wi-Fi på två frekvensband, Bluetooth LE |
| Ljud     | **Mikrofon** och **högtalare** (enligt produktspecifikationen). Mikrofonen klarade rösttestet på en ägares båda enheter                                 |
| Sensorer | Ljus- och närhetssensorer (enligt produktspecifikationen)                                                                                               |
| Källa    | [Sonoffs produktsida](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                         |

<a id="reported-by-an-owner"></a>

## Uppgifter från en ägare

I [android #227](https://github.com/panel-assistant/android/issues/227) rapporterade fxsml följande uppgifter om två enheter.

|                                                           | Gen2 86 (båda enheterna)                                                                                                           |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Firmware                                                  | `ns_relay_4.6.0` på den ena, `ns_relay_4.7.0` på den andra                                                                         |
| Produkt                                                   | `PX30_Android11`                                                                                                                   |
| Ljus och närhet                                           | `2-0048`: `ls_stk3acx` och `ps_stk3acx` (Sensortek)                                                                                |
| Pekskärm                                                  | `1-002e`: `chsc_cap_touch`                                                                                                         |
| Närhetssignal                                             | Binärt värde 0 eller 1 via Androids sensor och ett råvärde som varierar inom ett intervall i `/sys/class/st_psensor/psensor_value` |
| [System WebView](/sv/hardware/guides/update-the-webview/) | 131.0.6778.200 installerad                                                                                                         |

Närhetssensorns vilovärde skiljer sig mellan enheterna. Därför är det bara förändringen från vilovärdet som spelar roll.

En annan ägare, pete1, [rapporterar på eWeLink-forumet](https://forum.ewelink.cc/t/209666) att firmware `4.10.0` levereras med WebView 131.0.6778.200. Ägaren bytte till 155.0.8059.39 med `adb install`, och Home Assistant-appen slutade krascha.
