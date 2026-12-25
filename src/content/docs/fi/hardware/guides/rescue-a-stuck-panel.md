---
title: Jumittuneen paneelin palauttaminen
description: Jumittuneen Android-seinäpaneelin palautusohjeet. Aloita sähköturvallisuudesta ja korjauksista, jotka säilyttävät tietosi.
sidebar:
  label: Jumittuneen paneelin palauttaminen
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Onko näyttö pimeä, aloitusnäyttö jumissa tai päivitys pysähtynyt? Lue ensin alla olevat turvallisuusohjeet.

Kytke USB-näppäimistö ja kokeile [vaihtoehtoa A](#option-a-plug-in-a-usb-keyboard). Jos se ei auta, kokeile [vaihtoehtoa B](#option-b-recover-over-adb) tietokoneella.

<a id="safety-and-cables-first"></a>

## Tarkista ensin sähköturvallisuus ja kaapelit

:::danger
**Katkaise verkkovirta ryhmäkeskuksen katkaisijasta** ja irrota paneeli seinärasiasta. Tee tämä ennen takakannen avaamista tai tietokoneen USB-kaapelin kytkemistä. Jos paneelin USB-portti on verkkovirtaliitäntäisen asennuslevyn takana, älä koskaan kytke paneelia samaan aikaan verkkovirtaan ja tietokoneen USB-porttiin.
:::

- **Käytä tiedonsiirtoon soveltuvaa USB-kaapelia.** Tietokone ei tunnista paneelia pelkkään lataukseen tarkoitetun kaapelin kautta.
- **Kytke tietokone OTG-porttiin.** Se on usein USB-C-portti tai upotettu micro-USB-portti.

<a id="stage-1-rescue-without-wiping"></a>

## Vaihe 1. Palautus tietoja poistamatta

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Vaihtoehto A. Kytke USB-näppäimistö

Kytke tavallinen USB-näppäimistö paneelin USB- tai OTG-porttiin. Käytä tarvittaessa sovitinta.

- **`Win + I`** avaa Androidin asetukset (Android 14 ja uudemmat).
- **`Win + N`** avaa vanhemmissa paneeleissa ilmoitusalueen. Avaa sitten asetukset napsauttamalla rataskuvaketta.
- **`Alt + Tab`** vaihtaa jumittuneesta sovelluksesta toiseen sovellukseen.
- **`Win + Backspace`** palaa takaisin ja **`Win + Enter`** siirtyy aloitusnäyttöön.
- **Ylä- ja alanuolinäppäimillä** ja **Enterillä** voit liikkua Androidin palautustilan valikoissa.

<a id="option-b-recover-over-adb"></a>

### Vaihtoehto B. Palauta tietokoneelta ADB:n avulla

ADB lähettää komentoja tietokoneelta paneeliin. Asenna tietokoneeseen Android Platform Tools -paketti (`adb`).

- **Windows.** Lataa [Platform Tools -ZIP-paketti](https://developer.android.com/tools/releases/platform-tools). Pura se kansioon `C:\platform-tools` ja avaa kyseisessä kansiossa **PowerShell**.
- **macOS.** Suorita Päätteessä `brew install --cask android-platform-tools`.
- **Linux (Debian/Ubuntu).** Suorita `sudo apt install adb fastboot`.

Jos **Pidä ADB poissa käytöstä** on päällä paneelin omissa asetuksissa, poista asetus käytöstä. Kun paneeli on yhteydessä Home Assistantiin, asetus estää ADB-yhteydet sekä verkon että USB:n kautta.

Suorita alla olevista komentolohkoista vain **yksi**. Valitse tietokoneellesi ja yhteystavallesi sopiva lohko. Se asettaa myöhemmissä komennoissa käytettävän `TARGET`-muuttujan. Paneelin IP-osoite näkyy reitittimen laiteluettelossa.

Seuraavissa paneeleissa verkko-ADB on käytössä heti käynnistyksessä:

- Smatek S9E versioissa `1.0.2` ja `1.1.0`
- Sunworld YC-SM55P Android 14 -versiossa `V0.02` (myös USB-ADB on käytössä)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro, kun kehittäjätila on käytössä

Avaa muissa paneeleissa asetukset [vaihtoehdon A](#option-a-plug-in-a-usb-keyboard) ohjeilla ja [ota virheenkorjaus käyttöön](/fi/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS ja Linux, verkon kautta:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS ja Linux, USB-OTG:n kautta:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, verkon kautta:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, USB-OTG:n kautta:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Paneelin pitäisi näkyä luettelossa tilassa `device`. Jos tila on `unauthorized`, napauta paneelin näytössä **Salli**. Jos luettelo on tyhjä, tarkista kaapeli ja OTG-portti uudelleen.

Suorita vain ongelmaasi vastaava komentoryhmä. Mikään näistä komennoista ei poista sovellusten tietoja.

Käytä Windowsissa muotoa `.\adb.exe -s $TARGET` muodon `adb -s "$TARGET"` sijaan ja muotoa `$VAR = "value"` muodon `VAR=value` sijaan.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Viallisen sovelluksen tai erillisen WebView-päivityksen poistaminen

Asennuksen poistaminen **poistaa pysyvästi kyseisen sovelluksen paikalliset asetukset ja tiedot**. Kokeile ensin yllä olevaa `pm disable-user` -komentoa. Poista vain kolmannen osapuolen viallinen sovellus tai erillinen WebView-päivitys, jonka tietoja et tarvitse.

Jos haluat poistaa itse Panel Assistantin, käytä sen sijaan Home Assistantin toimintoa **Poista tästä paneelista**. Lue ensin, [mitä kannattaa tarkistaa ennen poistamista](/fi/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Vaihe 2. Valmistajan palautusmenetelmät

Käytä näitä menetelmiä vain, jos paneeliin ei saa yhteyttä vaiheen 1 keinoin. **Tehdaspalautus tai koko laiteohjelmistokuvan kirjoittaminen poistaa paneelin käyttäjätiedot.**

Sonoff-, Smatek S9E- ja Tuya TPA10 -paneeleissa ADB saattaa vielä vastata. Jos se vastaa, suorita `adb -s "$TARGET" reboot recovery` tai `adb -s "$TARGET" reboot loader`. Muussa tapauksessa etsi paneelisi alla olevasta luettelosta.

Kun laiteohjelmiston palautus on valmis, anna Androidille **3–5 minuuttia** aikaa käynnistyä ensimmäisen kerran katkaisematta virtaa. Käynnistyksen keskeyttäminen voi käynnistää Sonoffin ja Smatekin piirilevyillä palautussilmukan uudelleen. Irrota tietokoneen USB-kaapeli ennen paneelin asentamista takaisin seinärasiaan.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P ja Gen2 86

- **Jos ADB ei vastaa:** käynnistä tehdaspalautus **katkaisemalla virta käynnistyksen aikana 5 kertaa**. **Tämä tyhjentää paneelin ja poistaa myös Panel Assistantin ja sen asetukset.** Paneeliin palautuu palautusosion laiteohjelmisto, joka on usein laitteen mukana toimitettu vanhempi versio.
  1. Pidä kotelo suljettuna ja USB-kaapeli irrotettuna. Katkaise virta käynnistyslogon näkyessä ennen kuin Android on latautunut.
  2. Odota 5 sekuntia ja kytke virta takaisin.
  3. Toista 5 kertaa.
- **USB-palautus (vain 86P ja 120P):** irrota verkkovirta, kytke USB-OTG ja noudata [paneelikohtaisia laiteohjelmisto-ohjeita](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Älä käytä `rkdeveloptool`-työkalua missään näistä paneeleista.
- **Älä koskaan tyhjennä** osioita `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` tai `misc`.
- **Älä koskaan kirjoita** Gen 1:n MG21-radion `.gbl`-tiedostoja Gen2:n MG24-paneeliin.

Lisätietoja saat [Sonoff-paneelien sivulta](/fi/hardware/panels/sonoff/).

### Smatek S9E

- **Vain versiossa `1.0.2`:** virran katkaiseminen käynnistyksen aikana 5 kertaa käynnistää palautuksen. **Versiosta `1.1.0` tämä toiminto on poistettu.**
- **Tarkista virransyöttötapa** ennen USB-OTG:n kytkemistä. Paneeli käyttää joko verkkovirtaa (`100–240 V`) tai PoE- tai DC-virransyöttöä (`S9PE-NZ`).
- **Jos ADB ei vastaa:** irrota verkkovirta ja palauta koko tehdaskuva (`.img`) USB-OTG:n kautta [Windowsin `RKDevTool`-työkalulla](#setting-up-rockchip-tools-rockchip-panels-only). Pyydä Smatekin tuesta juuri oman mallisi laiteohjelmistokuva.
- **Pidä versiossa `1.1.0` vähintään 100 MB vapaana `/data`-osiossa.** Jos tilaa on vähemmän, `storage_detection.sh` voi tyhjentää `/data`-osion, jos käynnistys ei valmistu 180 sekunnissa.
- **Älä koskaan tyhjennä** osioita `vendor_storage`, `security`, `trust` tai `baseparameter`.

Lisätietoja saat [Smatek S9E -sivulta](/fi/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T ja SMT156

**Älä koskaan tyhjennä tai alusta `updatekey`-osiota.**

1. Ota [Rockchip-työkalut](#setting-up-rockchip-tools-rockchip-panels-only) käyttöön.
2. Jos ADB vastaa edelleen, napsauta `RKDevTool`-ohjelmassa **Vaihda** tai suorita `adb -s "$TARGET" reboot loader`.
3. Jos ADB ei vastaa, pidä pienessä reiässä olevaa **upotettua päivityspainiketta** painettuna paperiliittimellä tai SIM-kortin irrotustyökalulla, kun kytket USB-OTG:n tietokoneeseen. Vapauta painike, kun `RKDevTool` näyttää `Found One LOADER Device` tai `rkdeveloptool ld` näyttää `Loader`.
4. Kirjoita Windowsissa `RKDevTool`-työkalulla (`Upgrade Firmware`) toimittajalta saamasi täydellinen tehdaskuva (`.img`), joka on tarkoitettu juuri tälle mallille.

Lisätietoja saat [Electron WF2489T -sivulta](/fi/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Jos ADB vastaa, voit [palauttaa oman varmuuskopiosi](/fi/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Muussa tapauksessa tiedossa ei ole palautusmenetelmää.

### Sunworld / Portworld YC-SM55P

- **Jos ADB ei vastaa:** irrota virransyöttö ja avaa takakansi. Siirry Loader- tai Recovery-tilaan pitämällä sisäistä `RECOVERY`-kytkintä painettuna, kun kytket virran USB-OTG:n kautta. `MASKROM`-kytkin on tarkoitettu Rockchipin matalan tason palautukseen.
- **32-bittisiä APK-tiedostoja ei voi asentaa.** Tämä on normaalia, koska Android 14 `V0.02` tukee vain `arm64-v8a`-arkkitehtuuria.

Lisätietoja saat [Sunworld YC-SM55P -sivulta](/fi/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Älä paina pienessä reiässä olevaa upotettua painiketta.**
- **Androidin palautustila:** pidä **oikeassa alakulmassa olevaa fyysistä painiketta** painettuna, kun kytket virran **seinään kiinnitetyn asennuslevyn kautta**.
- **Rockchipin Loader-tila:** irrota paneeli seinän asennuslevystä. Pidä samaa painiketta painettuna, kun kytket virran **vain USB-C:n kautta**. Käytä sitten `RKDevTool`-työkalua USB-C OTG:n kautta tai [palauta oma varmuuskopiosi](/fi/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Älä koskaan tyhjennä `vendor_storage`-osiota.** Älä koskaan yhdistele eri laitteistoversioiden `boot`-, `dtbo`- ja `vbmeta`-kuvia.
- **Ennen kuin hyväksyt valmistajan päivityksen**, tarkista [TPA10-sivu](/fi/hardware/panels/tuya/tpa10/). Valmistajan `2.9.604`- ja `3.x`-päivitykset korvaavat koontiversion `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display -perhe

- **Jos paneeli on verkossa:** käytä Shellyn omaa palautustoimintoa laitteessa tai paikallista HTTP-pyyntöä `POST /rpc/Shelly.FactoryReset`.
- **Jos ADB vastaa:** poista viallinen sovellus käytöstä tai poista se kokonaan ja ota `cloud.shelly.stargate` uudelleen käyttöön.
- **Laiteohjelmistoversioissa `2.8.6` ja `2.8.7`:** tehdaspalautus **ei** palauta `/system/priv-app`-hakemistoa versioon `2.8.5`. `Shelly.UninstallAllUpdates` on poistettu.
- Shelly ei julkaise virallisia kokonaisia Rockchip- tai MediaTek-tehdaspalautuskuvia.
- **V2 / X2i:** virran katkaiseminen käynnistyksen aikana viisi kertaa **ei** käynnistä palautusta.
- **Älä koskaan kopioi** `security`- tai `trust`-osiota laitteesta toiseen.

Lisätietoja saat [Shelly Wall Display -paneelien sivulta](/fi/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Meta Portal -perhe

**Älä palauta toimivan Meta Portalin tehdasasetuksia**, ellet ole varmistanut, että Metan kirjautumispalvelimet aktivoivat edelleen tilisi. Tehdaspalautus poistaa laitteen käyttöönottoasetukset, ja paneeli jää jumiin Metan verkkokirjautumiseen.

Käynnistä paneeli uudelleen tai palauta se USB-C:n kautta ADB:llä (`Settings → Debug → ADB enabled`). Käynnistyslatain on lukittu, joten et voi kirjoittaa järjestelmäkuvaa laitteeseen.

Lisätietoja saat [Meta Portal -sivulta](/fi/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View ja Amazon Echo Show (LineageOS)

Koskee vain laitteita, joissa on jo käytössä LineageOS.

1. Pidä **äänenvoimakkuuden lisäyspainiketta** (tai mallista riippuen **vähennyspainiketta**) painettuna, kun kytket virran. Tämä avaa LineageOS:n palautustilan.
2. Valitse **Asenna päivitys → Asenna ADB:n kautta**.
3. Suorita `adb -s "$TARGET" sideload lineage.zip`. Tämä korjaa järjestelmän poistamatta tietojasi.

Lisätietoja saat [Lenovo ThinkSmart View -sivulta](/fi/hardware/panels/lenovo/thinksmart-view/) ja [Amazon Echo Show -sivulta](/fi/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Rockchip-työkalujen käyttöönotto (vain Rockchip-paneelit)

- **Windows.** Asenna Rockchipin `DriverAssitant_v5.1.1` (`DriverInstall.exe`) ja **käynnistä Windows uudelleen**. Avaa [`RKDevTool`](/fi/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) ja etsi ilmoitus `Found One LOADER Device` tai `Found One MASKROM Device`.
- **Debian tai Ubuntu.** Suorita `sudo apt install rkdeveloptool`.
- **macOS.** Käännä työkalu [rkdeveloptoolin käyttöönotto-ohjeiden](/fi/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) mukaisesti.

macOS:ssä ja Linuxissa `rkdeveloptool ld` tulostaa `Loader` tai `Maskrom`, kun paneeli on kytketty. Työkalulla ei voi asentaa koko tehdaskuvaa. Käytä siihen Windowsissa `RKDevTool`-työkalua.

Ennen kuin kirjoitat yhtäkään osiota, lue [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/). Älä koskaan tyhjennä osioita `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` tai `updatekey` äläkä kirjoita niihin toisesta paneelista peräisin olevia osiokuvia.

Jos mikään näistä menetelmistä ei toimi, katso [Rikkoutuneen paneelin vaihtaminen](/fi/manage/replace-a-panel/).
