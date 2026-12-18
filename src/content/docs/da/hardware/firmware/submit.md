---
title: Indsend et firmwaredump
description: Indsaml et skrivebeskyttet Android-firmwaredump over ADB, og upload det privat for at hjælpe med at understøtte et nyt vægpanel. Guiden beskriver, hvilke identifikatorer scriptet fjerner.
---

Hvis Panel Assistant endnu ikke understøtter dit Android-vægpanel fuldt ud, kan du dele et skrivebeskyttet firmwaredump. Det gør det muligt at tilføje en hardwareprofil eller driver uden at have adgang til dit fysiske panel. Det gælder også, hvis sensorer, relæer, knapper, lysdioder eller lysstyring på panelet endnu ikke er knyttet til en profil.

Dumpscriptet er udgivet som åben kildekode under Apache-2.0-licensen. Det læser kun fra panelet, udelader personligt lager og enhedsspecifikke partitioner og uploader kun, hvis du udtrykkeligt angiver en uploadnøgle eller -adresse. Scriptet ligger i det offentlige Android-repository, og `https://panel-assistant.io/go/dump-firmware` viderestiller direkte til scriptet på GitHub. Du kan gennemgå [tools/dump-android-firmware.sh på GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) inden kørsel. Du kan også køre det lokalt først og selv undersøge `.tar`-arkivet.

## Privatliv og indsamlede data

Scriptet læser kun fra panelet over ADB. Det skriver ikke til panelet, installerer ikke noget, ændrer ingen indstillinger og genstarter ikke enheden.

### Indsamlede data

- **Diagnostiske oplysninger (`probe/`)** omfatter kerne, SoC, sysfs, `/dev`, input, lyd, lagerstruktur, `pm list packages -s` (kun systempakker), `pm list features`, `cmd overlay list`, `getprop` med identifikatorer fjernet, `/proc/cmdline` og `/proc/cpuinfo`, filtreret `/sys/firmware/devicetree/base` og råt `dumpsys`-output for `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` og `webviewupdate`. Råt `dumpsys`-output (særligt `dumpsys input` og `dumpsys display`) afspejler systemets aktuelle tilstand og kan indeholde pakkenavnet eller vinduesnavnet for den app, der er i fokus.
- **Firmwaretræer og partitioner (`fs/`, `raw_partitions/`)** læses fra en streng liste over tilladte systemtræer (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`). Det omfatter HAL-biblioteker, frameworkfiler og centrale system-APK'er. Når root-adgang allerede er tilgængelig (`uid=0` eller `su`), indsamler scriptet også et fast afgrænset sæt partitioner i opstartskæden (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` og deres `_a`-varianter samt `resource` og `logo`. Den rå `super`-partition medtages kun, hvis du udtrykkeligt angiver `--include-super`). Uden root begrænser scriptet sig til det, den normale ADB-`shell` (`uid=2000`) kan læse. Det kalder aldrig `adb root`.

### Udeladt lager og fjernede identifikatorer

- **Udeladt lager og udeladte partitioner.** Firmwareindsamlingen læser kun de tilladte systemtræer og opstartspartitioner ovenfor (samt `super` med `--include-super`). Den læser derfor ikke `/data`, `/sdcard`, `/storage`, `/cache`, brugerapps' APK'er og appdata, konti, wi-fi-adgangskoder, Home Assistant-loginoplysninger eller producentens enhedsspecifikke partitioner, DRM-partitioner eller kalibreringspartitioner (f.eks. `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` og `metadata`) fra lageret. Som nævnt under diagnostiske oplysninger kan aktuelt `dumpsys`-output stadig nævne navne på apps eller vinduer, der er i fokus.
- **Fjernede identifikatorer.** Scriptet erstatter serienumre (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), MAC-adresser og IP-, gateway- og DNS-adresser med pladsholdere i `getprop` og `/proc/cmdline`, før det pakker arkivet. Værdien af `Serial` i `/proc/cpuinfo` erstattes med `<REDACTED>`. Selve linjen bevares. Udtræk fra enhedstræet udelader filer, hvis navn matcher `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` eller `*ethaddr*`/`*ETHADDR*`.
- **Privat modtagelse og arkivering.** Uploadede arkiver lagres midlertidigt på et privat lager, som kun Panel Assistant-udvikleren har adgang til. De slettes automatisk fra det midlertidige lager efter 60 dage og kan opbevares privat i projektets firmwarearkiv for at vedligeholde understøttelsen af dit panel.
- **Ingen upload som standard.** Uden `--upload-key` eller `--upload-url` skriver scriptet kun en lokal `.tar`-fil på din computer.

