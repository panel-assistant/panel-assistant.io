---
title: 'Amazon Fire HD 10 (11. generasjon)'
description: 'Maskinvarefakta og oppsettveiledning for veggpanel for Amazon Fire HD 10 (11. generasjon, 2021, KFTRWI / trona) med Fire OS 7.3.3.1, inkludert Smart Suspend, Doze, låseskjermbegrensninger, Show Mode, plassering av Hall-sensor, batteripleie og trygg begrensning av leverandørpakker.'
vendor: Amazon
model: 'Fire HD 10 (11. gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 tommer, 1200 × 1920'
support: Ikke testet
root: 'Ingen på standard Fire OS (låst bootloader, SELinux i enforcing-modus); USB ADB er nok for oppsett'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 på Fire OS 7.3.3.1'
webview_can_reach: 'Låst til com.amazon.webview.chromium; oppdateringer kommer bare fra Amazon OTA eller Amazon Appstore (under Home Assistant 2026.12 sin moderne grense på Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Ikke testet.** Alt på denne siden kommer fra statisk analyse av standard Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) og publiserte maskinvarespesifikasjoner; ingen fysisk enhet har vært kjørt på testbenken vår ennå. I Panel Assistant 1.1 matcher den innebygde profilen `amazon-fire-hd-10-trona` automatisk modell `KFTRWI` på kortet `trona`. Den matcher ikke 11. generasjons Fire HD 10 Plus (`KFTRPWI`) eller andre Fire-generasjoner.
:::

Amazon Fire HD 10 (11. generasjon, 2021, modell `KFTRWI`, kodenavn `trona`) er et 10,1-tommers 1200×1920 forbrukernettbrett med MediaTek MT8183, 3 GB RAM, 32 GB intern eMMC-lagring, omgivelseslyssensor, akselerometer, 6300 mAh batteri, doble mikrofoner samt front- og bakkamera. I motsetning til Echo Show-enheter med Fire OS har standard Fire OS på Fire HD 10 Developer Options og USB-feilsøking, slik at Panel Assistant kan installeres direkte over USB uten å låse opp eller flashe nettbrettet på nytt.

Å kjøre et Fire-nettbrett som et døgnkontinuerlig Home Assistant-veggpanel krever at man omgår flere standardinnstillinger i Fire OS for strømstyring, låseskjerm og launcher. Gå gjennom sjekklisten for [veggpaneloppsett](#wall-panel-setup-on-fire-os-7331) nedenfor før du monterer nettbrettet på veggen.

## Maskinvareoversikt

|              |                                                                                                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell       | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, pakke `com.amazon.trona.android.os`)                                                                                    |
| SoC          | MediaTek **MT8183**, 8 kjerner (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                 |
| RAM          | **3 GB** (omtrent 2,86 GB tilgjengelig, ingen swap)                                                                                                                                    |
| Lagring      | **32 GB** eMMC (`24 GiB` `/data`, ext4 med `noatime`, uten `dirsync`, uten `discard`); SELinux i enforcing-modus blokkerer sysfs-noder for eMMC-slitasje, så telemetri bruker `StatFs` |
| Skjerm       | **1200×1920** nativ stående IPS LCD, 10,1 tommer, 240 dpi basistetthet, 60 Hz, automatisk rotasjon støttes; lysstyrke via `Settings.System` (`3`–`255`, standard `77`)                 |
| Android      | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), produksjons-`user`-bygg, SELinux enforcing, `arm64-v8a` + `armeabi-v7a`                                                         |
| WebView      | **Kun `com.amazon.webview.chromium`** (Chromium **120** på `PS7331.4494N`); Google Play og AOSP `com.android.webview` kan ikke velges                                                  |
| TLS-røtter   | 134 system-CA-er inkludert **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) mangler                                                                                    |
| Sensorer     | **Omgivelseslys** (`TYPE_LIGHT`, MTK), **akselerometer** (`TYPE_ACCELEROMETER`, MTK), **magnetisk deksel-Hall-bryter**. **Ingen nærhetssensor, gyroskop eller kompass**                |
| Kameraer     | **2 MP frontkamera** (`Camera2 FULL`, 1600×1200, valgfri kamerastrøm eller vekking ved bevegelse) og **5 MP bakkamera** (`Camera2 FULL`, 2592×1944, tildekket ved innfelt montering)   |
| Lyd          | Doble innebygde mikrofoner, høyttalere, 3,5 mm-utgang, USB-C- og Bluetooth-lyd; **25 medievolumtrinn** (`ro.config.media_vol_steps=25`) med sikkert volum aktivt                       |
| Batteri      | **6300 mAh** Li-ion eksponert via `BatteryManager` (entiteter for nivå, status, temperatur, helse og ekstern strøm i Home Assistant)                                                   |
| Radioer      | Tobånds Wi-Fi (`wlan0`), Bluetooth / BLE; kablet Ethernet mulig via USB-C OTG Ethernet/PD-splitter                                                                                     |
| Tilkoblinger | **USB-C** (ADB, lading, OTG, væskedeteksjon), microSD-spor, 3,5 mm lydutgang                                                                                                           |
| Knapper      | Av/på, Volum opp, Volum ned; ingen haptisk vibrator                                                                                                                                    |
| Root         | Ingen på standard Fire OS (låst bootloader, `ro.adb.secure=1`, SELinux enforcing)                                                                                                      |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Veggpaneloppsett på Fire OS 7.3.3.1

