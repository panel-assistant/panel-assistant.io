---
title: Tuya TPA10
description: Ota ADB käyttöön ja vaihda vanha WebView 10,1 tuuman Tuya TPA10 -seinäpaneelissa, jossa on Rockchip rk3566 -suoritin. Tarkista, mikä toimii kullakin laiteohjelmistoversiolla.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 tuumaa, 1920 × 1200
support: Täysi
root: 'Riippuu laiteohjelmistosta. Laitteiston täysi hallinta varmistettiin root-apuohjelmalla versiossa 2.6.8-beta.33. Omistajien mukaan versiossa 3.6.023 ei ole root-oikeuksia, ja sovellus toimii ilman niitä.'
webview_ships_with: 'Chromium 83 testatussa versiossa 2.6.8-beta.33, 141.0.7390.111 versiossa 3.6.023 (omistajan ilmoitus)'
webview_can_reach: 'Chromium 156.0.8078.47 vahvistettiin versiossa 2.6.8-beta.33, kun WebView oli vaihdettu root-oikeuksin ja päivitetty saman allekirjoittajan versiolla. Ylintä mahdollista versiota ei ole selvitetty.'
released: '2023-08 (arvio)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Nimi Tuyan tuoteluettelossa'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Nimi vähittäismyynnissä ja FCC:n tietokannassa'
  - brand: Tuya
    name: 'T2E'
    note: 'Mallinimi tukkukaupan ja verkkomarkkinapaikkojen tuotetiedoissa'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'MOESin vähittäismyyntinimike, SKU CCP-TY10. Omistajan mukaan pakkauksessa on TPA10-M2E.'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Tarkista paneelin laiteohjelmistoversio ennen kuin aloitat. Nämä ohjeet testattiin Android 11 -laitteella, jossa oli [root-oikeudet](/fi/hardware/guides/root-access/) ja laiteohjelmistoversio `2.6.8-beta.33`.