## 1. Få en indsendelsesnøgle

Hvis du vil uploade direkte uden filstørrelsesgrænser fra fildelingstjenester, skal du sende en privat besked til Panel Assistant-udvikleren på [Discord](https://panel-assistant.io/go/discord) med panelets mærke og model. Du får en midlertidig indsendelsesnøgle (f.eks. `PA-XXXX-XXXX`).

- Hver nøgle gælder i **7 dage** og giver op til **5 uploadforsøg**, så du kan prøve igen med samme nøgle, hvis forbindelsen afbrydes.
- Scriptet opretter det lokale `.tar`-arkiv og beregner dets hash, før det anmoder om en uploadadresse. Hvis ADB-forbindelsen fejler, bruger det derfor ikke et forsøg.

## 2. Tilslut panelet over ADB

Sørg for, at ADB-fejlfinding er slået til på panelet, og at `adb devices` viser det (via USB eller netværks-ADB). Se [Klargør panelet](/da/install/prepare-a-panel/), hvis du ikke har slået fejlfinding til før.

## 3. Kør dumpscriptet

### Linux, macOS og Windows (Git Bash)

Kør kommandoen nedenfor, og erstat `<KEY>` med den nøgle, du fik på Discord.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Langsomme forbindelser (`--lite`)

Et fuldt firmwaredump kan fylde 500 MiB til 2 GiB, afhængigt af panelet. På en langsom forbindelse kan du angive `--lite` for at indsamle et mindre udsnit på ca. 100–250 MiB (hardwarediagnostik, egenskaber, `etc/`, `framework/`, HAL'er, WebView og centrale system-APK'er).

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Undersøg arkivet lokalt inden upload

Hvis du vil gennemgå arkivet på din egen computer, før du uploader noget, skal du køre scriptet uden uploadflag og med `--split-mb 0`. Så skriver det én `.tar`-fil frem for at opdele store arkiver.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Det ydre `.tar`-arkiv indeholder `probe/*.txt` og indlejrede arkiver (`probe/devicetree.tar.gz` og `fs/*.tar.gz` eller `fs/*.tar.zst`). Derfor viser `tar -tf` på det ydre arkiv kun stierne på øverste niveau. Pak det ud i en tom mappe for at læse `probe/*.txt` (herunder `dumpsys_*.txt`) og se indholdet af de indlejrede arkiver, før du uploader.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Når du har gennemgået indholdet, kan du uploade præcis den `.tar`-fil uden at dumpe panelet igen eller bruge `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Hvis en tidligere overførsel mislykkedes, starter den samme `--retry-upload`-kommando uploaden forfra fra dit eksisterende lokale arkiv uden at dumpe panelet igen. Hvert nyt forsøg bruger ét af nøglens 5 forsøg.

## Opsætning på Windows (Git Bash)

Kør ikke kommandoen `curl ... | bash` direkte i Windows PowerShell eller Kommandoprompt (`cmd.exe`). Windows PowerShell bruger `curl` som alias for `Invoke-WebRequest` og har ikke `bash`.

1. Installer **Git for Windows** (som indeholder Git Bash og `curl`) og **Android Platform-Tools** (`adb`) fra et PowerShell- eller Terminal-vindue.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Åbn **Git Bash** fra menuen Start (i stedet for PowerShell eller `cmd.exe`).
3. Kontrollér, at `adb devices` viser panelet, og kør dernæst kommandoen for Linux, macOS og Git Bash ovenfor.

Windows Subsystem for Linux (WSL) virker også. Scriptet bruger automatisk Windows-programmet `adb.exe`, hvis `adb` ikke er installeret i WSL.
