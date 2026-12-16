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
webview_ships_with: '131.0.6778.200 på två enheter i en ägarrapport. Det är inte fastställt om den är förinstallerad.'
webview_can_reach: 'Inte fastställt för den här modellen'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (två reläer)
    firmware:
      build: ns_relay_4.6.0 och ns_relay_4.7.0 (två enheter), produkt PX30_Android11, userdebug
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
---

:::note
**Säljs som en ny produkt, byggd på samma plattform.** Gen2 86 är modellen med två reläer i [NSPanel Pro-serien](/sv/hardware/panels/sonoff/). Den följer samma firmwaregren som [86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/) men kör Android 11 i stället för 8.1. Från panelappens version 1.0.5 har den en egen NSPanel Pro Gen2-profil, som identifierar produktnamnet `PX30_Android11` och styr båda reläerna. Ägaren fxsml har Panel Assistant 1.0.6 installerad på två Gen2-enheter och har rapporterat uppgifterna nedan. Tack, fxsml! Om din Gen2 skiljer sig från beskrivningen får du gärna skicka en [felrapport eller supportrapport](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff marknadsför NSPanel Pro Gen2 86 som en ny panel för en europeisk väggdosa på 86 mm. Den finns i svart (NSPanel86PB-Relay) och vitt (NSPanel86PW-Relay). Jämfört med 86P har den samma plattform men annan kringliggande maskinvara: två reläer, en nyare Zigbee-radio och Rockchip-varianten RK3326-S. Börja med den gemensamma dokumentationen på [familjesidan](/sv/hardware/panels/sonoff/), från root och WebView-uppdateringar till Zigbee-gatewayen. Rapportera gärna eventuella skillnader du hittar på en Gen2.

<a id="initial-debugging-access"></a>

## Första åtkomsten för felsökning

De undersökta internationella versionerna (`4.8.0` till `4.9.6`) använder samma förfarande med eWeLink Developer Mode som [de ursprungliga 86P och 120P med 4.x](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access). När du aktiverar Developer Mode slås **nätverks-ADB på TCP-port 5555** och USB-felsökning på. Inställningen sparas i Rockchips `vendor_storage` och tillämpas på nytt vid varje omstart.

Underlaget från fysisk hårdvara kommer fortfarande från ägarrapporter om `4.6.0` och `4.7.0`. Beteendet i `4.8.0` till `4.9.6` har verifierats genom granskning av den fasta programvaran, utan provbänkstest. Om panelen har fastnat, se [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Andra försäljningsnamn

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type.

|          |                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**: 4× Cortex-A35 med upp till 1,5 GHz, Mali-G31 (enligt produktspecifikationen)                                         |
| Skärm    | **Kvadratisk, 480×480**, 3,95 tum (enligt produktspecifikationen)                                                                           |
| RAM      | 2 GB (enligt produktspecifikationen)                                                                                                        |
| Lagring  | 32 GB eMMC (enligt produktspecifikationen)                                                                                                  |
| Android  | **11** (API 30), `userdebug`-version med `su`, SELinux i tillåtande läge (ägarrapport)                                                      |
| Reläer   | **Två**, 5 A per kanal och totalt 10 A resistiv last (enligt produktspecifikationen). Styrs av Gen2-profilen från panelappens version 1.0.5 |
| Radio    | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, medan 86P har MG21), Wi‑Fi på två frekvensband, Bluetooth LE                                    |
| Sensorer | Ljus- och närhetssensorer, högtalare och mikrofon (enligt produktspecifikationen)                                                           |
| Källa    | [Sonoffs produktsida](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)             |

<a id="reported-by-an-owner"></a>

## Uppgifter från en ägare

I [android #227](https://github.com/panel-assistant/android/issues/227) rapporterade fxsml följande uppgifter om två Gen2 86-enheter med reläer, en med firmware `ns_relay_4.6.0` och en med `ns_relay_4.7.0`. Uppgifterna stämmer för båda enheterna och skiljer sig på flera punkter från [ursprungliga NSPanel Pro](/sv/hardware/panels/sonoff/).

|                   | Gen2 86 (båda enheterna)                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| Firmware          | `ns_relay_4.6.0` och `ns_relay_4.7.0`                                                                                 |
| Android           | 11 (API 30), `userdebug`, `su` tillgängligt, SELinux i tillåtande läge                                                |
| Produkt           | `PX30_Android11`                                                                                                      |
| Ljus och närhet   | `2-0048`: `ls_stk3acx` och `ps_stk3acx` (Sensortek), medan de ursprungliga panelerna använder `2-0046` `stk3a5x`      |
| Pekskärm          | `1-002e`: `chsc_cap_touch`                                                                                            |
| Närhetssignal     | binärt värde 0 eller 1 via Androids sensor och ett råvärde över ett intervall i `/sys/class/st_psensor/psensor_value` |
| Systemets WebView | 131.0.6778.200 är installerad. Det är inte fastställt om den är förinstallerad eller har uppdaterats                  |

Närhetssensorns vilovärde skiljer sig mellan de två enheterna, precis som på de ursprungliga panelerna. Det är därför förändringen från vilovärdet som spelar roll. På enheten med 4.7.0 var råvärdet cirka 5 780 när ingen stod framför panelen, cirka 7 950 när någon stod på normalt användningsavstånd och 28 000–36 000 med en hand cirka 10 cm från panelen.

I version 1.0.6 gick det inte att slutföra den guidade inställningen av närhetssensorn på någon av enheterna efter bytet från profilen för första generationens NSPanel Pro till Gen2-profilen. Panelappens version 1.0.7 innehåller Gen2-profilens revision 1.0.2, där mikrofonen, ljussensorn och närhetssensorn anges. Appen kan också återanvända en kompatibel närhetskalibrering som sparats för samma sensor under den tidigare profilen. Rapporten om de två enheterna gjordes före de här ändringarna.

<a id="what-carries-over-from-the-86p"></a>

## Vad som fungerar som på 86P

Sonoff använder samma firmwaregren för Gen2 och de ursprungliga panelerna. Version 4.7.0 omfattar båda. Före panelappens version 1.0.5 identifierade appens NSPanel Pro-profil enheterna via kortnamnet RK3326. Installationen, kontrollpanelen, skärmstyrningen och de gemensamma NSPanel Pro-funktionerna fungerar därför som på 86P, vilket en ägare har bekräftat på en Gen2. Från 1.0.5 har Gen2 en egen profil med stöd för reläerna. Android-versionen, sensorkretsen och pekskärmens styrenhet skiljer sig från 86P enligt uppgifterna ovan.
