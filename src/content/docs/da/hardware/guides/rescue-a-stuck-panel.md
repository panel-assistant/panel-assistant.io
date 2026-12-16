---
title: Få et fastlåst panel i gang igen
description: En trinvis vejledning til gendannelse af Android-vægpaneler uden knapper. Start med elsikkerhed og løsninger, der bevarer data, før du prøver producentens gendannelsesmetoder.
sidebar:
  label: Få et fastlåst panel i gang igen
  order: 4
---

De fleste vejledninger til Android-gendannelse begynder med »hold lydstyrke ned og tænd/sluk inde«. Vægpaneler har sjældent de knapper. Hvis skærmen bliver sort, startskærmen fryser, eller en opdatering går i stå, er det derfor let at tro, at panelet er gået i stykker.

Som regel virker hardwaren stadig. Start med sikkerhedskontrollen nedenfor, og prøv først løsningerne, der bevarer dine data. Slet kun en app, eller brug kun producentens gendannelsesmetode, hvis du ikke kan få adgang til panelet på anden vis.

:::caution
Vejledningen viser, hvordan du som ejer kan gendanne dit panel med almindelige Android-værktøjer, et USB-tastatur og producentens egne gendannelsestilstande. Den dækker ikke oplåsning af bootloaderen, etablering af rootadgang eller omgåelse af producentens sikkerhed.
:::

## Tjek strømforsyning og kabler først

Sørg for, at det er sikkert at arbejde med strømforsyningen, og tjek dit USB-kabel, før du bruger et gendannelsesværktøj.

:::danger
**Slå gruppen fra på eltavlen**, og tag panelet ud af vægdåsen, før du åbner et dæksel på bagsiden eller sætter USB-kablet i en computer. Tilslut aldrig netspænding og USB fra en computer samtidig, hvis panelets USB-port sidder bag den bagplade, der er tilsluttet elnettet.
:::

- **Brug et USB-kabel, der kan overføre data.** Kabler, der kun kan oplade, er den hyppigste årsag til, at computeren ikke registrerer panelet. Er du i tvivl, så test først kablet med en telefon, og kontrollér, at det kan overføre data.
- **Brug OTG-porten.** Mange vægpaneler har én USB-port til tilbehør (kun vært) og en separat **OTG**-port (ofte USB-C eller en forsænket micro-USB-port) til forbindelse med en computer. Slut computeren til OTG-porten.

## Trin 1 – Få panelet i gang uden at slette data

Når et vægpanel fryser, skyldes det som regel softwaren. Det kan være en fastlåst startapp fra en tredjepart, en fejl i en WebView-opdatering, en deaktiveret startapp eller en forkert indstilling af skærmstørrelsen. Android kører ofte stadig i baggrunden. Prøv derfor først de trin, der kan fortrydes, uden at slette appdata eller flashe firmware.

### Mulighed A – Tilslut et USB-tastatur uden en computer

Hvis berøringsskærmen er frosset, eller ADB er slået fra, kan du sætte et almindeligt USB-tastatur i panelets USB- eller OTG-port. Brug om nødvendigt en adapter fra USB-A til USB-C.

- **`Win + I`** åbner Androids indstillinger direkte (Android 10 og nyere).
- **`Win + N`** trækker notifikationspanelet ned, så du kan trykke på tandhjulet for at åbne indstillingerne.
- **`Alt + Tab`** skifter væk fra en fastlåst app i forgrunden.
- **`Esc`** og **`Win + Enter`** svarer til henholdsvis Tilbage og Start.
- **I Androids gendannelsestilstand** kan du bruge **pil op, pil ned** og **Enter** i menuerne, hvis panelet ikke har lydstyrke- eller tænd/sluk-knapper.

### Mulighed B – Gendan via ADB fra en computer

Installér Googles gratis Android Platform Tools (`adb`) på computeren.

