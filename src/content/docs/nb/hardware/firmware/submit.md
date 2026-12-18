---
title: Send inn en fastvaredump
description: Hent en Android-fastvaredump over ADB uten å skrive til panelet, og last den opp privat for å bidra til støtte for et nytt veggpanel. Veiledningen beskriver hvilke identifikatorer skriptet fjerner.
---

Hvis Panel Assistant ennå ikke støtter Android-veggpanelet ditt fullt ut, kan du dele en fastvaredump som er laget uten å skrive til panelet. Da kan vi legge til en maskinvareprofil eller driver uten tilgang til selve panelet. Dette gjelder også hvis sensorer, releer, knapper, lysdioder eller lysstyrkekontroller på panelet ennå ikke er knyttet til en profil.

Dumpeskriptet har åpen kildekode med Apache-2.0-lisens. Det leser bare fra panelet, utelater personlig lagring og enhetsunike partisjoner og laster bare opp når du uttrykkelig oppgir en opplastingsnøkkel eller -adresse. Skriptet ligger i det offentlige Android-repositoriet, og `https://panel-assistant.io/go/dump-firmware` videresender direkte til skriptet på GitHub. Du kan lese [tools/dump-android-firmware.sh på GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) før du kjører det. Du kan også kjøre det lokalt først og undersøke `.tar`-arkivet selv.

## Personvern og data som samles inn

Skriptet leser bare fra panelet over ADB. Det skriver ikke til panelet, installerer ingenting, endrer ingen innstillinger og starter ikke enheten på nytt.

### Data som samles inn

- **Diagnostiske data (`probe/`)** omfatter kjernen, SoC, sysfs, `/dev`, inndata, lyd, lagringsstruktur, `pm list packages -s` (bare systempakker), `pm list features`, `cmd overlay list`, `getprop` med identifikatorer fjernet, `/proc/cmdline` og `/proc/cpuinfo`, filtrert `/sys/firmware/devicetree/base` og rå `dumpsys`-utdata for `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` og `webviewupdate`. Rå `dumpsys`-utdata (særlig `dumpsys input` og `dumpsys display`) gjenspeiler systemets tilstand akkurat nå og kan inneholde pakkenavn eller vindusnavn for appen som er i fokus.
- **Fastvaretrær og partisjoner (`fs/`, `raw_partitions/`)** leses fra en strengt avgrenset liste med systemtrær (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`). Dette omfatter HAL-biblioteker, rammeverksfiler og sentrale system-APK-er. Når root-tilgang allerede er tilgjengelig (`uid=0` eller `su`), henter skriptet også et avgrenset sett med partisjoner i oppstartskjeden (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` og de tilhørende `_a`-variantene, i tillegg til `resource` og `logo`. Den rå `super`-partisjonen hentes bare når du uttrykkelig angir `--include-super`). Uten root begrenser skriptet seg til det en vanlig ADB-`shell` (`uid=2000`) kan lese. Det kaller aldri `adb root`.

### Lagring som utelates og identifikatorer som fjernes

- **Utelatt lagring og utelatte partisjoner.** Fastvareinnsamlingen leser bare de tillatte systemtrærne og oppstartspartisjonene ovenfor (samt `super` med `--include-super`). Den leser derfor ikke `/data`, `/sdcard`, `/storage`, `/cache`, brukerappenes APK-er og appdata, kontoer, Wi-Fi-passord, påloggingsopplysninger for Home Assistant eller leverandørens enhetsunike partisjoner, DRM-partisjoner eller kalibreringspartisjoner (som `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` og `metadata`) fra lagring. Som nevnt under diagnostiske data kan `dumpsys`-utdata fra det kjørende systemet fortsatt nevne navn på apper eller vinduer som er i fokus.
- **Identifikatorer som fjernes.** Før skriptet pakker arkivet, erstatter det serienumre (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), MAC-adresser og IP-, gateway- og DNS-adresser med plassholdere i `getprop` og `/proc/cmdline`. Verdien til `Serial` i `/proc/cpuinfo` erstattes med `<REDACTED>`. Selve linjen beholdes. Ved innsamling fra enhetstreet utelater skriptet filer med navn som samsvarer med `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` eller `*ethaddr*`/`*ETHADDR*`.
- **Privat mottak og arkivering.** Opplastede arkiver legges i et privat, midlertidig lager som bare Panel Assistant-utvikleren har tilgang til. De slettes automatisk fra det midlertidige lageret etter 60 dager og kan beholdes privat i prosjektets fastvarearkiv for å vedlikeholde støtten for panelet ditt.
- **Ingen opplasting som standard.** Uten `--upload-key` eller `--upload-url` skriver skriptet bare en lokal `.tar`-fil på datamaskinen din.

