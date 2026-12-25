---
title: Få i gang et panel som har låst seg
description: Slik gjenoppretter du et Android-veggpanel som har låst seg. Start med elsikkerhet og tiltak som bevarer dataene dine.
sidebar:
  label: Få i gang et panel som har låst seg
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Svart skjerm, en startskjerm som har låst seg eller en oppdatering som har stoppet opp? Les sikkerhetsrådene nedenfor først.

Koble til et USB-tastatur og prøv [alternativ A](#option-a-plug-in-a-usb-keyboard). Hvis det ikke virker, bruker du [alternativ B](#option-b-recover-over-adb) med en datamaskin.

<a id="safety-and-cables-first"></a>

## Sjekk strøm og kabler først

:::danger
**Slå av sikringen til kursen** og ta panelet ut av veggboksen. Gjør dette før du åpner et deksel på baksiden eller kobler til en USB-kabel fra en datamaskin. Koble aldri til nettstrøm og USB fra datamaskinen samtidig hvis USB-porten sitter bak bakplaten som er koblet til strømnettet.
:::

- **Bruk en USB-kabel som støtter dataoverføring.** Datamaskinen finner ikke panelet med en kabel som bare kan lade.
- **Bruk panelets OTG-port når du kobler til en datamaskin.** Det er ofte en USB-C-port eller en innfelt mikro-USB-port.

<a id="stage-1-rescue-without-wiping"></a>

## Trinn 1 – Få i gang panelet uten å slette data

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Alternativ A – Koble til et USB-tastatur

Koble et vanlig USB-tastatur til panelets USB- eller OTG-port. Bruk en adapter om nødvendig.

- **`Win + I`**: Åpne innstillingene i Android (Android 14 og nyere).
- **`Win + N`**: På eldre paneler åpner du varslingspanelet og klikker på tannhjulet for å åpne innstillingene.
- **`Alt + Tab`**: Bytt fra en app som har låst seg, til en annen app.
- **`Win + Backspace`** og **`Win + Enter`**: Tilbake og Hjem.
- **Pil opp og pil ned** og **Enter**: Naviger i menyene i Androids gjenopprettingsmodus.

<a id="option-b-recover-over-adb"></a>

### Alternativ B – Gjenopprett via ADB

ADB sender kommandoer fra en datamaskin til panelet. Installer Android Platform Tools (`adb`) på datamaskinen:

- **Windows**: Last ned [ZIP-filen med Platform Tools](https://developer.android.com/tools/releases/platform-tools). Pakk den ut i `C:\platform-tools`, og åpne **PowerShell** i den mappen.
- **macOS**: Kjør `brew install --cask android-platform-tools` i Terminal.
- **Linux (Debian/Ubuntu)**: Kjør `sudo apt install adb fastboot`.

Hvis **Hold ADB avslått** er aktivert i panelets egne innstillinger, slår du av denne innstillingen. Den blokkerer ADB både over nettverket og via USB mens panelet er koblet til Home Assistant.

Kjør **én** av blokkene nedenfor som passer til datamaskinen og tilkoblingen din. Den angir `TARGET`, som brukes i senere kommandoer. Du finner panelets IP-adresse i enhetslisten på ruteren.

På disse panelene er ADB over nettverket allerede slått på ved oppstart:

- Smatek S9E med `1.0.2` og `1.1.0`
- Sunworld YC-SM55P med Android 14 `V0.02` (ADB via USB er også slått på)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro med utviklermodus aktivert

På alle andre paneler åpner du innstillingene med [alternativ A](#option-a-plug-in-a-usb-keyboard) og [slår på feilsøking](/nb/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS og Linux, nettverk:**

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

**Windows PowerShell, nettverk:**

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

Panelet skal stå oppført som `device`. Hvis det står `unauthorized`, trykker du på **Tillat** på panelets skjerm. Hvis listen er tom, sjekker du kabelen og OTG-porten igjen.

Kjør bare gruppen med kommandoer som passer til problemet ditt. Ingen av dem sletter appdata.

På Windows bruker du `.\adb.exe -s $TARGET` i stedet for `adb -s "$TARGET"` og `$VAR = "value"` i stedet for `VAR=value`.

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

## Fjern en defekt app eller en frittstående WebView-oppdatering

Avinstallering **sletter appens lokale innstillinger og data permanent**. Prøv `pm disable-user` ovenfor først. Avinstaller bare en defekt tredjepartsapp eller en frittstående WebView-oppdatering hvis du ikke trenger dataene.

For å fjerne selve Panel Assistant velger du i stedet **Fjern fra dette panelet** i Home Assistant. Les først [hva du bør sjekke før du fjerner det](/nb/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Trinn 2 – Produsentens gjenopprettingsmetoder

Bruk disse metodene bare når du ikke får kontakt med panelet i trinn 1. **Gjenoppretting til fabrikktilstand eller flashing av et komplett fastvarebilde sletter brukerdataene på panelet.**

På Sonoff, Smatek S9E og Tuya TPA10 kan det hende at ADB fortsatt svarer. I så fall kjører du `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Ellers finner du panelet ditt nedenfor.

Vent **3 til 5 minutter** på første Android-oppstart etter at fastvaren er gjenopprettet, uten å bryte strømmen. Hvis du avbryter oppstarten, kan Sonoff- og Smatek-kort havne i en gjenopprettingssløyfe igjen. Koble fra USB-kabelen til datamaskinen før du monterer panelet i veggboksen igjen.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P og Gen2 86

- **Hvis ADB ikke svarer:** **Bryt strømmen under oppstart 5 ganger** for å starte gjenoppretting til fabrikktilstand. **Dette sletter alt på panelet, inkludert Panel Assistant og innstillingene for Panel Assistant.** Panelet går tilbake til fastvaren på gjenopprettingspartisjonen, ofte den eldre versjonen det ble levert med.
  1. Hold kabinettet lukket og USB-kabelen frakoblet. Slå av strømmen mens oppstartslogoen vises, før Android er ferdig med å starte.
  2. Vent 5 sekunder og slå på strømmen igjen.
  3. Gjenta 5 ganger.
- **Gjenoppretting via USB (bare 86P eller 120P):** Koble fra nettstrømmen, koble til USB-OTG og følg [fastvaremerknadene for hvert panel](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Ikke bruk `rkdeveloptool` på noen av disse panelene.
- **Slett aldri** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` eller `misc`.
- **Flash aldri** radiofiler (`.gbl`) for Gen 1 MG21 på et Gen2 MG24-panel.

Les mer om [Sonoff-paneler](/nb/hardware/panels/sonoff/).

### Smatek S9E

- **Bare på `1.0.2`:** Hvis du slår av strømmen under oppstart 5 ganger, starter gjenopprettingen. **Denne funksjonen ble fjernet i `1.1.0`.**
- **Sjekk hvilken strømforsyning du har** før du kobler til USB-OTG: nettstrøm (`100–240 V`) eller PoE/DC (`S9PE-NZ`).
- **Hvis ADB ikke svarer:** Koble fra nettstrømmen og gjenopprett et komplett fabrikkbilde (`.img`) via USB-OTG med [`RKDevTool` på Windows](#setting-up-rockchip-tools-rockchip-panels-only). Be Smateks kundestøtte om fabrikkbildet for akkurat din modell.
- **På `1.1.0` må du ha minst 100 MB ledig på `/data`.** Med mindre ledig plass kan `storage_detection.sh` slette `/data` hvis oppstarten ikke er ferdig innen 180 sekunder.
- **Slett aldri** `vendor_storage`, `security`, `trust` eller `baseparameter`.

Les mer om [Smatek S9E](/nb/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T og SMT156

**Slett eller formater aldri `updatekey`-partisjonen.**

1. Sett opp [Rockchip-verktøyene](#setting-up-rockchip-tools-rockchip-panels-only).
2. Hvis ADB fortsatt svarer, klikker du på **Bytt** i `RKDevTool` eller kjører `adb -s "$TARGET" reboot loader`.
3. Hvis ikke, holder du inne den innfelte **oppgraderingsknappen i det lille hullet** med en binders eller et SIM-verktøy mens du kobler USB-OTG til datamaskinen. Slipp knappen når `RKDevTool` viser `Found One LOADER Device` eller `rkdeveloptool ld` viser `Loader`.
4. Flash leverandørens komplette fabrikkbilde (`.img`) for akkurat denne modellen med `RKDevTool` (`Upgrade Firmware`) på Windows.

Les mer om [Electron WF2489T](/nb/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Hvis ADB svarer, kan du [gjenopprette din egen sikkerhetskopi](/nb/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Hvis ikke, finnes det ingen kjent gjenopprettingsmetode.

### Sunworld / Portworld YC-SM55P

- **Hvis ADB ikke svarer:** Koble fra strømmen og åpne bakdekselet. Hold inne den interne `RECOVERY`-bryteren mens du gir panelet strøm via USB-OTG for å gå inn i Loader/Recovery. `MASKROM`-bryteren brukes til Rockchip-gjenoppretting på lavt nivå.
- **32-biters APK-er kan ikke installeres.** Dette er normalt fordi Android 14 `V0.02` bare støtter `arm64-v8a`.

Les mer om [Sunworld YC-SM55P](/nb/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Ikke trykk i det lille innfelte hullet.**
- **For Androids gjenopprettingsmodus:** Hold inne **den fysiske knappen nederst til høyre** mens panelet slås på fra **bakplaten på veggen**.
- **For Rockchip Loader-modus:** Ta panelet av bakplaten på veggen. Hold inne samme knapp mens du kobler til **kun USB-C-strøm**. Bruk deretter `RKDevTool` via USB-C OTG, eller [gjenopprett din egen sikkerhetskopi](/nb/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Slett aldri `vendor_storage`.** Bland aldri `boot`-, `dtbo`- og `vbmeta`-bilder fra ulike maskinvarerevisjoner.
- **Før du godtar en oppdatering fra produsenten**, sjekk [TPA10-siden](/nb/hardware/panels/tuya/tpa10/). Produsentoppdateringene `2.9.604` og `3.x` erstatter versjon `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display-familien

- **Hvis panelet er på nettverket:** Bruk Shellys tilbakestillingsfunksjon på selve panelet eller det lokale HTTP-kallet `POST /rpc/Shelly.FactoryReset`.
- **Hvis ADB svarer:** Deaktiver eller fjern den defekte appen og aktiver `cloud.shelly.stargate` på nytt.
- **På fastvare `2.8.6` og `2.8.7`:** En fabrikktilbakestilling nedgraderer **ikke** `/system/priv-app` til `2.8.5`. `Shelly.UninstallAllUpdates` er fjernet.
- Shelly publiserer ingen offisielle, komplette fabrikkbilder for gjenoppretting av Rockchip- eller MediaTek-enheter.
- **V2 / X2i:** Gjenopprettingen starter **ikke** hvis du bryter strømmen under oppstart fem ganger.
- **Kopier aldri** `security`- eller `trust`-partisjoner mellom enheter.

Les mer om [Shelly Wall Display-paneler](/nb/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Meta Portal-familien

**Ikke tilbakestill en fungerende Meta Portal til fabrikkinnstillingene** med mindre du har bekreftet at Metas påloggingsservere fortsatt aktiverer kontoen din. En tilbakestilling sletter oppsettet, og panelet blir stående fast på Metas skjerm for nettpålogging.

Start panelet på nytt, eller gjenopprett det med ADB via USB-C (`Settings → Debug → ADB enabled`). Oppstartslasteren er låst, så du kan ikke flashe et fastvarebilde.

Les mer om [Meta Portal](/nb/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View og Amazon Echo Show (LineageOS)

Gjelder bare enheter som allerede kjører LineageOS.

1. Hold inne **volum opp** (eller **volum ned**, avhengig av modellen) ved oppstart for å åpne LineageOS Recovery.
2. Velg **Bruk oppdatering → Bruk fra ADB**.
3. Kjør `adb -s "$TARGET" sideload lineage.zip`. Dette reparerer systemet uten å slette dataene dine.

Les mer om [Lenovo ThinkSmart View](/nb/hardware/panels/lenovo/thinksmart-view/) og [Amazon Echo Show](/nb/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Sett opp Rockchip-verktøyene (kun for Rockchip-paneler)

- **Windows**: Installer Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`) og **start Windows på nytt**. Åpne [`RKDevTool`](/nb/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) og se etter `Found One LOADER Device` eller `Found One MASKROM Device`.
- **Debian eller Ubuntu**: Kjør `sudo apt install rkdeveloptool`.
- **macOS**: Kompiler verktøyet som beskrevet i [Sett opp rkdeveloptool](/nb/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

På macOS og Linux viser `rkdeveloptool ld` enten `Loader` eller `Maskrom` når panelet er tilkoblet. Verktøyet kan ikke installere et komplett fabrikkbilde. Bruk `RKDevTool` på Windows til det.

Les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/) før du skriver til en eneste partisjon. Slett aldri `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` eller `updatekey`, og flash dem aldri med bilder fra et annet panel.

Hvis ingen av disse metodene virker, se [Bytt ut et defekt panel](/nb/manage/replace-a-panel/).
