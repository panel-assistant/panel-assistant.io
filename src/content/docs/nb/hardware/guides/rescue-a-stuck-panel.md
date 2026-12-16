---
title: Få i gang et panel som har låst seg
description: Enkle trinn for å gjenopprette Android-veggpaneler uten knapper. Start med elsikkerhet og tiltak som bevarer data, før du bruker produsentens gjenopprettingsmetoder.
sidebar:
  label: Få i gang et panel som har låst seg
  order: 4
---

De fleste Android-veiledninger for gjenoppretting starter med «hold inne volum ned og av/på». Veggpaneler har sjelden de knappene. Når skjermen blir svart, startappen fryser eller en oppdatering stopper opp, er det derfor lett å tro at panelet er ødelagt.

Som regel virker maskinvaren fortsatt. Begynn med sikkerhetssjekkene nedenfor og prøv først tiltak som bevarer data. Fjern bare en app med tilhørende data eller bruk produsentens gjenopprettingsmetode hvis du ikke får kontakt med panelet på andre måter.

:::caution
Veiledningen viser hvordan du som eier kan gjenopprette panelet med vanlige Android-verktøy, et USB-tastatur og produsentens egne gjenopprettingsmoduser. Den dekker ikke opplåsing av oppstartslasteren, å skaffe root-tilgang eller omgåelse av produsentens sikkerhetstiltak.
:::

## Sjekk strøm og kabler først

Sjekk elsikkerheten og USB-kabelen før du tar i bruk et gjenopprettingsverktøy.

:::danger
**Slå av sikringen til kursen** og ta panelet ut av veggboksen før du åpner et deksel på baksiden eller kobler en USB-kabel til en datamaskin. Koble aldri til nettstrøm og USB fra datamaskinen samtidig hvis panelets USB-port sitter bak den nettstrømtilkoblede bakplaten.
:::

- **Bruk en USB-kabel som støtter dataoverføring.** Kabler som bare kan lade, er den vanligste grunnen til at datamaskinen ikke finner panelet. Er du usikker, kan du teste kabelen med en telefon først og se at den overfører data.
- **Bruk OTG-porten.** Mange veggpaneler har én USB-port for tilbehør (kun vertsmodus) og en egen **OTG**-port (ofte USB-C eller en innfelt mikro-USB-port) for kommunikasjon med en datamaskin. Koble datamaskinen til OTG-porten.

## Trinn 1 – Få i gang panelet uten å slette data

Når et veggpanel har låst seg, ligger feilen som regel i programvaren. Det kan skyldes en frosset startapp fra en tredjepart, en defekt WebView-oppdatering, en deaktivert startapp eller en feil innstilling for skjermstørrelse. Android kjører ofte fortsatt i bakgrunnen. Prøv først tiltakene som kan angres, uten å slette appdata eller flashe fastvare.

### Alternativ A – Koble til et USB-tastatur uten datamaskin

Hvis berøringsskjermen har fryst eller ADB er slått av, kan du koble et vanlig USB-tastatur til panelets USB- eller OTG-port. Bruk om nødvendig en adapter fra USB-A til USB-C.

- **`Win + I`** åpner Androids innstillinger direkte (Android 10 og nyere).
- **`Win + N`** trekker ned varslingspanelet slik at du kan åpne innstillingene med tannhjulet.
- **`Alt + Tab`** bytter bort fra en app som har låst seg i forgrunnen.
- **`Esc`** og **`Win + Enter`** tilsvarer henholdsvis Tilbake og Hjem.
- **I Androids gjenopprettingsmodus** kan du bruke **pil opp, pil ned** og **Enter** i menyene når panelet mangler volum- eller av/på-knapper.

### Alternativ B – Gjenopprett via ADB fra en datamaskin

Installer Googles gratis Android Platform Tools (`adb`) på datamaskinen.

