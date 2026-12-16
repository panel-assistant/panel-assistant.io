---
title: Smatek S9E
description: Smatek S9E:n laitteistotiedot. Tässä seinään asennettavassa 10,1 tuuman Rockchip RK3566 -paneelissa on kaksi verkkovirtarelettä, neljä LED-taustavalaistua painiketta, läheisyystutka, Zigbee, Ethernet ja RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 tuumaa, 1920 × 1200
support: Yhteisön testaama
root: Releet, painikkeiden LEDit, läheisyys (sovelluksen su raportoitu toimivaksi)
webview_ships_with: 'Chromium 83 laiteohjelmistossa 2024-07; 131 laiteohjelmistossa 2025-12'
webview_can_reach: 'Ei selvitetty — root-oikeudet ja userdebug eivät yksin vahvista korvaavaa toteutusta'
released: 'aikaisintaan 2021 (arvio RK3566-järjestelmäpiirin perusteella)'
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
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
---

Tässä dokumentoiduille kahdelle versiolle ei löytynyt valmistajan julkaisutietoja. Vertailu perustuu näihin laiteohjelmistokuviin.

:::note
Tekniset tiedot ovat Smatekin myynti-ilmoituksesta. Ohjausreitit perustuvat [seaky/nspanel_pro_tools_apk:n ilmoitukseen 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), Home Assistant -yhteisön keskusteluun ja omistajaraportteihin. Omistaja on ohjannut releitä ja painikkeiden LEDejä Home Assistantista laiteohjelmistolla 1.1.0 ([ilmoitus 93](https://github.com/panel-assistant/android/issues/93)). Mukana tuleva S9E-profiili on kokeellinen. Laiteohjelmistokuvat ja omistajaraportit vahvistavat yksittäisiä reittejä alla mainituilla laiteohjelmistoilla; ne eivät osoita kaikkien S9E-laitteiden täyttä tukea.
:::

Seinään asennettava 10,1 tuuman **1920×1200** RK3566-paneeli samasta järjestelmäpiiriperheestä kuin TPA10. Siinä on **kaksi sisäänrakennettua verkkovirtarelettä**, neljä LED-taustavalaistua painiketta, tutkapohjainen läheisyysanturi sekä **Zigbee, Ethernet ja RS485**.

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden ensimmäinen käyttöönotto

Molemmissa tutkituissa alkuperäisissä laiteohjelmistoversioissa (`S9_Android_1.0.2` / `20240712` ja `S9_Android_1.1.0` / `20251202`) on vakio-Android 11 (`Launcher3QuickStep` ja Androidin oma Asetukset-sovellus ilman valmistajan kioskilukitusta). Ne käynnistävät **verkko-ADB:n TCP-portissa 5555 automaattisesti joka käynnistyksellä**. Yhdistä paneeli Wi-Fi- tai Ethernet-verkkoon, katso sen IP-osoite Androidin asetuksista ja anna Panel Assistantille osoite `<ip>:5555`.

Jos käytät mieluummin USB:tä, avaa Android 11:n tavallinen valikkopolku **Asetukset → Tietoja tabletista → Koontiversion numero** (napauta seitsemän kertaa) → **Järjestelmä → Kehittäjäasetukset → USB-virheenkorjaus**. Käytä tiedonsiirtoa tukevaa kaapelia ja [USB-asennusohjelmaa](/fi/install/install-over-usb/). Root-oikeudet ja virheenkorjausyhteyden ensimmäinen käyttöönotto ovat eri asioita. Jos paneeli jumittuu, katso [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Myydään myös nimillä

Smatek S9E, Smatek S9, S9E-NZ (ilman Zigbee-yhdyskäytävää), S9PE, S9PE-NZ (PoE-versio), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 ja S9_Android_1.1.0.

:::tip
**Releet kytkevät verkkovirtakuormia** (root-sysfs, omistajan mukaan toimii laiteohjelmistolla 1.1.0). Mukana tuleva [S9E-profiili](#buttons-f1-to-f4-keyevents-app-direct) lukee neljä **F1–F4**-painiketta root-apuohjelman kautta. Tarkista WebView ensin: laiteohjelmisto 2024-07 sisältää **Chromium 83:n**.
:::

|                      |                                                                                                                                                                                                                                                                                                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri     | Rockchip **RK3566** (neljä Cortex-A55-ydintä), samaa järjestelmäpiiriperhettä kuin TPA10                                                                                                                                                                                                                                                                   |
| RAM ja tallennustila | **2 Gt** RAM-muistia, **16 Gt** eMMC                                                                                                                                                                                                                                                                                                                       |
| Näyttö               | **10,1 tuumaa**, **1920×1200**, monikosketus                                                                                                                                                                                                                                                                                                               |
| Yhteydet             | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (myös PoE-versio **S9PE** on olemassa)                                                                                                                                                                                                                                                          |
| Anturit              | läheisyys**tutka**, ympäristön **valo**, **lämpötila ja kosteus**                                                                                                                                                                                                                                                                                          |
| Syötteet             | **4 fyysistä painiketta**, kullakin oma LED                                                                                                                                                                                                                                                                                                                |
| Releet               | **2 sisäänrakennettua verkkovirtarelettä**                                                                                                                                                                                                                                                                                                                 |
| Root                 | valmistajan sovellus sisältää root-komentoreitin (`execRootCmd`). Omistajan mukaan `su` toimi sovelluksen hiekkalaatikosta laiteohjelmistolla 1.1.0. Sovelluksen root-oikeuksia ja apuohjelmareittiä ei ole varmennettu muilla laiteohjelmistoilla.                                                                                                        |
| Julkaistu            | Ajankohtaa ei ole luotettavasti määritetty; RK3566-perhe tuli markkinoille vasta noin vuonna 2021, mikä on paras löydetty aikaisin mahdollinen ajankohta tälle paneelille ([RK3566-datalehteä käsittelevä artikkeli, CNX Software, joulukuu 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Alla olevat ohjaukset ovat **root-oikeuksilla tehtäviä sysfs-kirjoituksia**, ja releet kytkevät **verkkovirtakuormia**. Omistajan mukaan releet ja painikkeiden LEDit toimivat versiossa 1.1.0. Tehdaslevykuvien analyysi vahvistaa, että 1.0.2:ssa ja 1.1.0:ssa on sama Linux 4.19.232:n `st_relay`/`st-relay-timer`-ajuri tiedostossa `boot.img` ja U-Boot palauttaa releiden tilan käynnistyksessä samasta `vendor_storage`-alueen `ralaysave`-arvosta (`uboot.img`). Version 1.0.2 toimintaa ei ole silti varmennettu oikealla laitteella. Varmista se omalla S9E:lläsi ennen käyttöä.
:::

:::tip
Vanhempi laiteohjelmisto sisältää **Chromium 83:n**. Laiteohjelmisto 2025-12 sisältää Chromium 131:n. Tällä mallilla ei ole varmennettu WebView'n korvaamista. Root-oikeudet ja userdebug-koonti eivät yksin todista korvaavan toteutuksen yhteensopivuutta. Katso [Järjestelmän WebView'n päivittäminen](/fi/hardware/guides/update-the-webview/).
:::

:::tip
S9E:ssä on neljä etupaneelin toimintopainiketta, mutta dokumentoitua virta- ja äänenvoimakkuuspainikkeiden palautusyhdistelmää ei ole. Verkko-ADB otetaan käynnistyksessä käyttöön TCP-portissa 5555 sekä 1.0.2:ssa että 1.1.0:ssa. **Version 1.1.0 U-Bootista on poistettu `smatekrepair`/`user_reboot_count`-palautuksen käynnistin.** Version 1.0.2 U-Boot käynnistää palautuksen viiden keskeytetyn käynnistyksen jälkeen. Versio 1.1.0 tuo myös `storage_detection.sh`-komentosarjan, joka käynnistää `/data`-osion tyhjennyksen palautustilassa, jos osion vapaa tila laskee alle 100 MB:n eikä käynnistys valmistu 180 sekunnissa. Katso [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes) ennen osioiden käsittelyä.
:::

<a id="firmware-versions"></a>

## Laiteohjelmistoversiot

Kaksi alkuperäistä kuvaa on analysoitu. Ne ovat lohkopohjaisia OTA-`.zip`-tiedostoja AOSP:n dynaamisessa osiomuodossa: pura `.new.dat.br` komennolla `brotli -d`, pura super-kuva komennolla `lpunpack` ja etsi sitten tiedostoista `build.prop` ja init-`.rc` komennolla `strings`. Molemmat ilmoittavat `Build.MODEL` **`S9`**, `Build.DEVICE` **`rk3566_r`** ja Android 11; valmistajan koontikoodi on kentässä **`ro.product.version`**:

| Kuva                               | `ro.product.version` | Koontiversio                 | Releluokka            |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**Releen sysfs-luokka muuttui kahden dokumentoidun laiteohjelmistokuvan välillä.** Kuva 1.0.2 käyttää luokkaa `/sys/class/st_relay` ja kuva 1.1.0 luokkaa `/sys/class/strelay`. Jälkimmäinen esiintyy myös [omistajaraportissa](https://github.com/panel-assistant/android/issues/3). Paneelisovellus kokeilee kumpaakin luokkanimeä ja käyttää paneelin tarjoamaa. Katso [Releet](#relays-strelay-or-st_relay-class-root).
:::

Raportoija jakoi molemmat Smatekilta saadut kuvat: `S9_1920x1200_20240712_Android_US` (**1.0.2**) ja `S9_1920x1200_20251202_Android_US` (**1.1.0**). Alkuperäiset Smatekin latauslinkit osoitteessa `docs.smatek.store:10001` eivät enää toimi; pyydä kopiota Smatekin tuelta tai raportoijalta.

Molempien kuvien tuoteversio alkaa merkkijonolla S9. Mukana tuleva profiili käyttää tätä etuliitettä yhtenä tunnistussääntönä. Profiiliosuma ei varmenna toisen laiteohjelmiston laitteistopolkuja.

<a id="relays-strelay-or-st_relay-class-root"></a>

## Releet: luokka `strelay` tai `st_relay` (root)

Paneelisovellus tarjoaa kaksi verkkovirtarelettä entiteetteinä `switch.<panel>_relay1` ja `switch.<panel>_relay2` vain paneelissa, jossa on releen sysfs-luokka.

:::note
**Luokkanimi riippuu laiteohjelmistosta** (katso [Laiteohjelmistoversiot](#firmware-versions)): `st_relay` dokumentoidussa 1.0.2-levykuvassa ja `strelay` dokumentoidussa 1.1.0-levykuvassa. Tehdaslevykuvien analyysi vahvistaa, että 1.0.2:ssa ja 1.1.0:ssa on sama Linux 4.19.232:n `st_relay`/`st-relay-timer`-ajuri tiedostossa `boot.img` ja U-Boot palauttaa releiden tilan käynnistyksessä samasta `vendor_storage`-alueen `ralaysave`-arvosta (`uboot.img`). Paneelisovellus kokeilee **molempia** nimiä. Version 1.0.2 toimintaa ei ole vielä varmennettu oikealla laitteella.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<a id="buttons-f1-to-f4-through-the-root-helper"></a>

## Painikkeet: `F1`–`F4` root-apuohjelman kautta

Paneelisovelluksen 1.0.8 ja kehityssovelluksen 1.1 mukana tulevalla kokeellisella S9E-profiililla root-apuohjelma lukee neljä painiketta evdevin kautta. Home Assistant vastaanottaa tapahtumat `KEYCODE_F1`–`KEYCODE_F4` entiteetissä `event.<panel>_button` sekä vastaavan `_RELEASED`-tapahtuman kunkin painikkeen vapautuessa. Profiili kaappaa painikkeet estääkseen jokaisen painalluksen kaksinkertaisen raportoinnin Androidin esteettömyyspalvelun kautta.

<a id="led-per-button-gpio-backlight"></a>

## LED: painikekohtainen GPIO-taustavalo

Kullakin painikkeella on LED polussa `/sys/class/gpio/gpio<16+keycode>/value`, eli GPIO **147–150** painikkeille F1–F4. Kukin on yksivärinen ja joko päällä tai pois. Paneelisovellus tarjoaa ne entiteetteinä `light.<panel>_button_led1`–`light.<panel>_button_led4` (`su`-ohjaus), laskettuna profiilin arvosta `hardware.button_led_gpio_base`. LEDit **eivät** ole hakemistossa `/sys/class/leds`, jossa S9E:llä on vain SD-kortin `mmc2::`-LED; ne ovat raakoja GPIO-linjoja.

:::note
**Laiteohjelmistoanalyysi:** init-komentosarjat vievät käyttöön **vain `gpio113`:n**. Painikkeiden LED-nastoja **gpio147–gpio150 ei viedä käyttöön käynnistyksessä**, joten niiden `/sys/class/gpio/gpioNNN/value`-solmut eivät ole olemassa ennen vientiä. Paneelisovellus vie jokaisen nastan käyttöön tarvittaessa ja asettaa sen lähdöksi ennen ensimmäistä kirjoitusta. Siksi LEDit toimivat, vaikka niitä ei oteta käyttöön käynnistyksessä.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Laiteohjelmistossa on myös **RGB-tilavalo** (`led_r`, `led_g`, `led_b`), **värinämoottori** ja **Ethernet-toimintavalot**. Paneelisovellus ei tarjoa niistä mitään.
:::

<a id="sensors-proximity-comes-from-gpio-18-not-sensormanager"></a>

## Anturit: läheisyys tulee GPIO 18:sta, ei `SensorManager`-rajapinnasta

:::caution
`SensorManager`-rajapintaan on rekisteröity läheisyysanturi tiedolla `Proximity=yes · Binary · 0/1 cm`. Raportoijan S9E:llä se ei tuottanut tapahtumia, kun taas valoanturi toimi (noin 46 lx). Raportoija vahvisti läheisyyden `gpio18`:n kautta. [Jatkoraportti](https://github.com/panel-assistant/android/issues/5).
:::

Sovelluksen S9E-profiili lukee läheisyyden GPIO 18:sta root-apuohjelman kautta.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

S9E-profiili määrittää `sensors.proximity_gpio: 18`. Root-apuohjelma pitää arvon tiedostokahvan avoinna ja välittää muutokset heti, jos ydin tukee GPIO-reunatapahtumia. Muussa tapauksessa se tarkistaa saman kahvan kahdesti sekunnissa. Kahvan menetys raportoidaan erikseen, joten Home Assistant näyttää anturin poissa käytöstä, kunnes palautunut apuohjelmavirta toimittaa nykyarvon. Signaali käyttää samaa ohjattua käyttöönottoa ja tallennettua kalibrointia kuin Android-anturit. Kalibroitu läsnäolo- ja eletulos ovat käytettävissä käyttöönoton onnistuttua. Raportoija vahvisti GPIO 18:n lukevan **0 kaukana, 1 lähellä**, ja ohjattu käyttöönotto mittaa päätepisteet. Ympäristön valo käyttää `SensorManager`-rajapintaa. Mukana tulevassa profiilissa huonelämpötila ja kosteus käyttävät root-apuohjelman suoraa I²C-anturireittiä.

<a id="access-model-summary"></a>

## Käyttöoikeusmallin yhteenveto

- **Releet:** `switch.<panel>_relay1` ja `switch.<panel>_relay2` releen sysfs-luokan kautta (root); sekä `strelay` että `st_relay` kokeillaan.
- **Painikkeet:** `event.<panel>_button`, tapahtumat `KEYCODE_F1`–`KEYCODE_F4` ja vastaavat `_RELEASED`-tapahtumat root-apuohjelman kautta.
- **Painikkeiden LEDit:** `light.<panel>_button_led1`–`light.<panel>_button_led4` `su`-komennon kautta (GPIO 147–150, otetaan käyttöön tarvittaessa).
- **Läheisyys:** kalibroitu `binary_sensor.<panel>_proximity` ja normalisoitu `sensor.<panel>_proximity_level` root-apuohjelman avoinna pitämän `gpio18`-tapahtumavirran kautta.
- **Valo:** `sensor.<panel>_illuminance` `SensorManager`-rajapinnan kautta, raportoitu toimivaksi.
- **Huonelämpötila ja kosteus:** root-apuohjelman lukemat profiilin suoran I²C-reitin kautta.
- **Näytön sammutus:** mukana tuleva profiili valitsee `su-blpower`-reitin taustavalon sammuttamiseen Androidin pysyessä vuorovaikutteisena. Sovellus yrittää ensin root-apuohjelmaa ja voi käyttää sovelluksen `su`-komentoa, jos apuohjelma ei vastaa.

<a id="sources"></a>

## Lähteet

- [Smatek S9E -raportti GitHubissa](https://github.com/panel-assistant/android/issues/3): raportoijan `/diag` (tunnistusmerkkijonot, `SensorManager`-läheisyys), releluokan nimenmuutos `st_relay` → `strelay` ja kaksi laiteohjelmistokuvaa.
- Raportoijan jakamat Smatek S9E:n alkuperäislaiteohjelmistot: 1.0.2 (20240712) ja 1.1.0 (20251202), eli kaksi analysoitua kuvaa. Alkuperäiset Smatekin latauslinkit (`docs.smatek.store:10001`) eivät enää toimi.
- [seaky/nspanel_pro_tools_apk, ilmoitus 98, Smatek S9E -tuen lisääminen](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): releen (`st_relay`), painikkeiden (näppäinkoodit 131–134), painikkeiden LEDien (GPIO 147–150) ja läheisyyden (GPIO 18) ohjausreitit.
- [Home Assistant -yhteisö: Smatek S9E -kosketuspaneeli](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView-päivitys, GPIO 18 -läheisyyskomentosarjat ja integraatiomuistiinpanot.
- [Smatek S9E -tuotesivu](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ -verkkovirtaversio](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ -PoE-versio](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E -tekninen tietolehti (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): vain kuvia sisältävä skannaus, josta ei voi poimia tekstiä, mutta alkuperäinen tietolehti.
