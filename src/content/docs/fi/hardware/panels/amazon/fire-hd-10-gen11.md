---
title: 'Amazon Fire HD 10 (11. sukupolvi)'
description: 'Laitteistotiedot ja seinäpaneelin käyttöönotto-opas Amazon Fire HD 10 -tabletille (11. sukupolvi, 2021, KFTRWI / trona) Fire OS 7.3.3.1 -käyttöjärjestelmässä: Smart Suspend, Doze, lukitusnäytön rajoitukset, Show Mode, Hall-anturin sijoittelu, akun suojaus ja valmistajan pakettien turvallinen hallinta.'
vendor: Amazon
model: 'Fire HD 10 (11. sukupolvi), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1", 1200 × 1920'
support: Ei testattu
root: 'Ei root-oikeuksia vakio-Fire OS:ssä (lukittu käynnistyslatain, enforcing SELinux); USB ADB riittää käyttöönottoon'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 Fire OS 7.3.3.1:ssä'
webview_can_reach: 'Lukittu pakettiin com.amazon.webview.chromium; päivitykset tulevat vain Amazon OTA:n tai Amazon Appstoren kautta (alle Home Assistant 2026.12:n modernin Chromium 132 -vähimmäisvaatimuksen)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. sukupolvi)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Testaamaton.** Kaikki tämän sivun tiedot perustuvat vakio-Fire OS 7.3.3.1:n (`PS7331.4494N`, Android 9 / API 28) staattiseen analyysiin ja julkaistuihin laitteistotietoihin; fyysistä laitetta ei ole vielä ajettu testipenkissämme. Panel Assistant 1.1:ssä mukana tuleva `amazon-fire-hd-10-trona`-profiili tunnistaa automaattisesti mallin `KFTRWI` levyllä `trona`. Se ei täsmää 11. sukupolven Fire HD 10 Plus -malliin (`KFTRPWI`) tai muihin Fire-sukupolviin.
:::

Amazon Fire HD 10 (11. sukupolvi, 2021, malli `KFTRWI`, koodinimi `trona`) on 10,1-tuumainen 1200×1920-kuluttajatabletti, jossa on MediaTek MT8183, 3 GB RAM-muistia, 32 GB sisäistä eMMC-tallennustilaa, ympäristön valoisuusanturi, kiihtyvyysanturi, 6300 mAh:n akku, kaksoismikrofonit sekä etu- ja takakamera. Toisin kuin Fire OS Echo Show -laitteissa, Fire HD 10:n vakio-Fire OS tarjoaa kehittäjäasetukset ja USB-virheenkorjauksen, joten Panel Assistant voidaan asentaa suoraan USB:n kautta avaamatta käynnistyslatainta tai asentamatta laiteohjelmistoa uudelleen.

