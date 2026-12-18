---
title: Een firmwaredump indienen
description: Verzamel met alleen-lezen ADB-toegang een Android-firmwaredump, laat gevoelige kenmerken verwijderen en upload het archief privé om nieuwe wandpanelen te helpen ondersteunen.
---

Ondersteunt Panel Assistant je Android-wandpaneel nog onvoldoende of zijn de sensoren, relais, knoppen, leds of helderheidsregelaars nog niet toegewezen? Met een firmwaredump kunnen we een hardwareprofiel of driver toevoegen zonder je fysieke paneel nodig te hebben.

Het dumpscript is opensource onder de Apache-2.0-licentie. Het leest alleen van je paneel, slaat persoonlijke opslag en apparaatspecifieke partities over en uploadt alleen iets als je uitdrukkelijk een uploadsleutel of URL meegeeft. Het script staat in de openbare Android-repository. `https://panel-assistant.io/go/dump-firmware` verwijst rechtstreeks naar het script op GitHub. Je kunt vooraf de volledige broncode van [tools/dump-android-firmware.sh op GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) lezen of het script eerst lokaal uitvoeren en het `.tar`-archief zelf inspecteren.

## Privacy en verzamelde gegevens

Het script leest alleen van je paneel via ADB. Het schrijft niets naar het paneel, installeert niets, wijzigt geen instellingen en herstart het apparaat niet.

### Verzamelde gegevens

- **Diagnostische gegevens (`probe/`):** kernel, SoC, sysfs, `/dev` en de indeling van invoer, audio en opslag, `pm list packages -s` (alleen systeempakketten), `pm list features`, `cmd overlay list`, opgeschoonde uitvoer van `getprop`, `/proc/cmdline` en `/proc/cpuinfo`, gefilterde gegevens uit `/sys/firmware/devicetree/base` en onbewerkte `dumpsys`-uitvoer voor `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` en `webviewupdate`. De onbewerkte `dumpsys`-uitvoer (vooral `dumpsys input` en `dumpsys display`) geeft de actuele systeemtoestand weer en kan bij apps of vensters die op dat moment de focus hebben de pakketnaam of vensternaam vermelden.
- **Firmwaremappen en -partities (`fs/`, `raw_partitions/`):** het script leest alleen de systeemmappen op een strikt afgebakende lijst (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`, met HAL-bibliotheken, frameworkbestanden en essentiële systeem-APK’s). Als roottoegang al beschikbaar is (`uid=0` of `su`), verzamelt het ook de partities van de opstartketen op een strikt afgebakende lijst (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` en hun `_a`-slotvarianten, plus `resource` en `logo`; de ruwe partitie `super` alleen als je uitdrukkelijk `--include-super` meegeeft). Zonder root leest het alleen wat de standaard ADB-`shell` (`uid=2000`) kan lezen. Het roept nooit `adb root` aan.

### Uitgesloten opslag en verwijderde kenmerken

- **Uitgesloten opslag en partities:** de firmwareverzameling leest alleen de hierboven genoemde systeemmappen en partities van de opstartketen (plus `super` uitsluitend met `--include-super`). Het script leest `/data`, `/sdcard`, `/storage`, `/cache`, APK’s en gegevens van gebruikersapps, accounts, wifiwachtwoorden, Home Assistant-inloggegevens en apparaatspecifieke partities van de fabrikant, DRM- of kalibratiepartities (zoals `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` en `metadata`) niet uit de opslag. Zoals beschreven bij ‘Diagnostische gegevens’ kan de actuele `dumpsys`-uitvoer nog wel namen van apps of vensters die op dat moment de focus hebben bevatten.
- **Verwijderde kenmerken:** voordat het archief wordt ingepakt, vervangt het script serienummers (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), MAC-adressen en IP-, gateway- en DNS-adressen in `getprop` en `/proc/cmdline` door plaatsaanduidingen. Het vervangt de waarde van `Serial` in `/proc/cpuinfo` door `<REDACTED>` en behoudt de regel zelf. In de gegevens van de apparaatboom slaat het bestanden over waarvan de naam overeenkomt met `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` of `*ethaddr*`/`*ETHADDR*`.
- **Privéopslag en archivering:** geüploade archieven komen in tijdelijke privéopslag waar alleen de ontwikkelaar van Panel Assistant toegang toe heeft. Na 60 dagen worden ze automatisch uit die opslag verwijderd. Het project kan ze privé bewaren in het firmwarearchief om de ondersteuning van je paneel te onderhouden.
- **Standaard geen upload:** zonder `--upload-key` of `--upload-url` schrijft het script alleen een lokaal `.tar`-bestand op je computer.

