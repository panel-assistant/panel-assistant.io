---
title: Jumittuneen paneelin palauttaminen
description: Selkeät palautusohjeet painikkeettomille Android-seinäpaneeleille. Aloita sähköturvallisuudesta ja tietoja säilyttävistä korjauksista ennen valmistajan palautusmenetelmiä.
sidebar:
  label: Jumittuneen paneelin palauttaminen
  order: 4
---

Useimmat Androidin palautusohjeet alkavat neuvolla pitää äänenvoimakkuuden vähennys- ja virtapainikkeita painettuina. Seinäpaneeleissa on harvoin näitä painikkeita, joten näytön pimentyessä, käynnistyssovelluksen jumittuessa tai päivityksen pysähtyessä laitetta voi helposti luulla rikkoutuneeksi.

Useimmiten laite on kunnossa. Tee ensin alla olevat turvallisuustarkistukset ja kokeile sitten korjauksia, jotka säilyttävät tiedot. Poista sovellus tietoineen tai käytä valmistajan palautusmenetelmää vain, jos yhteyttä paneeliin ei muuten saa.

:::caution
Tämä opas käsittelee omistajan tekemiä palautustoimia Androidin vakiotyökaluilla, USB-näppäimistöllä ja valmistajan omilla palautustiloilla. Opas ei käsittele käynnistyslataimen lukituksen avaamista, root-oikeuksien hankkimista eikä valmistajan suojausten kiertämistä.
:::

## Tarkista ensin sähköturvallisuus ja kaapelit

Varmista turvallinen virrankatkaisu ja tarkista USB-kaapeli ennen palautustyökalujen käyttöä.

:::danger
**Katkaise verkkovirta ryhmäkeskuksen katkaisijasta** ja irrota paneeli seinärasiasta ennen takakannen avaamista tai USB-kaapelin kytkemistä tietokoneeseen. Jos paneelin USB-portti on verkkovirtaliitäntäisen asennuslevyn takana, älä koskaan kytke paneelia samaan aikaan verkkovirtaan ja tietokoneen USB-porttiin.
:::

- **Käytä tiedonsiirtoon soveltuvaa USB-kaapelia.** Pelkkään lataukseen tarkoitettu kaapeli on yleisin syy siihen, ettei tietokone tunnista paneelia. Jos et ole varma, kokeile ensin kaapelia puhelimella ja varmista, että tiedonsiirto toimii.
- **Käytä OTG-porttia.** Monissa seinäpaneeleissa on yksi vain oheislaitteille tarkoitettu USB-portti (isäntäportti) ja erillinen **OTG**-portti tietokoneyhteyttä varten. Se on usein USB-C-portti tai upotettu micro-USB-portti. Kytke tietokone OTG-porttiin.

## Vaihe 1. Palautus tietoja poistamatta

Useimmat seinäpaneelien jumiutumiset johtuvat ohjelmistosta. Syynä voi olla jumittunut kolmannen osapuolen käynnistyssovellus, viallinen WebView-päivitys, käytöstä poistettu aloitusnäytön sovellus tai virheellinen näyttökoko. Android toimii usein taustalla edelleen, joten kokeile ensin näitä peruttavia korjauksia poistamatta sovellustietoja tai kirjoittamatta laiteohjelmistoa uudelleen.

### Vaihtoehto A. Kytke USB-näppäimistö (tietokonetta ei tarvita)

Jos kosketusnäyttö on jumissa tai ADB on poissa käytöstä, kytke tavallinen USB-näppäimistö paneelin USB- tai OTG-porttiin. Käytä tarvittaessa USB-A–USB-C-sovitinta.

