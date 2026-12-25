---
title: Send inn en fastvaredump
description: Hent en Android-fastvaredump over ADB uten å skrive til panelet, og last den opp privat for å bidra til støtte for et nytt veggpanel.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Send oss fastvaren til Android-panelet ditt hvis Panel Assistant ikke støtter panelet. Gjør det samme hvis det mangler støtte for sensorer, releer, knapper, lysdioder eller justering av lysstyrken.

Skriptet leser bare fra panelet og endrer ingenting på det. Det hopper over personlige filer, passord og kontoer og fjerner serienumre og nettverksadresser det gjenkjenner. Det kan overse enkelte numre og adresser, og rapportene kan inneholde navnet på appen som er åpen på panelet.

For sikkerhets skyld kan du [sjekke filen først](#check-the-file-before-you-upload).

Bare Panel Assistant-utvikleren kan åpne filen du laster opp. Filen slettes automatisk fra opplastingslageret etter 60 dager, men utvikleren kan beholde en privat kopi.

<a id="1-get-a-submission-key"></a>

## 1. Få en innsendingsnøkkel

Send en direktemelding til Panel Assistant-utvikleren på [Discord](https://panel-assistant.io/go/discord) med panelets merke og modell. Som standard er nøkkelen du får, gyldig i **7 dager** og gir **5 opplastingsforsøk**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Koble til panelet over ADB

[Slå på ADB-feilsøking](/nb/install/prepare-a-panel/), og [koble deretter til via USB eller nettverket](/nb/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Slå av sikringen til panelet før du åpner det eller kobler til en USB-kabel.** Koble aldri panelet til strømnettet og datamaskinens USB-port samtidig. På en Sonoff NSPanel Pro 120P må du bruke nettverket fordi USB kan slette apper og innstillinger på panelet.

På macOS eller Linux må du først [installere `adb`](/nb/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

På Windows kjører du først disse kommandoene i PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Åpne deretter **Git Bash** fra Start-menyen og bruk det til alle kommandoene nedenfor. Ikke bruk PowerShell eller ledeteksten. Skriptet i trinn 3 fungerer også i Windows Subsystem for Linux (WSL).

Kontroller at panelet står på listen:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Kjør skriptet

Erstatt `<KEY>` med nøkkelen din. Skriptet lagrer en `.tar`-fil i mappen du kjører det fra, viser hele filstien og laster deretter opp filen:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Filen kan være fra 500 MiB til 2 GiB. Har du en treg forbindelse, kan du sende et mindre utvalg på omtrent 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Hvis opplastingen mislykkes, kan du [laste opp den lagrede filen på nytt](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Sjekk filen før du laster den opp

Fullfør trinn 2 først. Denne kommandoen lagrer én `.tar`-fil på datamaskinen din uten å laste opp noe:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Pakk ut filen med ditt eget filnavn:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Les `.txt`-filene i `probe`. De inneholder opplysningene som skriptet har lest fra panelet. Arkivene i `probe` og `fs` inneholder panelets maskinvarebeskrivelse og systemfiler. Deretter kan du [laste opp den lagrede filen](#upload-a-saved-file).

Hvis panelet allerede har root-tilgang, kopierer [skriptet](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) også oppstartspartisjonene.

<a id="upload-a-saved-file"></a>

## Last opp en lagret fil

Bruk ditt eget filnavn og din egen nøkkel:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Dette starter opplastingen på nytt uten å kopiere fra panelet igjen. Du kan bruke samme nøkkel, og hver gang du prøver på nytt, bruker du ett opplastingsforsøk.