- **Windows**. Hent den officielle [ZIP-fil med Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), pak den ud i en mappe som `C:\platform-tools`, og åbn **PowerShell** i mappen.
- **macOS**. Kør `brew install --cask android-platform-tools` i Terminal.
- **Linux (Debian/Ubuntu)**. Kør `sudo apt install adb fastboot`.

Opret derefter forbindelse til panelet, og gem dets nøjagtige enheds-id i `TARGET` (eller `$TARGET` i PowerShell). Så sendes hver kommando kun til det panel, selv om en anden Android-enhed er tilsluttet. Brug **enten** kommandoblokken til netværk **eller** blokken til USB-OTG, der passer til din computer.

**macOS og Linux (Terminal) via netværket**. Netværks-ADB er aktiv ved opstart på Smatek S9E, Sunworld YC-SM55P med Android 14 V0.02, ZHICAI SMT1019 V2.0 og Sonoff NSPanel Pro med Developer Mode slået til.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS og Linux (Terminal) via USB-OTG**. Kør først `adb devices` for at se panelets USB-serienummer, og angiv det derefter i `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell i `C:\platform-tools`) via netværket**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell i `C:\platform-tools`) via USB-OTG**. Kør først `.\adb.exe devices` for at se panelets USB-serienummer, og angiv det derefter i `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Kontrollér, at panelet står som `device` og ikke `unauthorized`. Hvis der står `unauthorized`, skal du trykke på **Tillad** på panelets skærm. Hvis listen er tom, så tjek kablet og OTG-porten igen.

Når panelet svarer, skal du kun køre den kommando, der passer til problemet, og som kan fortrydes. I Windows PowerShell bruger du `.\adb.exe -s $TARGET` og `$VAR = "value"` i stedet for `adb -s "$TARGET"` og `VAR=value`. Ingen af disse kommandoer sletter appdata.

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

## Fjern en defekt app eller en separat WebView-opdatering (sletter data for den pågældende app)

:::caution
`adb uninstall` **sletter appens lokale indstillinger og data permanent**. Prøv først `pm disable-user` ovenfor. Afinstallér kun en defekt tredjepartsapp eller separat WebView-opdatering, hvis du ikke behøver dens data. Hvis du vil fjerne selve Panel Assistant, skal du bruge **Fjern fra dette panel** i Home Assistant. Se [Før du fjerner ha-paneld](/da/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Trin 2 – Producentens gendannelsesmetoder

Brug kun disse metoder, hvis du ikke kan få adgang til panelet i trin 1. Gendannelse til fabrikstilstand eller flashing af et komplet firmwareimage sletter panelets brugerdata.

### Installér Rockchip-værktøjerne (kun Rockchip-paneler)

De fleste paneler nedenfor bruger en Rockchip-processor. Du skal kun bruge disse værktøjer, hvis du ikke kan få adgang til panelet via ADB, og du gendanner et officielt fabriksimage via USB-OTG.

- **Windows**. Installér Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), og **genstart Windows**. Windows får først en stabil forbindelse til Rockchip-USB-enheden efter genstart. Start derefter `RKDevTool` (`v3.30`), og se efter `Found One LOADER Device` eller `Found One MASKROM Device` på statuslinjen nederst.
- **macOS og Linux**. Installér `rkdeveloptool` (`brew install rkdeveloptool` eller `sudo apt install rkdeveloptool`), og kontrollér forbindelsen med `rkdeveloptool ld`. Det viser `Loader` eller `Maskrom`, når panelet er tilsluttet.

Efter gendannelse af firmwaren skal du vente **3 til 5 minutter** på den første Android-opstart uden at afbryde strømmen. Afbryder du strømmen ved første opstart, kan Sonoff- og Smatek-printkort igen ende i en gendannelsessløjfe. Tag USB-kablet ud af computeren, før du monterer panelet i vægdåsen igen.

### Gendannelse for hvert panel

