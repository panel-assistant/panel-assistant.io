---
title: Skicka in en firmwaredump
description: Hämta en Android-firmwaredump över ADB utan att skriva till panelen och ladda upp den privat för att bidra till stöd för en ny väggpanel.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Skicka oss en firmwaredump från din Android-panel om Panel Assistant inte har stöd för panelen. Gör det också om panelens sensorer, reläer, knappar, lysdioder eller reglage för ljusstyrka saknas.

Skriptet läser bara från panelen och ändrar ingenting på den. Det hoppar över dina personliga filer, lösenord och konton och tar bort de serienummer och nätverksadresser som det känner igen. Det kan missa vissa nummer och adresser, och rapporterna kan innehålla namnet på appen som är öppen på panelen.

För säkerhets skull kan du [granska filen först](#check-the-file-before-you-upload).

Bara Panel Assistant-utvecklaren kan öppna filen du laddar upp. Filen raderas automatiskt från lagringsutrymmet för uppladdningar efter 60 dagar, men utvecklaren kan behålla en privat kopia.

<a id="1-get-a-submission-key"></a>

## 1. Skaffa en insändningsnyckel

Skicka ett direktmeddelande till Panel Assistant-utvecklaren på [Discord](https://panel-assistant.io/go/discord) och ange panelens märke och modell. Som standard gäller nyckeln du får i **7 dagar** och ger dig **5 uppladdningsförsök**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Anslut panelen via ADB

[Aktivera ADB-felsökning](/sv/install/prepare-a-panel/) och [anslut sedan via USB eller nätverket](/sv/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Slå av panelens säkring i elcentralen innan du öppnar panelen eller ansluter en USB-kabel.** Anslut aldrig panelen till elnätet och datorns USB-port samtidigt. Använd nätverket för Sonoff NSPanel Pro 120P eftersom en USB-anslutning kan radera panelens appar och inställningar.

På macOS eller Linux ska du först [installera `adb`](/sv/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

På Windows kör du först följande kommandon i PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Öppna sedan **Git Bash** från Start-menyn och kör alla kommandon nedan där, inte i PowerShell eller Kommandotolken. Skriptet i steg 3 fungerar också i Windows Subsystem for Linux (WSL).

Kontrollera att panelen finns med i listan:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Kör skriptet

Ersätt `<KEY>` med din nyckel. Skriptet sparar en `.tar`-fil i mappen du kör det från, skriver ut filens fullständiga sökväg och laddar sedan upp filen:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Filen kan vara mellan 500 MiB och 2 GiB. Om du har en långsam anslutning kan du skicka ett mindre urval på cirka 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Om uppladdningen misslyckas kan du [ladda upp den sparade filen igen](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Granska filen innan du laddar upp den

Slutför steg 2 först. Följande kommando sparar en enda `.tar`-fil på datorn utan att ladda upp något:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Packa upp filen med ditt eget filnamn:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Läs `.txt`-filerna i `probe`. De innehåller uppgifterna som skriptet har läst från panelen. Arkiven i `probe` och `fs` innehåller panelens maskinvarubeskrivning och systemfiler. [Ladda sedan upp den sparade filen](#upload-a-saved-file).

Om panelen redan har root-åtkomst kopierar [skriptet](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) även startpartitionerna.

<a id="upload-a-saved-file"></a>

## Ladda upp en sparad fil

Använd ditt eget filnamn och din egen nyckel:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Det här startar om uppladdningen utan att kopiera något från panelen igen. Du kan använda samma nyckel. Varje nytt försök förbrukar ett uppladdningsförsök.
