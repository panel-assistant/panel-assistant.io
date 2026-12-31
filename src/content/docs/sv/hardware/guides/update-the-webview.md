---
title: Uppdatera systemets WebView
description: Uppdatera en föråldrad Android System WebView så att väggpanelen kan visa en kontrollpanel i Home Assistant.
sidebar:
  label: Uppdatera WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Om kontrollpanelen är tom eller inte fungerar, om kort saknas eller om meddelandet ”webbläsaren stöds inte” visas, uppdaterar du panelens **Android System WebView**. Det är den som visar kontrollpanelen.

<a id="update-from-home-assistant"></a>

## Uppdatera från Home Assistant

1. Öppna **Inställningar → System → Uppdateringar** och välj panelens uppdatering. Om det står **+ WebView** efter versionsnumret uppdateras bara WebView.
2. Installera uppdateringen. På en NSPanel Pro 86P eller 120P kan WebView ingå. På en TPA10 med `2.6.8-beta.33` måste du först byta WebView med root.
3. Om uppdateringen inte slutförs öppnar du **Inställningar → System → Reparationer**. Välj **Försök igen** i [reparationen](/sv/home-assistant/repairs/) för panelens uppdatering.

Om panelen har **Google Play** uppdaterar du _Android System WebView_ via Play Butik.

För att se vilken version du har väljer du **Besök** på panelens enhetssida i Home Assistant. Öppna **Kontrollpanel** och leta upp _Systemets WebView_.

Sikta på en WebView-version som ligger över Home Assistants [minimikrav för det moderna gränssnittet](/sv/hardware/guides/home-assistant-frontend-floor/). Under den gränsen får du en äldre och långsammare kontrollpanel, eller så visas den inte alls.

<a id="if-the-webview-cannot-be-updated"></a>

## Om WebView inte kan uppdateras

Från och med 1.1.0-rc2 kan Panel Assistant installera en app med en egen webbläsarmotor, GeckoView, på vissa paneler. Det sker automatiskt på Fire HD 10 eller när WebView på en NSPanel Pro eller TPA10 är för gammal och nekar uppdateringen. Panelen behöver cirka 1.5 GB ledigt lagringsutrymme. Om alternativet finns kan du välja **GeckoView** under **Webbläsarmotor för nästa uppdatering** på panelens kort i **Alla paneler**.

Med GeckoView fungerar inte aviseringar på panelen, samtal från kortet Utrop ringer inte och videosamtal skickar bara ljud.

<a id="stock-versions-and-known-working-replacements"></a>

## Fabriksversioner och bekräftat fungerande ersättningar

Om Home Assistant inte erbjuder någon WebView följer du anvisningarna i tabellen. Vi har inte verifierat alternativen märkta ”obekräftat” på en panel.