1. Jos käytössäsi on tämä versio, [ota ADB käyttöön USB-yhteydellä](#gaining-adb-and-root-access).
2. [Vaihda WebView](#webview-update-this-first) eli selainmoottori, joka näyttää kojelaudan. Alkuperäinen versio on liian vanha nykyiselle Home Assistant -kojelaudalle.
3. [Asenna paneelisovellus](/fi/install/installing-ha-paneld/).

Laiteohjelmistossa `3.6.023` WebView on riittävän uusi etkä tarvitse root-oikeuksia, mutta paneeli estää sovellusten asentamisen ADB:n kautta. Versiosta 1.1.0-rc2 alkaen Panel Assistant [asentaa sovelluksen paneelin Tiedostot-sovelluksella](#install-on-firmware-36023) ja kertoo, mitä napauttaa.

Jos käytössäsi on jokin muu versio, lue ensin [Laiteohjelmisto ja root-oikeudet](#firmware-and-root-access). Root-oikeuksia ei välttämättä ole, ja WebView-ohjeiden noudattaminen vaatii niitä.

Etkö aio hankkia root-oikeuksia? Tarkista ennen ostoa tai asennusta, [mikä toimii ilman root-oikeuksia](#using-panel-assistant-without-root).

TPA10 on myynnissä myös nimillä TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX ja SmartOS Xinch. Sen FCC-tunnus on [2A789-TPA10](https://fccid.io/2A789-TPA10), ja se on rekisteröity nimellä ”Control Panel MAX”. Valmistajan sovellusten pakettinimet alkavat merkkijonolla `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## adb:n käyttöönotto ja root-oikeuksien hankkiminen

Nämä vaiheet vahvistettiin versiossa `2.6.8-beta.33`. Tarvitset tietokoneen, johon on asennettu [`adb`](/fi/hardware/tools/), ja USB-kaapelin. Paneeli saa virtaa USB-C-portista, kun se on irrotettu seinäkiinnityslevystä.

**1. Ota kehittäjäasetukset käyttöön.** Avaa asetuksista _Tietoja_ ja napauta koontiversion tai version numeroa seitsemän kertaa.

**2. Avaa Tuyan diagnostiikkasovellus** kehittäjäasetuksista (sovelluksen tekstit ovat vain kiinaksi). Kun sovellus on auki, ADB toimii USB-yhteydellä ilman paneelin ADB-salasanaa.

**3. Kytke USB-kaapeli ja tarkista root-oikeudet.** Älä paina USB-C-portin vieressä olevan pienen reiän pohjalla olevaa painiketta.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Älä jatka, jos toisen komennon tulosteessa ei näy `uid=0`.

**4. Pidä ADB käytössä uudelleenkäynnistyksen jälkeen.** Tallenna alla oleva komentosarja nimellä `persist-adb.sh`.

Korvaa `PASTE`-rivi jokaisen käyttämäsi tietokoneen `~/.android/adbkey.pub`-tiedoston sisällöllä. Kirjoita kukin avain omalle rivilleen.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Pidä diagnostiikkasovellus auki ja suorita komentosarja:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Muodosta ADB-yhteys Wi-Fi-verkon kautta.** Kun paneeli on Wi-Fi-verkossa, suorita `adb connect <panel-ip>:5555` jollakin edellä mainituista tietokoneista.

Tehdasasetusten palautus poistaa nämä asetukset, joten suorita komentosarja sen jälkeen uudelleen.

Yhteisön ohje ”Enable ADB” -salasanan muodostamiseen [ei toiminut](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) testatulla laitteella.

:::danger
Jos poistat valmistajan `com.smartos.xinch.*`-paketit käytöstä liian aikaisin, saatat menettää pääsyn paneeliin. Tee se vasta lopuksi, kun ADB toimii luotettavasti ja sinulla on korvaava tapa käyttää fyysisten painikkeiden toimintoja. Paneelisovelluksessa on **Takaisin**- ja **Kojelauta**-toiminnot sekä entiteetit painikkeiden taustavalolle ja LEDille.
:::

Jos ADB toimii edelleen, voit [ottaa käytöstä poistetun paketin uudelleen käyttöön](/fi/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) komennolla `pm enable`.

<a id="webview-update-this-first"></a>

## WebView: päivitä tämä ensin

Version `2.6.8-beta.33` alkuperäinen WebView on **Chrome 83**. Näillä ohjeilla korvaat sen versiolla **LineageOS System WebView 150**. Tarvitset root-oikeudet. Vaihdon onnistumista ilman root-oikeuksia ei ole varmistettu, eikä Panel Assistant voi tehdä ensimmäistä vaihtoa puolestasi. Laiteohjelmistossa `3.6.023` näitä vaiheita ei tarvita, sillä omistajien mukaan siinä on valmiina WebView 141.

Pelkkä `adb install -r` epäonnistuu ensimmäisellä kerralla ja antaa virheen `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. `com.google.android.webview`-versio asentuu, mutta järjestelmä ei koskaan valitse sitä käyttöön.

Ennen kuin aloitat, [varmuuskopioi laiteohjelmisto](/fi/hardware/guides/firmware-backup-and-restore/).

**1. Lataa WebView** tietokoneellesi:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Muodosta yhteys ja tarkista root-oikeudet.** Pidä tämä pääteikkuna auki kaikkien vaiheiden ajan.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Poista verity käytöstä** kerran, jos paneelin järjestelmää ei ole koskaan muokattu.

Kytke ensin USB-kaapeli. `adb root` toimii luotettavammin USB-yhteydellä kuin verkon kautta. Alla oleva komento käynnistää paneelin uudelleen, joten toista sen jälkeen vaihe 2.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Kopioi uusi WebView paneeliin ja varmuuskopioi vanhat tiedostot.** Jatka vain, jos molemmat varmuuskopioinnit onnistuvat.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Korvaa WebView-tiedosto.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Poista vanhan WebView’n merkintä `packages.xml`-tiedostosta.** Älä muokkaa tiedostoa käsin. Keskeytä, jos komentosarja ilmoittaa virheestä.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Kopioi tiedosto takaisin ja käynnistä paneeli uudelleen.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Tarkista selainmoottori.** Avaa paneelissa mikä tahansa selaimen käyttäjäagentin näyttävä sivu ja etsi merkkijono `Chrome/150.0.7871.63`.

Androidin omissa WebView-asetuksissa saattaa yhä näkyä `83.0.4103.120`, vaikka vaihto onnistui.

**Jos jokin menee pieleen**, kopioi vaiheen 4 varmuuskopiot alkuperäisiin sijainteihinsa ja käynnistä paneeli sitten uudelleen:

- `/data/local/tmp/webview.bak` kohteeseen `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` kohteeseen `/data/system/packages.xml`

Käytä samoja `mount`-, `chown`-, `chmod`- ja `restorecon`-komentoja kuin vaiheissa 5 ja 7. Jos paneeli ei vastaa, katso [Jumiutuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/).

Uudemmat LineageOS System WebView -versiot asentuvat komennolla `adb install -r`. Päivitys versioon **156.0.8078.47** onnistui testatulla laiteohjelmistoversiolla. [Cromite 147](/fi/hardware/tools/) on varavaihtoehto, mutta silloin kameran suoratoisto on käynnistettävä napauttamalla.

Jos usealla kamerakortilla näkyy suoraa 720p-videota, kuvia voi jäädä väliin. Käytä pienemmän tarkkuuden videovirtoja tai vähennä automaattisesti toistavien korttien määrää.

<a id="firmware-and-root-access"></a>

## Laiteohjelmisto ja root-oikeudet

Valmistajan julkaisutietoja tämän paneelin laiteohjelmistosta ei löytynyt. Versiota `2.6.8-beta.33` lukuun ottamatta taulukon tiedot perustuvat omistajien kokemuksiin.

| Laiteohjelmisto    | Root-oikeudet ja WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33`    | Testattu. `userdebug`-versio, jossa `su` on käytettävissä komentotulkissa.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `2.8.0beta9`       | [Yksi omistaja](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) käyttää tätä versiota paneelissa, jossa on root-oikeudet. [Toinen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) kertoo TPA10:n `userdebug`-laiteohjelmistosta, jossa on `su`, mutta joka estää sovelluksia käyttämästä sitä.                                                                                                        |
| `2.9.604`          | [Valmistajan päivitys](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) poisti `su`-komennon, esti `adb root` -komennon käytön ja palautti vanhemman alkuperäisen WebView’n. Magiskin tulokset vaihtelevat. [Root-oikeudet palautuivat](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346) tai [katosivat toisella käynnistyskerralla](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`          | [TPA10-M3:n omistajan](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) mukaan `su` puuttuu, `adb disable-verity` -komento hylätään ja WebView’n allekirjoitukset eivät täsmää.                                                                                                                                                                                                                                                                            |
| Muut `3.x`-versiot | [TPA10-M2A:n omistajan](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) mukaan ADB-salasana toimi, mutta sillä ei saanut root-oikeuksia.                                                                                                                                                                                                                                                                                                                  |
| `3.6.023`          | [Kahden TPA10-M2E:n omistajan](https://github.com/panel-assistant/android/issues/249) mukaan root-oikeuksia ei ole, WebView-versio on 141.0.7390.111 ja ADB-asennukset epäonnistuvat virheellä `SHELL Not Allowed`. Sovelluksen [voi asentaa Tiedostot-sovelluksella](#install-on-firmware-36023).                                                                                                                                                                                           |

Jos tarvitset root-oikeuksia tai vaihtamaasi WebView’tä, [jätä valmistajan päivitys väliin](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540), ellet voi varmistaa, että ne säilyvät päivityksessä.

Lue ennen laiteohjelmiston vaihtamista [TPA10:n varmuuskopiointi- ja palautusohjeet](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Älä koskaan tyhjennä `vendor_storage`-osiota äläkä yhdistä eri laitteistoversioiden, kuten M2E:n ja M3:n, `boot`-, `dtbo`- ja `vbmeta`-tiedostoja.

Erään toimittajan mukaan TPA10-M2E ja TPA10-M2U ovat [yhteensopivia rakennusten ovipuhelinjärjestelmien kanssa](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Erään omistajan mukaan paneelin mukana toimitettu video-ovipuhelin [lakkaa toimimasta laiteohjelmiston vaihdon tai asetusten palautuksen jälkeen](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Asennus laiteohjelmistoon 3.6.023

Tämä laiteohjelmisto estää kaikki sovellusasennukset ADB:n kautta virheellä `SHELL Not Allowed`. Paneelin omalla Tiedostot-sovelluksella asennus onnistuu silti ilman root-oikeuksia. spsneo löysi tämän asennustavan ja Jonnyboyraver asensi sillä Panel Assistantin version 1.0.11, kumpikin omalla TPA10-M2E-paneelillaan ([android #249](https://github.com/panel-assistant/android/issues/249)). Emme ole itse testanneet tätä tapaa.

[spsneon oppaassa](https://diy.spsneo.com/tpa10-home-assistant/) kerrotaan, miten ADB otetaan käyttöön tässä laiteohjelmistossa. Oppaassa on myös ADB:n salasana. Versiosta 1.1.0-rc2 alkaen [asenna sovellus tavalliseen tapaan](/fi/install/installing-ha-paneld/) ADB:n käyttöönoton jälkeen ja noudata Tiedostot-sovellusta koskevan viestin ohjeita.

Jos käytät aiempaa versiota tai Panel Assistant ei saa Tiedostot-sovellusta auki, asenna sovellus käsin. Tarvitset tietokoneen, johon on asennettu [`adb`](/fi/hardware/tools/), ja USB-kaapelin.

1. Lataa paneelisovelluksen `.apk`-tiedosto [uusimmasta julkaisusta](https://github.com/panel-assistant/android/releases/latest) ja nimeä se uudelleen nimellä `panel-assistant.apk`.
2. Herätä paneeli, kopioi tiedosto paneeliin, anna Tiedostot-sovellukselle lupa asentaa sovelluksia ja avaa Tiedostot-sovellus:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Napauta paneelissa järjestyksessä **☰**, **TPA10**, **Download**, tiedostoa, **Asenna** ja **Avaa**. Älä käytä **Downloads**-pikakuvaketta, sillä tiedoston napauttaminen siellä ei tee mitään. Jos **TPA10** puuttuu, napauta **⋮** ja sitten **Näytä sisäinen tallennustila**.
4. Anna sovellukselle sen tarvitsemat oikeudet, myös lupa asentaa omat päivityksensä:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. Anna sovellukselle paneelin Android-asetuksissa lupa **Näyttää muiden sovellusten päällä**, jotta näyttö voi pimentyä kokonaan. Ota sovelluksen esteettömyyspalvelu käyttöön sivupainikkeita varten.
6. Poista lopuksi tiedoston kopio ja peru Tiedostot-sovellukselle antamasi asennuslupa. Lisäsimme tämän vaiheen itse, eikä se sisälly omistajien raportteihin:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Lisää paneeli](/fi/install/installing-ha-paneld/#over-the-network) Home Assistantiin.

Tämän jälkeen päivitysten pitäisi onnistua yhdellä napautuksella paneelissa. Kukaan ei ole vielä raportoinut päivityksestä tällä laiteohjelmistolla, joten [kerro meille, miten päivityksesi sujuu](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraverin mukaan näytön käynnistys, sammutus ja kirkkauden säätö, neljä sivupainiketta, läheisyyden tunnistus, valotason mittaus ja kameran tilannekuvat toimivat. Sovellus ei pysty ohjaamaan LED-valoa eikä painikkeiden taustavaloa tässä versiossa. Tuyan laiteohjelmisto muuttaa edelleen myös kirkkautta ja äänenvoimakkuutta, kun painat sivupainiketta. Koontinäyttö palautui itsestään, kun virta oli katkaistu kokonaan ja kytketty takaisin.

<a id="using-panel-assistant-without-root"></a>

### Panel Assistantin käyttö ilman root-oikeuksia

Laiteohjelmiston on sallittava sovellusten asentaminen joko suoraan tai Tiedostot-sovelluksen kautta kuten versiossa [`3.6.023`](#install-on-firmware-36023).

**Koontinäyttö:** version `2.6.8-beta.33` alkuperäinen WebView on [liian vanha nykyiselle koontinäytölle](/fi/hardware/guides/home-assistant-frontend-floor/), eikä sen vaihtamisen onnistumista ilman root-oikeuksia ole varmistettu. Omistajien mukaan version `3.6.023` WebView on riittävän uusi. Taulukko kattaa muut toiminnot. Uudemmissa versioissa kaikki alla luetellut anturit ja oikeudet eivät välttämättä ole käytettävissä.

| Toiminto                                                        | Ilman root-oikeuksia                                                                                                        |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Läheisyys ja ympäristön valo                                    | Toimivat                                                                                                                    |
| Huoneen lämpötila ja ilmankosteus                               | Toimivat paneelisovelluksen versiosta 1.1 alkaen                                                                            |
| Näytön kirkkaus                                                 | Vaatii **Muokkaa järjestelmäasetuksia** -luvan                                                                              |
| Neljä sivupainiketta ja Takaisin-toiminto                       | Esteettömyystoimintojen on oltava käytössä                                                                                  |
| Kamera ja mikrofonit                                            | Vaativat Androidin käyttöoikeudet                                                                                           |
| Näytön sammuttaminen kokonaan                                   | Vaatii oikeuden **Näyttää muiden sovellusten päällä** (omistajan ilmoitus versiosta `3.6.023`). Muuten näyttö vain himmenee |
| RGB-LED ja painikkeiden taustavalo                              | Vaativat root-apupalvelun                                                                                                   |
| Oranssin kytkimen tapahtuma (`KEYCODE_MUTE`) Home Assistantissa | Vaatii root-apupalvelun                                                                                                     |

Root-apupalvelu on [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), pieni root-oikeuksin toimiva palvelu.

<a id="hardware"></a>

## Laitteisto

| Osa                       | Tiedot                                                                                                                                                                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Suoritin                  | Rockchip **rk3566**, 32-bittiset sovellukset (`armeabi-v7a`)                                                                                                                                                                                     |
| Näyttö                    | 10,1 tuumaa, **1920×1200** vaakasuunnassa, 56 Hz. Androidin näyttötiheys on **240 dpi**, suositus on 212 dpi                                                                                                                                     |
| Ääni                      | **Mikrofonit** ja **kaiutin** toimivat [puheavustajan](/fi/manage/voice-assistant/) kanssa lähietäisyydeltä. Ei ole varmistettu, että mikrofonit poimivat puheen kaukaa tai musiikin soidessa                                                    |
| Langattomat yhteydet      | Wi-Fi, Bluetooth ja BLE. **Ei NFC:tä, infrapunaa eikä mobiiliverkkoyhteyttä.** Omistajan mukaan [MOES TPA10-M2E:ssä on Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant ei käytä sitä |
| Kiinteä verkko            | Ethernet ja PoE valmistajan `com.smartos.xinch.platform.ethernet`-paketin kautta                                                                                                                                                                 |
| Läheisyys                 | Evisionics **VI5300**, valon kulkuaikaan perustuva mittaus                                                                                                                                                                                       |
| Lämpötila ja ilmankosteus | **CHT8305**                                                                                                                                                                                                                                      |
| Ympäristön valo           | **CG5256**                                                                                                                                                                                                                                       |
| Kamera                    | GalaxyCore **GC05A2 / GC5035**, 2592×1944, ei salamaa eikä automaattitarkennusta. Laitteistopohjainen H.264-koodain, ei laitteistopohjaista HEVC-koodainta                                                                                       |
| Julkaisu                  | Arviolta elokuussa 2023 [FCC-tunnuksen 2A789-TPA10 hyväksynnän](https://fccid.io/2A789-TPA10) perusteella                                                                                                                                        |

## LED

Etupuolen RGB-LEDin polku on `/sys/class/leds/avs-pwm-led/`. Kirjoita siihen käyttäen `avsux_animation`-tiedostoa. Arvon `custom_animation` kirjoittaminen `avsux_select`-tiedostoon voi **käynnistää paneelin uudelleen**.

<a id="sensors"></a>

## Anturit

Korjaa paneelin oman lämmön vaikutus säätämällä **Huonelämpötilan korjaus** -asetusta lisäasetusten näkymässä kohdassa Määritä → Anturit.

Tee läheisyysanturin ohjattu käyttöönotto paneelissa.

<a id="buttons"></a>

## Painikkeet

- **Neljä sivupainiketta:** lähettävät näppäinkoodit `F1`–`F4`.
- **Oranssi painike:** kytkin, joka mykistää mikrofonit fyysisesti.
- **Reiän pohjalla oleva painike:** älä paina sitä. Sen toimintaa ei ole vahvistettu, joten älä luota siihen paneelin palautuksessa.

<a id="camera"></a>

## Kamera

Kamera on **oletuksena pois käytöstä**. Ota **Kamera** käyttöön Määritä-näkymän Kamera-kortissa. Alkuasetukset ovat 720p, 15 kuvaa/s ja 2000 kbps.

H.264-videovirta on osoitteessa `rtsp://<panel>:8554/live`. Mukana on huoneen ääni, jos mikrofoni on käytettävissä ja sen käyttö on sallittu.

Näytön yläreunassa vilkkuu punainen valo, kun kamera käynnistyy. Vilkkuminen hidastuu noin yhteen välähdykseen minuutissa, joten valon puuttuminen ei tarkoita, että kamera olisi pois päältä.

Kun näyttö on sammutettu, RGB-LED palaa sen sijaan punaisena. Kamera sammuu, jos LED ei syty.

Älä näytä tämän paneelin kamerakuvaa paneelin omalla kojelaudalla.
