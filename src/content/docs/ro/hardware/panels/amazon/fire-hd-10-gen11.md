---
title: 'Amazon Fire HD 10 (generația a 11-a)'
description: 'Date hardware și ghid de configurare ca panou de perete pentru Amazon Fire HD 10 (generația a 11-a, 2021, KFTRWI / trona) pe Fire OS 7.3.3.1, acoperind Smart Suspend, Doze, restricțiile ecranului de blocare, Show Mode, poziționarea senzorului Hall, protejarea bateriei și limitarea în siguranță a pachetelor producătorului.'
vendor: Amazon
model: 'Fire HD 10 (gen. a 11-a), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 inchi, 1200 × 1920'
support: Netestat
root: 'Fără root pe Fire OS stock (bootloader blocat, SELinux în mod enforcing); USB ADB este suficient pentru configurare'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 pe Fire OS 7.3.3.1'
webview_can_reach: 'Blocat la com.amazon.webview.chromium; actualizările vin doar prin Amazon OTA sau Amazon Appstore (sub pragul modern Home Assistant 2026.12 de Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (gen. a 11-a)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Netestat.** Tot ce se află pe această pagină provine din analiza statică a Fire OS 7.3.3.1 stock (`PS7331.4494N`, Android 9 / API 28) și din specificațiile hardware publicate; nicio unitate fizică nu a fost rulată încă pe bancul nostru de test. În Panel Assistant 1.1, profilul inclus `amazon-fire-hd-10-trona` se potrivește automat cu modelul `KFTRWI` pe placa `trona`. Nu se potrivește cu Fire HD 10 Plus generația a 11-a (`KFTRPWI`) sau cu alte generații Fire.
:::

Amazon Fire HD 10 (generația a 11-a, 2021, model `KFTRWI`, nume de cod `trona`) este o tabletă de consum de 10,1 inchi, 1200×1920, cu MediaTek MT8183, 3 GB RAM, 32 GB stocare internă eMMC, senzor de lumină ambientală, accelerometru, baterie de 6300 mAh, microfoane duale și camere față și spate. Spre deosebire de dispozitivele Echo Show cu Fire OS, Fire OS stock de pe Fire HD 10 oferă Opțiuni dezvoltator și depanare USB, astfel încât Panel Assistant poate fi instalat direct prin USB fără a debloca sau rescrie tableta.

