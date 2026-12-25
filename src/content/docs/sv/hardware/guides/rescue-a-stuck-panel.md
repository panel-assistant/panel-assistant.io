---
title: Få igång en panel som har fastnat
description: Så får du igång en Android-väggpanel som har fastnat. Börja med elsäkerhet och åtgärder som bevarar dina data.
sidebar:
  label: Få igång en panel som har fastnat
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Är skärmen svart, har startskärmen låst sig eller har en uppdatering stannat? Läs först säkerhetsanvisningarna nedan.

Anslut ett USB-tangentbord och prova [alternativ A](#option-a-plug-in-a-usb-keyboard). Om det inte fungerar, använd [alternativ B](#option-b-recover-over-adb) med en dator.

<a id="safety-and-cables-first"></a>

## Elsäkerhet och kablar först

:::danger
**Slå av säkringen i elcentralen** och ta loss panelen från väggdosan. Gör det innan du öppnar en lucka på baksidan eller ansluter datorns USB-kabel till panelen. Anslut aldrig nätström och datorns USB samtidigt om panelens USB-port sitter bakom den nätanslutna bakplattan.
:::

- **Använd en USB-kabel som kan överföra data.** Datorn kan inte hitta panelen med en kabel som bara kan ladda.
- **Använd OTG-porten för att ansluta datorn.** Det är ofta en USB-C-port eller en försänkt micro-USB-port.

<a id="stage-1-rescue-without-wiping"></a>

## Steg 1 – Få igång panelen utan att radera data

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Alternativ A – Anslut ett USB-tangentbord

Anslut ett vanligt USB-tangentbord till panelens USB- eller OTG-port. Använd en adapter vid behov.

- **`Win + I`**: öppna Androids inställningar (Android 14 och senare).
- **`Win + N`**: öppna aviseringspanelen på äldre paneler och klicka sedan på kugghjulet för att öppna Inställningar.
- **`Alt + Tab`**: växla bort från en app som har fastnat.
- **`Win + Backspace`** och **`Win + Enter`**: Tillbaka respektive Hem.
- **Upp- och nedpilarna** och **Enter**: navigera i menyerna i Androids återställningsläge.

<a id="option-b-recover-over-adb"></a>

### Alternativ B – Återställ via ADB

ADB skickar kommandon från en dator till panelen. Installera Android Platform Tools (`adb`) på datorn:

- **Windows**: hämta [ZIP-filen för Platform Tools](https://developer.android.com/tools/releases/platform-tools). Packa upp den i `C:\platform-tools` och öppna sedan **PowerShell** i den mappen.
- **macOS**: kör `brew install --cask android-platform-tools` i Terminal.
- **Linux (Debian/Ubuntu)**: kör `sudo apt install adb fastboot`.

Om **Håll ADB avstängt** är aktiverat i panelens egna inställningar, stäng av den inställningen. Den blockerar ADB via både nätverket och USB medan panelen är ansluten till Home Assistant.

Kör **ett** av blocken nedan som passar din dator och anslutning. Det anger värdet på `TARGET`, som används i senare kommandon. Du hittar panelens IP-adress i routerns enhetslista.

ADB via nätverket är redan aktiverat vid start på följande paneler:

- Smatek S9E med `1.0.2` och `1.1.0`
- Sunworld YC-SM55P med Android 14 `V0.02` (även ADB via USB är aktiverat)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro med utvecklarläget aktiverat

På övriga paneler öppnar du Inställningar med [alternativ A](#option-a-plug-in-a-usb-keyboard) och [aktiverar sedan felsökning](/sv/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS och Linux, via nätverket:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS och Linux, via USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, via nätverket:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, via USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Panelen ska visas som `device`. Om det står `unauthorized`, tryck på **Tillåt** på panelens skärm. Om listan är tom, kontrollera kabeln och OTG-porten igen.

Kör bara den grupp kommandon som motsvarar ditt problem. Inget av kommandona raderar appdata.

I Windows använder du `.\adb.exe -s $TARGET` i stället för `adb -s "$TARGET"` och `$VAR = "value"` i stället för `VAR=value`.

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

## Ta bort en trasig app eller en fristående WebView-uppdatering

En avinstallation **raderar appens lokala inställningar och data permanent**. Prova först `pm disable-user` ovan. Avinstallera endast en trasig app från tredje part eller en fristående WebView-uppdatering vars data du inte behöver spara.

Om du vill ta bort själva Panel Assistant använder du i stället **Ta bort från den här panelen** i Home Assistant. Läs först [vad du bör kontrollera innan du tar bort Panel Assistant](/sv/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Steg 2 – Tillverkarens återställningsmetoder

Använd de här metoderna endast när du inte kan nå panelen i steg 1. **En fabriksåterställning eller flashning av en fullständig avbildning raderar panelens användardata.**

På en Sonoff, Smatek S9E eller Tuya TPA10 kan ADB fortfarande svara. Kör i så fall `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Leta annars upp din panel nedan.

När du har återställt den fasta programvaran ska du vänta **3 till 5 minuter** medan Android startar för första gången. Bryt inte strömmen under tiden. Om du avbryter starten kan Sonoff- och Smatek-kort fastna i en återställningsloop igen. Koppla ur datorns USB-kabel innan du sätter tillbaka panelen på väggdosan.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P och Gen2 86

- **Om ADB inte svarar:** starta en fabriksåterställning genom att **bryta strömmen under uppstart 5 gånger**. **Detta raderar allt på panelen, inklusive Panel Assistant och dess inställningar.** Panelen återgår till den fasta programvaran på återställningspartitionen, ofta den äldre version som panelen levererades med.
  1. Håll höljet stängt och USB-kabeln urkopplad. Bryt strömmen när startlogotypen visas, innan Android hinner starta klart.
  2. Vänta 5 sekunder och slå sedan på strömmen igen.
  3. Upprepa 5 gånger.
- **Återställning via USB (endast 86P eller 120P):** bryt nätströmmen, anslut USB-OTG och följ [anvisningarna för fast programvara per panel](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Använd inte `rkdeveloptool` på någon av de här panelerna.
- **Radera aldrig** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` eller `misc`.
- **Flasha aldrig** radiofiler (`.gbl`) för Gen 1 MG21 på en Gen2 MG24-panel.

Läs mer om [Sonoff-paneler](/sv/hardware/panels/sonoff/).

### Smatek S9E

- **Endast i `1.0.2`:** återställningen startar om du bryter strömmen under uppstart 5 gånger. **Funktionen är borttagen i `1.1.0`.**
- **Kontrollera vilken strömförsörjning panelen använder** innan du ansluter USB-OTG: nätspänning (`100–240 V`) eller PoE/DC (`S9PE-NZ`).
- **Om ADB inte svarar:** bryt nätströmmen och återställ en fullständig fabriksavbildning (`.img`) via USB-OTG med [`RKDevTool` i Windows](#setting-up-rockchip-tools-rockchip-panels-only). Be Smateks support om avbildningen för just din modell.
- **Ha minst 100 MB ledigt på `/data` i `1.1.0`.** Med mindre ledigt utrymme kan `storage_detection.sh` radera `/data` om uppstarten inte är klar inom 180 sekunder.
- **Radera aldrig** `vendor_storage`, `security`, `trust` eller `baseparameter`.

Läs mer om [Smatek S9E](/sv/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T och SMT156

**Radera eller formatera aldrig partitionen `updatekey`.**

1. Installera [Rockchip-verktygen](#setting-up-rockchip-tools-rockchip-panels-only).
2. Om ADB fortfarande svarar, klicka på **Switch** i `RKDevTool` eller kör `adb -s "$TARGET" reboot loader`.
3. Om ADB inte svarar, håll ned den försänkta **uppgraderingsknappen i det lilla hålet** med ett gem eller ett SIM-verktyg medan du ansluter USB-OTG till datorn. Släpp när `RKDevTool` visar `Found One LOADER Device` eller `rkdeveloptool ld` visar `Loader`.
4. Flasha leverantörens fullständiga fabriksavbildning (`.img`) för just den här modellen med `RKDevTool` (`Upgrade Firmware`) i Windows.

Läs mer om [Electron WF2489T](/sv/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Om ADB svarar kan du [återställa din egen säkerhetskopia](/sv/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Om ADB inte svarar finns det ingen känd återställningsmetod.

### Sunworld / Portworld YC-SM55P

- **Om ADB inte svarar:** koppla från strömmen och öppna luckan på baksidan. Håll ned den interna brytaren `RECOVERY` medan du strömförsörjer panelen via USB-OTG för att komma till Loader/Recovery. Brytaren `MASKROM` används för återställning av Rockchip på låg nivå.
- **Det går inte att installera 32-bitars APK-filer.** Det är normalt eftersom Android 14 `V0.02` bara stöder `arm64-v8a`.

Läs mer om [Sunworld YC-SM55P](/sv/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Tryck inte in något i det lilla försänkta hålet.**
- **För Androids återställningsläge:** håll ned **den fysiska knappen längst ned till höger** när du startar panelen med ström från **den väggmonterade bakplattan**.
- **För Rockchip Loader-läge:** ta loss panelen från den väggmonterade bakplattan. Håll ned samma knapp medan du ansluter **enbart ström via USB-C**. Använd sedan `RKDevTool` via USB-C OTG eller [återställ din egen säkerhetskopia](/sv/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Radera aldrig `vendor_storage`.** Blanda aldrig `boot`-, `dtbo`- och `vbmeta`-avbildningar från olika hårdvarurevisioner.
- **Innan du godkänner en uppdatering från tillverkaren**, läs [sidan om TPA10](/sv/hardware/panels/tuya/tpa10/). Tillverkarens uppdateringar `2.9.604` och `3.x` ersätter version `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display-familjen

- **Om panelen är ansluten till nätverket:** använd Shellys återställning på enheten eller det lokala HTTP-anropet `POST /rpc/Shelly.FactoryReset`.
- **Om ADB svarar:** inaktivera eller ta bort den trasiga appen och aktivera `cloud.shelly.stargate` igen.
- **Med fast programvara `2.8.6` och `2.8.7`:** en fabriksåterställning återställer **inte** `/system/priv-app` till `2.8.5`. `Shelly.UninstallAllUpdates` är borttaget.
- Shelly publicerar inga officiella, fullständiga fabriksavbildningar för återställning av Rockchip eller MediaTek.
- **V2 / X2i:** återställningen startar **inte** om du bryter strömmen under uppstart fem gånger.
- **Kopiera aldrig** partitionerna `security` eller `trust` mellan enheter.

Läs mer om [Shelly Wall Display-paneler](/sv/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Meta Portal-familjen

**Fabriksåterställ inte en fungerande Meta Portal** om du inte har verifierat att Metas inloggningsservrar fortfarande kan aktivera ditt konto. En fabriksåterställning raderar konfigurationen och gör att panelen fastnar vid Metas onlineinloggning.

Starta om panelen eller återställ den med ADB via USB-C (`Settings → Debug → ADB enabled`). Starthanteraren är låst, så du kan inte flasha en avbildning.

Läs mer om [Meta Portal](/sv/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View och Amazon Echo Show (LineageOS)

Gäller bara enheter som redan kör LineageOS.

1. Håll ned **volym upp** (eller **volym ned**, beroende på modell) vid uppstart för att öppna LineageOS Recovery.
2. Välj **Apply update → Apply from ADB**.
3. Kör `adb -s "$TARGET" sideload lineage.zip`. Det reparerar systemet utan att radera dina data.

Läs mer om [Lenovo ThinkSmart View](/sv/hardware/panels/lenovo/thinksmart-view/) och [Amazon Echo Show](/sv/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Installera Rockchip-verktyg (endast för Rockchip-paneler)

- **Windows**: installera Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`) och **starta sedan om Windows**. Öppna [`RKDevTool`](/sv/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) och leta efter `Found One LOADER Device` eller `Found One MASKROM Device`.
- **Debian eller Ubuntu**: kör `sudo apt install rkdeveloptool`.
- **macOS**: bygg verktyget enligt anvisningarna i [Installera rkdeveloptool](/sv/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

I macOS och Linux visar `rkdeveloptool ld` `Loader` eller `Maskrom` när panelen är ansluten. Verktyget kan inte installera en fullständig fabriksavbildning. Använd `RKDevTool` i Windows för det.

Läs [Säkerhetskopiera och återställ fast programvara](/sv/hardware/guides/firmware-backup-and-restore/) innan du skriver till en enda partition. Radera aldrig `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` eller `updatekey` och flasha dem aldrig med avbildningar från en annan panel.

Om ingen av metoderna fungerar, se [Byt ut en trasig panel](/sv/manage/replace-a-panel/).
