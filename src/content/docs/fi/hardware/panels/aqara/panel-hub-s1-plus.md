---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus -laitteen laitteistotiedot laiteohjelmistoanalyysistä sekä alkuperäisen käyttöjärjestelmän ja ADB:n rajoitukset. Alkuperäinen laiteohjelmisto on lukittu eikä sitä tueta; tarvitaan omistajan valmistelema Android.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Tutkimus
root: Ei alkuperäisessä laiteohjelmistossa; lukittu käynnistyslatain ja tuotannon user-koontiversio
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, laiteohjelmisto 4.5.80_0016.0017)'
webview_can_reach: 'Omistajan valmistelemassa Androidissa on päivitettävä uudempaan 32-bittiseen armeabi-v7a-WebView-versioon'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
---

:::note
**Vain laiteohjelmistoanalyysi: projekti ei ole testannut fyysistä laitetta, eikä tälle paneelille toimiteta profiilia.** Aqaran alkuperäistä laiteohjelmistoa ei tueta. Tämän sivun laitteistotiedot ovat vain viitteeksi, myös omistajille, jotka jo ylläpitävät omaa valmisteltua Android-ympäristöään Panel Assistantin asennuksen ulkopuolella.
:::

## Alkuperäisen laiteohjelmiston rajoitukset

Alkuperäisen koontiversion `4.5.80_0016.0017` laiteohjelmistoanalyysi vahvistaa, että Aqara Panel Hub S1 Plus toimitetaan lukitulla käynnistyslataimella ja lukitulla Android 10:n tuotannon `user`-koontiversiolla (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), eikä `LumiSettings` tarjoa käyttäjälle kehittäjäasetuksia tai ADB-kytkintä. Koska alkuperäinen laiteohjelmisto ei tarjoa ADB-asennusreittiä ilman root-oikeuksia, paneelia ei tueta alkuperäisellä laiteohjelmistolla. Panel Assistant ei kehitä tukea alkuperäiselle käyttöjärjestelmälle eikä tarjoa ohjeita käynnistyslataimen lukituksen avaamiseen, laiteohjelmiston kirjoittamiseen tai korotettujen käyttöoikeuksien hankkimiseen.

## Mallit ja piirilevyn tunnisteet

- **Myyntinimet ja mallitunnukset:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` maailmanlaajuisesti EU:ssa, Yhdysvalloissa, Australiassa ja Etelä-Koreassa, `lumi.switch.acn034` Kiinassa. Valmistajan tuotekoodi on `JYMKP01LM` Wi-Fi-mallille ja `JYMKP02LM` USB-Ethernet-mallille `eth0`).
- **Piirilevyn ja valmistajan tunnisteet:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`). Tiedoston `/vendor/etc/build.prop` ominaisuudet ovat `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` ja `ro.sys.manufacturer=Aqara`.
- **Tutkittu laiteohjelmisto:** `4.5.80_0016.0017`.

## Laitteistoviite omistajan valmistelemille laitteille

Seuraavat rajapinnat perustuvat laiteohjelmiston `4.5.80_0016.0017` staattiseen analyysiin, eikä niitä ole varmennettu fyysisellä laitteella.