## 1. Een uploadsleutel aanvragen

Wil je de dump rechtstreeks uploaden zonder de bestandsgroottelimieten van een deelservice, stuur de ontwikkelaar van Panel Assistant dan een privébericht op [Discord](https://panel-assistant.io/go/discord) met het merk en model van je paneel. Je ontvangt een tijdelijke uploadsleutel, bijvoorbeeld `PA-XXXX-XXXX`.

- Elke sleutel is **7 dagen** geldig en staat maximaal **5 uploadpogingen** toe. Als de verbinding wegvalt, kun je het met dezelfde sleutel opnieuw proberen.
- Het script maakt eerst het lokale `.tar`-archief en berekent de hash ervan voordat het een upload-URL aanvraagt. Een mislukte ADB-verbinding kost daardoor geen poging.

## 2. Je paneel verbinden via ADB

Controleer of ADB-foutopsporing op het paneel aanstaat en of `adb devices` het paneel vermeldt, via USB of netwerk-ADB. Heb je foutopsporing nog nooit ingeschakeld, zie dan [Het paneel voorbereiden](/nl/install/prepare-a-panel/).

## 3. Het dumpscript uitvoeren

### Linux, macOS en Windows (Git Bash)

Voer de onderstaande opdracht uit en vervang `<KEY>` door de sleutel die je op Discord hebt ontvangen.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Trage verbindingen (`--lite`)

Een volledige firmwaredump kan afhankelijk van het paneel 500 MiB tot 2 GiB groot zijn. Gebruik bij een trage verbinding `--lite` voor een kleinere selectie van ongeveer 100–250 MiB met hardwarediagnostiek, eigenschappen, `etc/`, `framework/`, HAL’s, WebView en essentiële systeem-APK’s.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Lokaal inspecteren vóór het uploaden

Wil je het archief op je eigen computer inspecteren voordat je iets uploadt, voer het script dan zonder uploadoptie uit en geef `--split-mb 0` mee. Het schrijft dan één `.tar`-bestand en splitst grote archieven niet op.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Het buitenste `.tar`-archief bevat `probe/*.txt` en geneste archieven (`probe/devicetree.tar.gz` en `fs/*.tar.gz` of `fs/*.tar.zst`). Voor het buitenste archief toont `tar -tf` daarom alleen deze paden. Pak het uit in een lege map om `probe/*.txt` (inclusief `dumpsys_*.txt`) te lezen en de inhoud van de geneste archieven te bekijken voordat je uploadt.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Heb je de inhoud gecontroleerd, upload dan precies dat `.tar`-bestand. Je hoeft het paneel niet opnieuw uit te lezen en hebt daar geen `adb` voor nodig.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Als een eerdere overdracht is mislukt, herstart dezelfde opdracht met `--retry-upload` de upload vanuit het bestaande lokale archief. Je hoeft het paneel niet opnieuw uit te lezen. Elke nieuwe uploadpoging gebruikt een van de 5 pogingen van de sleutel.

## Instellen op Windows (Git Bash)

Voer de opdracht `curl ... | bash` niet rechtstreeks in Windows PowerShell of de opdrachtprompt (`cmd.exe`) uit. Windows PowerShell gebruikt `curl` als alias voor `Invoke-WebRequest` en bevat geen `bash`.

1. Installeer **Git voor Windows** (met Git Bash en `curl`) en **Android Platform-Tools** (`adb`) vanuit een PowerShell- of terminalvenster.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Open **Git Bash** vanuit het startmenu, niet PowerShell of `cmd.exe`.
3. Controleer of `adb devices` je paneel vermeldt en voer daarna de bovenstaande opdracht voor Linux, macOS en Git Bash uit.

Windows Subsystem for Linux (WSL) werkt ook. Het script valt automatisch terug op Windows-`adb.exe` als `adb` niet in WSL is geïnstalleerd.