| Panel                                             | ABI                     | Fabriksversion av WebView                                                                                                        | Så uppdaterar du                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                            | arm64-v8a               | Chromium **107.0.5304.105** med firmware 1.5.0 och 3.5.1, **131.0.6778.200** med 4.0.12                                          | **Installera manuellt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), verifierat       |
| NSPanel Pro 120P (RK3326-S)                       | arm64-v8a               | Chromium **129.0.6668.70** med firmware 4.0.12. WebView-versionen för annan firmware är inte fastställd                          | **Installera manuellt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), verifierat                                                                                                                                                                                                  |
| Smatek T6E / S6E och Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` på Android 8.1                                                                                             | **Installera manuellt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (obekräftat)                                                                                                                                                                                                 |
| Lenovo ThinkSmart View (LineageOS 15.1)           | **enbart armeabi-v7a**  | `com.android.webview` på Android 8.1                                                                                             | **Installera manuellt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (obekräftat)                                                                                                                                                                                                 |
| Aqara Panel Hub S1 Plus (R818)                    | **enbart armeabi-v7a**  | Chromium **74.0.3729.186** (för gammal)                                                                                          | **Installera manuellt** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) bara om du redan kör en egen Android-version på panelen (obekräftat)                                                                                                                                     |
| Amazon Echo Show 5/8 Gen 1 och 2 (LineageOS 18.1) | **enbart armeabi-v7a**  | `com.android.webview` på Android 11                                                                                              | **Installera manuellt** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Tänk på att panelen bara har 1 GB RAM (obekräftat)                                                                                                                                                      |
| Tuya TPA10 (rk3566)                               | armeabi-v7a             | **Chrome 83** (för gammal) på 2.6.8-beta.33 och **141.0.7390.111** på 3.6.023 (enligt en ägare)                                  | På 2.6.8-beta.33 krävs ett [engångsbyte med root](/sv/hardware/panels/tuya/tpa10/#webview-update-this-first) till [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). En vanlig manuell APK-installation avvisas. En uppdatering med samma signatur gav sedan version 156.0.8078.47 |
| Electron WF1589T (rk3576)                         | arm64-v8a               | Google Play WebView                                                                                                              | **Google Play**                                                                                                                                                                                                                                                                                                                                                                 |
| ZHICAI SMT1019 / WF2489T (rk3576)                 | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** på Android 14                                                                    | **Google Play**. Installera inte `com.android.webview` manuellt eftersom panelen kanske inte väljer det                                                                                                                                                                                                                                                                         |
| ZX-SMT156 (RK3566_T)                              | arm64-v8a               | Google WebView **149.0.7827.164** (enligt en ägare)                                                                              | **Google Play**                                                                                                                                                                                                                                                                                                                                                                 |
| Sunworld YC-SM55P (P76S01)                        | **enbart arm64-v8a**    | `com.google.android.webview` på Android 14                                                                                       | **Google Play**. Installera aldrig `com.android.webview` manuellt eftersom Android ignorerar det                                                                                                                                                                                                                                                                                |
| Shelly Wall Display, original (MT6580)            | armeabi-v7a             | **Okänd** (Android 7)                                                                                                            | [Shellys officiella zipfil](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (obekräftat). Installera den **före** `2.8.x` eller installera om `2.8.x` efteråt för att behålla certifikatet `ISRG Root X2`. Se [WebView på Shelly](/sv/hardware/panels/shelly/#webview)            |
| Shelly Wall Display X2 (SC7731E)                  | armeabi-v7a             | **Okänd** (Android 8.1)                                                                                                          | Inte fastställt                                                                                                                                                                                                                                                                                                                                                                 |
| Shelly Wall Display X2i (RK3326-S)                | arm64-v8a               | Chromium **131.0.6778.200** med fabriksfirmware 2.5.4                                                                            | Före 2.8.5 är versionen låst till **131** och bara tillverkarens WebView tillåts. Med firmware 2.8.5 kan ägaren välja WebView i inställningarna, men alternativen är inte verifierade                                                                                                                                                                                           |
| Shelly Wall Display X1i                           | arm64-v8a               | **Okänd** (Android 11)                                                                                                           | Inte fastställt                                                                                                                                                                                                                                                                                                                                                                 |
| Shelly Wall Display XL                            | arm64-v8a               | Google WebView **131.0.6778.105** (enligt en ägare)                                                                              | Inte fastställt                                                                                                                                                                                                                                                                                                                                                                 |
| Smatek S9E (rk3566)                               | **arm64-v8a**           | Chromium **83.0.4103.120** med firmware från 2024-07, **131.0.6778.200** med firmware från 2025-12                               | Inte fastställt                                                                                                                                                                                                                                                                                                                                                                 |
| Meta Portal Gen 1, Gen 2, Go och Plus Gen 2       | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** på 10-tumsmodellen av andra generationen med firmware 3051355900018050 | **Endast uppdateringar från Meta**. Metas uppdateringsprogram installerade WebView 16.0.1 (Chromium **138.0.7204.180**) på ett testat exemplar av 10-tumsmodellen av andra generationen. Övriga modeller är inte verifierade                                                                                                                                                    |
| Amazon Fire HD 10 (11:e generationen, `KFTRWI`)   | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** på Fire OS 7.3.3.1 (`PS7331.4494N`)                                              | **Endast Amazon OTA eller Amazon Appstore**. Installera inte `com.android.webview` eller `com.google.android.webview` manuellt                                                                                                                                                                                                                                                  |

Chromium 138 är den sista huvudversionen för Android 8 och 9 och får inte längre säkerhetsfixar. Enbart Android-versionen avgör inte om panelen godtar en nyare WebView. Om det står **Inte fastställt** på raden för din panel känner vi inte till någon fungerande ersättning. Installera då ingen manuellt.

Om din panel saknas i tabellen har vi ingen bekräftat fungerande ersättning.

<a id="provider-regimes"></a>

## Vilka WebView-paket tillåter panelen?

Android ignorerar eller avvisar en WebView som den fasta programvaran inte godtar. Installera bara det paket som anges på raden för din panel.

<a id="vendor-locked-panels"></a>

### Paneler som är låsta till tillverkaren

Meta Portal och Fire HD 10 godtar bara tillverkarens egen WebView. Endast en uppdatering från tillverkaren kan ersätta den.

### Shelly Wall Display V2

På V2-paneler (X1i, X2i, XL, U1 och D1) med firmware 2.8.5 eller senare använder du den fasta programvarans WebView-inställningar.

<a id="manual-fallback"></a>

## Manuell reservmetod

Följ de här stegen bara om det står **Installera manuellt** på raden för din panel. Du behöver en dator med Android-verktyget `adb`. [Aktivera felsökning](/sv/install/prepare-a-panel/) på panelen och [installera sedan `adb` och anslut till panelen](/sv/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Installera manuellt och verifiera

1. Ladda ned bygget som länkas på raden för din panel.

   Om du väljer ett annat bygge av **Android System WebView** måste det ha paketnamnet **`com.android.webview`**. Dess ABI måste stämma med tabellen och bygget måste vara signerat med samma nyckel som den installerade WebView-versionen. 150-byggena kräver Android 10 eller senare.

   Cromite 147 blockerar automatisk uppspelning, så kameraströmmar i Home Assistant startar inte av sig själva.

2. Installera bygget med namnet på filen du laddade ned:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: panelen kan inte godta det här bygget. Avbryt här. Bytet med root på TPA10 är ingen generell metod för andra paneler.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: filen har fel ABI.

3. Kontrollera vilken WebView som är aktiv och vilken version den har på raden `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Om den gamla WebView-versionen fortfarande är aktiv öppnar du **Utvecklaralternativ → WebView-implementering**. Om flera alternativ visas väljer du det nya där eller kör:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