Fire-tabletin käyttäminen 24/7 Home Assistant -seinäpaneelina edellyttää useiden Fire OS:n virransäästö-, lukitusnäyttö- ja käynnistysohjelmaoletusten kiertämistä. Käy läpi alla oleva [seinäpaneelin käyttöönoton](#wall-panel-setup-on-fire-os-7331) tarkistuslista ennen tabletin kiinnittämistä seinälle.

## Laitteistoyhteenveto

|                     |                                                                                                                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Malli               | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, paketti `com.amazon.trona.android.os`)                                                                                                            |
| Järjestelmäpiiri    | MediaTek **MT8183**, 8 ydintä (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                                            |
| RAM                 | **3 GB** (noin 2,86 GB käytettävissä, ei swap-muistia)                                                                                                                                                           |
| Tallennustila       | **32 GB** eMMC (`24 GiB` `/data`, ext4 asetuksella `noatime`, ei `dirsync`, ei `discard`); enforcing SELinux estää pääsyn eMMC:n sysfs-kulumissolmuihin, joten telemetria käyttää `StatFs`-rajapintaa            |
| Näyttö              | **1200×1920** natiivi pysty-IPS LCD, 10,1", peruspikselitiheys 240 dpi, 60 Hz, automaattinen kierto tuettu; kirkkaus `Settings.System`-asetuksen kautta (`3`–`255`, oletus `77`)                                 |
| Android             | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), tuotantotason `user`-koontiversio, enforcing SELinux, `arm64-v8a` + `armeabi-v7a`                                                                         |
| WebView             | **Vain `com.amazon.webview.chromium`** (Chromium **120** versiossa `PS7331.4494N`); Google Playta tai AOSP:n pakettia `com.android.webview` ei voi valita                                                        |
| TLS-juurivarmenteet | 134 järjestelmän CA-varmennetta, mukaan lukien **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) puuttuu                                                                                          |
| Anturit             | **Ympäristön valoisuus** (`TYPE_LIGHT`, MTK), **kiihtyvyysanturi** (`TYPE_ACCELEROMETER`, MTK), **magneettisen suojakannen Hall-kytkin**. **Ei läheisyysanturia, gyroskooppia tai kompassia**                    |
| Kamerat             | **2 MP etukamera** (`Camera2 FULL`, 1600×1200, valinnainen kameravirta tai liikeherätyssyöte) ja **5 MP takakamera** (`Camera2 FULL`, 2592×1944, peittyy uppoasennettuna)                                        |
| Ääni                | Kaksi sisäänrakennettua mikrofonia, kaiuttimet, 3,5 mm liitäntä, USB-C- ja Bluetooth-ääni; **25 median äänenvoimakkuusporrasta** (`ro.config.media_vol_steps=25`) turvallisen äänenvoimakkuuden ollessa käytössä |
| Akku                | **6300 mAh** Li-ion `BatteryManager`-rajapinnan kautta (taso-, tila-, lämpötila-, kunto- ja ulkoisen virran entiteetit Home Assistantissa)                                                                       |
| Radiot              | Kaksikaistainen Wi-Fi (`wlan0`), Bluetooth / BLE; langallinen Ethernet mahdollinen USB-C OTG Ethernet/PD -jakajalla                                                                                              |
| Liitännät           | **USB-C** (ADB, lataus, OTG, nesteentunnistus), microSD-korttipaikka, 3,5 mm ääniliitäntä                                                                                                                        |
| Painikkeet          | Virta, äänenvoimakkuus ylös, äänenvoimakkuus alas; ei värinämoottoria                                                                                                                                            |
| Root                | Ei vakio-Fire OS:ssä (lukittu käynnistyslatain, `ro.adb.secure=1`, enforcing SELinux)                                                                                                                            |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Seinäpaneelin käyttöönotto Fire OS 7.3.3.1:ssä

### 1. Ota USB-virheenkorjaus käyttöön ja asenna Panel Assistant

1. Avaa **Settings › Device Options › About Fire Tablet** ja napauta **Serial Number** -kohtaa seitsemän kertaa avataksesi Developer Options -valikon.
2. Avaa **Settings › Device Options › Developer Options** ja ota käyttöön **Enable ADB** (USB-virheenkorjaus).
3. Liitä tabletti tietokoneeseen USB-C-datakaapelilla, hyväksy näytölle tuleva virheenkorjauskehote ja asenna Panel Assistant [USB-asennusohjelmalla](/fi/install/install-over-usb/).

Koska vakio-Fire OS on ilman root-oikeuksia ja tyhjentää verkko-ADB:n uudelleenkäynnistysten yhteydessä, varaudu yhdistämään USB:lla uudelleen, jos uudelleenkäynnistys katkaisee verkkovirheenkorjauksen ennen sovelluspäivitystä (katso [paneeli, jota ei voi päivittää](/fi/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)).

### 2. Poista Fire OS Smart Suspend käytöstä (estää öisen Wi-Fi-katkaisun)

Fire OS ottaa **Smart Suspend** -toiminnon käyttöön oletuksena (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, ennalta määritetty yöaikataulu). Jos toiminto jää päälle, tabletti katkaisee Wi-Fi-yhteyden käyttämättömyysjaksojen aikana ja öisin, jolloin paneeli putoaa offline-tilaan Home Assistantissa.

Poista Smart Suspend käytöstä kohdassa **Settings › Battery › Smart Suspend**. Jos se on sallittua ADB:n kautta, voit myös varmistaa asetukset `smartsuspend_enabled=0` ja `smartsuspend_auto_wifi_enabled=0` tai pitää tabletin hereillä verkkovirralla.

### 3. Vapauta Panel Assistant Doze-tilasta (Fire OS Smart Idle)

Fire OS asettaa arvon `config_AmazonSmartIdle_bypass_motion=true`, jolloin paikallaan oleva seinäasennettu tabletti voi siirtyä nopeasti Deep Doze -tilaan, vaikka liikeanturit eivät havaitsisi liikettä. Vapauta Panel Assistant akun optimoinnista Fire OS:n asetuksissa tai lisää se Doze-sallittujen listalle USB ADB:n kautta:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Lukitusnäytön päällekkäisrajoitus ja Special Offers -mainokset