Rularea unei tablete Fire ca panou de perete Home Assistant 24/7 necesită ocolirea mai multor setări implicite ale Fire OS pentru alimentare, ecranul de blocare și launcher. Parcurgeți lista de verificare [configurarea ca panou de perete](#wall-panel-setup-on-fire-os-7331) de mai jos înainte de a monta tableta pe perete.

## Rezumat hardware

|                          |                                                                                                                                                                                                |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model                    | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, pachet `com.amazon.trona.android.os`)                                                                                           |
| SoC                      | MediaTek **MT8183**, 8 nuclee (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                          |
| RAM                      | **3 GB** (aproximativ 2,86 GB utilizabili, fără swap)                                                                                                                                          |
| Stocare                  | **32 GB** eMMC (`24 GiB` `/data`, ext4 cu `noatime`, fără `dirsync`, fără `discard`); SELinux în mod enforcing blochează nodurile sysfs de uzură eMMC, astfel că telemetria folosește `StatFs` |
| Ecran                    | **1200×1920** IPS LCD nativ portret, 10,1 inchi, densitate de bază 240 dpi, 60 Hz, rotire automată suportată; luminozitate prin `Settings.System` (`3`–`255`, implicit `77`)                   |
| Android                  | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), build `user` de producție, SELinux în mod enforcing, `arm64-v8a` + `armeabi-v7a`                                                        |
| WebView                  | **Doar `com.amazon.webview.chromium`** (Chromium **120** pe `PS7331.4494N`); Google Play și AOSP `com.android.webview` nu pot fi selectate                                                     |
| Certificate rădăcină TLS | 134 CA-uri de sistem, inclusiv **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) lipsește                                                                                       |
| Senzori                  | **Lumină ambientală** (`TYPE_LIGHT`, MTK), **accelerometru** (`TYPE_ACCELEROMETER`, MTK), **comutator magnetic Hall pentru husă**. **Fără senzor de proximitate, giroscop sau busolă**         |
| Camere                   | **2 MP frontală** (`Camera2 FULL`, 1600×1200, flux video opțional sau declanșare trezire la mișcare) și **5 MP spate** (`Camera2 FULL`, 2592×1944, obturată la montarea încastrată)            |
| Audio                    | Microfoane duale integrate, difuzoare, mufă de 3,5 mm, audio USB-C și Bluetooth; **25 de trepte de volum media** (`ro.config.media_vol_steps=25`) cu volum sigur activ                         |
| Baterie                  | **6300 mAh** Li-ion expusă prin `BatteryManager` (entități de nivel, stare, temperatură, sănătate și alimentare externă în Home Assistant)                                                     |
| Conectivitate            | Wi-Fi dual-band (`wlan0`), Bluetooth / BLE; Ethernet prin cablu posibil cu un splitter USB-C OTG Ethernet/PD                                                                                   |
| Conectori                | **USB-C** (ADB, încărcare, OTG, detectare lichide), slot microSD, mufă audio de 3,5 mm                                                                                                         |
| Butoane                  | Pornire, Volum sus, Volum jos; fără motor de vibrații                                                                                                                                          |
| Root                     | Fără root pe Fire OS stock (bootloader blocat, `ro.adb.secure=1`, SELinux în mod enforcing)                                                                                                    |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Configurarea ca panou de perete pe Fire OS 7.3.3.1

### 1. Activați depanarea USB și instalați Panel Assistant

1. Deschideți **Settings › Device Options › About Fire Tablet** și atingeți de șapte ori **Serial Number** pentru a debloca Developer Options (Opțiuni dezvoltator).
2. Deschideți **Settings › Device Options › Developer Options** și activați **Enable ADB** (depanare USB).
3. Conectați tableta la computer cu un cablu de date USB-C, acceptați solicitarea de depanare pe ecran și instalați Panel Assistant cu [programul de instalare USB](/ro/install/install-over-usb/).

Deoarece Fire OS stock nu are root și resetează ADB prin rețea la fiecare repornire, așteptați-vă să reconectați prin USB dacă o repornire dezactivează depanarea în rețea înaintea unei actualizări a aplicației (consultați [un panou care nu poate fi actualizat](/ro/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)).

### 2. Dezactivați Fire OS Smart Suspend (previne oprirea Wi-Fi pe timp de noapte)

Fire OS activează implicit **Smart Suspend** (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, program nocturn predefinit). Dacă rămâne activat, tableta deconectează Wi-Fi în perioadele de inactivitate și pe timpul nopții, lăsând panoul offline în Home Assistant.

Dezactivați Smart Suspend din **Settings › Battery › Smart Suspend**. Acolo unde este permis prin ADB, puteți confirma și `smartsuspend_enabled=0` și `smartsuspend_auto_wifi_enabled=0`, sau puteți menține tableta trează când este alimentată la priză.

### 3. Excludeți Panel Assistant din Doze (Fire OS Smart Idle)

Fire OS setează `config_AmazonSmartIdle_bypass_motion=true`, permițând unei tablete fixe montate pe perete să intre rapid în Deep Doze chiar dacă senzorii de mișcare nu detectează activitate. Excludeți Panel Assistant din optimizarea bateriei în setările Fire OS sau adăugați-l pe lista de excepții Doze prin USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Restricția de suprapunere peste ecranul de blocare și reclamele Special Offers

