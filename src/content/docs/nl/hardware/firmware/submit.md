---
title: Een firmwaredump indienen
description: Lees de Android-firmware van je paneel via ADB uit zonder iets te wijzigen en upload de dump privé om ondersteuning voor een nieuw wandpaneel mogelijk te maken.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Stuur ons de firmware van je Android-paneel als Panel Assistant het paneel niet ondersteunt. Doe dit ook als de sensoren, relais, knoppen, leds of helderheidsregeling ontbreken.

Het script leest alleen gegevens van je paneel en wijzigt er niets aan. Het slaat je persoonlijke bestanden, wachtwoorden en accounts over en verwijdert de serienummers en netwerkadressen die het herkent. Het kan sommige nummers en adressen missen. Ook kunnen de rapporten de naam vermelden van de app die op het paneel openstaat.

[Controleer voor de zekerheid eerst het bestand](#check-the-file-before-you-upload).

Alleen de ontwikkelaar van Panel Assistant kan je upload openen. Na 60 dagen wordt de upload automatisch uit de opslag verwijderd, maar de ontwikkelaar kan een privékopie bewaren.

<a id="1-get-a-submission-key"></a>

## 1. Een uploadsleutel aanvragen

Stuur de ontwikkelaar van Panel Assistant een privébericht op [Discord](https://panel-assistant.io/go/discord) met het merk en model van je paneel. De sleutel die je ontvangt, is standaard **7 dagen** geldig en staat **5 uploadpogingen** toe.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Je paneel verbinden via ADB

[Schakel ADB-foutopsporing in](/nl/install/prepare-a-panel/) en [maak verbinding via USB of het netwerk](/nl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Schakel de groep waarop het paneel is aangesloten uit voordat je het paneel opent of een USB-kabel aansluit.** Sluit het paneel nooit tegelijk aan op de netspanning en de USB-poort van een computer. Gebruik bij een Sonoff NSPanel Pro 120P het netwerk, want een USB-verbinding kan de apps en instellingen van het paneel wissen.

[Installeer op macOS of Linux eerst `adb`](/nl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

Voer op Windows eerst deze opdrachten uit in PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Open daarna **Git Bash** vanuit het startmenu en voer daarin alle onderstaande opdrachten uit. Gebruik hiervoor geen PowerShell of opdrachtprompt. Het script in stap 3 werkt ook in Windows Subsystem for Linux (WSL).

Controleer of je paneel in de lijst staat:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Het script uitvoeren

Vervang `<KEY>` door je sleutel. Het script slaat een `.tar`-bestand op in de map van waaruit je het uitvoert, toont het volledige bestandspad en uploadt daarna het bestand:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Het bestand kan 500 MiB tot 2 GiB groot zijn. Stuur bij een trage verbinding een kleinere selectie van ongeveer 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Als de upload mislukt, [upload je het opgeslagen bestand opnieuw](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Het bestand controleren voordat je het uploadt

Rond eerst stap 2 af. Met deze opdracht sla je één `.tar`-bestand op je computer op en upload je niets:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Pak het bestand uit met je eigen bestandsnaam:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Lees de `.txt`-bestanden in `probe`. Daarin staan de gegevens die het script van je paneel heeft uitgelezen. De archieven in `probe` en `fs` bevatten de hardwarebeschrijving en systeembestanden van je paneel. [Upload daarna het opgeslagen bestand](#upload-a-saved-file).

Als je paneel al roottoegang heeft, kopieert [het script](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) ook de opstartpartities.

<a id="upload-a-saved-file"></a>

## Een opgeslagen bestand uploaden

Gebruik je eigen bestandsnaam en sleutel:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Hiermee start je de upload opnieuw zonder opnieuw gegevens van het paneel te kopiëren. Je kunt dezelfde sleutel gebruiken. Elke nieuwe poging telt als één uploadpoging.