Fire OS asettaa arvon `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, mikä estää kolmannen osapuolen sovelluksia näkymästä lukitusnäytön päällä (`FLAG_SHOW_WHEN_LOCKED`). Mainostuetuissa Fire-tableteissa pyörii lisäksi Special Offers (`com.amazon.kindle.kso`), joka syöttää lukitusnäytön mainoksia eikä ole poistettavissa käytöstä komennolla `pm disable-user` Fire OS 7.3.2.2+ -versioissa.

Luotettavaa suoraan hallintapaneeliin heräämistä varten käytä mainoksetonta lukitusnäyttöä (poista Special Offers Amazon-tilisi tai laitteen asetusten kautta) ja aseta **Screen Lock** tilaan **None**. Jos et voi poistaa lukitusnäytön mainoksia, pidä näyttö hereillä verkkovirralla ja himmennä se Panel Assistantin minimikirkkauteen (`3` asteikolla `3`–`255` asetuksessa `Settings.System`) sen sijaan, että päästäisit Androidin nukahtamaan lukitusnäyttöön.

### 5. Poista Show Mode, Alexa Hands-Free ja Screen Saver (Dreams) käytöstä

Fire OS aktivoi Screen Saver / Dreams -näytönsäästäjän oletuksena telakoinnin tai virtamuutosten yhteydessä (`config_dreamsActivatedOnDockByDefault=true`), ja Show Mode (`com.amazon.alexa.multimodal.gemini`) voi kaapata etualan fokuksen Home Assistantilta, kun virta katkaistaan ja kytketään uudelleen. Poista **Alexa Hands-Free**, **Show Mode** ja **Screen Saver / Dreams** käytöstä Fire OS:n asetuksissa, ja poista halutessasi käytöstä `com.amazon.alexa.multimodal.gemini` alla olevan [valmistajan sovellusten turvallisen hallinnan](#safe-rootless-vendor-app-taming-fire-os-7322) luettelon avulla.

### 6. Vältä magneettikiinnikkeitä Hall-anturin lähellä ja kosteiden tilojen USB-C-liitäntöjä

Fire HD 10 sisältää magneettisen suojakannen **Hall-anturin** asetuksella `config_lidControlsSleep=true`. Hall-anturin lähelle sijoitettu magneettinen seinäkiinnike laukaisee välittömän näytön lepotilan ja taistelee hereilläpitoasetuksia vastaan. Testaa magneettien sijainnit näyttö päällä ennen lopullista asennusta tai käytä magneetitonta seinäkehystä.

Fire OS ottaa käyttöön myös **USB-C-nesteentunnistuksen** (`com.amazon.feature.liquiddetection`), joka voi keskeyttää USB-C-latauksen, jos portissa havaitaan kosteutta. Noudata varovaisuutta asentaessasi kosteisiin kylpyhuoneisiin tai keittiöihin ja pidä USB-C-liitin kuivana ja hyvin tuuletettuna.

### 7. Suojaa 6300 mAh:n akku älypistorasialla (20–80 %)

Vakio-Fire OS ei tarjoa root-pohjaista sysfs-latausrajoitusta, joten 6300 mAh:n Li-ion-tabletin pitäminen jatkuvasti laturissa 100 % varauksessa nopeuttaa akun turpoamista. Panel Assistant 1.1:ssä `amazon-fire-hd-10-trona`-profiili ilmoittaa todellisen akun ja tuo Home Assistantiin entiteetit **Akun taso**, **Akun tila**, **Akun lämpötila**, **Akun kunto** ja **Ulkoinen virta**.

Syötä tabletin laturia Home Assistant -älypistorasian kautta ja automatisoi lataus katkeamaan **80 %** kohdalla ja kytkeytymään takaisin päälle **20 %** kohdalla. Pidä akun lämpötilaentiteettiä silmällä suljetuissa seinäkehyksissä.

## Näyttö, ääni, anturit, WebView ja HTTPS

- **Kirkkaus (`3`–`255`, `Settings.System`):** Tabletti ei tarjoa `/sys/class/backlight`-solmua. Kirkkaus toimii Androidin `Settings.System.SCREEN_BRIGHTNESS`-asetuksen kautta laitteiston alarajalla `3` (oletus `77`), joten profiili asettaa `min_brightness: 3` ja `backlight.route: setting`.
- **Median äänenvoimakkuus (25 porrasta):** Fire OS määrittää `ro.config.media_vol_steps=25` AOSP:n 15 portaan sijaan, ja turvallinen median äänenvoimakkuus on käytössä. Panel Assistant kysyy `AudioManager.getStreamMaxVolume()`-arvon dynaamisesti, jotta Home Assistantin äänenvoimakkuusprosentit skaalautuvat siististi kaikille 25 portaalle.
- **Anturit ja valinnainen etukamera:** Ympäristön valoisuusanturi (`TYPE_LIGHT`) tukee mukautuvaa kirkkautta ja Home Assistantin lux-raportointia, ja kiihtyvyysanturi tukee pysty- tai vaaka-asennusta. Laitteessa **ei ole laitteistopohjaista läheisyysanturia**, gyroskooppia, magnetometriä tai värinämoottoria; käytä kosketusta, ulkoisia Home Assistantin läsnäololiipaisimia tai valinnaista 2 MP:n etukameraa (`Camera2 FULL`, oletuksena pois päältä Configure-asetuksissa), jos haluat kamerapohjaista katselua tai liikeliipaisimia.
- **Tallennustilan telemetria:** `/data` (`24 GiB`, ext4 ilman `dirsync`- tai `discard`-asetuksia) sisältää pienemmän flash-kulumisriskin kuin 8 GB:n `dirsync`-seinäpaneelit. Koska enforcing SELinux estää tavallisia sovelluksia lukemasta polkua `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, Panel Assistant siirtyy siististi käyttämään `StatFs("/data")`-rajapintaa vapaan ja kokonaistilan lukemiseen ilman toistuvia virhelokeja. Huomaa, että `/cache` (`519 MiB`) voi olla lähes 98 % täynnä valmisteltujen Fire OS OTA -näköistiedostojen vuoksi; se on normaalia vakiolaiteohjelmistossa.
- **WebView (vain `com.amazon.webview.chromium`) ja Let's Encrypt TLS:** `config_webview_packages.xml` sallii **vain paketin `com.amazon.webview.chromium`**. Älä koskaan yritä sivulataa paketteja `com.android.webview` tai `com.google.android.webview` — Android ohittaa ne, ja Panel Assistant hylkää ne tässä profiilissa. Fire OS `7.3.3.1` sisältää Chromium **120** -version, joka piirtää Home Assistant -hallintapaneelit nykyään, mutta jää alle Home Assistantin [modernin käyttöliittymän vähimmäisvaatimuksen](/fi/hardware/guides/home-assistant-frontend-floor/) (Chromium 132 versiossa 2026.12), joten Home Assistant tarjoaa vanhemman koontiversion, ellei Amazon toimita uudempaa WebView-versiota OTA:n tai Amazon Appstoren kautta. HTTPS-käänteisvälityspalvelimissa tulee tarjota tavallinen **ISRG Root X1** -ketjutettu varmenne (`6187b673.0` on mukana); **ISRG Root X2** (`8794b4e3.0`) puuttuu Fire OS 7.3.3.1:n CA-varastosta.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Valmistajan sovellusten turvallinen hallinta ilman root-oikeuksia (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 ja uudemmat (mukaan lukien 7.3.3.1) pakottavat `LauncherHijackPreventer`- ja `ControlProtectedPackagesCallback`-suojaukset `system_server`-prosessissa. Komennon `pm disable-user --user 0` ajaminen Amazonin suojatuille paketeille epäonnistuu tarkoituksella. Panel Assistantin Fire HD 10 -profiili jättää kaikki suojatut paketit pois hallintaesiasetuksistaan, jotta käyttöönotto ei törmää turhiin virheisiin.

- **Suojattu Fire OS 7.3.2.2+ -versioissa (älä yritä poistaa käytöstä):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Käytä hereilläpitävää kioskitilaa, näytön kiinnitystä (Screen Pinning), esteettömyyspalvelun etualalle palautusta tai Device Owner -käyttöönottoa (puhtaan tehdasasetusten palautuksen jälkeen ennen Amazon-tilille kirjautumista) sen sijaan, että yrittäisit poistaa Fire Launcherin käytöstä.
- **Pidä käytössä (tarvitaan käyttöjärjestelmän, WebView'n ja käyttöliittymän vakauteen):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Viimeisimmät/Yleisnäkymä), `com.amazon.platform` ja `com.amazon.venezia` (jos luotat Amazon Appstoreen `com.amazon.webview.chromium`-päivityksissä).
- **Turvallista poistaa käytöstä USB ADB:n kautta, kun laitetta käytetään yksinomaan seinälle asennettuna hallintapaneelina (peruttavissa komennolla `pm enable <pkg>`):**
  - _Suositellut (Show Mode, Alexa, Retail Demo ja telemetria):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Valinnaiset (kuluttajamedia-, selain-, lasten- ja toimistosovellukset):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
