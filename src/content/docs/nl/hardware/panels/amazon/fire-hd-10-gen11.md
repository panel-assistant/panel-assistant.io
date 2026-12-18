---
title: 'Amazon Fire HD 10 (11e generatie)'
description: 'Hardwarespecificaties en handleiding voor het instellen als wandpaneel voor de Amazon Fire HD 10 (11e generatie, 2021, KFTRWI / trona) op Fire OS 7.3.3.1, inclusief Smart Suspend, Doze, vergrendelschermbeperkingen, Show Mode, plaatsing van de Hall-sensor, batterijbeheer en veilig uitschakelen van fabrikantpakketten.'
vendor: Amazon
model: 'Fire HD 10 (11e gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 inch, 1200 × 1920'
support: Niet getest
root: 'Geen op standaard Fire OS (vergrendelde bootloader, SELinux in enforcing-modus); USB ADB is voldoende voor de installatie'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 op Fire OS 7.3.3.1'
webview_can_reach: 'Vergrendeld op com.amazon.webview.chromium; updates komen alleen via Amazon OTA of Amazon Appstore (onder de moderne minimale vereiste van Home Assistant 2026.12 van Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11e gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Niet getest.** Alles op deze pagina is gebaseerd op statische analyse van standaard Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) en gepubliceerde hardwarespecificaties; er is nog geen fysiek exemplaar op onze testbank getest. In Panel Assistant 1.1 komt het meegeleverde profiel `amazon-fire-hd-10-trona` automatisch overeen met model `KFTRWI` op bord `trona`. Het komt niet overeen met de 11e generatie Fire HD 10 Plus (`KFTRPWI`) of andere Fire-generaties.
:::

De Amazon Fire HD 10 (11e generatie, 2021, model `KFTRWI`, codenaam `trona`) is een consumententablet van 10,1 inch met een scherm van 1200×1920 op een MediaTek MT8183 met 3 GB RAM, 32 GB interne eMMC-opslag, een omgevingslichtsensor, een versnellingsmeter, een batterij van 6300 mAh, dubbele microfoons en camera's aan de voor- en achterkant. In tegenstelling tot Echo Show-apparaten met Fire OS biedt standaard Fire OS op de Fire HD 10 ontwikkelaarsopties en USB-foutopsporing, zodat Panel Assistant rechtstreeks via USB kan worden geïnstalleerd zonder de tablet te ontgrendelen of opnieuw te flashen.

