---
title: Skicka in en firmwaredump
description: Hämta en Android-firmwaredump över ADB utan att skriva till panelen och ladda upp den privat för att bidra till stöd för en ny väggpanel. Guiden beskriver vilka identifierare skriptet tar bort.
---

Om Panel Assistant ännu inte har fullt stöd för din Android-väggpanel kan du dela en firmwaredump som har hämtats utan att skriva till panelen. Då kan vi lägga till en maskinvaruprofil eller drivrutin utan tillgång till din fysiska panel. Det gäller även om panelens sensorer, reläer, knappar, lysdioder eller reglage för ljusstyrka ännu inte har kopplats till en profil.

Dumpskriptet har öppen källkod under Apache-2.0-licensen. Det läser bara från panelen, utelämnar personligt lagringsutrymme och enhetsunika partitioner och laddar bara upp när du uttryckligen anger en uppladdningsnyckel eller uppladdningsadress. Skriptet finns i det offentliga Android-repot och `https://panel-assistant.io/go/dump-firmware` leder direkt till skriptet på GitHub. Du kan läsa [tools/dump-android-firmware.sh på GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) innan du kör det. Du kan också köra skriptet lokalt först och själv granska `.tar`-arkivet.

## Integritet och insamlade uppgifter

Skriptet läser bara från panelen via ADB. Det skriver inte till panelen, installerar ingenting, ändrar inga inställningar och startar inte om enheten.

### Uppgifter som samlas in

- **Diagnostikuppgifter (`probe/`)** omfattar kärnan, SoC, sysfs, `/dev`, inmatning, ljud, lagringsstruktur, `pm list packages -s` (endast systempaket), `pm list features`, `cmd overlay list`, `getprop` med identifierare borttagna, `/proc/cmdline` och `/proc/cpuinfo`, filtrerat `/sys/firmware/devicetree/base` samt råa `dumpsys`-utdata för `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` och `webviewupdate`. Råa `dumpsys`-utdata (särskilt `dumpsys input` och `dumpsys display`) återspeglar systemets aktuella tillstånd och kan innehålla paketnamn eller fönsternamn för den app som är i fokus.
- **Firmwareträd och partitioner (`fs/`, `raw_partitions/`)** läses från en strikt avgränsad lista över tillåtna systemträd (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`). Träden innehåller HAL-bibliotek, ramverksfiler och centrala system-APK:er. När root-åtkomst redan finns (`uid=0` eller `su`) hämtar skriptet också en strikt avgränsad lista över partitioner i startkedjan (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` och deras `_a`-varianter samt `resource` och `logo`. Den råa `super`-partitionen hämtas endast om du uttryckligen anger `--include-super`). Utan root begränsar sig skriptet till vad ett vanligt ADB-`shell` (`uid=2000`) kan läsa. Det anropar aldrig `adb root`.

### Lagring som utelämnas och identifierare som tas bort

- **Utelämnad lagring och utelämnade partitioner.** Insamlingen läser bara de tillåtna systemträden och partitionerna i startkedjan ovan (plus `super` med `--include-super`). Den läser därför inte `/data`, `/sdcard`, `/storage`, `/cache`, användarapparnas APK:er och appdata, konton, wifi-lösenord, inloggningsuppgifter för Home Assistant eller tillverkarens enhetsunika partitioner, DRM-partitioner eller kalibreringspartitioner (till exempel `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` och `metadata`) från lagringen. Som nämnts under diagnostikuppgifter kan aktuella `dumpsys`-utdata ändå innehålla namn på appar eller fönster som är i fokus.
- **Identifierare som tas bort.** Innan skriptet packar arkivet ersätter det serienummer (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), MAC-adresser och IP-, gateway- och DNS-adresser med platshållare i `getprop` och `/proc/cmdline`. Värdet för `Serial` i `/proc/cpuinfo` ersätts med `<REDACTED>`. Själva raden finns kvar. Vid insamling från enhetsträdet utelämnas filer vars namn matchar `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` eller `*ethaddr*`/`*ETHADDR*`.
- **Privat mottagning och arkivering.** Uppladdade arkiv hamnar tillfälligt i ett privat lagringsutrymme som bara Panel Assistant-utvecklaren har åtkomst till. De raderas automatiskt från den tillfälliga lagringen efter 60 dagar och kan sparas privat i projektets firmwarearkiv för att underhålla stödet för din panel.
- **Ingen uppladdning som standard.** Utan `--upload-key` eller `--upload-url` skriver skriptet bara en lokal `.tar`-fil på din dator.