- **Järjestelmäpiiri, ABI, WebView ja TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **vain 32-bittinen `armeabi-v7a`-käyttäjätila** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`, `abilist64` on tyhjä). APK:t ja System WebView (`product/app/webview`) tarvitsevat omistajan valmistelemassa laitteessa `armeabi-v7a`-binäärit. 64-bittiset `arm64-v8a`-APK:t eivät toimi. Tehdasohjelmiston Chromium `74.0.3729.186` (`armeabi-v7a`) on liian vanha nykyisille Home Assistant -kojelaudoille. Päivitä uudempaan `armeabi-v7a`-WebView-versioon tai käytä sisäänrakennettua renderöijää. Juurivarmennevarasto `/system/etc/security/cacerts/` sisältää 138 juurivarmennetta, muun muassa Let's Encryptin `ISRG Root X1` -varmenteen (`6187b673.0`). Siinä ei ole `ISRG Root X2` -varmennetta (`8794b4e3.0`). Let's Encryptin HTTPS-varmenneketjun on siis päätyttävä `ISRG Root X1` -juureen suoraan tai X1:n ristiinallekirjoituksen kautta.
- **Seinäalustan releet ja tehon mittaus:** Irrotettavan seinäalustan mikro-ohjain (Huada HC32 / `UniverBase`) ohjaa niitä UART-liitännän `/dev/ttyS3` kautta (`115200 8N1`, `0777`, `system:system`). Suora GPIO-ohjaus ja sysfs-solmut `/sys/class/strelay` puuttuvat. Komento `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` tarjoaa pääsyn relekanaviin `4.1.85`–`4.3.85` (CH1–CH3), kuorman pätötehoon `0.12.85` (W), energian kokonaiskulutukseen `0.13.85`, suojaustilaan `8.0.2014` (`0` normaali, `1` ylikuumeneminen `85 °C`:ssa, `2` ylikuormitus `2200 W`:ssa) ja alustan MCU-laiteohjelmiston versioon `8.0.2022`. Pysäytä valmistajan `ha_*`-taustapalvelut (`sys.svc.gateway=100`) ennen `/dev/ttyS3`-portin käyttöä suoraan, jotta `ha_master` ei varaa samaa sarjaporttia.
- **Zigbee-/Thread-radio:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP SPI-liitännässä `/dev/spidev2.0` (käytössä `4 MHz`, OTA-päivityksessä `2 MHz`, IRQ `PH19` / `gpio243`, herätys `PB8` / `gpio40`, nollaus `PB7` / `gpio39`). Tehdasohjelmisto käyttää radiota palveluilla `cpcd` ja `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Pysäytä valmistajan `zigbee_*`-taustapalvelut (`sys.zigbee.ota=21`) ennen SPI-liitännän ottamista suoraan käyttöön.
- **Mikrofonit ja ääni:** Nelikanavainen digitaalinen mikrofoniryhmä (`SUNXI-DMIC`) Androidin `AudioRecord`-rajapinnan kautta (ALSA-mikserikortti `1`, säätimet `0..3` komennolla `tinymix`) sekä kaiutin (`SUNXI-CODEC`, `PF2` kytkee päätevahvistimen päälle).
- **Läheisyysanturi ja ympäristön valoanturi:** VisionICin `VI5300` mittaa läheisyyttä lentoaikamenetelmällä (ToF, `twi1` `0x6c`, `"vi5300 Proximity Sensor"`). Se on käytettävissä Androidin `SensorManager`-rajapinnalla (`TYPE_PROXIMITY`) ja toimii **käänteisellä binäärisellä polaarisuudella** (`1.0` = lähellä, `0.0` = kaukana). Raaka etäisyys millimetreinä ja laukaisukynnys ovat käytettävissä laitesolmun `/dev/vi5300` kautta (`ioctl` `0x8010700c` lukee 16 tavun etäisyystietorakenteen ja `0x4004700f` asettaa laukaisukynnyksen millimetreinä). Ympäristön valoanturi on `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). `VI5300` pysyy uudelleenkäynnistyksen jälkeen toimettomana, kunnes `/system/bin/vi5300 -s` ajetaan (`setprop sys.gateway.config 3`).
- **Valmistajan ohjelmistot ja käynnistys:** Omistajan valmistelemassa laitteessa, jossa Aqaran käyttöliittymä vaihdetaan, `com.lumi.systemmanager` (`SystemManager.apk`) käynnistää `VI5300`-etäisyysmittauksen ajamalla komennon `setprop sys.gateway.config 3` käynnistyksen yhteydessä. Poista `com.lumi.systemmanager` käytöstä vain, jos käynnistyskomento säilyy. Muuten `TYPE_PROXIMITY` pysyy pysyvästi poissa käytöstä. Säilytä `com.lumi.settings` (`LumiSettings.apk`), sillä tavallinen AOSP:n `Settings.apk` puuttuu. Staattisen analyysin perusteella seuraavat valmistajan paketit ovat mahdollisia käytöstä poiston kohteita, jos Aqaran käyttöliittymä korvataan. Tätä ei ole varmennettu laitteella, eikä myöskään valmistajan OTA-paketin `com.lumi.ota` osalta: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` ja `com.android.gallery3d`.
- **Näyttö, kosketus, reaaliaikakello ja lämpötila:** Neljän datakaistan MIPI DSI `gc9702_lcd` (pysty `720x1440`, vaaka `1440x720`, `ro.sf.lcd_density=240`). Taustavaloa ohjataan `Settings.System.screen_brightness`-asetuksella (`0`–`255`) tai solmulla `/sys/class/leds/lcd-backlight/brightness` (vain `system:system`, laitteiston `pwm3` taajuudella `50 kHz`). Kapasitiivinen Goodix-kosketusohjain (`twi0` `0x5d`, `/sys/class/ctp/tp_version`). Reaaliaikakello `sd2059` (`twi1` `0x32`). Järjestelmäpiirin lämpötila solmusta `/sys/class/thermal/thermal_zone0/temp` (celsiusasteen tuhannesosina).
- **Ei käytettävissä:** Käyttäjän pääsy kehittäjäasetuksiin tai ADB-valitsimeen tehdasohjelmistossa, 64-bittisten (`arm64-v8a`) binäärien ajaminen, Let's Encryptin `ISRG Root X2` (`8794b4e3.0`) tehdasohjelmiston juurivarmennevarastossa (`ISRG Root X1` on käytettävissä), fyysinen kamera (hakemistossa `/vendor/etc/init` on käyttämättömiä kameran HAL-määrittelyjä), kiihtyvyysanturi, gyroskooppi, magnetometri, lämpötila- ja kosteusanturit, suorat GPIO-releiden sysfs-solmut sekä `/dev/ttyS2`, `/dev/ttyS4` ja `/dev/ttyS5` (poistettu käytöstä DTS:ssä).