Om een Fire-tablet 24/7 als Home Assistant-wandpaneel te gebruiken, moet je om verschillende standaardinstellingen van Fire OS voor energiebeheer, vergrendelscherm en launcher heen werken. Doorloop de checklist voor [wandpaneel instellen](#wall-panel-setup-on-fire-os-7331) hieronder voordat je de tablet aan de muur bevestigt.

## Hardware-overzicht

|                      |                                                                                                                                                                                                           |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model                | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, pakket `com.amazon.trona.android.os`)                                                                                                      |
| SoC                  | MediaTek **MT8183**, 8 cores (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                                      |
| RAM                  | **3 GB** (ongeveer 2,86 GB bruikbaar, geen swap)                                                                                                                                                          |
| Opslag               | **32 GB** eMMC (`24 GiB` `/data`, ext4 met `noatime`, zonder `dirsync`, zonder `discard`); SELinux in enforcing-modus weigert sysfs-slijtagenodes voor eMMC, dus telemetrie gebruikt `StatFs`             |
| Scherm               | **1200×1920** native staand IPS LCD, 10,1 inch, 240 dpi basisdichtheid, 60 Hz, automatische rotatie ondersteund; helderheid via `Settings.System` (`3`–`255`, standaard `77`)                             |
| Android              | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), productie-`user`-build, SELinux in enforcing-modus, `arm64-v8a` + `armeabi-v7a`                                                                    |
| WebView              | **Alleen `com.amazon.webview.chromium`** (Chromium **120** op `PS7331.4494N`); Google Play en AOSP `com.android.webview` kunnen niet worden geselecteerd                                                  |
| TLS-rootcertificaten | 134 systeem-CA's waaronder **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) ontbreekt                                                                                                     |
| Sensoren             | **Omgevingslicht** (`TYPE_LIGHT`, MTK), **versnellingsmeter** (`TYPE_ACCELEROMETER`, MTK), **magnetische Hall-klepschakelaar**. **Geen nabijheidssensor, gyroscoop of kompas**                            |
| Camera's             | **2 MP voorkant** (`Camera2 FULL`, 1600×1200, optionele camerastream of bewegingsdetectie om het scherm te wekken) en **5 MP achterkant** (`Camera2 FULL`, 2592×1944, geblokkeerd bij vlakke wandmontage) |
| Audio                | Dubbele ingebouwde microfoons, luidsprekers, 3,5 mm-aansluiting, USB-C en Bluetooth-audio; **25 stappen voor mediavolume** (`ro.config.media_vol_steps=25`) met veilig volume actief                      |
| Batterij             | **6300 mAh** Li-ion blootgesteld via `BatteryManager` (entiteiten voor niveau, status, temperatuur, conditie en externe voeding in Home Assistant)                                                        |
| Draadloos            | Dual-band Wi-Fi (`wlan0`), Bluetooth / BLE; bekabeld Ethernet mogelijk via een USB-C OTG Ethernet/PD-splitter                                                                                             |
| Aansluitingen        | **USB-C** (ADB, opladen, OTG, vochtdetectie), microSD-sleuf, 3,5 mm-audioaansluiting                                                                                                                      |
| Knoppen              | Aan/uit, volume omhoog, volume omlaag; geen trilmotor                                                                                                                                                     |
| Root                 | Geen op standaard Fire OS (vergrendelde bootloader, `ro.adb.secure=1`, SELinux in enforcing-modus)                                                                                                        |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Wandpaneel instellen op Fire OS 7.3.3.1

### 1. USB-foutopsporing inschakelen en Panel Assistant installeren

1. Open **Settings › Device Options › About Fire Tablet** en tik zeven keer op **Serial Number** om Developer Options (ontwikkelaarsopties) te ontgrendelen.
2. Open **Settings › Device Options › Developer Options** en schakel **Enable ADB** (USB-foutopsporing) in.
3. Sluit de tablet met een USB-C-datakabel aan op je computer, accepteer de melding voor foutopsporing op het scherm en installeer Panel Assistant met het [USB-installatieprogramma](/nl/install/install-over-usb/).