Fire OS setează `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, împiedicând aplicațiile terțe să se afișeze peste ecranul de blocare (`FLAG_SHOW_WHEN_LOCKED`). Tabletele Fire cu reclame rulează și Special Offers (`com.amazon.kindle.kso`), care injectează reclame pe ecranul de blocare și nu poate fi dezactivat cu `pm disable-user` pe Fire OS 7.3.2.2+.

Pentru o trezire fiabilă direct în tabloul de bord, folosiți un ecran de blocare fără reclame (eliminați Special Offers din contul Amazon sau din setările dispozitivului) și setați **Screen Lock** la **None**. Dacă nu puteți elimina reclamele de pe ecranul de blocare, mențineți ecranul treaz la priză și reduceți luminozitatea la minimul Panel Assistant (`3` pe scala `3`–`255` din `Settings.System`), în loc să lăsați Android să intre în repaus pe ecranul de blocare.

### 5. Dezactivați Show Mode, Alexa Hands-Free și Screen Saver (Dreams)

Fire OS activează implicit Screen Saver / Dreams la andocare sau deconectare de la stația de andocare ori la tranzițiile de alimentare (`config_dreamsActivatedOnDockByDefault=true`), iar Show Mode (`com.amazon.alexa.multimodal.gemini`) poate prelua prim-planul de la Home Assistant la întreruperea și restabilirea alimentării. Dezactivați **Alexa Hands-Free**, **Show Mode** și **Screen Saver / Dreams** în setările Fire OS și, opțional, dezactivați `com.amazon.alexa.multimodal.gemini` folosind lista de [limitare în siguranță a aplicațiilor producătorului](#safe-rootless-vendor-app-taming-fire-os-7322) de mai jos.

### 6. Evitați suporturile magnetice lângă senzorul Hall și porturile USB-C în încăperi umede

Fire HD 10 include un **senzor Hall** magnetic pentru husă cu `config_lidControlsSleep=true`. Un suport de perete magnetic amplasat lângă senzorul Hall declanșează intrarea imediată în repaus a ecranului și intră în conflict cu setările de menținere a ecranului treaz. Testați pozițiile magneților cu ecranul pornit înainte de montarea finală sau folosiți o ramă de perete nemagnetică.

Fire OS activează și **detectarea lichidelor pe USB-C** (`com.amazon.feature.liquiddetection`), care poate suspenda încărcarea prin USB-C dacă detectează umiditate în port. Aveți grijă la montarea în băi sau bucătării umede și mențineți conectorul USB-C uscat și bine ventilat.

### 7. Protejați bateria de 6300 mAh cu o priză inteligentă (20–80%)

Fire OS stock nu oferă control sysfs cu root pentru limitarea încărcării, astfel că menținerea continuă a unei tablete cu baterie Li-ion de 6300 mAh conectate la încărcător la 100% accelerează umflarea bateriei. În Panel Assistant 1.1, profilul `amazon-fire-hd-10-trona` declară bateria reală și expune în Home Assistant entitățile **Nivelul bateriei**, **Starea bateriei**, **Temperatura bateriei**, **Sănătatea bateriei** și **Alimentare externă**.

Alimentați încărcătorul tabletei printr-o priză inteligentă Home Assistant și automatizați-o să oprească încărcarea la **80%** și să o repornească la **20%**. Urmăriți entitatea de temperatură a bateriei în ramele de perete închise.

## Ecran, audio, senzori, WebView și HTTPS

- **Luminozitate (`3`–`255`, `Settings.System`):** Tableta nu expune niciun nod `/sys/class/backlight`. Luminozitatea funcționează prin Android `Settings.System.SCREEN_BRIGHTNESS` cu pragul minim hardware `3` (implicit `77`), astfel că profilul setează `min_brightness: 3` și `backlight.route: setting`.
- **Volum media (25 de trepte):** Fire OS configurează `ro.config.media_vol_steps=25` în loc de cele 15 din AOSP, cu volumul media sigur activ. Panel Assistant interoghează dinamic `AudioManager.getStreamMaxVolume()` astfel încât procentele de volum din Home Assistant să se mapeze curat pe toate cele 25 de trepte.
- **Senzori și cameră frontală opțională:** Lumina ambientală (`TYPE_LIGHT`) suportă luminozitate adaptivă și raportare lux în Home Assistant, iar accelerometrul suportă montarea portret sau peisaj. **Nu există senzor hardware de proximitate**, giroscop, magnetometru sau motor de vibrații; folosiți atingerea, declanșatoare externe de prezență din Home Assistant sau camera frontală opțională de 2 MP (`Camera2 FULL`, dezactivată implicit în Configure) atunci când doriți vizualizare prin cameră sau declanșatoare la mișcare.
- **Telemetria stocării:** `/data` (`24 GiB`, ext4 fără `dirsync` sau `discard`) prezintă un risc mai mic de uzură a memoriei flash decât panourile de perete de 8 GB cu `dirsync`. Deoarece SELinux în mod enforcing blochează aplicațiile obișnuite să citească `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, Panel Assistant trece curat la spațiul liber și total din `StatFs("/data")` fără erori repetate în jurnale. Rețineți că `/cache` (`519 MiB`) poate sta aproape de 98% plin din cauza imaginilor OTA Fire OS pregătite; acest lucru este normal pe firmware-ul stock.
- **WebView (doar `com.amazon.webview.chromium`) și TLS Let's Encrypt:** `config_webview_packages.xml` permite **doar `com.amazon.webview.chromium`**. Nu încercați niciodată să instalați manual `com.android.webview` sau `com.google.android.webview` — Android le ignoră, iar Panel Assistant le refuză sub acest profil. Fire OS `7.3.3.1` include Chromium **120**, care afișează astăzi tablourile de bord Home Assistant, dar se află sub [pragul modern de frontend](/ro/hardware/guides/home-assistant-frontend-floor/) al Home Assistant (Chromium 132 în 2026.12), astfel că Home Assistant servește versiunea legacy, cu excepția cazului în care Amazon livrează un WebView mai nou prin OTA sau Amazon Appstore. Pentru proxy-uri inverse HTTPS, serviți un certificat standard cu lanț **ISRG Root X1** (`6187b673.0` este prezent); **ISRG Root X2** (`8794b4e3.0`) lipsește din depozitul CA al Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Limitarea în siguranță a aplicațiilor producătorului fără root (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 și versiunile ulterioare (inclusiv 7.3.3.1) impun `LauncherHijackPreventer` și `ControlProtectedPackagesCallback` în `system_server`. Încercarea de a rula `pm disable-user --user 0` pe pachetele protejate ale Amazon eșuează intenționat. Profilul Fire HD 10 din Panel Assistant exclude toate pachetele protejate din presetările sale de limitare, astfel încât configurarea inițială să nu întâmpine erori false.

- **Protejate pe Fire OS 7.3.2.2+ (nu încercați să le dezactivați):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Folosiți modul chioșc cu menținere trează, fixarea ecranului (Screen Pinning), restaurarea în prim-plan prin Accesibilitate sau provizionarea Device Owner (pe o resetare din fabrică curată, înainte de conectarea la un cont Amazon) în loc să încercați să dezactivați Fire Launcher.
- **Păstrați activate (necesare pentru stabilitatea OS, WebView și UI):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Recente/Prezentare generală), `com.amazon.platform` și `com.amazon.venezia` (dacă vă bazați pe Amazon Appstore pentru actualizările `com.amazon.webview.chromium`).
- **Sigure de dezactivat prin USB ADB pentru utilizare dedicată ca panou de perete (reversibil cu `pm enable <pkg>`):**
  - _Recomandate (Show Mode, Alexa, Retail Demo și telemetrie):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Opționale (media de consum, browser, aplicații pentru copii și de birou):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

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
