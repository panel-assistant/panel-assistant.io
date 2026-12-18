---
title: 'Amazon Fire HD 10 (11. generation)'
description: 'Hardwarefakta og guide til vægpanelopsætning for Amazon Fire HD 10 (11. generation, 2021, KFTRWI / trona) på Fire OS 7.3.3.1, herunder Smart Suspend, Doze, begrænsninger på låseskærmen, Show Mode, placering af Hall-sensor, batteripleje og sikker tæmning af producentpakker.'
vendor: Amazon
model: 'Fire HD 10 (11. gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1", 1200 × 1920'
support: Ikke testet
root: 'Ingen på standard Fire OS (låst bootloader, håndhævende SELinux); USB ADB er nok til opsætning'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 på Fire OS 7.3.3.1'
webview_can_reach: "Låst til com.amazon.webview.chromium; opdateringer kommer kun fra Amazon OTA eller Amazon Appstore (under Home Assistant 2026.12's moderne minimumskrav på Chromium 132)"
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Ikke testet.** Alt på denne side stammer fra statisk analyse af standard Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) og offentliggjorte hardwarespecifikationer; ingen fysisk enhed har endnu været på vores testbænk. I Panel Assistant 1.1 matcher den medfølgende `amazon-fire-hd-10-trona`-profil automatisk modellen `KFTRWI` på kortet `trona`. Den matcher ikke 11. generations Fire HD 10 Plus (`KFTRPWI`) eller andre Fire-generationer.
:::

Amazon Fire HD 10 (11. generation, 2021, model `KFTRWI`, kodenavn `trona`) er en 10,1-tommers 1200×1920 forbrugertablet med en MediaTek MT8183, 3 GB RAM, 32 GB intern eMMC-lagerplads, en sensor til omgivende lys, et accelerometer, et 6300 mAh-batteri, dobbelte mikrofoner samt front- og bagkamera. I modsætning til Fire OS Echo Show-enheder har standard Fire OS på Fire HD 10 udviklerindstillinger og USB-fejlfinding, så Panel Assistant kan installeres direkte over USB uden at låse tabletten op eller flashe den om.

At køre en Fire-tablet som et 24/7 Home Assistant-vægpanel kræver, at man omgår flere standardindstillinger i Fire OS for strømstyring, låseskærm og launcher. Gennemgå tjeklisten til [vægpanelopsætning](#wall-panel-setup-on-fire-os-7331) nedenfor, før du monterer tabletten på væggen.

## Hardwareoversigt

|                     |                                                                                                                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model               | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, pakke `com.amazon.trona.android.os`)                                                                                |
| SoC                 | MediaTek **MT8183**, 8 kerner (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                              |
| RAM                 | **3 GB** (ca. 2,86 GB tilgængelig, ingen swap)                                                                                                                                     |
| Lagerplads          | **32 GB** eMMC (`24 GiB` `/data`, ext4 med `noatime`, ingen `dirsync`, ingen `discard`); håndhævende SELinux blokerer eMMC sysfs-slidnoder, så telemetri bruger `StatFs`           |
| Skærm               | **1200×1920** nativ stående IPS LCD, 10,1", 240 dpi basistæthed, 60 Hz, autorotation understøttet; lysstyrke via `Settings.System` (`3`–`255`, standard `77`)                      |
| Android             | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), produktions-`user`-build, SELinux håndhævende, `arm64-v8a` + `armeabi-v7a`                                                  |
| WebView             | **Kun `com.amazon.webview.chromium`** (Chromium **120** på `PS7331.4494N`); Google Play og AOSP `com.android.webview` kan ikke vælges                                              |
| TLS-rodcertifikater | 134 system-CA'er inklusive **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) mangler                                                                                |
| Sensorer            | **Omgivende lys** (`TYPE_LIGHT`, MTK), **accelerometer** (`TYPE_ACCELEROMETER`, MTK), **Hall-magnetkontakt til cover**. **Ingen nærhedssensor, gyroskop eller kompas**             |
| Kameraer            | **2 MP frontkamera** (`Camera2 FULL`, 1600×1200, valgfri kamerastream eller bevægelsesvækningsinput) og **5 MP bagkamera** (`Camera2 FULL`, 2592×1944, blokeret ved planmontering) |
| Lyd                 | Dobbelte indbyggede mikrofoner, højttalere, 3,5 mm jackstik, USB-C og Bluetooth-lyd; **25 medielydstyrketrin** (`ro.config.media_vol_steps=25`) med sikker lydstyrke aktiv         |
| Batteri             | **6300 mAh** Li-ion eksponeret via `BatteryManager` (entiteter for niveau, status, temperatur, sundhed og ekstern strøm i Home Assistant)                                          |
| Trådløst            | Dual-band Wi-Fi (`wlan0`), Bluetooth / BLE; kablet Ethernet muligt via USB-C OTG Ethernet/PD-splitter                                                                              |
| Porte               | **USB-C** (ADB, opladning, OTG, væskedetektering), microSD-kortplads, 3,5 mm lydstik                                                                                               |
| Knapper             | Tænd/sluk, lydstyrke op, lydstyrke ned; ingen haptisk vibrator                                                                                                                     |
| Root                | Ingen på standard Fire OS (låst bootloader, `ro.adb.secure=1`, håndhævende SELinux)                                                                                                |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Vægpanelopsætning på Fire OS 7.3.3.1