## 1. Skaffa en insändningsnyckel

För att ladda upp direkt utan filstorleksgränser från fildelningstjänster kan du skicka ett direktmeddelande till Panel Assistant-utvecklaren på [Discord](https://panel-assistant.io/go/discord) och ange panelens märke och modell. Du får en tillfällig insändningsnyckel (till exempel `PA-XXXX-XXXX`).

- Varje nyckel gäller i **7 dagar** och ger upp till **5 uppladdningsförsök**, så att du kan försöka igen med samma nyckel om anslutningen bryts.
- Skriptet skapar det lokala `.tar`-arkivet och beräknar dess hash innan det begär en uppladdningsadress. En misslyckad ADB-anslutning förbrukar därför inget försök.

## 2. Anslut panelen via ADB

Kontrollera att ADB-felsökning är aktiverad på panelen och att `adb devices` visar den (via USB eller ADB över nätverket). Se [Förbered panelen](/sv/install/prepare-a-panel/) om du inte har aktiverat felsökning tidigare.

## 3. Kör dumpskriptet

### Linux, macOS och Windows (Git Bash)

Kör kommandot på raden nedan och ersätt `<KEY>` med nyckeln du fick på Discord.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Långsam anslutning (`--lite`)

En fullständig firmwaredump kan vara mellan 500 MiB och 2 GiB beroende på panelen. Vid långsam anslutning kan du ange `--lite` för att hämta ett mindre urval på cirka 100–250 MiB (maskinvarudiagnostik, egenskaper, `etc/`, `framework/`, HAL:ar, WebView och centrala system-APK:er).

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Granska arkivet lokalt före uppladdning

Om du vill granska arkivet på din dator innan du laddar upp något kan du köra skriptet utan uppladdningsflagga och med `--split-mb 0`. Då skriver skriptet en enda `.tar`-fil utan att dela stora arkiv i flera filer.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Det yttre `.tar`-arkivet innehåller `probe/*.txt` och kapslade arkiv (`probe/devicetree.tar.gz` och `fs/*.tar.gz` eller `fs/*.tar.zst`). Därför visar `tar -tf` på det yttre arkivet bara sökvägarna på den översta nivån. Packa upp det i en tom katalog för att läsa `probe/*.txt` (inklusive `dumpsys_*.txt`) och lista innehållet i de kapslade arkiven före uppladdning.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

När du har granskat innehållet kan du ladda upp exakt den `.tar`-filen utan att hämta en ny dump eller använda `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Om en överföring misslyckades startar samma `--retry-upload`-kommando om uppladdningen från ditt befintliga lokala arkiv utan att hämta en ny dump. Varje nytt uppladdningsförsök förbrukar ett av nyckelns 5 försök.

## Konfiguration i Windows (Git Bash)

Kör inte kommandot `curl ... | bash` direkt i Windows PowerShell eller Kommandotolken (`cmd.exe`). Windows PowerShell använder `curl` som alias för `Invoke-WebRequest` och tillhandahåller inte `bash`.

1. Installera **Git for Windows** (som innehåller Git Bash och `curl`) och **Android Platform-Tools** (`adb`) från ett PowerShell- eller Terminal-fönster.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Öppna **Git Bash** från Start-menyn (i stället för PowerShell eller `cmd.exe`).
3. Kontrollera att `adb devices` visar panelen. Kör sedan kommandot för Linux, macOS och Git Bash ovan.

Windows Subsystem for Linux (WSL) fungerar också. Skriptet använder automatiskt Windows-versionen `adb.exe` om `adb` inte är installerat i WSL.
