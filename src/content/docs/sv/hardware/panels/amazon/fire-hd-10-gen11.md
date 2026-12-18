---
title: 'Amazon Fire HD 10 (11:e generationen)'
description: 'Hårdvarufakta och installationsguide för väggpanel med Amazon Fire HD 10 (11:e generationen, 2021, KFTRWI / trona) på Fire OS 7.3.3.1, med genomgång av Smart Suspend, Doze, låsskärmsbegränsningar, Show Mode, Hall-sensorns placering, batterivård och säker begränsning av tillverkarpaket.'
vendor: Amazon
model: 'Fire HD 10 (11:e gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 tum, 1200 × 1920'
support: Otestad
root: 'Ingen på standard-Fire OS (låst bootloader, tvingande SELinux); USB ADB räcker för installation'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 på Fire OS 7.3.3.1'
webview_can_reach: 'Låst till com.amazon.webview.chromium; uppdateringar kommer enbart via Amazon OTA eller Amazon Appstore (under Home Assistant 2026.12:s moderna minimikrav på Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11:e gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Otestad.** Allt på denna sida kommer från statisk analys av standard-Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) och publicerade hårdvaruspecifikationer; ingen fysisk enhet har ännu körts i vår testbänk. I Panel Assistant 1.1 matchar den medföljande profilen `amazon-fire-hd-10-trona` automatiskt modellen `KFTRWI` på kortet `trona`. Den matchar inte 11:e generationens Fire HD 10 Plus (`KFTRPWI`) eller andra Fire-generationer.
:::

Amazon Fire HD 10 (11:e generationen, 2021, modell `KFTRWI`, kodnamn `trona`) är en konsumentsurfplatta på 10,1 tum med 1200×1920-skärm, MediaTek MT8183, 3 GB RAM, 32 GB intern eMMC-lagring, omgivningsljussensor, accelerometer, 6300 mAh-batteri, dubbla mikrofoner samt främre och bakre kamera. Till skillnad från Fire OS-baserade Echo Show-enheter erbjuder standard-Fire OS på Fire HD 10 utvecklaralternativ och USB-felsökning, så Panel Assistant kan installeras direkt via USB utan att låsa upp eller flasha om surfplattan.

Att köra en Fire-surfplatta som väggpanel för Home Assistant dygnet runt kräver att man kringgår flera av standardinställningarna i Fire OS för strömsparläge, låsskärm och launcher. Gå igenom checklistan för [väggpanelinstallation](#wall-panel-setup-on-fire-os-7331) nedan innan du monterar surfplattan på väggen.

## Hårdvaruöversikt

|                   |                                                                                                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell            | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, paket `com.amazon.trona.android.os`)                                                                                 |
| SoC               | MediaTek **MT8183**, 8 kärnor (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                               |
| RAM               | **3 GB** (cirka 2,86 GB tillgängligt, ingen swap)                                                                                                                                   |
| Lagring           | **32 GB** eMMC (`24 GiB` `/data`, ext4 med `noatime`, utan `dirsync`, utan `discard`); tvingande SELinux nekar eMMC sysfs-slitagenoder, så telemetri använder `StatFs`              |
| Skärm             | **1200×1920** nativ stående IPS LCD, 10,1 tum, 240 dpi grunddensitet, 60 Hz, stöd för automatisk rotation; ljusstyrka via `Settings.System` (`3`–`255`, standard `77`)              |
| Android           | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), produktionsbygge `user`, tvingande SELinux, `arm64-v8a` + `armeabi-v7a`                                                      |
| WebView           | **Endast `com.amazon.webview.chromium`** (Chromium **120** på `PS7331.4494N`); Google Play och AOSP `com.android.webview` kan inte väljas                                           |
| TLS-rotcertifikat | 134 system-CA inklusive **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) saknas                                                                                     |
| Sensorer          | **Omgivningsljus** (`TYPE_LIGHT`, MTK), **accelerometer** (`TYPE_ACCELEROMETER`, MTK), **Hall-magnetbrytare för fodral**. **Ingen närhetssensor, inget gyroskop och ingen kompass** |
| Kameror           | **2 MP fram** (`Camera2 FULL`, 1600×1200, valfri kameraström eller rörelseväckning) och **5 MP bak** (`Camera2 FULL`, 2592×1944, täckt vid montering tätt mot väggen)               |
| Ljud              | Dubbla inbyggda mikrofoner, högtalare, 3,5 mm-uttag, USB-C och Bluetooth-ljud; **25 steg för mediavolym** (`ro.config.media_vol_steps=25`) med säker volym aktiv                    |
| Batteri           | **6300 mAh** Li-ion exponerat via `BatteryManager` (entiteter för nivå, status, temperatur, hälsa och extern ström i Home Assistant)                                                |
| Radio             | Dual-band Wi-Fi (`wlan0`), Bluetooth / BLE; trådbundet Ethernet möjligt via USB-C OTG Ethernet/PD-splitter                                                                          |
| Anslutningar      | **USB-C** (ADB, laddning, OTG, fuktdetektering), microSD-plats, 3,5 mm ljuduttag                                                                                                    |
| Knappar           | Ström, Volym upp, Volym ned; ingen haptisk vibrator                                                                                                                                 |
| Root              | Ingen på standard-Fire OS (låst bootloader, `ro.adb.secure=1`, tvingande SELinux)                                                                                                   |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Väggpanelinstallation på Fire OS 7.3.3.1

