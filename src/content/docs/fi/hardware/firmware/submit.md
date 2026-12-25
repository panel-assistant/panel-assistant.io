---
title: Lähetä laiteohjelmistovedos
description: Luo ADB:n kautta vedos Android-laiteohjelmistosta muuttamatta paneelin tietoja. Lähetä vedos yksityisesti, jotta voimme lisätä tuen uudelle seinäpaneelille.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Lähetä meille Android-paneelisi laiteohjelmisto, jos Panel Assistant ei tue paneelia. Tee samoin, jos paneelin anturit, releet, painikkeet, LED-valot tai kirkkaudensäätö puuttuvat.

Skripti vain lukee tietoja paneelistasi eikä muuta siinä mitään. Se ohittaa henkilökohtaiset tiedostosi, salasanasi ja tilisi sekä poistaa tunnistamansa sarjanumerot ja verkko-osoitteet. Jotkin numerot ja osoitteet voivat jäädä tunnistamatta, ja raporteissa voi näkyä paneelissa avoinna olevan sovelluksen nimi.

Varmuuden vuoksi [tarkista tiedosto ensin](#check-the-file-before-you-upload).

Vain Panel Assistantin kehittäjä voi avata lähettämäsi tiedoston. Tiedosto poistetaan tallennustilasta 60 päivän kuluttua, mutta kehittäjä voi säilyttää yksityisen kopion.

<a id="1-get-a-submission-key"></a>

## 1. Hanki lähetysavain

Lähetä Panel Assistantin kehittäjälle yksityisviesti [Discordissa](https://panel-assistant.io/go/discord) ja kerro paneelisi merkki ja malli. Oletuksena saamasi avain on voimassa **7 päivää** ja sallii **5 lähetysyritystä**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Yhdistä paneeli ADB:n kautta

[Ota ADB-virheenkorjaus käyttöön](/fi/install/prepare-a-panel/) ja [muodosta sitten yhteys USB:n tai verkon kautta](/fi/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Katkaise paneelin verkkovirta sähkökeskuksen katkaisijasta ennen kuin avaat paneelin tai liität USB-kaapelin.** Älä koskaan kytke paneelia samanaikaisesti verkkovirtaan ja tietokoneen USB-porttiin. Jos paneelisi on Sonoff NSPanel Pro 120P, käytä verkkoyhteyttä, sillä USB-yhteys voi poistaa paneelin sovellukset ja asetukset.

Jos käytät macOS:ää tai Linuxia, [asenna ensin `adb`](/fi/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

Suorita Windowsissa ensin seuraavat komennot PowerShellissä:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Avaa sitten **Git Bash** Käynnistä-valikosta ja suorita kaikki alla olevat komennot siinä. Älä käytä PowerShelliä tai komentokehotetta. Vaiheen 3 skripti toimii myös Windows Subsystem for Linuxissa (WSL).

Tarkista, että paneelisi näkyy luettelossa:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Suorita skripti

Korvaa `<KEY>` omalla avaimellasi. Komento tallentaa `.tar`-tiedoston kansioon, jossa suoritat komennon, näyttää tiedoston koko polun ja lähettää sitten tiedoston:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Tiedoston koko voi olla 500 MiB–2 GiB. Jos yhteys on hidas, lähetä pienempi, noin 100–250 MiB:n vedos:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Jos lähetys epäonnistuu, [lähetä tallennettu tiedosto uudelleen](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Tarkista tiedosto ennen lähettämistä

Suorita ensin vaihe 2 loppuun. Seuraava komento tallentaa tietokoneellesi yhden `.tar`-tiedoston eikä lähetä mitään:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Pura arkisto käyttämällä oman tiedostosi nimeä:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Lue `probe`-kansion `.txt`-tiedostot. Ne sisältävät paneelistasi luetut tiedot. Kansioiden `probe` ja `fs` arkistot sisältävät paneelin laitteistokuvauksen ja järjestelmätiedostot. [Lähetä sitten tallennettu tiedosto](#upload-a-saved-file).

Jos paneelissa on jo käytettävissä root-oikeudet, [skripti](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) kopioi myös käynnistysosiot.

<a id="upload-a-saved-file"></a>

## Lähetä tallennettu tiedosto

Käytä oman tiedostosi nimeä ja omaa avaintasi:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Komento aloittaa lähetyksen alusta kopioimatta tietoja paneelista uudelleen. Voit käyttää samaa avainta. Jokainen uusi yritys kuluttaa yhden lähetysyrityksen.
