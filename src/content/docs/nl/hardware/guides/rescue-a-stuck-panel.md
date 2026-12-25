---
title: Een vastgelopen paneel herstellen
description: Stappen om een vastgelopen Android-wandpaneel te herstellen. Begin met elektrische veiligheid en oplossingen waarbij je gegevens behouden blijven.
sidebar:
  label: Een vastgelopen paneel herstellen
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Zwart scherm, vastgelopen startscherm of een update die blijft hangen? Lees eerst de veiligheidsinstructies hieronder.

Sluit een USB-toetsenbord aan en probeer [optie A](#option-a-plug-in-a-usb-keyboard). Lukt dat niet, probeer dan [optie B](#option-b-recover-over-adb) met een computer.

<a id="safety-and-cables-first"></a>

## Controleer eerst de veiligheid en de kabels

:::danger
**Schakel de betreffende groep in de groepenkast uit** en haal het paneel van de inbouwdoos. Doe dit voordat je de achterklep opent of een USB-kabel van een computer aansluit. Sluit een paneel nooit tegelijk aan op netspanning en op de USB-poort van een computer als de USB-poort van het paneel achter de wandplaat met netspanningsaansluiting zit.
:::

- **Gebruik een USB-kabel die gegevens kan overdragen.** Een computer kan het paneel niet detecteren via een kabel die alleen kan opladen.
- **Gebruik de OTG-poort om een computer aan te sluiten.** Dit is vaak een USB-C-poort of een verzonken micro-USB-poort.

<a id="stage-1-rescue-without-wiping"></a>

## Fase 1 – Herstellen zonder gegevens te wissen

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Optie A – Een USB-toetsenbord aansluiten

Sluit een gewoon USB-toetsenbord aan op de USB- of OTG-poort van het paneel. Gebruik zo nodig een adapter.

- **`Win + I`**: open de Android-instellingen (Android 14 en nieuwer).
- **`Win + N`**: open op oudere panelen het meldingenpaneel en klik op het tandwiel om de instellingen te openen.
- **`Alt + Tab`**: schakel van een vastgelopen app over naar een andere app.
- **`Win + Backspace`** en **`Win + Enter`**: ga respectievelijk terug en naar het startscherm.
- **Pijltoetsen omhoog en omlaag** en **Enter**: navigeer door de menu’s van Android Recovery.

<a id="option-b-recover-over-adb"></a>

### Optie B – Herstellen via ADB

Met ADB stuur je opdrachten van een computer naar het paneel. Installeer Android Platform Tools (`adb`) op je computer:

- **Windows**: download het [ZIP-bestand van Platform Tools](https://developer.android.com/tools/releases/platform-tools). Pak het uit in `C:\platform-tools` en open **PowerShell** in die map.
- **macOS**: voer `brew install --cask android-platform-tools` uit in Terminal.
- **Linux (Debian/Ubuntu)**: voer `sudo apt install adb fastboot` uit.

Staat **ADB uitgeschakeld houden** aan in de instellingen van het paneel zelf, zet die instelling dan uit. Zolang het paneel met Home Assistant is verbonden, blokkeert deze instelling ADB via zowel het netwerk als USB.

Voer hieronder **één** opdrachtblok uit dat bij je computer en verbinding past. Daarmee stel je `TARGET` in voor de volgende opdrachten. Je vindt het IP-adres van het paneel in de apparatenlijst van je router.

Op deze panelen staat ADB via het netwerk bij het opstarten al aan:

- Smatek S9E met `1.0.2` en `1.1.0`
- Sunworld YC-SM55P met Android 14 `V0.02` (ADB via USB staat ook aan)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro met ingeschakelde ontwikkelaarsmodus

Open op alle andere panelen de instellingen met [optie A](#option-a-plug-in-a-usb-keyboard) en [schakel foutopsporing in](/nl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS en Linux, via het netwerk:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS en Linux, via USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, via het netwerk:**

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

Je paneel hoort met de status `device` in de lijst te staan. Staat er `unauthorized`, tik dan op **Toestaan** op het scherm van het paneel. Is de lijst leeg, controleer dan opnieuw de kabel en de OTG-poort.

Voer alleen de groep opdrachten uit die bij je probleem past. Geen van deze opdrachten wist appgegevens.

Gebruik in Windows `.\adb.exe -s $TARGET` in plaats van `adb -s "$TARGET"` en `$VAR = "value"` in plaats van `VAR=value`.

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

## Een defecte app of losse WebView-update verwijderen

Verwijderen **wist definitief de lokale instellingen en gegevens van die app**. Probeer eerst `pm disable-user` zoals hierboven beschreven. Verwijder alleen een defecte app van derden of een losse WebView-update waarvan je de gegevens niet nodig hebt.

Wil je Panel Assistant zelf verwijderen, gebruik dan **Van dit paneel verwijderen** in Home Assistant. Lees eerst [wat je moet controleren voordat je Panel Assistant verwijdert](/nl/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Fase 2 – Herstelprocedures van de fabrikant

Volg deze procedures alleen als je het paneel in fase 1 niet kunt bereiken. **Als je de fabrieksinstellingen herstelt of een volledig image flasht, worden de gebruikersgegevens op het paneel gewist.**

Op een Sonoff, Smatek S9E of Tuya TPA10 reageert ADB mogelijk nog. Voer in dat geval `adb -s "$TARGET" reboot recovery` of `adb -s "$TARGET" reboot loader` uit. Zoek anders hieronder je paneel op.

Wacht na het herstellen van de firmware **3 tot 5 minuten** tot Android voor het eerst is opgestart en laat de stroom in die tijd aan. Als je de eerste opstart onderbreekt, kunnen Sonoff- en Smatek-printplaten opnieuw in een herstellus terechtkomen. Koppel de USB-kabel van de computer los voordat je het paneel terugplaatst op de inbouwdoos.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P en Gen2 86

- **Als ADB niet reageert:** onderbreek **5 opstartcycli** om het fabrieksherstel te starten. **Hiermee wis je het paneel, inclusief Panel Assistant en de bijbehorende instellingen.** Het paneel keert terug naar de firmware op de herstelpartitie. Dat is vaak de oudere versie waarmee het is geleverd.
  1. Laat de behuizing dicht en de USB-kabel losgekoppeld. Schakel de stroom uit zodra het opstartlogo zichtbaar is en Android nog niet volledig is geladen.
  2. Wacht 5 seconden en schakel de stroom weer in.
  3. Herhaal dit 5 keer.
- **Herstel via USB (alleen 86P of 120P):** koppel de netspanning los, sluit USB-OTG aan en volg de [firmwareopmerkingen per paneel](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Gebruik `rkdeveloptool` op geen van deze panelen.
- **Wis nooit** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` of `misc`.
- **Flash nooit** Gen 1 MG21-radiobestanden (`.gbl`) op een Gen2 MG24-paneel.

Meer informatie: [Sonoff-panelen](/nl/hardware/panels/sonoff/).

### Smatek S9E

- **Alleen op `1.0.2`:** als je tijdens het opstarten 5 keer de stroom uitschakelt, start het herstel. **Op `1.1.0` werkt dit niet meer.**
- **Controleer het type voeding** voordat je USB-OTG aansluit: netspanning (`100–240 V`) of PoE/gelijkspanning (`S9PE-NZ`).
- **Als ADB niet reageert:** koppel de netspanning los en herstel een volledig fabrieksimage (`.img`) via USB-OTG met [`RKDevTool` op Windows](#setting-up-rockchip-tools-rockchip-panels-only). Vraag de klantenservice van Smatek om het image voor jouw exacte model.
- **Houd op `1.1.0` minstens 100 MB vrij op `/data`.** Bij minder vrije ruimte kan `storage_detection.sh` de partitie `/data` wissen als het opstarten niet binnen 180 seconden is voltooid.
- **Wis nooit** `vendor_storage`, `security`, `trust` of `baseparameter`.

Meer informatie: [Smatek S9E](/nl/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T en SMT156

**Wis of formatteer de partitie `updatekey` nooit.**

1. Installeer de [Rockchip-hulpmiddelen](#setting-up-rockchip-tools-rockchip-panels-only).
2. Als ADB nog reageert, klik je op **Switch** in `RKDevTool` of voer je `adb -s "$TARGET" reboot loader` uit.
3. Reageert ADB niet, houd dan de verzonken **upgradeknop in het gaatje** ingedrukt met een paperclip of simkaartpinnetje terwijl je USB-OTG aansluit op de computer. Laat de knop los zodra `RKDevTool` `Found One LOADER Device` of `rkdeveloptool ld` `Loader` toont.
4. Flash op Windows met `RKDevTool` (`Upgrade Firmware`) het volledige fabrieksimage (`.img`) van je leverancier voor dit exacte model.

Meer informatie: [Electron WF2489T](/nl/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Als ADB reageert, kun je [je eigen back-up terugzetten](/nl/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Reageert ADB niet, dan is er geen herstelprocedure bekend.

### Sunworld / Portworld YC-SM55P

- **Als ADB niet reageert:** koppel de voeding los en open de achterklep. Houd de interne schakelaar `RECOVERY` ingedrukt terwijl je het paneel via USB-OTG van stroom voorziet om Loader/Recovery te starten. De schakelaar `MASKROM` is bedoeld voor Rockchip-herstel op laag niveau.
- **32-bits APK’s kunnen niet worden geïnstalleerd.** Dit is normaal, omdat Android 14 `V0.02` alleen `arm64-v8a` ondersteunt.

Meer informatie: [Sunworld YC-SM55P](/nl/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Druk niet op de verzonken knop in het gaatje.**
- **Voor Android Recovery:** houd de **fysieke knop rechtsonder** ingedrukt terwijl je het paneel via de **wandplaat** van stroom voorziet.
- **Voor de Rockchip Loader-modus:** haal het paneel van de wandplaat. Houd dezelfde knop ingedrukt terwijl je **alleen USB-C-voeding** aansluit. Gebruik daarna `RKDevTool` via USB-C OTG of [zet je eigen back-up terug](/nl/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Wis nooit `vendor_storage`.** Gebruik nooit `boot`-, `dtbo`- en `vbmeta`-images van verschillende hardwarerevisies door elkaar.
- **Voordat je een update van de fabrikant accepteert**, bekijk je de [TPA10-pagina](/nl/hardware/panels/tuya/tpa10/). De updates `2.9.604` en `3.x` van de fabrikant vervangen build `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Shelly Wall Display-familie

- **Als het paneel op het netwerk is aangesloten:** gebruik de resetfunctie van Shelly op het apparaat of voer lokaal het HTTP-verzoek `POST /rpc/Shelly.FactoryReset` uit.
- **Als ADB reageert:** schakel de defecte app uit of verwijder deze en schakel `cloud.shelly.stargate` weer in.
- **Op firmware `2.8.6` en `2.8.7`:** terugzetten naar de fabrieksinstellingen brengt `/system/priv-app` **niet** terug naar `2.8.5`. `Shelly.UninstallAllUpdates` is verwijderd.
- Shelly publiceert geen officiële volledige fabrieksimages voor Rockchip- of MediaTek-herstel.
- **V2 / X2i:** vijf onderbroken opstartcycli starten het herstel **niet**.
- **Kopieer nooit** `security`- of `trust`-partities van het ene apparaat naar het andere.

Meer informatie: [Shelly Wall Displays](/nl/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Meta Portal-familie

**Zet een werkende Meta Portal niet terug naar de fabrieksinstellingen** tenzij je hebt vastgesteld dat de aanmeldservers van Meta je account nog activeren. Een fabrieksreset wist de configuratie en laat het paneel vastlopen bij het online aanmelden bij Meta.

Start het paneel opnieuw op of herstel het via ADB over USB-C (`Settings → Debug → ADB enabled`). De bootloader is vergrendeld, dus je kunt geen image flashen.

Meer informatie: [Meta Portal](/nl/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View en Amazon Echo Show (LineageOS)

Alleen voor apparaten waarop LineageOS al draait.

1. Houd bij het inschakelen **Volume omhoog** (of **Volume omlaag**, afhankelijk van het model) ingedrukt om LineageOS Recovery te starten.
2. Kies **Update toepassen → Toepassen via ADB**.
3. Voer `adb -s "$TARGET" sideload lineage.zip` uit. Hiermee herstel je het systeem zonder je gegevens te wissen.

Meer informatie: [Lenovo ThinkSmart View](/nl/hardware/panels/lenovo/thinksmart-view/) en [Amazon Echo Show](/nl/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Rockchip-hulpmiddelen installeren (alleen voor Rockchip-panelen)

- **Windows**: installeer Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`) en **start Windows opnieuw op**. Open [`RKDevTool`](/nl/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) en kijk of `Found One LOADER Device` of `Found One MASKROM Device` verschijnt.
- **Debian of Ubuntu**: voer `sudo apt install rkdeveloptool` uit.
- **macOS**: compileer het programma zoals beschreven in [rkdeveloptool installeren](/nl/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

Op macOS en Linux toont `rkdeveloptool ld` de melding `Loader` of `Maskrom` als het paneel is aangesloten. Met dit hulpmiddel kun je geen volledig fabrieksimage installeren. Gebruik daarvoor `RKDevTool` op Windows.

Lees [Firmwareback-up en herstel](/nl/hardware/guides/firmware-backup-and-restore/) voordat je ook maar één partitie schrijft. Wis nooit `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` of `updatekey` en flash deze partities nooit vanaf een ander paneel.

Werkt geen van deze procedures, lees dan [Een defect paneel vervangen](/nl/manage/replace-a-panel/).
