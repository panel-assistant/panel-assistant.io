---
title: Smatek S9E
description: Yhdistä Smatek S9E. Tässä seinään asennettavassa 10,1 tuuman Rockchip RK3566 -paneelissa on kaksi verkkovirtarelettä, neljä valaistua painiketta, Zigbee, Ethernet ja RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 tuumaa, 1920 × 1200
support: Yhteisön testaama
root: Releet, painikkeiden LEDit, läheisyystunnistus (su toimii tietojen mukaan sovelluksesta käsin)
webview_ships_with: 'Chromium 83 laiteohjelmistossa 2024-07; 131 laiteohjelmistossa 2025-12'
webview_can_reach: 'Ei selvitetty — root-oikeudet ja userdebug eivät yksin vahvista korvaavan WebView’n toimivuutta'
released: 'aikaisintaan 2021 (arvio, RK3566 SoC)'
sold_as_note: 'Zigbee-versio (Tuya), kaksi verkkovirtarelettä, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-versio ilman Zigbee-yhdyskäytävää: RS485, neljä painiketta, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Kuten S9E-NZ, mutta virransyöttö Ethernetin (PoE) tai DC 9-24 V:n kautta verkkovirran sijaan'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

1. Yhdistä paneeli Wi-Fi- tai Ethernet-verkkoon.
2. Katso paneelin IP-osoite Androidin asetuksista.
3. Valitse [Panel Assistantissa](/fi/install/installing-ha-paneld/#over-the-network) **Lisää paneeli verkostasi** ja anna IP-osoite ilman porttia.

Laiteohjelmistot 1.0.2 ja 1.1.0 käynnistävät verkko-ADB:n TCP-portissa 5555 automaattisesti jokaisella käynnistyskerralla. Panel Assistant kokeilee tätä porttia automaattisesti.

Jos verkkoyhteys ei onnistu, kokeile USB-yhteyttä. Sen toimivuutta ei ole vahvistettu oikealla S9E-paneelilla, eikä USB-portin sijaintia ole dokumentoitu.

1. Avaa **Asetukset → Tietoja tabletista** ja napauta kohtaa **Koontiversion numero** seitsemän kertaa.
2. Ota käyttöön **Järjestelmä → Kehittäjäasetukset → USB-virheenkorjaus**.
3. Irrota paneeli verkkovirrasta ennen kuin liität sen tietokoneeseen. Ei ole tiedossa, saako paneeli riittävästi virtaa pelkästä USB-liitännästä.
4. Liitä tiedonsiirtoa tukeva kaapeli ja noudata [USB-asennusohjelman ohjeita](/fi/install/install-over-usb/).

Jos paneeli lakkaa vastaamasta, katso [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Mikä toimii Home Assistantissa

Omistaja on ohjannut releitä ja painikkeiden LEDejä Home Assistantista laiteohjelmistolla 1.1.0. Omistajan mukaan myös valoanturi ja läheisyysanturin raakasignaali toimivat.

Sovelluksen S9E-profiili on kokeellinen, eikä tukea ole vahvistettu kaikille S9E-paneeleille tai laiteohjelmistoversioille.

Releet kytkevät **verkkovirtakuormia**. Testaa ne omalla S9E-paneelillasi ennen kuin luotat niiden toimintaan. Niiden toimintaa ei ole varmennettu oikealla paneelilla, jossa on laiteohjelmisto 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Toiminto                  | Home Assistantissa                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------- |
| Releet                    | `switch.<panel>_relay_1` ja `_relay_2`                                                |
| Painikkeet F1–F4          | `event.<panel>_button`: `KEYCODE_F1`–`KEYCODE_F4`, kullakin oma `_RELEASED`-tapahtuma |
| Painikkeiden LEDit        | `light.<panel>_button_led_1`–`_button_led_4`, päällä tai pois                         |
| Läheisyys                 | `binary_sensor.<panel>_proximity` ja `sensor.<panel>_proximity_level`                 |
| Valo                      | `sensor.<panel>_illuminance`                                                          |
| Huonelämpötila ja kosteus | `sensor.<panel>_room_temperature` ja `_room_humidity`, jotka root-apuohjelma lukee    |
| Näytön sammutus           | Taustavalo sammuu, Android pysyy käynnissä                                            |

- Kaikki yllä mainitut toiminnot valoanturia lukuun ottamatta käyttävät root-oikeuksia.
- Painikkeet vaativat paneelisovelluksen version 1.0.0 tai uudemman.
- Läheisyystunnistus vaatii ensin [ohjatun käyttöönoton](/fi/manage/adaptive-proximity/#guided-setup).
- Sovellus ei tarjoa käyttöön RGB-tilalediä, värinämoottoria eikä Ethernetin toimintaledejä.

<a id="hardware"></a>

## Laitteisto

|                      |                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri     | Rockchip **RK3566** (neljä Cortex-A55-ydintä)                                                                       |
| RAM ja tallennustila | **2 Gt** RAM-muistia, **16 Gt** eMMC                                                                                |
| Näyttö               | **10,1 tuumaa**, **1920×1200**, monikosketus                                                                        |
| Android              | 11                                                                                                                  |
| Yhteydet             | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485**                                                          |
| Anturit              | Läheisyys**tutka**, ympäristön **valo**, **lämpötila ja kosteus**                                                   |
| Ääni                 | **Neljä mikrofonia** ja kaksi 2 W:n **kaiutinta**. Puhetestiä ei ole dokumentoitu                                   |
| Root                 | Omistajan mukaan `su` toimii sovelluksesta laiteohjelmistolla 1.1.0. Toimintaa ei ole varmennettu muilla versioilla |

Tekniset tiedot ovat Smatekin myynti-ilmoituksesta.

<a id="dashboard-looks-broken"></a>

## Hallintapaneeli näkyy väärin

Tarkista hallintapaneelin näyttämiseen käytettävä WebView. Laiteohjelmisto 1.0.2 sisältää Chromium 83:n ja 1.1.0 Chromium 131:n. Tällä mallilla ei ole varmennettu WebView'n korvaamista. Katso [Järjestelmän WebView'n päivittäminen](/fi/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Myydään myös nimillä

Smatek S9, S9E-NZ (ilman Zigbee-yhdyskäytävää), S9PE ja S9PE-NZ (PoE). Android ilmoittaa kentän `Build.MODEL` arvoksi `S9` ja kentän `Build.DEVICE` arvoksi `rk3566_r`.

<a id="firmware-versions"></a>

## Laiteohjelmistoversiot

Näille kahdelle laiteohjelmistoversiolle ei löytynyt valmistajan julkaisutietoja. Tarkista oma versiosi komennolla `adb shell getprop ro.product.version`.

| Laiteohjelmistokuva                | `ro.product.version` | Koontiversio                 | Releluokka            |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Molemmissa laiteohjelmistokuvissa on sama releajuri ja toiminto, joka palauttaa releiden tilan, kun virta kytketään. Kumpaakaan ei ole testattu oikealla paneelilla, jossa on laiteohjelmisto 1.0.2. Sovellus tarkistaa molemmat releluokkien nimet.

Smatekin alkuperäiset latauslinkit eivät enää toimi. Pyydä kopiota Smatekin tuelta tai [laiteohjelmistokuvat jakaneelta omistajalta](https://github.com/panel-assistant/android/issues/3).

:::caution
Laiteohjelmisto 1.1.0 voi tyhjentää paneelin. Se tyhjentää `/data`-osion, jos osion vapaa tila laskee alle 100 Mt:n eikä käynnistys valmistu 180 sekunnissa.
:::

Laiteohjelmisto 1.0.2 käynnistää palautuksen viiden keskeytyneen käynnistyksen jälkeen. Versiosta 1.1.0 tämä toiminto on poistettu. Kummallekaan versiolle ei ole dokumentoitu virta- ja äänenvoimakkuuspainikkeiden yhdistelmää palautuksen käynnistämiseen. Lue [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes) ennen osioiden käsittelyä.

<a id="sources"></a>

## Lähteet

- [Smatek S9E -raportti GitHubissa](https://github.com/panel-assistant/android/issues/3): kaksi laiteohjelmistokuvaa.
- [Releiden ja painikkeiden LEDien toiminta laiteohjelmistolla 1.1.0](https://github.com/panel-assistant/android/issues/93) ja [läheisyystunnistus GPIO 18:n kautta](https://github.com/panel-assistant/android/issues/5): omistajien raportit.
- [seaky/nspanel_pro_tools_apk, ilmoitus 98, ”Smatek S9E -tuen lisääminen”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): ohjausreitit.
- [Home Assistant -yhteisö: ”Smatek S9E -kosketuspaneeli”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Smatek S9E -tuotesivu](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ -verkkovirtaversio](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ -PoE-versio](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E -tekninen tietolehti (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
