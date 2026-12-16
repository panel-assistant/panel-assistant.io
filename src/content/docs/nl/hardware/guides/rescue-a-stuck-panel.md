---
title: Een vastgelopen paneel herstellen
description: Stappen in gewone taal om Android-wandpanelen zonder knoppen te herstellen. Begin met elektrische veiligheid en oplossingen zonder gegevensverlies voordat je de herstelprocedure van de fabrikant gebruikt.
sidebar:
  label: Een vastgelopen paneel herstellen
  order: 4
---

De meeste Android-herstelhandleidingen beginnen met ‘houd Volume omlaag en de aan-uitknop ingedrukt’. Wandpanelen hebben die knoppen zelden. Als het scherm zwart wordt, een launcher vastloopt of een update blijft hangen, lijkt het al snel alsof het paneel kapot is.

Meestal is de hardware niet defect. Begin met de veiligheidscontroles hieronder en probeer eerst de oplossingen waarbij je geen gegevens kwijtraakt. Verwijder pas een app met haar gegevens of volg pas de herstelprocedure van de fabrikant als je het paneel op geen andere manier kunt bereiken.

:::caution
Deze handleiding helpt eigenaren hun paneel te herstellen met standaard Android-hulpmiddelen, een USB-toetsenbord en de herstelmodi van de fabrikant. De stappen omvatten geen ontgrendeling van de bootloader, het verkrijgen van roottoegang of het omzeilen van beveiliging van de fabrikant.
:::

## Controleer eerst de veiligheid en de kabels

Controleer de elektrische veiligheid en je USB-kabel voordat je herstelhulpmiddelen gebruikt.

:::danger
**Schakel de stroom uit in de groepenkast** en haal het paneel uit de inbouwdoos voordat je een achterklep opent of een USB-kabel op een computer aansluit. Sluit een paneel nooit tegelijk aan op netspanning en op de USB-poort van een computer als de USB-poort van het paneel achter de wandplaat met netspanningsaansluiting zit.
:::

- **Gebruik een USB-kabel die gegevens kan overdragen.** Een kabel die alleen kan opladen is de meest voorkomende reden waarom een computer een paneel niet ziet. Test de kabel bij twijfel eerst met een telefoon en controleer of je gegevens kunt overdragen.
- **Gebruik de OTG-poort.** Veel wandpanelen hebben één USB-poort alleen voor randapparatuur (host) en een aparte **OTG**-poort (vaak USB-C of een verzonken micro-USB-poort) voor de verbinding met een computer. Sluit je computer aan op de OTG-poort.

## Fase 1 – Herstellen zonder gegevens te wissen

De meeste vastgelopen wandpanelen hebben een softwareprobleem. Denk aan een vastgelopen launcher van derden, een mislukte WebView-update, een uitgeschakelde startscherm-app of een verkeerde instelling voor de schermgrootte. Android draait vaak nog op de achtergrond. Probeer daarom eerst deze stappen die je kunt terugdraaien, zonder appgegevens te wissen of firmware te flashen.

### Optie A – Een USB-toetsenbord aansluiten (geen computer nodig)

Als het aanraakscherm niet reageert of ADB uitstaat, sluit dan een gewoon USB-toetsenbord aan op de USB- of OTG-poort van het paneel. Gebruik zo nodig een adapter van USB-A naar USB-C.

- **`Win + I`** opent direct de Android-instellingen (vanaf Android 10).
- **`Win + N`** opent het meldingenpaneel. Klik op het tandwiel om de instellingen te openen.
- **`Alt + Tab`** schakelt over van een vastgelopen app op de voorgrond naar een andere app.
- **`Esc`** gaat terug en **`Win + Enter`** opent het startscherm.
- **In Android Recovery** navigeer je met de **pijltoetsen omhoog en omlaag** en **Enter** als het paneel geen volume- of aan-uitknoppen heeft.

### Optie B – Via ADB herstellen vanaf een computer

Installeer de gratis Android Platform Tools (`adb`) van Google op je computer.

- **Windows**. Download het officiële [ZIP-bestand van de Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), pak het uit in een map zoals `C:\platform-tools` en open **PowerShell** in die map.
- **macOS**. Voer `brew install --cask android-platform-tools` uit in Terminal.
- **Linux (Debian/Ubuntu)**. Voer `sudo apt install adb fastboot` uit.