| Panelfamilie                                                                                                                                              | Knapper eller kontakter                                                                | Start gendannelse uden de normale knapper                                                                                                                                                                                                                 | Bootloader eller gendannelse til fabrikstilstand                                                                                                                                                                                                                                                     | Vigtige advarsler                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P og Gen2 86](/da/hardware/panels/sonoff/)**                                                                                | Ingen foran                                                                            | **5 afbrudte opstarter.** Sluk, mens opstartslogoet vises, inden Android er færdig med at starte. Vent 5 sekunder, og tænd igen. Gentag 5 gange for at starte i gendannelsestilstand.                                                                     | Hvis ADB svarer, brug `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Afbryd ellers netspændingen, tilslut USB-OTG, og brug Rockchip-værktøjerne eller [firmwarebemærkningerne til de enkelte paneler](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Slet aldrig `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` eller `misc`. De gemmer serienumre, nøgler, MAC-adresser og vedvarende relætilstand på Gen2. Flash aldrig Gen 1 MG21-radiofiler (`.gbl`) på et Gen2 MG24-panel.                                                                            |
| **[Smatek S9E](/da/hardware/panels/smatek/s9e/)**                                                                                                         | Fire funktionsknapper foran uden kombination af lydstyrke og tænd/sluk til gendannelse | **Netværks-ADB (`:5555`) er aktiv ved hver opstart** på både `1.0.2` og `1.1.0`. Prøv derfor `adb connect "$TARGET"` først. `1.0.2` kan desuden stadig starte gendannelse efter fem afbrudte opstarter. **Det kan `1.1.0` ikke.**                         | Hvis ADB svarer, brug `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Afbryd ellers netspændingen, og gendan fabriksfirmwaren (`.img`) via USB-OTG med `RKDevTool` eller `rkdeveloptool`.                                                                                 | Tjek, om dit panel bruger netspænding (`100–240 V`) eller PoE/DC (`S9PE-NZ`). Afbryd netspændingen før USB-OTG. På `1.1.0` skal der være mindst 100 MB ledigt på `/data`, så `storage_detection.sh` ikke udløser automatisk sletning af `/data`. Slet aldrig `vendor_storage`, `security`, `trust` eller `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T og SMT156](/da/hardware/panels/electron/wf2489t/)**                                                                   | **Forsænket opgraderingsknap i et lille hul**                                          | Hold knappen inde med et SIM-værktøj eller en papirclips, mens du tilslutter USB-OTG til computeren. Slip, når `RKDevTool` viser `Found One LOADER Device`, eller `rkdeveloptool ld` viser `Loader`.                                                      | Flash hele fabriksimaget (`.img`) i Loader-tilstand med `RKDevTool` (`Upgrade Firmware`) eller `rkdeveloptool`. Hvis ADB stadig svarer, kan du klikke på **Switch** i `RKDevTool` eller køre `adb -s "$TARGET" reboot loader`.                                                                       | **Slet eller formatér aldrig partitionen `updatekey`.** Den indeholder fabrikskalibrering for nærhedssensoren og licensfiler til mikrofonens DSP. Genstart Windows efter installation af `DriverAssitant_v5.1.1`.                                                                                                         |
| **[Sunworld / Portworld YC-SM55P](/da/hardware/panels/sunworld/yc-sm55p/)**                                                                               | Kontakter på printkortet (`RECOVERY`, `MASKROM`, `RESET`)                              | **USB-ADB og netværks-ADB (`:5555`) er aktive ved opstart** på Android 14 `V0.02`. Prøv derfor trin 1 først.                                                                                                                                              | Afbryd strømmen, åbn bagdækslet, og hold kontakten `RECOVERY` på printkortet inde, mens du forsyner panelet med strøm via USB-OTG for Loader/Recovery. Brug `MASKROM` til gendannelse på lavt niveau med Rockchip.                                                                                   | Android 14 `V0.02` er rent 64-bit (kun `arm64-v8a`). Hvis en 32-bit APK ikke kan installeres, er det forventet og betyder ikke, at panelet er ødelagt.                                                                                                                                                                    |
| **[Tuya TPA10](/da/hardware/panels/tuya/tpa10/)**                                                                                                         | `vol-up` og tænd/sluk på siden eller kanten                                            | Hold **den fysiske knap nederst til højre** inde ved opstart med strøm fra **bagpladen på væggen** for Androids gendannelsestilstand, eller ved tilslutning af **udelukkende USB-C-strøm** (med panelet taget af bagpladen) for Rockchip Loader-tilstand. | Brug `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`, når ADB svarer, eller `RKDevTool` / `rkdeveloptool` via USB-C OTG.                                                                                                                                                   | Slet aldrig `vendor_storage`, og bland ikke `boot`-, `dtbo`- og `vbmeta`-images fra forskellige, inkompatible hardwarerevisioner. Producentens opdateringer `2.9.604` og `3.x` erstatter build `2.6.8`. Tjek [TPA10-siden](/da/hardware/panels/tuya/tpa10/), før du accepterer producentens opdateringer.                 |
| **[Shelly Wall Display-familien](/da/hardware/panels/shelly/)**                                                                                           | Ingen (undtagen fire sideknapper på XL)                                                | Hvis du kan nå panelet via netværket, så brug Shellys nulstilling på panelet eller en lokal HTTP-anmodning med `POST /rpc/Shelly.FactoryReset`. Hvis ADB svarer, så deaktivér eller fjern den defekte app, og aktivér `com.shelly.walldisplay` igen.      | Shelly udgiver ingen officielle, komplette fabriksimages til Rockchip eller MediaTek. Firmware til V2 / X2i kan **ikke** starte gendannelse via fem afbrudte opstarter.                                                                                                                              | **Advarsel for firmware `2.8.6` og `2.8.7`.** `Shelly.UninstallAllUpdates` er fjernet. En fabriksnulstilling nedgraderer **ikke** `/system/priv-app` til `2.8.5`. Kopiér aldrig partitionerne `security` eller `trust` mellem enheder.                                                                                    |
| **[Meta Portal-familien](/da/hardware/panels/meta/)**                                                                                                     | Fysiske knapper til lydstyrke op/ned og tænd/sluk og mikrofondæmpning                  | Ved fastlåst software kan du bruge ADB via USB-C (`Settings → Debug → ADB enabled`) eller genstarte fysisk.                                                                                                                                               | Bootloaderen er låst. Ejeren kan ikke flashe et firmwareimage.                                                                                                                                                                                                                                       | **Fabriksnulstil ikke en fungerende Meta Portal**, medmindre du har kontrolleret, at Metas loginservere stadig aktiverer din konto. En fabriksnulstilling sletter klargøringen og efterlader panelet på Metas online-loginskærm.                                                                                          |
| **[Lenovo ThinkSmart View](/da/hardware/panels/lenovo/thinksmart-view/) og [Amazon Echo Show](/da/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Fysiske knapper til lydstyrke op og ned                                                | Hold **lydstyrke op** eller **lydstyrke ned** inde ved opstart (afhængigt af modellen) for at åbne LineageOS Recovery.                                                                                                                                    | Vælg **Apply update → Apply from ADB**, og kør `adb -s "$TARGET" sideload lineage.zip` for at reparere systemet uden at slette dine data.                                                                                                                                                            | Gælder kun enheder, der allerede kører LineageOS, som ejeren har klargjort. Gælder ikke låst fabriksfirmware.                                                                                                                                                                                                             |

## Sikkerhedskopiering og gendannelse af partitioner

Læs først [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/), hvis du vil sikkerhedskopiere eller gendanne enkelte partitioner på et understøttet Rockchip-panel, der allerede kan starte. Hvis du gendanner enkelte partitioner i stedet for et helt fabriksimage, må du aldrig slette `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` eller `updatekey` eller flashe dem med images fra andre enheder.