- **Windows**. Last ned den offisielle [ZIP-filen med Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), pakk den ut i en mappe som `C:\platform-tools`, og åpne **PowerShell** i mappen.
- **macOS**. Kjør `brew install --cask android-platform-tools` i Terminal.
- **Linux (Debian/Ubuntu)**. Kjør `sudo apt install adb fastboot`.

Koble deretter til panelet og lagre den nøyaktige enhets-ID-en i `TARGET` (eller `$TARGET` i PowerShell). Da går hver kommando bare til det panelet, selv om en annen Android-enhet er koblet til. Bruk **enten** kommandoblokken for nettverk **eller** blokken for USB-OTG som passer til datamaskinen.

**macOS og Linux (Terminal) over nettverket**. Nettverks-ADB er allerede på ved oppstart på Smatek S9E, Sunworld YC-SM55P med Android 14 V0.02, ZHICAI SMT1019 V2.0 og Sonoff NSPanel Pro med Developer Mode aktivert.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS og Linux (Terminal) over USB-OTG**. Kjør først `adb devices` for å finne panelets USB-serienummer. Angi det deretter i `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell i `C:\platform-tools`) over nettverket**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell i `C:\platform-tools`) over USB-OTG**. Kjør først `.\adb.exe devices` for å finne panelets USB-serienummer. Angi det deretter i `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Sjekk at panelet står oppført som `device` og ikke `unauthorized`. Hvis det står `unauthorized`, trykker du **Tillat** på panelets skjerm. Hvis listen er tom, sjekk kabelen og OTG-porten igjen.

Når panelet svarer, kjører du bare kommandoen som passer til problemet og kan angres. I Windows PowerShell bruker du `.\adb.exe -s $TARGET` og `$VAR = "value"` i stedet for `adb -s "$TARGET"` og `VAR=value`. Ingen av disse kommandoene sletter appdata.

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

## Fjern en defekt app eller en frittstående WebView-oppdatering (sletter dataene til appen)

