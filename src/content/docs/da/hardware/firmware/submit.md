---
title: Indsend et firmwaredump
description: Indsaml et skrivebeskyttet Android-firmwaredump over ADB, og upload det privat for at hjælpe med at understøtte et nyt vægpanel.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Send os firmwaren fra dit Android-panel, hvis Panel Assistant ikke understøtter panelet. Gør det samme, hvis der mangler sensorer, relæer, knapper, lysdioder eller justering af lysstyrken.

Scriptet læser kun fra panelet og ændrer ikke noget på det. Det springer dine personlige filer, adgangskoder og konti over og fjerner de serienumre og netværksadresser, det genkender. Det kan overse nogle numre og adresser, og rapporterne kan indeholde navnet på den app, der er åben på panelet.

[Kontrollér filen først](#check-the-file-before-you-upload) for en sikkerheds skyld.

Kun Panel Assistant-udvikleren kan åbne den fil, du uploader. Filen slettes automatisk fra uploadlageret efter 60 dage, men udvikleren kan beholde en privat kopi.

<a id="1-get-a-submission-key"></a>

## 1. Få en indsendelsesnøgle

Send en privat besked til Panel Assistant-udvikleren på [Discord](https://panel-assistant.io/go/discord) med panelets mærke og model. Som standard gælder den nøgle, du får, i **7 dage** og giver **5 uploadforsøg**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Tilslut panelet over ADB

[Slå ADB-fejlfinding til](/da/install/prepare-a-panel/), og [opret derefter forbindelse via USB eller netværket](/da/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Slå strømmen til panelet fra på eltavlen, før du åbner panelet eller tilslutter et USB-kabel.** Tilslut aldrig panelet til både elnettet og computerens USB-port på samme tid. Brug netværket på en Sonoff NSPanel Pro 120P, da USB kan slette panelets apps og indstillinger.

På macOS eller Linux skal du først [installere `adb`](/da/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

På Windows skal du først køre følgende kommandoer i PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Åbn derefter **Git Bash** fra menuen Start, og brug det til alle kommandoer nedenfor. Brug ikke PowerShell eller Kommandoprompt. Scriptet i trin 3 virker også i Windows Subsystem for Linux (WSL).

Kontrollér, at panelet står på listen:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Kør scriptet

Erstat `<KEY>` med din nøgle. Kommandoen gemmer en `.tar`-fil i den mappe, du kører den fra, viser filens fulde sti og uploader derefter filen:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Filen kan fylde 500 MiB til 2 GiB. På en langsom forbindelse kan du sende et mindre udsnit på ca. 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Hvis uploaden mislykkes, kan du [uploade den gemte fil igen](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Kontrollér filen, før du uploader den

Gennemfør først trin 2. Denne kommando gemmer én `.tar`-fil på din computer og uploader ikke noget:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Pak filen ud med dit eget filnavn:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Læs `.txt`-filerne i `probe`. De indeholder de oplysninger, scriptet har læst fra panelet. Arkiverne i `probe` og `fs` indeholder panelets hardwarebeskrivelse og systemfiler. [Upload derefter den gemte fil](#upload-a-saved-file).

Hvis panelet allerede har root-adgang, kopierer [scriptet](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) også opstartspartitionerne.

<a id="upload-a-saved-file"></a>

## Upload en gemt fil

Brug dit eget filnavn og din egen nøgle:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Kommandoen starter uploaden forfra uden at kopiere fra panelet igen. Du kan bruge samme nøgle, og hver gang du prøver igen, bruger du ét uploadforsøg.