Maak vervolgens verbinding met het paneel en sla de exacte ADB-doel-ID op in `TARGET` (of `$TARGET` in PowerShell). Elke opdracht bereikt dan uitsluitend dat paneel, ook als er een ander Android-apparaat is aangesloten. Gebruik **óf** het opdrachtblok voor het netwerk **óf** dat voor USB-OTG.

**macOS en Linux (Terminal), via het netwerk**. Netwerk-ADB staat bij het opstarten al aan op de Smatek S9E, de Sunworld YC-SM55P met Android 14 V0.02, de ZHICAI SMT1019 V2.0 en de Sonoff NSPanel Pro met ingeschakelde ontwikkelaarsmodus.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS en Linux (Terminal), via USB-OTG**. Voer eerst `adb devices` uit om het USB-serienummer van het paneel af te lezen en stel daarna `TARGET` in.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell in `C:\platform-tools`), via het netwerk**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell in `C:\platform-tools`), via USB-OTG**. Voer eerst `.\adb.exe devices` uit om het USB-serienummer van het paneel af te lezen en stel daarna `$TARGET` in.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Zoek je paneel in de lijst en controleer de status. Bij `device` is het paneel geautoriseerd. Bij `unauthorized` moet je nog toestemming geven. Staat er `unauthorized`, kijk dan op het scherm van het paneel en tik op **Toestaan**. Is de lijst leeg, controleer dan opnieuw de kabel en de OTG-poort.

Zodra het paneel reageert, voer je alleen de omkeerbare opdracht uit die bij je probleem past. Gebruik in Windows PowerShell `.\adb.exe -s $TARGET` en `$VAR = "value"` in plaats van `adb -s "$TARGET"` en `VAR=value`. Bij deze opdrachten blijven de appgegevens behouden.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Een defecte app of losse WebView-update verwijderen (wist de gegevens van die app)

:::caution
`adb uninstall` **wist definitief de lokale instellingen en gegevens van die app**. Probeer eerst `pm disable-user` zoals hierboven beschreven. Verwijder alleen een defecte app van derden of een losse WebView-update. Controleer in beide gevallen of je de bijbehorende gegevens kunt missen. Wil je Panel Assistant zelf verwijderen, gebruik dan **Van dit paneel verwijderen** in Home Assistant (zie [Voordat je ha-paneld verwijdert](/nl/manage/removal-risks/)).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Fase 2 – Herstelprocedures van de fabrikant

Volg deze procedures alleen als je het paneel in fase 1 niet kunt bereiken. Zowel herstellen naar de fabrieksstaat als het flashen van een volledig image wist de gebruikersgegevens op het paneel.

### Rockchip-hulpmiddelen installeren (alleen voor Rockchip-panelen)

De meeste wandpanelen hieronder hebben een Rockchip-processor. Je hebt deze hulpmiddelen alleen nodig als ADB het paneel niet kan bereiken en je een officieel fabrieksimage via USB-OTG wilt herstellen.

