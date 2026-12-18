---
title: Lähetä laiteohjelmistovedos
description: Kerää Android-laiteohjelmistovedos ADB:n kautta vain lukemalla. Lähetä vedos tunnistetiedot peitettyinä yksityisesti, jotta voimme lisätä tuen uudelle seinäpaneelille.
---

Jos Panel Assistant ei vielä tue Android-seinäpaneeliasi kunnolla tai sen antureita, releitä, painikkeita, merkkivaloja tai kirkkauden säätimiä ei ole vielä määritetty, voit lähettää laiteohjelmistovedoksen. Sen avulla voimme lisätä laiteprofiilin tai ajurin ilman, että tarvitsemme paneeliasi. Vedoksen kerääminen vain lukee tietoja paneelista.

Vedosskripti on avointa lähdekoodia, ja se on julkaistu Apache-2.0-lisenssillä. Se ainoastaan lukee paneelin tietoja, jättää henkilökohtaisen tallennustilan ja laitekohtaiset osiot pois eikä lähetä mitään, ellet nimenomaisesti anna lähetysavainta tai lähetysosoitetta. Skripti on julkisessa Android-repositoriossa, ja `https://panel-assistant.io/go/dump-firmware` ohjaa suoraan skriptiin GitHubissa. Voit lukea [tools/dump-android-firmware.sh-skriptin lähdekoodin GitHubissa](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) ennen suorittamista. Voit myös ajaa skriptin ensin paikallisesti ja tarkastaa `.tar`-arkiston itse.

## Tietosuoja ja kerättävät tiedot

Skripti ainoastaan lukee tietoja paneelistasi ADB:n kautta. Se ei kirjoita paneeliin, asenna mitään, muuta asetuksia eikä käynnistä laitetta uudelleen.

### Kerättävät tiedot