### 1. Aktivér USB-fejlfinding og installér Panel Assistant

1. Åbn **Settings › Device Options › About Fire Tablet**, og tryk på **Serial Number** syv gange for at låse Developer Options op.
2. Åbn **Settings › Device Options › Developer Options**, og slå **Enable ADB** (USB-fejlfinding) til.
3. Tilslut tabletten til din computer med et USB-C-datakabel, godkend fejlfindingsprompten på skærmen, og installér Panel Assistant med [USB-installationsprogrammet](/da/install/install-over-usb/).

Da standard Fire OS ikke har root-adgang og nulstiller netværks-ADB ved genstart, må du forvente at tilslutte via USB igen, hvis en genstart afbryder netværksfejlfinding før en appopdatering (se [et panel, der ikke kan opdateres](/da/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)).

### 2. Deaktivér Fire OS Smart Suspend (forhindrer slukning af Wi-Fi om natten)

Fire OS aktiverer **Smart Suspend** som standard (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, foruddefineret natplan). Hvis funktionen forbliver aktiveret, afbryder tabletten Wi-Fi ved inaktivitet og om natten, hvilket gør panelet offline i Home Assistant.

Slå Smart Suspend fra i **Settings › Battery › Smart Suspend**. Hvor det er tilladt over ADB, kan du også bekræfte `smartsuspend_enabled=0` og `smartsuspend_auto_wifi_enabled=0`, eller holde tabletten vågen på vægstrøm.

### 3. Undtag Panel Assistant fra Doze (Fire OS Smart Idle)

Fire OS indstiller `config_AmazonSmartIdle_bypass_motion=true`, hvilket lader en stationær vægmonteret tablet gå hurtigt i Deep Doze, selv når bevægelsessensorerne er i ro. Undtag Panel Assistant fra batterioptimering i Fire OS-indstillingerne, eller føj den til Doze-hvidlisten over USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Begrænsning på låseskærmsoverlay og Special Offers-reklamer

