---
title: Smatek S9E
description: Sluit een Smatek S9E aan, een 10,1-inch inbouwpaneel met een Rockchip RK3566, twee netspanningsrelais, vier verlichte knoppen, Zigbee, Ethernet en RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 inch, 1920 × 1200
support: Getest door de gemeenschap
root: Relais, knopleds, nabijheid (volgens een eigenaar werkt su vanuit de app)
webview_ships_with: 'Chromium 83 op firmware 2024-07; 131 op firmware 2025-12'
webview_can_reach: 'Niet vastgesteld — root en userdebug alleen bewijzen niet dat een vervanging werkt'
released: 'niet vóór 2021 (geschat, RK3566 SoC)'
sold_as_note: 'Zigbee-versie (Tuya) met twee netspanningsrelais, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-versie zonder Zigbee-gateway: RS485, vier knoppen, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Als de S9E-NZ, gevoed via Ethernet (PoE) of DC 9-24 V in plaats van netspanning'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Eerste toegang voor foutopsporing

1. Verbind het paneel met wifi of Ethernet.
2. Lees het IP-adres af in de Android-instellingen.
3. Kies in [Panel Assistant](/nl/install/installing-ha-paneld/#over-the-network) **Een paneel op je netwerk toevoegen** en voer dat adres zonder poortnummer in.

Firmware 1.0.2 en 1.1.0 schakelen bij elke start automatisch netwerk-ADB op TCP-poort 5555 in. Panel Assistant probeert die poort vanzelf.

Lukt het niet via het netwerk, probeer dan USB. De werking via USB is niet bevestigd op een echte S9E en de locatie van de USB-poort is niet vastgelegd.

1. Open **Instellingen → Over tablet** en tik zeven keer op **Buildnummer**.
2. Schakel **Systeem → Ontwikkelaarsopties → USB-foutopsporing** in.
3. Koppel de netvoeding los voordat je een computer aansluit. Het is niet bekend of USB alleen het paneel van stroom kan voorzien.
4. Sluit een USB-datakabel aan en volg de stappen van het [USB-installatieprogramma](/nl/install/install-over-usb/).

Reageert het paneel niet meer, zie dan [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Wat werkt in Home Assistant

Een eigenaar heeft de relais en knopleds vanuit Home Assistant geschakeld op firmware 1.1.0. Een eigenaar meldt ook dat de lichtsensor en het ruwe nabijheidssignaal werken.

Het S9E-profiel van de app is experimenteel. Ondersteuning is niet voor elk S9E-exemplaar of elke firmwareversie bevestigd.

De relais schakelen **netspanningsbelastingen**. Test ze op je eigen S9E voordat je erop vertrouwt. De werking is niet geverifieerd op een echt paneel met firmware 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Bediening                            | In Home Assistant                                                                                 |
| ------------------------------------ | ------------------------------------------------------------------------------------------------- |
| Relais                               | `switch.<panel>_relay_1` en `_relay_2`                                                            |
| Knoppen F1 tot en met F4             | `event.<panel>_button`: `KEYCODE_F1` tot en met `KEYCODE_F4`, elk met een `_RELEASED`-gebeurtenis |
| Knopleds                             | `light.<panel>_button_led_1` tot en met `_button_led_4`, aan of uit                               |
| Nabijheid                            | `binary_sensor.<panel>_proximity` en `sensor.<panel>_proximity_level`                             |
| Licht                                | `sensor.<panel>_illuminance`                                                                      |
| Kamertemperatuur en luchtvochtigheid | `sensor.<panel>_room_temperature` en `_room_humidity`, uitgelezen door de roothelper              |
| Scherm uit                           | Achtergrondverlichting uit, Android blijft aan                                                    |

- Alles in deze tabel behalve de lichtsensor gebruikt roottoegang.
- Voor de knoppen heb je paneel-app 1.0.0 of nieuwer nodig.
- Voor nabijheid moet je eerst de [begeleide instelling](/nl/manage/adaptive-proximity/#guided-setup) doorlopen.
- De app biedt geen toegang tot de RGB-statusled, de trilmotor of de Ethernet-activiteitsleds.

## Hardware

|               |                                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| SoC           | Rockchip **RK3566** (vier Cortex-A55-kernen)                                                                 |
| RAM en opslag | **2 GB** RAM, **16 GB** eMMC                                                                                 |
| Scherm        | **10,1 inch**, **1920×1200** multi-touch                                                                     |
| Android       | 11                                                                                                           |
| Verbindingen  | Wifi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485**                                                    |
| Sensoren      | Nabijheids**radar**, omgevings**licht**, **temperatuur en luchtvochtigheid**                                 |
| Audio         | **Vier microfoons** en twee **luidsprekers** van 2 W. Er is geen spraaktest vastgelegd                       |
| Root          | Volgens een eigenaar werkt `su` vanuit de app op firmware 1.1.0. Dit is niet geverifieerd op andere firmware |

De specificaties komen van de productpagina van Smatek.

<a id="dashboard-looks-broken"></a>

## Het dashboard wordt niet goed weergegeven

Controleer de WebView die het dashboard weergeeft. Firmware 1.0.2 bevat Chromium 83 en 1.1.0 bevat Chromium 131. Er is geen vervangende WebView geverifieerd op dit model. Zie [De systeem-WebView bijwerken](/nl/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Ook verkocht als

Smatek S9, S9E-NZ (zonder Zigbee-gateway), S9PE en S9PE-NZ (PoE). Android meldt voor `Build.MODEL` de waarde `S9` en voor `Build.DEVICE` de waarde `rk3566_r`.

<a id="firmware-versions"></a>

## Firmwareversies

Voor deze twee versies zijn geen firmwareversienotities van de leverancier gevonden. Voer `adb shell getprop ro.product.version` uit om je versie te bekijken.

| Image                              | `ro.product.version` | Build                        | Relaisklasse          |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Beide images bevatten hetzelfde relaisstuurprogramma en herstellen de relaisstatus bij het inschakelen. Geen van beide functies is getest op een echt paneel met firmware 1.0.2. De app controleert beide namen van de relaisklasse.

De oorspronkelijke downloadlinks van Smatek werken niet meer. Vraag de ondersteuning van Smatek of [de eigenaar die de images heeft gedeeld](https://github.com/panel-assistant/android/issues/3) om een kopie.

:::caution
Firmware 1.1.0 kan het paneel wissen. De firmware wist `/data` als de vrije ruimte daar onder 100 MB komt en het opstarten niet binnen 180 seconden is voltooid.
:::

Firmware 1.0.2 activeert de herstelmodus na vijf onderbroken opstartpogingen. In 1.1.0 is die functie verwijderd. Voor geen van beide versies is een combinatie van de aan-uitknop en volumeknoppen voor herstel gedocumenteerd. Lees [Firmware back-uppen en herstellen](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes) voordat je op partitieniveau werkt.

<a id="sources"></a>

## Bronnen

- [Het Smatek S9E-rapport op GitHub](https://github.com/panel-assistant/android/issues/3): de twee firmware-images.
- [Werkende relais en knopleds op firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) en [nabijheid via GPIO 18](https://github.com/panel-assistant/android/issues/5): meldingen van eigenaren.
- [seaky/nspanel_pro_tools_apk issue 98, "Ondersteuning voor Smatek S9E toevoegen"](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): bedieningspaden.
- [Home Assistant-gemeenschap: "Smatek S9E-aanraakpaneel"](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Smatek S9E-productpagina](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ-variant op netspanning](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ PoE-variant](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E-specificatieblad (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