- **Diagnostiikka (`probe/`).** Ydin, järjestelmäpiiri (SoC), sysfs, `/dev` sekä syöttölaitteiden, äänen ja tallennustilan rakenne. Lisäksi komennot `pm list packages -s` (vain järjestelmäpaketit), `pm list features` ja `cmd overlay list`, tunnistetiedot peitettyinä komennon `getprop` tulosteesta ja tiedostoista `/proc/cmdline` ja `/proc/cpuinfo`, suodatettu `/sys/firmware/devicetree/base` sekä suodattamaton `dumpsys`-tuloste kohteille `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` ja `webviewupdate`. Suodattamaton `dumpsys`-tuloste (etenkin `dumpsys input` ja `dumpsys display`) kuvaa järjestelmän senhetkistä tilaa ja voi sisältää aktiivisen sovelluksen paketin tai ikkunan nimen.
- **Laiteohjelmiston hakemistopuut ja osiot (`fs/`, `raw_partitions/`).** Skripti lukee ainoastaan erikseen sallitut järjestelmähakemistot (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm` ja `/oem`), jotka sisältävät HAL-kirjastoja, sovelluskehyksen tiedostoja ja järjestelmän keskeisiä APK-tiedostoja. Jos root-oikeudet ovat jo käytettävissä (`uid=0` tai `su`), skripti kerää myös erikseen sallitut käynnistysketjun osiot `boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1` ja `trust` sekä niiden `_a`-paikkaversiot ja lisäksi osiot `resource` ja `logo`. Se kerää `super`-osion raakamuodossa vain, jos annat nimenomaisesti valitsimen `--include-super`. Ilman root-oikeuksia skripti lukee vain sen, minkä tavallinen ADB-`shell` (`uid=2000`) voi lukea, eikä koskaan suorita komentoa `adb root`.

### Pois jätettävä tallennustila ja tunnistetietojen peittäminen

- **Pois jätettävä tallennustila ja osiot.** Laiteohjelmistoa kerättäessä luetaan vain yllä luetellut järjestelmähakemistot ja käynnistysketjun osiot sekä `super` ainoastaan valitsimella `--include-super`. Tallennustilasta ei siis lueta hakemistoja `/data`, `/sdcard`, `/storage` ja `/cache`, käyttäjäsovellusten APK-tiedostoja tai sovellustietoja, tilejä, Wi-Fi-salasanoja, Home Assistant -tunnuksia eikä valmistajan laitekohtaisia osioita, DRM-osioita tai kalibrointiosioita, kuten `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` ja `metadata`. Kuten yllä kuvataan, senhetkinen `dumpsys`-tuloste voi silti sisältää aktiivisen sovelluksen tai ikkunan nimen.
- **Peitettävät tunnistetiedot.** Sarjanumerot (`ro.serialno`, `dsn`, `usid`, `imei` ja `meid`), MAC-osoitteet sekä IP-, yhdyskäytävä- ja DNS-osoitteet korvataan peittomerkinnöillä `getprop`-tulosteessa ja tiedostossa `/proc/cmdline` ennen pakkaamista. Tiedoston `/proc/cpuinfo` `Serial`-kentän arvo korvataan merkinnällä `<REDACTED>`, ja peitetty rivi säilytetään. Laitepuuvedoksista jätetään pois tiedostot, joiden nimi vastaa jotakin seuraavista malleista: `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` tai `*ethaddr*`/`*ETHADDR*`.
- **Yksityinen välitallennus ja arkistointi.** Lähetetyt arkistot tallennetaan yksityiseen välitallennustilaan, johon vain Panel Assistantin kehittäjällä on pääsy. Ne poistetaan välitallennuksesta automaattisesti 60 päivän kuluttua. Projekti voi säilyttää arkiston yksityisesti laiteohjelmistoarkistossaan paneelisi tuen ylläpitämiseksi.
- **Oletuksena vain paikallinen tallennus.** Ilman valitsinta `--upload-key` tai `--upload-url` skripti kirjoittaa tietokoneellesi vain paikallisen `.tar`-tiedoston.

## 1. Hanki lähetysavain

Voit lähettää arkiston suoraan ilman tiedostonjakopalvelujen kokorajoja pyytämällä Panel Assistantin kehittäjältä avainta yksityisviestillä [Discordissa](https://panel-assistant.io/go/discord). Kerro paneelin merkki ja malli. Saat väliaikaisen lähetysavaimen, esimerkiksi `PA-XXXX-XXXX`.

- Avain on voimassa **7 päivää** ja sallii enintään **5 lähetysyritystä**. Jos yhteys katkeaa, voit yrittää uudelleen samalla avaimella.
- Skripti luo paikallisen `.tar`-arkiston ja laskee sen tarkistussumman ennen lähetysosoitteen pyytämistä. ADB-yhteyden epäonnistuminen ei siten kuluta lähetysyritystä.

## 2. Yhdistä paneeli ADB:n kautta

Varmista, että ADB-virheenkorjaus on käytössä paneelissa ja että `adb devices` näyttää paneelin joko USB:n tai verkon kautta. Jos et ole aiemmin ottanut virheenkorjausta käyttöön, katso [Valmistele paneeli](/fi/install/prepare-a-panel/).

## 3. Suorita vedosskripti

### Linux, macOS ja Windows (Git Bash)

Suorita alla oleva komento. Korvaa `<KEY>` Discordissa saamallasi avaimella.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Hidas yhteys (`--lite`)

Täysikokoisen laiteohjelmistovedoksen koko voi paneelista riippuen olla 500 MiB–2 GiB. Käytä hitaalla yhteydellä valitsinta `--lite`, jolla saat pienemmän, noin 100–250 MiB:n vedoksen. Se sisältää laitediagnostiikan, ominaisuustiedot, hakemistot `etc/` ja `framework/`, HAL-kirjastot, WebView'n sekä järjestelmän keskeiset APK-tiedostot.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Tarkasta arkisto paikallisesti ennen lähettämistä

Jos haluat tarkastaa arkiston omalla tietokoneellasi ennen lähettämistä, suorita skripti ilman lähetysvalitsimia ja anna sille `--split-mb 0`. Skripti kirjoittaa yhden `.tar`-tiedoston jakamatta suuria arkistoja osiin.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Uloin `.tar`-arkisto sisältää tiedostot `probe/*.txt` sekä sisäkkäisiä arkistoja (`probe/devicetree.tar.gz` ja `fs/*.tar.gz` tai `fs/*.tar.zst`). Ulommalle arkistolle suoritettu `tar -tf` näyttää siksi vain nämä ylimmän tason polut. Pura arkisto tyhjään hakemistoon, jotta voit lukea tiedostot `probe/*.txt` (myös `dumpsys_*.txt`) ja listata sisäkkäisten arkistojen sisällön ennen lähettämistä.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Kun olet hyväksynyt sisällön, voit lähettää juuri tämän `.tar`-tiedoston tekemättä uutta vedosta paneelista tai käyttämättä `adb`-komentoa.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Jos aiempi siirto epäonnistui, sama `--retry-upload`-komento aloittaa lähetyksen uudelleen olemassa olevasta paikallisesta arkistosta ilman uutta paneelivedosta. Jokainen uusi lähetys kuluttaa yhden avaimen viidestä yrityksestä.

## Asennus Windowsissa (Git Bash)

Älä suorita komentoa `curl ... | bash` suoraan Windows PowerShellissä tai komentokehotteessa (`cmd.exe`). Windows PowerShellissä `curl` on komennon `Invoke-WebRequest` alias, eikä siinä ole `bash`-komentoa.

1. Asenna **Git for Windows** (sisältää Git Bashin ja komennon `curl`) ja **Android Platform-Tools** (`adb`) PowerShell- tai Terminal-ikkunasta.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Avaa **Git Bash** Käynnistä-valikosta PowerShellin tai `cmd.exe`:n sijaan.
3. Varmista, että `adb devices` näyttää paneelisi ja suorita yllä oleva Linuxin, macOS:n tai Git Bashin komento.

Voit myös käyttää WSL:ää (Windows Subsystem for Linux). Skripti käyttää automaattisesti Windowsin `adb.exe`-ohjelmaa, jos `adb` ei ole asennettu WSL:ään.