Fire OS indstiller `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, hvilket forhindrer tredjepartsapps i at blive vist over låseskærmen (`FLAG_SHOW_WHEN_LOCKED`). Reklamefinansierede Fire-tablets kører også Special Offers (`com.amazon.kindle.kso`), som indsætter reklamer på låseskærmen og ikke kan deaktiveres med `pm disable-user` på Fire OS 7.3.2.2+.

For pålidelig vækning direkte til dashboardet skal du bruge en reklamefri låseskærm (fjern Special Offers via din Amazon-konto eller enhedsindstillingerne) og sætte **Screen Lock** til **None**. Hvis du ikke kan fjerne reklamerne på låseskærmen, skal du holde skærmen vågen på vægstrøm og dæmpe den til Panel Assistants minimumslysstyrke (`3` på `3`–`255` `Settings.System`-skalaen) i stedet for at lade Android gå i dvale til låseskærmen.

### 5. Deaktivér Show Mode, Alexa Hands-Free og Screen Saver (Dreams)

Fire OS aktiverer Screen Saver / Dreams ved dock- eller strømskift som standard (`config_dreamsActivatedOnDockByDefault=true`), og Show Mode (`com.amazon.alexa.multimodal.gemini`) kan stjæle forgrundsfokus fra Home Assistant, når strømmen afbrydes og tilsluttes igen. Slå **Alexa Hands-Free**, **Show Mode** og **Screen Saver / Dreams** fra i Fire OS-indstillingerne, og deaktivér eventuelt `com.amazon.alexa.multimodal.gemini` ved hjælp af listen over [sikker tæmning af producentapps](#safe-rootless-vendor-app-taming-fire-os-7322) nedenfor.

### 6. Undgå magnetbeslag nær Hall-sensoren og USB-C-porte i fugtige rum

Fire HD 10 har en magnetisk cover-**Hall-sensor** med `config_lidControlsSleep=true`. Et magnetisk vægbeslag placeret nær Hall-sensoren udløser øjeblikkelig skærmdvale og modarbejder indstillinger for at holde skærmen vågen. Test magnetplaceringer med skærmen tændt før endelig montering, eller brug en ikke-magnetisk vægramme.

Fire OS aktiverer også **USB-C-væskedetektering** (`com.amazon.feature.liquiddetection`), som kan sætte USB-C-opladning på pause, hvis der registreres fugt i porten. Vær forsigtig ved montering i fugtige badeværelser eller køkkener, og hold USB-C-stikket tørt og godt ventileret.

### 7. Beskyt 6300 mAh-batteriet med en smart-stikkontakt (20–80 %)

Standard Fire OS giver ingen root-baseret sysfs-styring af opladningsgrænse, så hvis en 6300 mAh Li-ion-tablet sidder konstant tilsluttet ved 100 %, fremskynder det opsvulmning af batteriet. I Panel Assistant 1.1 deklarerer `amazon-fire-hd-10-trona`-profilen det rigtige batteri og eksponerer entiteterne **Batteriniveau**, **Batteristatus**, **Batteritemperatur**, **Batterisundhed** og **Ekstern strøm** til Home Assistant.

Tilslut tablettens oplader gennem en Home Assistant-smart-stikkontakt, og automatisér den til at slukke opladningen ved **80 %** og tænde den igen ved **20 %**. Hold øje med entiteten for batteritemperatur inde i lukkede vægrammer.

## Skærm, lyd, sensorer, WebView og HTTPS

- **Lysstyrke (`3`–`255`, `Settings.System`):** Tabletten eksponerer ingen `/sys/class/backlight`-node. Lysstyrken styres gennem Androids `Settings.System.SCREEN_BRIGHTNESS` med hardwareminimum `3` (standard `77`), så profilen sætter `min_brightness: 3` og `backlight.route: setting`.
- **Medielydstyrke (25 trin):** Fire OS konfigurerer `ro.config.media_vol_steps=25` i stedet for AOSP's 15, med sikker medielydstyrke aktiv. Panel Assistant forespørger `AudioManager.getStreamMaxVolume()` dynamisk, så Home Assistants lydstyrkeprocenter afbildes rent hen over alle 25 trin.
- **Sensorer og valgfrit frontkamera:** Sensor til omgivende lys (`TYPE_LIGHT`) understøtter adaptiv lysstyrke og lux-rapportering til Home Assistant, og accelerometeret understøtter stående eller liggende montering. Der er **ingen hardware-nærhedssensor**, gyroskop, magnetometer eller vibrator; brug berøring, eksterne tilstedeværelsesudløsere fra Home Assistant eller det valgfrie 2 MP frontkamera (`Camera2 FULL`, slået fra som standard under Konfigurer), hvis du ønsker kamerabaseret visning eller bevægelsesudløsere.
- **Lagertelemetri:** `/data` (`24 GiB`, ext4 uden `dirsync` eller `discard`) medfører lavere risiko for flash-slid end 8 GB `dirsync`-vægpaneler. Fordi håndhævende SELinux blokerer almindelige apps fra at læse `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, falder Panel Assistant rent tilbage på `StatFs("/data")` for ledig og samlet plads uden gentagne fejllogger. Bemærk, at `/cache` (`519 MiB`) kan ligge tæt på 98 % fuld på grund af klargjorte Fire OS OTA-images; det er normalt på standardfirmware.
- **WebView (kun `com.amazon.webview.chromium`) og Let's Encrypt TLS:** `config_webview_packages.xml` tillader **kun `com.amazon.webview.chromium`**. Forsøg aldrig at sideload `com.android.webview` eller `com.google.android.webview` — Android ignorerer dem, og Panel Assistant afviser dem under denne profil. Fire OS `7.3.3.1` leveres med Chromium **120**, som viser Home Assistant-dashboards i dag, men ligger under Home Assistants [moderne frontend-minimumskrav](/da/hardware/guides/home-assistant-frontend-floor/) (Chromium 132 i 2026.12), så Home Assistant leverer legacy-udgaven, medmindre Amazon udsender en nyere WebView via OTA eller Amazon Appstore. Til HTTPS reverse proxies skal du levere et standardcertifikat kædet til **ISRG Root X1** (`6187b673.0` findes); **ISRG Root X2** (`8794b4e3.0`) mangler i CA-lageret på Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Sikker tæmning af producentapps uden root (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 og nyere (inklusive 7.3.3.1) håndhæver `LauncherHijackPreventer` og `ControlProtectedPackagesCallback` i `system_server`. Forsøg på at køre `pm disable-user --user 0` på Amazons beskyttede pakker fejler med vilje. Panel Assistants Fire HD 10-profil udelader alle beskyttede pakker fra sine tæmningsforudindstillinger, så opsætningen aldrig rammer falske fejl.

- **Beskyttet på Fire OS 7.3.2.2+ (forsøg ikke at deaktivere):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Brug hold-vågen kiosktilstand, skærmfastgørelse (Screen Pinning), forgrundsgendannelse via tilgængelighed eller Device Owner-klargøring (efter en frisk fabriksnulstilling før login på en Amazon-konto) i stedet for at forsøge at deaktivere Fire Launcher.
- **Hold aktiveret (påkrævet for OS-, WebView- og UI-stabilitet):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Seneste/Oversigt), `com.amazon.platform` og `com.amazon.venezia` (hvis du er afhængig af Amazon Appstore til opdateringer af `com.amazon.webview.chromium`).
- **Sikkert at deaktivere over USB ADB ved dedikeret vægdashboard-brug (kan fortrydes med `pm enable <pkg>`):**
  - _Anbefalet (Show Mode, Alexa, Retail Demo og telemetri):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Valgfrit (forbrugermedier, browser, børne- og kontorapps):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