- **Windows**. Installeer Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`) en **start Windows opnieuw op**. Pas na een herstart koppelt Windows het Rockchip-USB-apparaat betrouwbaar aan het stuurprogramma. Start daarna `RKDevTool` (`v3.30`) en kijk of onder in de statusbalk `Found One LOADER Device` of `Found One MASKROM Device` staat.
- **macOS en Linux**. Installeer `rkdeveloptool` (`brew install rkdeveloptool` of `sudo apt install rkdeveloptool`) en controleer de verbinding met `rkdeveloptool ld`. Zodra het paneel is aangesloten, verschijnt `Loader` of `Maskrom`.

Wacht na het herstellen van de firmware **3 tot 5 minuten** tot Android voor het eerst is opgestart en laat de stroom in die tijd aan. Als de stroom tijdens de eerste start wegvalt, kunnen Sonoff- en Smatek-printplaten opnieuw in een herstellus terechtkomen. Koppel de USB-kabel van de computer los voordat je het paneel terugplaatst op de wandplaat.

### Herstelprocedure per paneel

| Paneelfamilie                                                                                                                                             | Knoppen of schakelaars                                                                  | Herstel starten zonder knoppen                                                                                                                                                                                                                                                      | Bootloader of fabrieksherstel                                                                                                                                                                                                                                                               | Belangrijke waarschuwingen                                                                                                                                                                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P en Gen2 86](/nl/hardware/panels/sonoff/)**                                                                                | Geen op de voorrand                                                                     | **5 onderbroken opstartcycli.** Schakel de stroom uit zodra het opstartlogo zichtbaar is en Android nog niet volledig is geladen, wacht 5 seconden en schakel de stroom weer in. Herhaal dit 5 keer om in Recovery te komen.                                                        | Als ADB reageert: `adb -s "$TARGET" reboot recovery` of `adb -s "$TARGET" reboot loader`. Koppel anders de netspanning los, sluit USB-OTG aan en gebruik de Rockchip-hulpmiddelen of de [firmwareopmerkingen per paneel](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Wis nooit `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` of `misc`. Die bevatten serienummers, sleutels, MAC-adressen en de opgeslagen relaisstatus van de Gen2. Flash nooit MG21-radiobestanden (`.gbl`) van de eerste generatie op een Gen2-paneel met MG24.                                                       |
| **[Smatek S9E](/nl/hardware/panels/smatek/s9e/)**                                                                                                         | Vier functieknoppen aan de voorkant (geen herstelcombinatie van volume- en aan-uitknop) | **Netwerk-ADB (`:5555`) staat bij elke start aan** op zowel `1.0.2` als `1.1.0`. Probeer dus eerst `adb connect "$TARGET"`. Op `1.0.2` kun je herstel ook nog starten door vijf opstartcycli te onderbreken. **Op `1.1.0` werkt dat niet meer**.                                    | Als ADB reageert: `adb -s "$TARGET" reboot recovery` of `adb -s "$TARGET" reboot loader`. Koppel anders de netspanning los en herstel het fabrieksimage (`.img`) via USB-OTG met `RKDevTool` of `rkdeveloptool`.                                                                            | Controleer of je exemplaar netspanning (`100–240 V`) of PoE/gelijkspanning (`S9PE-NZ`) gebruikt. Koppel de netspanning los voordat je USB-OTG aansluit. Houd op `1.1.0` minstens 100 MB vrij op `/data`, zodat `storage_detection.sh` `/data` niet automatisch wist. Wis nooit `vendor_storage`, `security`, `trust` of `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T en SMT156](/nl/hardware/panels/electron/wf2489t/)**                                                                   | Verzonken **upgradeknop in een gaatje**                                                 | Houd de knop ingedrukt met een simkaartpinnetje of paperclip terwijl je USB-OTG aansluit op de computer. Laat de knop los zodra `RKDevTool` `Found One LOADER Device` of `rkdeveloptool ld` `Loader` toont.                                                                         | Flash vanuit Loader-modus het volledige fabrieksimage (`.img`) via `RKDevTool` (`Upgrade Firmware`) of `rkdeveloptool`. Als ADB nog reageert, klik je op **Switch** in `RKDevTool` of voer je `adb -s "$TARGET" reboot loader` uit.                                                         | **Wis of formatteer de partitie `updatekey` nooit.** Die bevat de fabriekskalibratie voor nabijheidsdetectie en licentiebestanden voor de microfoon-DSP. Herstart Windows na installatie van `DriverAssitant_v5.1.1`.                                                                                                                    |
| **[Sunworld / Portworld YC-SM55P](/nl/hardware/panels/sunworld/yc-sm55p/)**                                                                               | Interne schakelaars op de printplaat (`RECOVERY`, `MASKROM`, `RESET`)                   | **USB-ADB en netwerk-ADB (`:5555`) staan bij het opstarten aan** op Android 14 `V0.02`. Probeer daarom eerst fase 1.                                                                                                                                                                | Koppel de voeding los, open de achterklep en houd de schakelaar `RECOVERY` op de printplaat ingedrukt terwijl je het paneel via USB-OTG voedt voor Loader/Recovery. Gebruik `MASKROM` voor herstel op laag niveau via Rockchip.                                                             | Android 14 `V0.02` is uitsluitend 64-bits (alleen `arm64-v8a`). Het is normaal dat een 32-bits APK niet kan worden geïnstalleerd. Dat betekent niet dat het paneel defect is.                                                                                                                                                            |
| **[Tuya TPA10](/nl/hardware/panels/tuya/tpa10/)**                                                                                                         | Knop Volume omhoog (`vol-up`) en aan-uitknop aan de zijkant                             | Houd de **fysieke knop rechtsonder** ingedrukt terwijl je het paneel via de **wandplaat** van stroom voorziet om Android Recovery te starten. Houd voor Rockchip Loader-modus die knop ingedrukt terwijl je **alleen USB-C-voeding** aansluit, met het paneel los van de wandplaat. | Gebruik `adb -s "$TARGET" reboot recovery` of `adb -s "$TARGET" reboot loader` als ADB reageert, of gebruik `RKDevTool` of `rkdeveloptool` via USB-C OTG.                                                                                                                                   | Wis nooit `vendor_storage` en gebruik nooit `boot`-, `dtbo`- en `vbmeta`-images van verschillende hardwarerevisies door elkaar. De updates `2.9.604` en `3.x` van de fabrikant vervangen build `2.6.8`. Bekijk de [TPA10-pagina](/nl/hardware/panels/tuya/tpa10/) voordat je een update van de fabrikant accepteert.                     |
| **[Shelly Wall Display-familie](/nl/hardware/panels/shelly/)**                                                                                            | Geen (vier zijknoppen op de XL)                                                         | Bereik je het paneel via het netwerk, gebruik dan Shelly’s resetfunctie op het apparaat of doe lokaal het HTTP-verzoek `POST /rpc/Shelly.FactoryReset`. Reageert ADB, dan kun je de defecte app uitschakelen of verwijderen en `com.shelly.walldisplay` weer inschakelen.           | Shelly publiceert geen officiële volledige fabrieksimages voor Rockchip- of MediaTek-herstel. V2-/X2i-firmware heeft **geen** hersteltrigger na vijf onderbroken opstartcycli.                                                                                                              | **Waarschuwing voor firmware `2.8.6` en `2.8.7`.** `Shelly.UninstallAllUpdates` is verwijderd. Terugzetten naar fabrieksinstellingen brengt `/system/priv-app` **niet** terug naar `2.8.5`. Kopieer nooit `security`- of `trust`-partities van het ene exemplaar naar het andere.                                                        |
| **[Meta Portal-familie](/nl/hardware/panels/meta/)**                                                                                                      | Fysieke knoppen voor Volume omhoog, Volume omlaag en Aan-uit/Dempen                     | Verhelp vastgelopen software via ADB over USB-C (`Settings → Debug → ADB enabled`) of herstart het paneel met de fysieke knop.                                                                                                                                                      | De bootloader is vergrendeld. Eigenaren kunnen geen images flashen.                                                                                                                                                                                                                         | **Zet een werkende Meta Portal alleen terug naar de fabrieksinstellingen** als je hebt gecontroleerd dat de online aanmeldservers van Meta je account nog activeren. Een fabrieksreset wist de configuratie en laat het paneel vastlopen bij het online aanmelden bij Meta.                                                              |
| **[Lenovo ThinkSmart View](/nl/hardware/panels/lenovo/thinksmart-view/) en [Amazon Echo Show](/nl/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Fysieke knoppen Volume omhoog en Volume omlaag                                          | Houd bij het inschakelen **Volume omhoog** (of **Volume omlaag**, afhankelijk van het model) ingedrukt om LineageOS Recovery te starten.                                                                                                                                            | Kies **Apply update → Apply from ADB** en voer `adb -s "$TARGET" sideload lineage.zip` uit om het systeem te herstellen met behoud van je gegevens.                                                                                                                                         | Alleen voor exemplaren waarop al een door de eigenaar voorbereide versie van LineageOS draait. Deze route geldt niet voor vergrendelde fabrieksfirmware.                                                                                                                                                                                 |

## Afzonderlijke partities back-uppen en herstellen

Wil je afzonderlijke partities back-uppen of herstellen op een ondersteund Rockchip-paneel dat al opstart, lees dan eerst [Firmwareback-up en herstel](/nl/hardware/guides/firmware-backup-and-restore/). Als je afzonderlijke partities herstelt, mag je `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` en `updatekey` nooit wissen of van het ene apparaat naar het andere flashen.