Omdat standaard Fire OS geen root heeft en netwerk-ADB bij elke herstart wist, moet je verwachten de tablet opnieuw via USB aan te sluiten als een herstart netwerkfoutopsporing uitschakelt vóór een app-update (zie [een paneel dat niet kan worden bijgewerkt](/nl/manage/updates-and-recovery/#een-paneel-dat-niet-kan-worden-bijgewerkt)).

### 2. Fire OS Smart Suspend uitschakelen (voorkomt dat Wi-Fi 's nachts uitgaat)

Fire OS schakelt **Smart Suspend** standaard in (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, met een vooraf ingesteld nachtschema). Als dit ingeschakeld blijft, verbreekt de tablet de Wi-Fi-verbinding tijdens inactiviteit en 's nachts, waardoor het paneel offline raakt in Home Assistant.

Schakel Smart Suspend uit via **Settings › Battery › Smart Suspend**. Waar dit via ADB is toegestaan, kun je ook `smartsuspend_enabled=0` en `smartsuspend_auto_wifi_enabled=0` bevestigen, of de tablet wakker houden op netvoeding.

### 3. Panel Assistant uitsluiten van Doze (Fire OS Smart Idle)

Fire OS stelt `config_AmazonSmartIdle_bypass_motion=true` in, waardoor een stilstaande tablet aan de muur snel in Deep Doze kan gaan, zelfs wanneer bewegingssensoren rustig zijn. Sluit Panel Assistant uit van batterijoptimalisatie in de Fire OS-instellingen, of voeg de app via USB ADB toe aan de Doze-whitelist:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Beperking van overlays op het vergrendelscherm en Special Offers-advertenties

Fire OS stelt `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true` in, waardoor apps van derden niet boven het vergrendelscherm mogen worden weergegeven (`FLAG_SHOW_WHEN_LOCKED`). Fire-tablets met advertenties draaien daarnaast Special Offers (`com.amazon.kindle.kso`), dat advertenties op het vergrendelscherm toont en op Fire OS 7.3.2.2+ niet met `pm disable-user` kan worden uitgeschakeld.

Gebruik voor betrouwbaar ontwaken naar het dashboard een advertentievrij vergrendelscherm (verwijder Special Offers via je Amazon-account of apparaatinstellingen) en stel **Screen Lock** in op **None**. Als je de vergrendelschermadvertenties niet kunt verwijderen, houd het scherm dan wakker op netvoeding en dim het tot de minimale helderheid van Panel Assistant (`3` op de `Settings.System`-schaal van `3`–`255`) in plaats van Android in slaapstand naar het vergrendelscherm te laten gaan.

### 5. Show Mode, Alexa Hands-Free en Screen Saver (Dreams) uitschakelen

Fire OS activeert Screen Saver / Dreams standaard bij dock- of stroomwisselingen (`config_dreamsActivatedOnDockByDefault=true`), en Show Mode (`com.amazon.alexa.multimodal.gemini`) kan de voorgrondfocus van Home Assistant wegtrekken wanneer de stroom uit- en weer aangaat. Schakel **Alexa Hands-Free**, **Show Mode** en **Screen Saver / Dreams** uit in de Fire OS-instellingen en schakel optioneel `com.amazon.alexa.multimodal.gemini` uit via de lijst [veilig uitschakelen van fabrikant-apps](#safe-rootless-vendor-app-taming-fire-os-7322) hieronder.

### 6. Vermijd magnetische houders bij de Hall-sensor en USB-C-poorten in vochtige ruimtes

De Fire HD 10 heeft een magnetische **Hall-sensor** voor hoezen met `config_lidControlsSleep=true`. Een magnetische wandhouder in de buurt van de Hall-sensor schakelt het scherm direct in slaapstand en werkt instellingen om het scherm wakker te houden tegen. Test de posities van magneten met het scherm aan vóór de definitieve montage, of gebruik een niet-magnetisch wandframe.

Fire OS schakelt ook **USB-C-vochtdetectie** (`com.amazon.feature.liquiddetection`) in, wat opladen via USB-C kan onderbreken als er vocht in de poort wordt gedetecteerd. Wees voorzichtig bij montage in vochtige badkamers of keukens en houd de USB-C-aansluiting droog en goed geventileerd.

### 7. Bescherm de 6300 mAh-batterij met een slimme stekker (20–80%)

Standaard Fire OS biedt geen root-sysfs-regeling voor een laadlimiet, dus een Li-ion-tablet van 6300 mAh continu op 100% aan de lader laten liggen versnelt het opzwellen van de batterij. In Panel Assistant 1.1 meldt het profiel `amazon-fire-hd-10-trona` de echte batterij aan en stelt de entiteiten **Batterijniveau**, **Batterijstatus**, **Batterijtemperatuur**, **Batterijconditie** en **Externe voeding** beschikbaar in Home Assistant.

Sluit de lader van de tablet aan via een slimme stekker in Home Assistant en automatiseer deze om het opladen uit te schakelen bij **80%** en weer in te schakelen bij **20%**. Houd de entiteit voor batterijtemperatuur in de gaten bij gesloten wandframes.

## Scherm, audio, sensoren, WebView en HTTPS

- **Helderheid (`3`–`255`, `Settings.System`):** De tablet biedt geen `/sys/class/backlight`-node. De helderheid loopt via Android `Settings.System.SCREEN_BRIGHTNESS` met hardwareminimum `3` (standaard `77`), waardoor het profiel `min_brightness: 3` en `backlight.route: setting` instelt.
- **Mediavolume (25 stappen):** Fire OS configureert `ro.config.media_vol_steps=25` in plaats van de 15 van AOSP, met veilig mediavolume actief. Panel Assistant vraagt `AudioManager.getStreamMaxVolume()` dynamisch op zodat volumepercentages in Home Assistant nauwkeurig over alle 25 stappen worden verdeeld.
- **Sensoren en optionele frontcamera:** Omgevingslicht (`TYPE_LIGHT`) ondersteunt adaptieve helderheid en lux-rapportage in Home Assistant, en de versnellingsmeter ondersteunt staande of liggende montage. Er is **geen fysieke nabijheidssensor**, gyroscoop, magnetometer of trilmotor; gebruik aanraking, externe aanwezigheidstriggers uit Home Assistant of de optionele 2 MP-frontcamera (`Camera2 FULL`, standaard uit in Configure) wanneer je camerabeeld of bewegingstriggers wilt gebruiken.
- **Opslagtelemetrie:** `/data` (`24 GiB`, ext4 zonder `dirsync` of `discard`) heeft een lager risico op flashslijtage dan 8 GB-wandpanelen met `dirsync`. Omdat SELinux in enforcing-modus gewone apps verhindert om `/sys/block/mmcblk0/device/{life_time,pre_eol_info}` te lezen, valt Panel Assistant netjes terug op de vrije en totale ruimte via `StatFs("/data")` zonder herhaalde foutmeldingen in de logs. Houd er rekening mee dat `/cache` (`519 MiB`) bijna 98% vol kan zitten door klaargezette Fire OS OTA-images; dat is normaal op standaard firmware.
- **WebView (alleen `com.amazon.webview.chromium`) en Let's Encrypt TLS:** `config_webview_packages.xml` staat **alleen `com.amazon.webview.chromium`** toe. Probeer nooit `com.android.webview` of `com.google.android.webview` te sideloaden — Android negeert ze en Panel Assistant weigert ze onder dit profiel. Fire OS `7.3.3.1` wordt geleverd met Chromium **120**, wat vandaag Home Assistant-dashboards weergeeft, maar onder de [moderne frontend-minimumeis](/nl/hardware/guides/home-assistant-frontend-floor/) van Home Assistant valt (Chromium 132 in 2026.12), waardoor Home Assistant de legacy-build serveert tenzij Amazon een nieuwere WebView uitbrengt via OTA of Amazon Appstore. Gebruik voor HTTPS-reverse-proxies een standaard certificaat met een **ISRG Root X1**-keten (`6187b673.0` is aanwezig); **ISRG Root X2** (`8794b4e3.0`) ontbreekt in de CA-opslag van Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Veilig fabrikant-apps uitschakelen zonder root (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 en hoger (inclusief 7.3.3.1) dwingen `LauncherHijackPreventer` en `ControlProtectedPackagesCallback` af in `system_server`. Pogingen om `pm disable-user --user 0` uit te voeren op beschermde pakketten van Amazon mislukken met opzet. Het Fire HD 10-profiel van Panel Assistant sluit alle beschermde pakketten uit van zijn opruimpresets, zodat er tijdens de eerste configuratie nooit onnodige fouten optreden.

- **Beschermd op Fire OS 7.3.2.2+ (niet proberen uit te schakelen):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Gebruik de wakker-blijvende kioskmodus, Screen Pinning, voorgrondherstel via Toegankelijkheid of Device Owner-provisioning (na een schone fabrieksreset voordat je inlogt op een Amazon-account) in plaats van te proberen Fire Launcher uit te schakelen.
- **Ingeschakeld laten (vereist voor stabiliteit van OS, WebView en UI):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Recent/Overzicht), `com.amazon.platform` en `com.amazon.venezia` (als je op Amazon Appstore rekent voor updates van `com.amazon.webview.chromium`).
- **Veilig uit te schakelen via USB ADB voor gebruik als dedicated wanddashboard (omkeerbaar met `pm enable <pkg>`):**
  - _Aanbevolen (Show Mode, Alexa, Retail Demo en telemetrie):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Optioneel (consumentenmedia, browser, kinder- en kantoor-apps):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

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