- **`Win + I`** avaa suoraan Androidin asetukset (Android 10 ja uudemmat).
- **`Win + N`** avaa ilmoitusalueen. Avaa asetukset napsauttamalla rataskuvaketta.
- **`Alt + Tab`** vaihtaa pois jumittuneesta etualan sovelluksesta.
- **`Esc`** palaa takaisin ja **`Win + Enter`** siirtyy aloitusnäyttöön.
- **Androidin palautustilassa** liiku valikoissa **ylä- ja alanuolinäppäimillä** ja valitse **Enterillä**, jos paneelissa ei ole äänenvoimakkuus- tai virtapainikkeita.

### Vaihtoehto B. Palauta tietokoneelta ADB:n avulla

Asenna tietokoneeseen Googlen ilmainen Android SDK Platform Tools -paketti (`adb`).

- **Windows.** Lataa virallinen [Android SDK Platform Tools -ZIP-paketti](https://developer.android.com/tools/releases/platform-tools), pura se esimerkiksi kansioon `C:\platform-tools` ja avaa kyseisessä kansiossa **PowerShell**.
- **macOS.** Suorita Päätteessä `brew install --cask android-platform-tools`.
- **Linux (Debian/Ubuntu).** Suorita `sudo apt install adb fastboot`.

Muodosta seuraavaksi yhteys paneeliin ja tallenna sen tarkka kohdetunniste muuttujaan `TARGET` (PowerShellissä `$TARGET`). Näin jokainen komento kohdistuu vain kyseiseen paneeliin, vaikka tietokoneeseen olisi kytketty toinen Android-laite. Käytä tietokoneellesi sopivaa **verkko- tai USB-OTG-komentolohkoa**.

**macOS ja Linux (Pääte), verkon kautta.** Verkko-ADB on käytössä heti käynnistyksessä Smatek S9E:ssä, Sunworld YC-SM55P:n Android 14 -versiossa V0.02, ZHICAI SMT1019:n versiossa V2.0 ja Sonoff NSPanel Prossa, kun kehittäjätila on käytössä.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS ja Linux (Pääte), USB-OTG:n kautta.** Tarkista paneelin USB-sarjanumero ensin komennolla `adb devices` ja aseta sitten `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell kansiossa `C:\platform-tools`), verkon kautta**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell kansiossa `C:\platform-tools`), USB-OTG:n kautta.** Tarkista paneelin USB-sarjanumero ensin komennolla `.\adb.exe devices` ja aseta sitten `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Varmista, että kohde näkyy luettelossa tilassa `device` eikä tilassa `unauthorized`. Jos tila on `unauthorized`, napauta paneelin näytössä **Salli** (**Allow**). Jos luettelo on tyhjä, tarkista kaapeli ja OTG-portti uudelleen.

Kun paneeli vastaa, suorita vain ongelmaasi vastaava peruttava komento. Käytä Windowsin PowerShellissä muotoja `.\adb.exe -s $TARGET` ja `$VAR = "value"` muotojen `adb -s "$TARGET"` ja `VAR=value` sijaan. Nämä komennot säilyttävät sovellusten tiedot.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Viallisen sovelluksen tai erillisen WebView-päivityksen poistaminen (sovelluksen tiedot poistetaan)

:::caution
`adb uninstall` **poistaa pysyvästi kyseisen sovelluksen paikalliset asetukset ja tiedot**. Kokeile ensin yllä olevaa `pm disable-user` -komentoa. Poista tällä tavalla vain kolmannen osapuolen viallinen sovellus tai erillinen WebView-päivitys, jonka tietoja sinun ei tarvitse säilyttää. Jos haluat poistaa itse Panel Assistantin, käytä Home Assistantin toimintoa **Poista tästä paneelista** (**Remove from this panel**). Katso [Ennen kuin poistat ha-paneldin](/fi/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Vaihe 2. Valmistajan palautusmenetelmät

Käytä näitä menetelmiä vain, jos paneeliin ei saa yhteyttä vaiheen 1 keinoin. Tehdaspalautus tai koko laiteohjelmistokuvan kirjoittaminen poistaa paneelin käyttäjätiedot.

### Rockchip-työkalujen käyttöönotto (vain Rockchip-paneelit)

Useimmissa alla mainituissa seinäpaneeleissa on Rockchip-järjestelmäpiiri. Tarvitset näitä työkaluja vain, jos ADB ei saa yhteyttä paneeliin ja palautat virallisen tehdasohjelmistokuvan USB-OTG:n kautta.

- **Windows.** Asenna Rockchipin `DriverAssitant_v5.1.1` (`DriverInstall.exe`) ja **käynnistä Windows uudelleen**. Windows tunnistaa Rockchipin USB-laitteen luotettavasti vasta uudelleenkäynnistyksen jälkeen. Käynnistä sitten `RKDevTool` (`v3.30`) ja etsi alareunan tilariviltä ilmoitus `Found One LOADER Device` (tai `Found One MASKROM Device`).
- **macOS ja Linux.** Asenna `rkdeveloptool` (`brew install rkdeveloptool` tai `sudo apt install rkdeveloptool`). Tarkista tunnistus komennolla `rkdeveloptool ld`. Se tulostaa `Loader` tai `Maskrom`, kun laite on kytketty.

Kun laiteohjelmiston palautus on valmis, anna Androidille **3–5 minuuttia** aikaa käynnistyä ensimmäisen kerran katkaisematta virtaa. Virran katkaiseminen ensimmäisellä käynnistyskerralla voi käynnistää Sonoffin ja Smatekin piirilevyillä palautussilmukan uudelleen. Irrota tietokoneen USB-kaapeli ennen paneelin asentamista takaisin seinärasiaan.

### Paneelikohtaiset palautusohjeet

| Paneeliperhe                                                                                                                                              | Painikkeet tai kytkimet                                                                       | Palautustilan avaaminen ilman tavallisia palautuspainikkeita                                                                                                                                                                                                                                         | Käynnistyslatain tai tehdaspalautus                                                                                                                                                                                                                                                                            | Tärkeät varoitukset                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P ja Gen2 86](/fi/hardware/panels/sonoff/)**                                                                                | Ei painikkeita etukehyksessä                                                                  | **5 keskeytettyä käynnistystä.** Katkaise virta käynnistyslogon näkyessä ennen kuin Android on latautunut, odota 5 sekuntia ja kytke virta takaisin. Tee tämä yhteensä 5 kertaa, niin laite siirtyy palautustilaan.                                                                                  | Jos ADB vastaa, käytä komentoa `adb -s "$TARGET" reboot recovery` tai `adb -s "$TARGET" reboot loader`. Muussa tapauksessa irrota verkkovirta, kytke USB-OTG ja käytä Rockchip-työkaluja tai katso [paneelikohtaiset laiteohjelmistotiedot](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Älä koskaan tyhjennä osioita `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` tai `misc`. Ne sisältävät sarjanumeroita, avaimia, MAC-osoitteita ja Gen2-mallin releiden tilan säilyttämiseen tarvittavia tietoja. Älä koskaan kirjoita Gen 1:n MG21-radion `.gbl`-tiedostoja Gen2:n MG24-paneeliin.                                                                 |
| **[Smatek S9E](/fi/hardware/panels/smatek/s9e/)**                                                                                                         | Neljä toimintopainiketta edessä, ei äänenvoimakkuus- ja virtapainikkeiden palautusyhdistelmää | **Verkko-ADB (`:5555`) on käytössä joka käynnistyksellä** versioissa `1.0.2` ja `1.1.0`. Kokeile ensin komentoa `adb connect "$TARGET"`. Versiossa `1.0.2` palautustila aukeaa myös viidellä keskeytetyllä käynnistyksellä. **Versiosta `1.1.0` tämä toiminto on poistettu.**                        | Jos ADB vastaa, käytä komentoa `adb -s "$TARGET" reboot recovery` tai `adb -s "$TARGET" reboot loader`. Muussa tapauksessa irrota verkkovirta ja palauta tehtaan `.img` USB-OTG:n kautta työkalulla `RKDevTool` tai `rkdeveloptool`.                                                                           | Tarkista, käyttääkö paneeli verkkovirtaa (`100–240 V`) vai PoE- tai DC-virransyöttöä (`S9PE-NZ`), ja irrota verkkovirta ennen USB-OTG:n kytkemistä. Pidä versiossa `1.1.0` vähintään 100 MB vapaana `/data`-osiossa, jotta `storage_detection.sh` ei tyhjennä `/data`-osiota automaattisesti. Älä koskaan tyhjennä osioita `vendor_storage`, `security`, `trust` tai `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T ja SMT156](/fi/hardware/panels/electron/wf2489t/)**                                                                   | Pienessä reiässä oleva **upotettu päivityspainike**                                           | Pidä painiketta painettuna SIM-kortin irrotustyökalulla tai paperiliittimellä, kun kytket USB-OTG:n tietokoneeseen. Vapauta painike, kun `RKDevTool` näyttää `Found One LOADER Device` tai `rkdeveloptool ld` näyttää `Loader`.                                                                      | Kirjoita tehtaan koko `.img` Loader-tilassa työkalulla `RKDevTool` (`Upgrade Firmware`) tai `rkdeveloptool`. Jos ADB vastaa edelleen, napsauta `RKDevTool`-ohjelmassa **Switch** tai suorita `adb -s "$TARGET" reboot loader`.                                                                                 | **Älä koskaan tyhjennä tai alusta `updatekey`-osiota.** Se sisältää läheisyysanturin tehdaskalibroinnin ja mikrofonin DSP:n lisenssitiedostot. Käynnistä Windows uudelleen `DriverAssitant_v5.1.1`-ohjaimen asennuksen jälkeen.                                                                                                                                                       |
| **[Sunworld / Portworld YC-SM55P](/fi/hardware/panels/sunworld/yc-sm55p/)**                                                                               | Piirilevyn sisäiset kytkimet (`RECOVERY`, `MASKROM`, `RESET`)                                 | **USB-ADB ja verkko-ADB (`:5555`) ovat käytössä heti käynnistyksessä** Android 14 -versiossa `V0.02`, joten kokeile ensin vaihetta 1.                                                                                                                                                                | Irrota virransyöttö ja avaa takakansi. Pidä piirilevyn `RECOVERY`-kytkintä painettuna, kun syötät virtaa USB-OTG:n kautta Loader- tai Recovery-tilaan siirtymiseksi. Käytä `MASKROM`-kytkintä Rockchipin matalan tason palautukseen.                                                                           | Android 14 `V0.02` on yksinomaan 64-bittinen (vain `arm64-v8a`). 32-bittisen APK:n asennuksen epäonnistuminen on odotettua eikä tarkoita laitteen rikkoutuneen.                                                                                                                                                                                                                       |
| **[Tuya TPA10](/fi/hardware/panels/tuya/tpa10/)**                                                                                                         | Reunassa äänenvoimakkuuden lisäyspainike (`vol-up`) ja virtapainike                           | Pidä **oikeassa alakulmassa olevaa fyysistä painiketta** painettuna. Kytke virta **seinän asennuslevystä**, jos haluat Androidin palautustilaan. Jos haluat Rockchipin Loader-tilaan, irrota paneeli seinän asennuslevystä. Pidä sama painike painettuna, kun kytket virran **vain USB-C:n kautta**. | Jos ADB vastaa, käytä komentoa `adb -s "$TARGET" reboot recovery` tai `adb -s "$TARGET" reboot loader`. Voit myös käyttää `RKDevTool`- tai `rkdeveloptool`-työkalua USB-C OTG:n kautta.                                                                                                                        | Älä koskaan tyhjennä `vendor_storage`-osiota tai yhdistele eri laitteistoversioiden keskenään yhteensopimattomia `boot`-, `dtbo`- ja `vbmeta`-kuvia. Valmistajan `2.9.604`- ja `3.x`-päivitykset korvaavat koontiversion `2.6.8`. Tarkista [TPA10-sivu](/fi/hardware/panels/tuya/tpa10/) ennen valmistajan päivitysten hyväksymistä.                                                  |
| **[Shelly Wall Display -perhe](/fi/hardware/panels/shelly/)**                                                                                             | Ei painikkeita, paitsi XL:n neljä sivupainiketta                                              | Jos paneeliin saa yhteyden verkossa, käytä Shellyn omaa palautustoimintoa laitteessa tai paikallista HTTP-pyyntöä `POST /rpc/Shelly.FactoryReset`. Jos ADB vastaa, poista viallinen sovellus käytöstä tai poista se kokonaan ja ota `com.shelly.walldisplay` uudelleen käyttöön.                     | Shelly ei julkaise virallisia kokonaisia Rockchip- tai MediaTek-tehdaspalautuskuvia. V2:n ja X2i:n laiteohjelmistoissa **ei** ole viidellä keskeytetyllä käynnistyksellä avautuvaa palautustilaa.                                                                                                              | **Varoitus laiteohjelmistoversioista `2.8.6` ja `2.8.7`.** `Shelly.UninstallAllUpdates` on poistettu, **eikä** tehdaspalautus palauta `/system/priv-app`-hakemistoa versioon `2.8.5`. Älä koskaan kopioi `security`- tai `trust`-osiota laitteesta toiseen.                                                                                                                           |
| **[Meta Portal -perhe](/fi/hardware/panels/meta/)**                                                                                                       | Fyysiset äänenvoimakkuuden lisäys- ja vähennyspainikkeet sekä virta-/mykistyspainike          | Korjaa ohjelmistojumi USB-C:n kautta ADB:llä (`Settings → Debug → ADB enabled`) tai käynnistä laite uudelleen fyysisillä painikkeilla.                                                                                                                                                               | Käynnistyslatain on lukittu. Omistaja ei voi kirjoittaa järjestelmäkuvaa laitteeseen.                                                                                                                                                                                                                          | **Älä palauta toimivan Meta Portalin tehdasasetuksia**, ellet ole varmistanut, että Metan verkkokirjautumispalvelimet aktivoivat edelleen tilisi. Tehdaspalautus poistaa laitteen käyttöönottoasetukset, ja paneeli jää jumiin Metan verkkokirjautumiseen.                                                                                                                            |
| **[Lenovo ThinkSmart View](/fi/hardware/panels/lenovo/thinksmart-view/) ja [Amazon Echo Show](/fi/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Fyysiset äänenvoimakkuuden lisäys- ja vähennyspainikkeet                                      | Pidä **äänenvoimakkuuden lisäyspainiketta** (tai mallista riippuen **vähennyspainiketta**) painettuna, kun kytket virran. Tämä avaa LineageOS:n palautustilan.                                                                                                                                       | Valitse **Apply update → Apply from ADB** ja korjaa järjestelmä komennolla `adb -s "$TARGET" sideload lineage.zip` tietojasi poistamatta.                                                                                                                                                                      | Koskee vain laitteita, joissa on jo omistajan valmistelema LineageOS. Ei koske lukittua alkuperäistä laiteohjelmistoa.                                                                                                                                                                                                                                                                |

## Osioiden varmuuskopiointi ja palautus

Jos aiot varmuuskopioida tai palauttaa tuetun ja käynnistyvän Rockchip-paneelin yksittäisiä osioita, lue ensin [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/). Jos palautat yksittäisiä osioita kokonaisen tehdaskuvan sijaan, älä koskaan tyhjennä osioita `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` tai `updatekey` äläkä kirjoita niihin toisesta laitteesta peräisin olevia osiokuvia.