### 1. Aktiver USB-feilsøking og installer Panel Assistant

1. Åpne **Settings › Device Options › About Fire Tablet** og trykk på **Serial Number** sju ganger for å låse opp Developer Options.
2. Åpne **Settings › Device Options › Developer Options** og slå på **Enable ADB** (USB-feilsøking).
3. Koble nettbrettet til datamaskinen med en USB-C-datakabel, godta feilsøkingsforespørselen på skjermen, og installer Panel Assistant med [USB-installeren](/nb/install/install-over-usb/).

Fordi standard Fire OS ikke har root og fjerner nettverks-ADB ved omstart, må du regne med å koble til på nytt over USB hvis en omstart bryter nettverksfeilsøkingen før en appoppdatering (se [et panel som ikke kan oppdateres](/nb/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)).

### 2. Deaktiver Fire OS Smart Suspend (hindrer nattlig Wi-Fi-frakobling)

Fire OS aktiverer **Smart Suspend** som standard (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, forhåndsdefinert nattplan). Når funksjonen står på, kobler nettbrettet fra Wi-Fi i hvileperioder og om natten, slik at panelet faller ut som frakoblet i Home Assistant.

Slå av Smart Suspend i **Settings › Battery › Smart Suspend**. Der ADB tillater det, kan du også bekrefte `smartsuspend_enabled=0` og `smartsuspend_auto_wifi_enabled=0`, eller holde nettbrettet våkent på veggstrøm.

### 3. Gi Panel Assistant unntak fra Doze (Fire OS Smart Idle)

Fire OS setter `config_AmazonSmartIdle_bypass_motion=true`, som lar et stillestående veggmontert nettbrett gå raskt inn i Deep Doze selv om bevegelsessensorene er i ro. Gi Panel Assistant unntak fra batterioptimalisering i Fire OS-innstillingene, eller legg det til i Doze-hvitelisten over USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Begrensning for overlegg på låseskjerm og Special Offers-reklame