:::caution
`adb uninstall` **sletter appens lokale innstillinger og data permanent**. Prøv `pm disable-user` ovenfor først. Avinstaller bare en defekt tredjepartsapp eller en frittstående WebView-oppdatering hvis du ikke trenger dataene. For å fjerne selve Panel Assistant, velg **Fjern fra dette panelet** i Home Assistant. Se [Før du fjerner ha-paneld](/nb/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Trinn 2 – Produsentens gjenopprettingsmetoder

Bruk disse metodene bare når du ikke får kontakt med panelet i trinn 1. Gjenoppretting til fabrikktilstand eller flashing av et komplett fastvarebilde sletter brukerdataene på panelet.

### Installer Rockchip-verktøy (kun for Rockchip-paneler)

De fleste veggpanelene nedenfor har en Rockchip-prosessor. Du trenger bare verktøyene hvis ADB ikke får kontakt med panelet og du skal gjenopprette et offisielt fabrikkbilde via USB-OTG.

- **Windows**. Installer Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`) og **start Windows på nytt**. Windows får ikke stabil kontakt med Rockchip-enheten via USB før omstarten. Start deretter `RKDevTool` (`v3.30`) og se etter `Found One LOADER Device` eller `Found One MASKROM Device` i statuslinjen nederst.
- **macOS og Linux**. Installer `rkdeveloptool` (`brew install rkdeveloptool` eller `sudo apt install rkdeveloptool`). Sjekk tilkoblingen med `rkdeveloptool ld`, som viser `Loader` eller `Maskrom` når panelet er tilkoblet.

Vent **3 til 5 minutter** på første Android-oppstart etter at fastvaren er gjenopprettet, uten å bryte strømmen. Hvis du bryter strømmen under første oppstart, kan Sonoff- og Smatek-kort havne i en gjenopprettingssløyfe igjen. Koble fra USB-kabelen til datamaskinen før du monterer panelet i veggboksen igjen.

### Gjenoppretting for hvert panel

| Panelfamilie                                                                                                                                              | Knapper eller brytere                                                                         | Start gjenoppretting uten de vanlige knappene                                                                                                                                                                                                                       | Oppstartslaster eller gjenoppretting til fabrikktilstand                                                                                                                                                                                                                                           | Viktige advarsler                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P og Gen2 86](/nb/hardware/panels/sonoff/)**                                                                                | Ingen på frontrammen                                                                          | **5 avbrutte oppstarter.** Slå av strømmen mens oppstartslogoen vises, før Android er ferdig med å starte. Vent 5 sekunder og slå på strømmen igjen. Gjenta 5 ganger for å åpne gjenopprettingsmodus.                                                               | Hvis ADB svarer, bruk `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Ellers kobler du fra nettstrømmen, kobler til USB-OTG og bruker Rockchip-verktøyene eller [fastvaremerknadene for hvert panel](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Slett aldri `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` eller `misc`. De inneholder serienumre, nøkler, MAC-adresser og relétilstand som beholdes på Gen2. Flash aldri Gen 1 MG21-radiofiler (`.gbl`) på et Gen2 MG24-panel.                                                                         |
| **[Smatek S9E](/nb/hardware/panels/smatek/s9e/)**                                                                                                         | Fire funksjonsknapper foran uten en kombinasjon av volum- og av/på-knapper for gjenoppretting | **Nettverks-ADB (`:5555`) er på ved hver oppstart** i både `1.0.2` og `1.1.0`. Prøv derfor `adb connect "$TARGET"` først. `1.0.2` kan også starte gjenoppretting etter fem avbrutte oppstarter. **Denne funksjonen ble fjernet i `1.1.0`.**                         | Hvis ADB svarer, bruk `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Ellers kobler du fra nettstrømmen og gjenoppretter fabrikkbildet (`.img`) via USB-OTG med `RKDevTool` eller `rkdeveloptool`.                                                                      | Sjekk om panelet bruker nettspenning (`100–240 V`) eller PoE/DC (`S9PE-NZ`). Koble fra nettstrømmen før USB-OTG. På `1.1.0` må du holde minst 100 MB ledig på `/data`, slik at `storage_detection.sh` ikke utløser automatisk sletting av `/data`. Slett aldri `vendor_storage`, `security`, `trust` eller `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T og SMT156](/nb/hardware/panels/electron/wf2489t/)**                                                                   | Innfelt **oppgraderingsknapp i et lite hull**                                                 | Hold knappen inne med et SIM-verktøy eller en binders mens du kobler USB-OTG til datamaskinen. Slipp knappen når `RKDevTool` viser `Found One LOADER Device` eller `rkdeveloptool ld` viser `Loader`.                                                               | I Loader-modus kan du flashe hele fabrikkbildet (`.img`) med `RKDevTool` (`Upgrade Firmware`) eller `rkdeveloptool`. Hvis ADB fortsatt svarer, klikker du på **Switch** i `RKDevTool` eller kjører `adb -s "$TARGET" reboot loader`.                                                               | **Slett eller formater aldri `updatekey`-partisjonen.** Den inneholder fabrikkalibrering for nærhetssensoren og lisensfiler til mikrofonens DSP. Start Windows på nytt etter at du har installert `DriverAssitant_v5.1.1`.                                                                                                  |
| **[Sunworld / Portworld YC-SM55P](/nb/hardware/panels/sunworld/yc-sm55p/)**                                                                               | Brytere på kretskortet (`RECOVERY`, `MASKROM`, `RESET`)                                       | **USB-ADB og nettverks-ADB (`:5555`) er på ved oppstart** på Android 14 `V0.02`. Prøv trinn 1 først.                                                                                                                                                                | Koble fra strømmen, åpne bakdekselet og hold inne `RECOVERY` på kretskortet mens du gir panelet strøm over USB-OTG for å gå inn i Loader/Recovery. Bruk `MASKROM` for gjenoppretting på lavt nivå med Rockchip.                                                                                    | Android 14 `V0.02` er rent 64-biters (bare `arm64-v8a`). At en 32-biters APK ikke lar seg installere, er forventet og betyr ikke at panelet er ødelagt.                                                                                                                                                                     |
| **[Tuya TPA10](/nb/hardware/panels/tuya/tpa10/)**                                                                                                         | `vol-up` og av/på-knapp på siden eller kanten                                                 | Hold inne **den fysiske knappen nederst til høyre** mens panelet slås på fra **bakplaten på veggen** for Androids gjenopprettingsmodus. For Rockchip Loader-modus holder du inne samme knapp mens du kobler til **kun USB-C-strøm**, med panelet tatt av bakplaten. | Når ADB svarer, bruk `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Du kan også bruke `RKDevTool` eller `rkdeveloptool` via USB-C OTG.                                                                                                                                 | Slett aldri `vendor_storage`, og ikke bland inkompatible `boot`-, `dtbo`- og `vbmeta`-bilder fra ulike maskinvarerevisjoner. Produsentoppdateringene `2.9.604` og `3.x` erstatter versjon `2.6.8`. Les [TPA10-siden](/nb/hardware/panels/tuya/tpa10/) før du godtar oppdateringer fra produsenten.                          |
| **[Shelly Wall Display-familien](/nb/hardware/panels/shelly/)**                                                                                           | Ingen (bortsett fra fire sideknapper på XL)                                                   | Hvis du når panelet over nettverket, bruk Shellys tilbakestilling på selve panelet eller det lokale HTTP-kallet `POST /rpc/Shelly.FactoryReset`. Hvis ADB svarer, deaktiver eller fjern den defekte appen og aktiver `com.shelly.walldisplay` på nytt.              | Shelly publiserer ingen offisielle, komplette fabrikkbilder for Rockchip eller MediaTek. Fastvaren for V2 / X2i kan **ikke** starte gjenoppretting med fem avbrutte oppstarter.                                                                                                                    | **Advarsel for fastvare `2.8.6` og `2.8.7`.** `Shelly.UninstallAllUpdates` er fjernet, og en fabrikktilbakestilling nedgraderer **ikke** `/system/priv-app` til `2.8.5`. Kopier aldri `security`- eller `trust`-partisjoner mellom enheter.                                                                                 |
| **[Meta Portal-familien](/nb/hardware/panels/meta/)**                                                                                                     | Fysiske knapper for volum opp, volum ned og av/på eller demping                               | Hvis programvaren har låst seg, bruk ADB via USB-C (`Settings → Debug → ADB enabled`) eller en fysisk omstart.                                                                                                                                                      | Oppstartslasteren er låst. Eieren kan ikke flashe et fastvarebilde.                                                                                                                                                                                                                                | **Ikke tilbakestill en fungerende Meta Portal til fabrikkinnstillingene** med mindre du har bekreftet at Metas påloggingsservere fortsatt aktiverer kontoen din. En fabrikktilbakestilling sletter klargjøringen og gjør at panelet blir stående på Metas skjerm for nettpålogging.                                         |
| **[Lenovo ThinkSmart View](/nb/hardware/panels/lenovo/thinksmart-view/) og [Amazon Echo Show](/nb/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Fysiske knapper for volum opp og ned                                                          | Hold inne **volum opp** eller **volum ned** ved oppstart, avhengig av modellen, for å åpne LineageOS Recovery.                                                                                                                                                      | Velg **Apply update → Apply from ADB** og kjør `adb -s "$TARGET" sideload lineage.zip` for å reparere systemet uten å slette dataene dine.                                                                                                                                                         | Gjelder bare enheter som allerede kjører LineageOS, klargjort av eieren. Gjelder ikke enheter med låst originalfastvare.                                                                                                                                                                                                    |

## Sikkerhetskopier og gjenopprett enkeltpartisjoner

Les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/) først hvis du vil sikkerhetskopiere eller gjenopprette enkeltpartisjoner på et støttet Rockchip-panel som kan starte. Hvis du gjenoppretter enkeltpartisjoner i stedet for et komplett fabrikkbilde, må du aldri slette `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` eller `updatekey` eller flashe dem med bilder fra andre enheter.