## 1. Få en innsendingsnøkkel

For å laste opp direkte uten størrelsesgrenser fra fildelingstjenester kan du sende en direktemelding til Panel Assistant-utvikleren på [Discord](https://panel-assistant.io/go/discord) med panelets merke og modell. Du får en midlertidig innsendingsnøkkel (for eksempel `PA-XXXX-XXXX`).

- Hver nøkkel er gyldig i **7 dager** og gir inntil **5 opplastingsforsøk**, slik at du kan prøve igjen med samme nøkkel hvis forbindelsen brytes.
- Skriptet oppretter det lokale `.tar`-arkivet og beregner en hash før det ber om en opplastingsadresse. Hvis ADB-tilkoblingen mislykkes, bruker den derfor ikke opp et forsøk.

## 2. Koble til panelet over ADB

Kontroller at ADB-feilsøking er aktivert på panelet, og at `adb devices` viser det (over USB eller nettverks-ADB). Se [Klargjør panelet](/nb/install/prepare-a-panel/) hvis du ikke har aktivert feilsøking før.

## 3. Kjør dumpeskriptet

### Linux, macOS og Windows (Git Bash)

Kjør kommandoen nedenfor, og erstatt `<KEY>` med nøkkelen du fikk på Discord.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Treg forbindelse (`--lite`)

En full fastvaredump kan være fra 500 MiB til 2 GiB, avhengig av panelet. Med en treg forbindelse kan du angi `--lite` for å hente et mindre utvalg på omtrent 100–250 MiB (maskinvarediagnostikk, egenskaper, `etc/`, `framework/`, HAL-er, WebView og sentrale system-APK-er).

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Undersøk arkivet lokalt før opplasting

For å gjennomgå arkivet på din egen datamaskin før du laster opp noe, kan du kjøre skriptet uten opplastingsflagg og med `--split-mb 0`. Da skriver skriptet én `.tar`-fil uten å dele opp store arkiver.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Det ytre `.tar`-arkivet inneholder `probe/*.txt` og underarkiver (`probe/devicetree.tar.gz` og `fs/*.tar.gz` eller `fs/*.tar.zst`). Derfor viser `tar -tf` på det ytre arkivet bare filstiene på øverste nivå. Pakk det ut i en tom mappe for å lese `probe/*.txt` (inkludert `dumpsys_*.txt`) og liste innholdet i underarkivene før opplasting.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Når du har gjennomgått innholdet, kan du laste opp akkurat den `.tar`-filen uten å hente en ny dump eller bruke `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Hvis en tidligere overføring mislyktes, starter samme `--retry-upload`-kommando opplastingen på nytt fra det lokale arkivet uten å hente en ny dump. Hvert nytt forsøk bruker ett av nøkkelens 5 forsøk.

## Oppsett i Windows (Git Bash)

Ikke kjør kommandoen `curl ... | bash` direkte i Windows PowerShell eller ledeteksten (`cmd.exe`). Windows PowerShell bruker `curl` som alias for `Invoke-WebRequest` og har ikke `bash`.

1. Installer **Git for Windows** (som inkluderer Git Bash og `curl`) og **Android Platform-Tools** (`adb`) fra et PowerShell- eller Terminal-vindu.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Åpne **Git Bash** fra Start-menyen (i stedet for PowerShell eller `cmd.exe`).
3. Kontroller at `adb devices` viser panelet ditt, og kjør deretter kommandoen for Linux, macOS og Git Bash ovenfor.

Windows Subsystem for Linux (WSL) fungerer også. Skriptet bruker automatisk Windows-versjonen `adb.exe` hvis `adb` ikke er installert i WSL.