Fire OS setter `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, som hindrer tredjepartsapper i å vises over låseskjermen (`FLAG_SHOW_WHEN_LOCKED`). Reklamefinansierte Fire-nettbrett kjører også Special Offers (`com.amazon.kindle.kso`), som legger inn annonser på låseskjermen og ikke kan deaktiveres med `pm disable-user` på Fire OS 7.3.2.2+.

For pålitelig vekking rett til dashbordet bør du bruke en reklamefri låseskjerm (fjern Special Offers via Amazon-kontoen din eller enhetsinnstillingene) og sette **Screen Lock** til **None**. Hvis du ikke kan fjerne låseskjermreklamen, hold skjermen våken på veggstrøm og demp den til Panel Assistants minimumslysstyrke (`3` på `3`–`255`-skalaen i `Settings.System`) i stedet for å la Android gå i dvale til låseskjermen.

### 5. Deaktiver Show Mode, Alexa Hands-Free og skjermsparer (Dreams)

Fire OS aktiverer skjermsparer / Dreams ved dokking eller strømoverganger som standard (`config_dreamsActivatedOnDockByDefault=true`), og Show Mode (`com.amazon.alexa.multimodal.gemini`) kan ta forgrunnsfokus bort fra Home Assistant når strømmen slås av og på igjen. Slå av **Alexa Hands-Free**, **Show Mode** og **Screen Saver / Dreams** i Fire OS-innstillingene, og deaktiver eventuelt `com.amazon.alexa.multimodal.gemini` ved hjelp av listen for [trygg begrensning av leverandørapper](#safe-rootless-vendor-app-taming-fire-os-7322) nedenfor.

### 6. Unngå magnetiske fester nær Hall-sensoren og USB-C-porter i fuktige rom

Fire HD 10 har en **Hall-sensor** for magnetisk deksel med `config_lidControlsSleep=true`. Et magnetisk veggfeste plassert nær Hall-sensoren utløser umiddelbar skjermdvale og motarbeider innstillinger for å holde skjermen våken. Test magnetplasseringen med skjermen på før endelig montering, eller bruk en ikke-magnetisk veggramme.

Fire OS aktiverer også **USB-C-væskedeteksjon** (`com.amazon.feature.liquiddetection`), som kan stanse USB-C-lading hvis det registreres fuktighet i porten. Vær forsiktig ved montering på fuktige bad eller kjøkken, og hold USB-C-kontakten tørr og godt ventilert.

### 7. Beskytt 6300 mAh-batteriet med en smartplugg (20–80 %)

Standard Fire OS har ingen root-tilgang til sysfs-ladegrense, så å la et 6300 mAh Li-ion-nettbrett stå tilkoblet på 100 % kontinuerlig fremskynder batterisvelling. I Panel Assistant 1.1 deklarerer profilen `amazon-fire-hd-10-trona` det faktiske batteriet og eksponerer entitetene **Battery level**, **Battery status**, **Battery temperature**, **Battery health** og **External power** til Home Assistant.

Koble nettbrettets lader gjennom en Home Assistant-smartplugg og automatiser den til å slå av ladingen ved **80 %** og på igjen ved **20 %**. Hold øye med batteritemperaturentiteten inne i lukkede veggrammer.

## Skjerm, lyd, sensorer, WebView og HTTPS

- **Lysstyrke (`3`–`255`, `Settings.System`):** Nettbrettet eksponerer ingen `/sys/class/backlight`-node. Lysstyrken styres via Androids `Settings.System.SCREEN_BRIGHTNESS` med maskinvaregulv `3` (standard `77`), så profilen setter `min_brightness: 3` og `backlight.route: setting`.
- **Medievolum (25 trinn):** Fire OS konfigurerer `ro.config.media_vol_steps=25` i stedet for AOSPs 15, med sikkert medievolum aktivt. Panel Assistant leser `AudioManager.getStreamMaxVolume()` dynamisk slik at volumprosentene i Home Assistant tilordnes rent på tvers av alle 25 trinnene.
- **Sensorer og valgfritt frontkamera:** Omgivelseslyssensoren (`TYPE_LIGHT`) støtter adaptiv lysstyrke og lux-rapportering til Home Assistant, og akselerometeret støtter stående eller liggende montering. Det finnes **ingen maskinvarebasert nærhetssensor**, gyroskop, magnetometer eller vibrator; bruk berøring, eksterne tilstedeværelsesutløsere i Home Assistant eller det valgfrie 2 MP frontkameraet (`Camera2 FULL`, av som standard i Configure) der du ønsker kameravisning eller bevegelsesutløsere.
- **Lagringstelemetri:** `/data` (`24 GiB`, ext4 uten `dirsync` eller `discard`) har lavere risiko for flash-slitasje enn 8 GB veggpaneler med `dirsync`. Fordi SELinux i enforcing-modus hindrer vanlige apper i å lese `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, faller Panel Assistant rent tilbake til `StatFs("/data")` for ledig og total plass uten gjentatte feillogger. Merk at `/cache` (`519 MiB`) kan ligge nær 98 % full på grunn av mellomlagrede Fire OS OTA-avbildninger; dette er normalt på standard fastvare.
- **WebView (kun `com.amazon.webview.chromium`) og Let's Encrypt TLS:** `config_webview_packages.xml` tillater **kun `com.amazon.webview.chromium`**. Prøv aldri å sideinnlaste `com.android.webview` eller `com.google.android.webview` — Android ignorerer dem, og Panel Assistant avviser dem under denne profilen. Fire OS `7.3.3.1` leveres med Chromium **120**, som tegner Home Assistant-dashbord i dag, men ligger under Home Assistants [moderne frontend-grense](/nb/hardware/guides/home-assistant-frontend-floor/) (Chromium 132 i 2026.12), slik at Home Assistant leverer den eldre versjonen med mindre Amazon sender ut en nyere WebView via OTA eller Amazon Appstore. For omvendte HTTPS-proxyer, lever et standardsertifikat kjedet til **ISRG Root X1** (`6187b673.0` finnes); **ISRG Root X2** (`8794b4e3.0`) mangler i CA-lageret i Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Trygg rootløs begrensning av leverandørapper (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 og nyere (inkludert 7.3.3.1) håndhever `LauncherHijackPreventer` og `ControlProtectedPackagesCallback` i `system_server`. Forsøk på å kjøre `pm disable-user --user 0` på Amazons beskyttede pakker feiler med hensikt. Panel Assistants Fire HD 10-profil utelater alle beskyttede pakker fra begrensningsforhåndsinnstillingene sine slik at førstegangsoppsettet aldri treffer falske feil.

- **Beskyttet på Fire OS 7.3.2.2+ (ikke prøv å deaktivere):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Bruk våken kioskmodus, skjermfesting (Screen Pinning), forgrunnsgjenoppretting via tilgjengelighet (Accessibility) eller Device Owner-klargjøring (rett etter tilbakestilling til fabrikkinnstillingene og før pålogging på en Amazon-konto) i stedet for å prøve å deaktivere Fire Launcher.
- **Behold aktivert (påkrevd for stabilitet i OS, WebView og brukergrensesnitt):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Nylige/Oversikt), `com.amazon.platform` og `com.amazon.venezia` (hvis du baserer deg på Amazon Appstore for oppdateringer til `com.amazon.webview.chromium`).
- **Trygt å deaktivere over USB ADB for dedikert bruk som veggdashbord (kan reverseres med `pm enable <pkg>`):**
  - _Anbefalt (Show Mode, Alexa, butikkdemo og telemetri):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Valgfritt (forbrukermedier, nettleser, barne- og kontorapper):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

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
