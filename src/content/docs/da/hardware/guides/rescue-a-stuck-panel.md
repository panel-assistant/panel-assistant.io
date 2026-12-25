---
title: Få et fastlåst panel i gang igen
description: Sådan får du et fastlåst Android-vægpanel i gang igen. Start med elsikkerhed og løsninger, der bevarer dine data.
sidebar:
  label: Få et fastlåst panel i gang igen
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Er skærmen sort, er startskærmen frosset, eller er en opdatering gået i stå? Læs først sikkerhedsanvisningerne nedenfor.

Tilslut et USB-tastatur, og prøv [mulighed A](#option-a-plug-in-a-usb-keyboard). Hvis det ikke virker, så brug [mulighed B](#option-b-recover-over-adb) med en computer.

<a id="safety-and-cables-first"></a>

## Tjek sikkerhed og kabler først

:::danger
**Slå gruppen fra på eltavlen**, og tag panelet ud af vægdåsen. Gør det, før du åbner et dæksel på bagsiden eller tilslutter et USB-kabel fra en computer. Tilslut aldrig netspænding og USB fra en computer samtidig, hvis USB-porten sidder bag den bagplade, der er tilsluttet elnettet.
:::

- **Brug et USB-kabel, der kan overføre data.** Computeren kan ikke registrere panelet via et kabel, der kun kan oplade.
- **Brug OTG-porten til computeren.** Det er ofte en USB-C-port eller en forsænket micro-USB-port.

<a id="stage-1-rescue-without-wiping"></a>

## Trin 1 – Få panelet i gang uden at slette data

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Mulighed A – Tilslut et USB-tastatur

Sæt et almindeligt USB-tastatur i panelets USB- eller OTG-port. Brug om nødvendigt en adapter.

- **`Win + I`** åbner Androids indstillinger (Android 14 og nyere).
- **`Win + N`** åbner notifikationspanelet på ældre paneler. Klik derefter på tandhjulet for at åbne indstillingerne.
- **`Alt + Tab`** skifter væk fra en fastlåst app.
- **`Win + Backspace`** og **`Win + Enter`** svarer til henholdsvis Tilbage og Start.
- **Pil op og pil ned** og **Enter** bruges til at navigere i menuerne i Android Recovery.

<a id="option-b-recover-over-adb"></a>

### Mulighed B – Gendan via ADB

ADB sender kommandoer fra en computer til panelet. Installér Android Platform Tools (`adb`) på computeren.

- **Windows**: Hent [ZIP-filen med Platform Tools](https://developer.android.com/tools/releases/platform-tools). Pak den ud i `C:\platform-tools`, og åbn **PowerShell** i mappen.
- **macOS**: Kør `brew install --cask android-platform-tools` i Terminal.
- **Linux (Debian/Ubuntu)**: Kør `sudo apt install adb fastboot`.

Hvis **Hold ADB slået fra** er slået til i panelets egne indstillinger, skal du slå indstillingen fra. Den blokerer ADB via både netværket og USB, mens panelet er forbundet til Home Assistant.

Kør **én** af blokkene nedenfor, alt efter hvilken computer og forbindelse du bruger. Blokken angiver `TARGET`, som de efterfølgende kommandoer bruger. Du finder panelets IP-adresse på routerens enhedsliste.

På disse paneler er ADB via netværket allerede slået til ved opstart:

- Smatek S9E med `1.0.2` og `1.1.0`
- Sunworld YC-SM55P med Android 14 `V0.02` (ADB via USB er også slået til)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro med udviklertilstand slået til

På alle andre paneler skal du åbne indstillingerne med [mulighed A](#option-a-plug-in-a-usb-keyboard) og derefter [slå fejlretning til](/da/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS og Linux, netværk:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS og Linux, USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, netværk:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Panelet bør stå som `device`. Hvis der står `unauthorized`, skal du trykke på **Tillad** på panelets skærm. Hvis listen er tom, så tjek kablet og OTG-porten igen.

Kør kun den gruppe kommandoer, der passer til problemet. Ingen af dem sletter appdata.

På Windows skal du bruge `.\adb.exe -s $TARGET` i stedet for `adb -s "$TARGET"` og `$VAR = "value"` i stedet for `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Fjern en defekt app eller en separat WebView-opdatering

Afinstallation **sletter appens lokale indstillinger og data permanent**. Prøv først `pm disable-user` ovenfor. Afinstallér kun en defekt tredjepartsapp eller en separat WebView-opdatering, hvis du ikke har brug for dens data.

Hvis du vil fjerne selve Panel Assistant, skal du i stedet bruge **Fjern fra dette panel** i Home Assistant. Læs først, [hvad du skal tjekke, før du fjerner det](/da/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Trin 2 – Producentens gendannelsesmetoder

Brug kun disse metoder, hvis du ikke kan få adgang til panelet i trin 1. **Gendannelse til fabrikstilstand eller flashing af et komplet firmwareimage sletter panelets brugerdata.**

På en Sonoff, Smatek S9E eller Tuya TPA10 svarer ADB muligvis stadig. Kør i så fald `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Find ellers dit panel nedenfor.

Efter gendannelse af firmwaren skal du vente **3 til 5 minutter** på den første Android-opstart uden at afbryde strømmen. Afbryder du opstarten, kan Sonoff- og Smatek-printkort igen ende i en gendannelsessløjfe. Frakobl computerens USB-kabel, før du monterer panelet på vægdåsen igen.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P og Gen2 86

- **Hvis ADB ikke svarer:** Start en gendannelse til fabrikstilstand ved at **afbryde strømmen under opstart 5 gange**. **Det sletter alt på panelet, herunder Panel Assistant og dets indstillinger.** Panelet vender tilbage til firmwaren på gendannelsespartitionen, ofte den ældre version, det blev leveret med.
  1. Hold kabinettet lukket, og lad USB-kablet være frakoblet. Sluk for strømmen, mens opstartslogoet vises, inden Android er færdig med at starte.
  2. Vent 5 sekunder, og tænd igen.
  3. Gentag 5 gange.
- **Gendannelse via USB (kun 86P eller 120P):** Afbryd netspændingen, tilslut USB-OTG, og følg [firmwarebemærkningerne til de enkelte paneler](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Brug ikke `rkdeveloptool` på nogen af disse paneler.
- **Slet aldrig** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` eller `misc`.
- **Flash aldrig** Gen 1 MG21-radiofiler (`.gbl`) på et Gen2 MG24-panel.

Læs mere om [Sonoff-paneler](/da/hardware/panels/sonoff/).

### Smatek S9E

- **Kun på `1.0.2`:** Hvis du afbryder strømmen under opstart 5 gange, starter gendannelsen. **Denne mulighed er fjernet i `1.1.0`.**
- **Tjek strømforsyningstypen**, før du tilslutter USB-OTG: netspænding (`100–240 V`) eller PoE/DC (`S9PE-NZ`).
- **Hvis ADB ikke svarer:** Afbryd netspændingen, og gendan et komplet fabriksimage (`.img`) via USB-OTG med [`RKDevTool` på Windows](#setting-up-rockchip-tools-rockchip-panels-only). Bed Smateks support om et image til netop din model.
- **På `1.1.0` skal der være mindst 100 MB ledigt på `/data`.** Hvis der er mindre plads, kan `storage_detection.sh` slette `/data`, hvis opstarten ikke er færdig inden for 180 sekunder.
- **Slet aldrig** `vendor_storage`, `security`, `trust` eller `baseparameter`.

Læs mere om [Smatek S9E](/da/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T og SMT156

**Slet eller formatér aldrig partitionen `updatekey`.**

1. Installér [Rockchip-værktøjerne](#setting-up-rockchip-tools-rockchip-panels-only).
2. Hvis ADB stadig svarer, så klik på **Switch** i `RKDevTool`, eller kør `adb -s "$TARGET" reboot loader`.
3. Hvis ikke, så hold den forsænkede **opgraderingsknap i det lille hul** inde med en papirclips eller et SIM-værktøj, mens du tilslutter USB-OTG til computeren. Slip knappen, når `RKDevTool` viser `Found One LOADER Device`, eller `rkdeveloptool ld` viser `Loader`.
4. Flash leverandørens komplette fabriksimage (`.img`) til netop denne model med `RKDevTool` (`Upgrade Firmware`) på Windows.

Læs mere om [Electron WF2489T](/da/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Hvis ADB svarer, kan du [gendanne din egen sikkerhedskopi](/da/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Ellers er der ingen kendt gendannelsesmetode.

### Sunworld / Portworld YC-SM55P

- **Hvis ADB ikke svarer:** Afbryd strømmen, og åbn bagdækslet. Hold den interne kontakt `RECOVERY` inde, mens du forsyner panelet med strøm via USB-OTG, for at starte Loader/Recovery. Kontakten `MASKROM` bruges til gendannelse på lavt niveau med Rockchip.
- **32-bit APK-filer kan ikke installeres.** Det er normalt, fordi Android 14 `V0.02` kun understøtter `arm64-v8a`.

Læs mere om [Sunworld YC-SM55P](/da/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Tryk ikke i det lille forsænkede hul.**
- **Sådan starter du Android Recovery:** Hold **den fysiske knap nederst til højre** inde, mens du tænder for strømmen fra **bagpladen på væggen**.
- **Sådan starter du Rockchip Loader-tilstand:** Tag panelet af bagpladen på væggen. Hold den samme knap inde, mens du tilslutter **strøm udelukkende via USB-C**. Brug derefter `RKDevTool` via USB-C OTG, eller [gendan din egen sikkerhedskopi](/da/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Slet aldrig `vendor_storage`.** Bland aldrig `boot`-, `dtbo`- og `vbmeta`-images fra forskellige hardwarerevisioner.
- **Før du accepterer en opdatering fra producenten**, skal du tjekke [TPA10-siden](/da/hardware/panels/tuya/tpa10/). Producentens opdateringer `2.9.604` og `3.x` erstatter build `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display-familien

- **Hvis panelet er på netværket:** Brug Shellys nulstillingsfunktion på panelet eller en lokal HTTP-anmodning med `POST /rpc/Shelly.FactoryReset`.
- **Hvis ADB svarer:** Deaktivér eller fjern den defekte app, og aktivér `cloud.shelly.stargate` igen.
- **På firmware `2.8.6` og `2.8.7`:** En fabriksnulstilling nedgraderer **ikke** `/system/priv-app` til `2.8.5`. `Shelly.UninstallAllUpdates` er fjernet.
- Shelly udgiver ingen officielle, komplette fabriksimages til gendannelse af Rockchip- eller MediaTek-enheder.
- **V2 / X2i:** Gendannelsen starter **ikke**, hvis du afbryder strømmen under opstart fem gange.
- **Kopiér aldrig** partitionerne `security` eller `trust` mellem enheder.

Læs mere om [Shelly Wall Displays](/da/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Meta Portal-familien

**Fabriksnulstil ikke en fungerende Meta Portal**, medmindre du har kontrolleret, at Metas loginservere stadig aktiverer din konto. En nulstilling sletter klargøringen, så panelet sidder fast på Metas online-loginskærm.

Genstart panelet, eller gendan det via ADB over USB-C (`Settings → Debug → ADB enabled`). Bootloaderen er låst, så du kan ikke flashe et image.

Læs mere om [Meta Portal](/da/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View og Amazon Echo Show (LineageOS)

Gælder kun enheder, der allerede kører LineageOS.

1. Hold **lydstyrke op** (eller **lydstyrke ned**, afhængigt af modellen) inde ved opstart for at åbne LineageOS Recovery.
2. Vælg **Anvend opdatering → Anvend fra ADB**.
3. Kør `adb -s "$TARGET" sideload lineage.zip`. Det reparerer systemet uden at slette dine data.

Læs mere om [Lenovo ThinkSmart View](/da/hardware/panels/lenovo/thinksmart-view/) og [Amazon Echo Show](/da/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Installér Rockchip-værktøjerne (kun Rockchip-paneler)

- **Windows**: Installér Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), og **genstart Windows**. Åbn [`RKDevTool`](/da/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`), og se efter `Found One LOADER Device` eller `Found One MASKROM Device`.
- **Debian eller Ubuntu**: Kør `sudo apt install rkdeveloptool`.
- **macOS**: Kompilér værktøjet som beskrevet i [Installation af rkdeveloptool](/da/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

På macOS og Linux viser `rkdeveloptool ld` enten `Loader` eller `Maskrom`, når panelet er tilsluttet. Værktøjet kan ikke installere et komplet fabriksimage. Brug `RKDevTool` på Windows til det.

Læs [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/), før du skriver til en enkelt partition. Slet aldrig `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` eller `updatekey`, og flash dem aldrig med images fra et andet panel.

Hvis ingen af disse metoder virker, så se [Udskift et defekt panel](/da/manage/replace-a-panel/).