### 1. Aktivera USB-felsökning och installera Panel Assistant

1. Öppna **Settings › Device Options › About Fire Tablet** och tryck på **Serial Number** sju gånger för att låsa upp Developer Options.
2. Öppna **Settings › Device Options › Developer Options** och slå på **Enable ADB** (USB-felsökning).
3. Anslut surfplattan till datorn med en USB-C-datakabel, godkänn felsökningsdialogen på skärmen och installera Panel Assistant med [USB-installeraren](/sv/install/install-over-usb/).

Eftersom standard-Fire OS saknar root och nollställer nätverks-ADB vid omstart bör du räkna med att återansluta via USB om en omstart avbryter nätverksfelsökningen före en appuppdatering (se [en panel som inte kan uppdateras](/sv/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)).

### 2. Inaktivera Fire OS Smart Suspend (förhindrar att Wi-Fi stängs av nattetid)

Fire OS aktiverar **Smart Suspend** som standard (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, förinställt nattschema). Om funktionen lämnas på kopplar surfplattan bort Wi-Fi vid inaktivitet och under natten, vilket gör att panelen blir offline i Home Assistant.

Stäng av Smart Suspend under **Settings › Battery › Smart Suspend**. Där det tillåts via ADB kan du också bekräfta `smartsuspend_enabled=0` och `smartsuspend_auto_wifi_enabled=0`, eller hålla surfplattan vaken med väggström.

### 3. Undanta Panel Assistant från Doze (Fire OS Smart Idle)

Fire OS sätter `config_AmazonSmartIdle_bypass_motion=true`, vilket gör att en stillastående väggmonterad surfplatta snabbt kan gå in i Deep Doze även när rörelsesensorerna inte registrerar någon rörelse. Undanta Panel Assistant från batterioptimering i Fire OS-inställningarna, eller lägg till appen i Doze-undantagslistan via USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Begränsning av överlägg på låsskärmen och Special Offers-reklam

Fire OS sätter `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, vilket hindrar tredjepartsappar från att visas ovanpå låsskärmen (`FLAG_SHOW_WHEN_LOCKED`). Reklamfinansierade Fire-surfplattor kör dessutom Special Offers (`com.amazon.kindle.kso`), som visar annonser på låsskärmen och inte kan inaktiveras med `pm disable-user` på Fire OS 7.3.2.2+.

För tillförlitlig väckning direkt till kontrollpanelen bör du använda en reklamfri låsskärm (ta bort Special Offers via ditt Amazon-konto eller enhetsinställningarna) och ställa in **Screen Lock** till **None**. Om du inte kan ta bort låsskärmsreklamen, håll skärmen vaken på väggström och dämpa den till Panel Assistants lägsta ljusstyrka (`3` på skalan `3`–`255` i `Settings.System`) i stället för att låta Android gå i vila till låsskärmen.

### 5. Inaktivera Show Mode, Alexa Hands-Free och Screen Saver (Dreams)

Fire OS aktiverar Screen Saver / Dreams som standard vid dockning eller strömväxling (`config_dreamsActivatedOnDockByDefault=true`), och Show Mode (`com.amazon.alexa.multimodal.gemini`) kan ta förgrundsfokus från Home Assistant när strömmen bryts och kommer tillbaka. Stäng av **Alexa Hands-Free**, **Show Mode** och **Screen Saver / Dreams** i Fire OS-inställningarna, och inaktivera eventuellt `com.amazon.alexa.multimodal.gemini` enligt listan för [säker hantering av tillverkarappar](#safe-rootless-vendor-app-taming-fire-os-7322) nedan.

### 6. Undvik magnetfästen nära Hall-sensorn och USB-C-portar i fuktiga rum

Fire HD 10 har en magnetisk **Hall-sensor** för fodral med `config_lidControlsSleep=true`. Ett magnetiskt väggfäste nära Hall-sensorn utlöser omedelbart skärmvila och motverkar inställningar för att hålla skärmen vaken. Testa magnetplaceringen med skärmen påslagen före slutlig montering, eller använd en icke-magnetisk väggram.

Fire OS aktiverar också **USB-C-fuktdetektering** (`com.amazon.feature.liquiddetection`), som kan pausa USB-C-laddningen om fukt upptäcks i porten. Var försiktig vid montering i fuktiga badrum eller kök och håll USB-C-kontakten torr och välventilerad.

### 7. Skydda batteriet på 6300 mAh med ett smart uttag (20–80 %)

Standard-Fire OS saknar sysfs-styrning med root för laddningsgräns, så att lämna en surfplatta med ett 6300 mAh Li-ion-batteri inkopplad på 100 % hela tiden påskyndar batterisvullnad. I Panel Assistant 1.1 deklarerar profilen `amazon-fire-hd-10-trona` det riktiga batteriet och exponerar entiteterna **Battery level**, **Battery status**, **Battery temperature**, **Battery health** och **External power** till Home Assistant.

Mata surfplattans laddare via ett smart uttag i Home Assistant och automatisera det så att laddningen stängs av vid **80 %** och slås på igen vid **20 %**. Håll ett öga på batteritemperaturentiteten inuti slutna väggramar.

## Skärm, ljud, sensorer, WebView och HTTPS

- **Ljusstyrka (`3`–`255`, `Settings.System`):** Surfplattan exponerar ingen `/sys/class/backlight`-nod. Ljusstyrkan styrs via Androids `Settings.System.SCREEN_BRIGHTNESS` med hårdvarugolvet `3` (standard `77`), så profilen sätter `min_brightness: 3` och `backlight.route: setting`.
- **Mediavolym (25 steg):** Fire OS konfigurerar `ro.config.media_vol_steps=25` i stället för AOSP:s 15, med säker mediavolym aktiv. Panel Assistant läser `AudioManager.getStreamMaxVolume()` dynamiskt så att volymprocenten i Home Assistant mappas rent över alla 25 steg.
- **Sensorer och valfri främre kamera:** Omgivningsljus (`TYPE_LIGHT`) stöder adaptiv ljusstyrka och lux-rapportering till Home Assistant, och accelerometern stöder stående eller liggande montering. Det finns **ingen hårdvarubaserad närhetssensor**, inget gyroskop, ingen magnetometer och ingen vibrator; använd pekskärm, externa närvarotriggrar i Home Assistant eller den valfria främre 2 MP-kameran (`Camera2 FULL`, avstängd som standard under Konfigurera) när du vill ha kameravy eller rörelsetriggrar.
- **Lagringstelemetri:** `/data` (`24 GiB`, ext4 utan `dirsync` eller `discard`) medför lägre risk för flashslitage än väggpaneler med 8 GB och `dirsync`. Eftersom tvingande SELinux hindrar vanliga appar från att läsa `/sys/block/mmcblk0/device/{life_time,pre_eol_info}` faller Panel Assistant snyggt tillbaka på ledigt och totalt utrymme via `StatFs("/data")` utan upprepade felloggar. Observera att `/cache` (`519 MiB`) kan ligga nära 98 % fullt på grund av mellanlagrade Fire OS OTA-avbilder; det är normalt på standardfirmware.
- **WebView (endast `com.amazon.webview.chromium`) och Let's Encrypt TLS:** `config_webview_packages.xml` tillåter **endast `com.amazon.webview.chromium`**. Försök aldrig sidoladda `com.android.webview` eller `com.google.android.webview` — Android ignorerar dem och Panel Assistant avvisar dem under denna profil. Fire OS `7.3.3.1` levereras med Chromium **120**, som ritar Home Assistant-kontrollpaneler idag men ligger under Home Assistants [moderna frontend-minimikrav](/sv/hardware/guides/home-assistant-frontend-floor/) (Chromium 132 i 2026.12), så Home Assistant levererar det äldre bygget om inte Amazon skickar ut en nyare WebView via OTA eller Amazon Appstore. För HTTPS-omvända proxyer bör du leverera ett standardcertifikat kedjat mot **ISRG Root X1** (`6187b673.0` finns); **ISRG Root X2** (`8794b4e3.0`) saknas i CA-arkivet i Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Säker hantering av tillverkarappar utan root (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 och senare (inklusive 7.3.3.1) framtvingar `LauncherHijackPreventer` och `ControlProtectedPackagesCallback` i `system_server`. Att försöka köra `pm disable-user --user 0` på Amazons skyddade paket misslyckas avsiktligt. Panel Assistants profil för Fire HD 10 utesluter alla skyddade paket från sina förinställningar för begränsning av tillverkarappar så att den inledande konfigurationen aldrig ger upphov till falska fel på grund av dessa paket.

- **Skyddade på Fire OS 7.3.2.2+ (försök inte inaktivera):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Använd kioskläge som håller skärmen vaken, Screen Pinning, förgrundsåterställning via Hjälpmedel eller Device Owner-provisionering (på en ny fabriksåterställd enhet innan inloggning på ett Amazon-konto) i stället för att försöka inaktivera Fire Launcher.
- **Behåll aktiverade (krävs för OS-, WebView- och UI-stabilitet):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Senaste/Översikt), `com.amazon.platform` och `com.amazon.venezia` (om du förlitar dig på Amazon Appstore för uppdateringar av `com.amazon.webview.chromium`).
- **Säkra att inaktivera via USB ADB för dedikerad väggpanelanvändning (kan återställas med `pm enable <pkg>`):**
  - _Rekommenderas (Show Mode, Alexa, butiksdemo och telemetri):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Valfritt (konsumentmedia, webbläsare, barn- och kontorsappar):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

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
