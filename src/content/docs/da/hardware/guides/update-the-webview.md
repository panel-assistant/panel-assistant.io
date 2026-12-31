---
title: Opdatér systemets WebView
description: Opdatér en forældet Android System WebView, så dit vægpanel kan vise et betjeningspanel i Home Assistant.
sidebar:
  label: Opdatér WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hvis betjeningspanelet er tomt, ikke fungerer korrekt, mangler kort eller viser beskeden »browseren understøttes ikke«, skal du opdatere panelets **Android System WebView**. Det er den, der viser betjeningspanelet.

<a id="update-from-home-assistant"></a>

## Opdatér fra Home Assistant

1. Åbn **Indstillinger → System → Opdateringer**, og vælg panelets opdatering. Hvis der står **+ WebView** efter versionsnummeret, opdateres kun WebView.
2. Installer opdateringen. På en NSPanel Pro 86P eller 120P kan den omfatte WebView. På en TPA10 med `2.6.8-beta.33` skal WebView først udskiftes med root-adgang.
3. Hvis opdateringen ikke bliver færdig, skal du åbne **Indstillinger → System → Reparationer**. Vælg **Prøv igen** i den [reparation](/da/home-assistant/repairs/), der vedrører panelets opdatering.

Hvis dit panel har **Google Play**, skal du opdatere _Android System WebView_ fra Play Butik.

Vælg **Besøg** på panelets enhedsside i Home Assistant for at se din version. Åbn **Betjeningspanel**, og find _Systemets WebView_.

Gå efter en WebView-version over Home Assistants [minimumsversion for den moderne brugerflade](/da/hardware/guides/home-assistant-frontend-floor/). Under den grænse får du en ældre og langsommere udgave af betjeningspanelet, eller det vises måske slet ikke.

<a id="if-the-webview-cannot-be-updated"></a>

## Hvis WebView ikke kan opdateres

Fra 1.1.0-rc2 kan Panel Assistant installere en app med sin egen browsermotor, GeckoView, på visse paneler. Det sker automatisk på en Fire HD 10, eller når WebView på en NSPanel Pro eller TPA10 er for gammel og afviser opdateringen. Panelet skal have ca. 1.5 GB ledig lagerplads. Hvis du selv vil vælge GeckoView, skal du indstille **Motor til næste opdatering** til **GeckoView** på panelets kort under **Alle paneler**, hvis muligheden findes.

Med GeckoView virker panelnotifikationer ikke, opkald fra kortet Fællesbesked ringer ikke, og videoopkald sender kun lyd.

<a id="stock-versions-and-known-working-replacements"></a>

## Fabriksversioner og erstatninger, som vi ved virker

Hvis Home Assistant ikke tilbyder en WebView, skal du bruge metoden i tabellen. Vi har ikke bekræftet oplysninger mærket »ubekræftet« på et fysisk panel.

| Panel                                            | ABI                     | WebView fra fabrikken                                                                                                         | Sådan opdaterer du                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------ | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| NSPanel Pro 86P (PX30)                           | arm64-v8a               | Chromium **107.0.5304.105** på firmware 1.5.0 og 3.5.1, **131.0.6778.200** på 4.0.12                                          | **Installér manuelt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), verificeret                                           |
| NSPanel Pro 120P (RK3326-S)                      | arm64-v8a               | Chromium **129.0.6668.70** på firmware 4.0.12. Andre firmwareversioner er uafklarede                                          | **Installér manuelt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), verificeret                                                                                                                                                                                                                                      |
| Smatek T6E / S6E og Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` på Android 8.1                                                                                          | **Installér manuelt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (ubekræftet)                                                                                                                                                                                                                                      |
| Lenovo ThinkSmart View (LineageOS 15.1)          | **kun armeabi-v7a**     | `com.android.webview` på Android 8.1                                                                                          | **Installér manuelt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (ubekræftet)                                                                                                                                                                                                                                      |
| Aqara Panel Hub S1 Plus (R818)                   | **kun armeabi-v7a**     | Chromium **74.0.3729.186** (for gammel)                                                                                       | **Installér manuelt** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk), men kun hvis du allerede kører din egen Android-udgave på panelet (ubekræftet)                                                                                                                                                               |
| Amazon Echo Show 5/8 Gen 1 og 2 (LineageOS 18.1) | **kun armeabi-v7a**     | `com.android.webview` på Android 11                                                                                           | **Installér manuelt** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Vær opmærksom på, at der kun er 1 GB RAM (ubekræftet)                                                                                                                                                                                        |
| Tuya TPA10 (rk3566)                              | armeabi-v7a             | **Chrome 83** (for gammel) på 2.6.8-beta.33 og **141.0.7390.111** på 3.6.023 (ifølge en ejer)                                 | På 2.6.8-beta.33 skal du [udskifte WebView én gang med root-adgang](/da/hardware/panels/tuya/tpa10/#webview-update-this-first) og bruge [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) i stedet. Almindelig sideloading afvises. En efterfølgende opdatering signeret af samme udgiver nåede version 156.0.8078.47 |
| Electron WF1589T (rk3576)                        | arm64-v8a               | Google Play WebView                                                                                                           | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                    |
| ZHICAI SMT1019 / WF2489T (rk3576)                | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** på Android 14                                                                 | **Google Play**. Installér ikke `com.android.webview` manuelt, da panelet muligvis ikke vælger den                                                                                                                                                                                                                                                                                                                 |
| ZX-SMT156 (RK3566_T)                             | arm64-v8a               | Google WebView **149.0.7827.164** (oplyst af en ejer)                                                                         | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                    |
| Sunworld YC-SM55P (P76S01)                       | **kun arm64-v8a**       | `com.google.android.webview` på Android 14                                                                                    | **Google Play**. Installér aldrig `com.android.webview` manuelt, da Android ignorerer den                                                                                                                                                                                                                                                                                                                          |
| Shelly Wall Display, original (MT6580)           | armeabi-v7a             | **Ukendt** (Android 7)                                                                                                        | [Shellys officielle ZIP-fil](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (ubekræftet). Installér den **før** `2.8.x`, eller geninstallér `2.8.x` bagefter, så certifikatet `ISRG Root X2` bevares. Se [WebView på Shelly](/da/hardware/panels/shelly/#webview)                                                   |
| Shelly Wall Display X2 (SC7731E)                 | armeabi-v7a             | **Ukendt** (Android 8.1)                                                                                                      | Ikke fastslået                                                                                                                                                                                                                                                                                                                                                                                                     |
| Shelly Wall Display X2i (RK3326-S)               | arm64-v8a               | Chromium **131.0.6778.200** på fabriksfirmware 2.5.4                                                                          | Før 2.8.5 forbliver WebView på **131**, og kun producentens udgave kan bruges. Fra firmware 2.8.5 kan ejeren vælge WebView i indstillingerne, men de tilgængelige udbydere er ikke verificeret                                                                                                                                                                                                                     |
| Shelly Wall Display X1i                          | arm64-v8a               | **Ukendt** (Android 11)                                                                                                       | Ikke fastslået                                                                                                                                                                                                                                                                                                                                                                                                     |
| Shelly Wall Display XL                           | arm64-v8a               | Google WebView **131.0.6778.105** (oplyst af en ejer)                                                                         | Ikke fastslået                                                                                                                                                                                                                                                                                                                                                                                                     |
| Smatek S9E (rk3566)                              | **arm64-v8a**           | Chromium **83.0.4103.120** på firmware fra 2024-07, **131.0.6778.200** på firmware fra 2025-12                                | Ikke fastslået                                                                                                                                                                                                                                                                                                                                                                                                     |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2         | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** på 10-tommermodellen af 2. generation med firmware 3051355900018050 | **Kun opdateringer fra Meta**. Metas egen opdateringsfunktion installerede WebView 16.0.1 (Chromium **138.0.7204.180**) på en testet 10-tommermodel af 2. generation. Andre modeller er ikke verificeret                                                                                                                                                                                                           |
| Amazon Fire HD 10 (11. gen., `KFTRWI`)           | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** på Fire OS 7.3.3.1 (`PS7331.4494N`)                                           | **Kun via Amazon OTA eller Appstore**. Installér ikke `com.android.webview` eller `com.google.android.webview` manuelt                                                                                                                                                                                                                                                                                             |

Chromium 138 er sidste hovedversion til Android 8 og 9 og modtager ikke længere sikkerhedsrettelser. Android-versionen alene afgør ikke, om et panel accepterer en nyere WebView. Hvis der står **Ikke fastslået** i rækken for dit panel, kender vi ingen fungerende erstatning, så undlad at installere en manuelt.

Hvis dit panel ikke står på listen, har vi ingen bekræftet erstatning.

<a id="provider-regimes"></a>

## Hvilke WebView-implementeringer tillader firmwaren?

Android ignorerer eller afviser en WebView, som din firmware ikke accepterer. Installér kun den pakke, der står i rækken for dit panel.

<a id="vendor-locked-panels"></a>

### Paneler låst til producenten

Meta Portal og Fire HD 10 accepterer kun producentens egen WebView. Kun en opdatering fra producenten kan udskifte den.

### Shelly Wall Display V2

På V2-paneler (X1i, X2i, XL, U1 og D1) med firmware 2.8.5 eller nyere skal du bruge firmwarens WebView-indstillinger.

<a id="manual-fallback"></a>

## Manuel opdatering som alternativ

Følg kun disse trin, hvis der står **Installér manuelt** i tabellen. Du skal bruge en computer med Androids `adb`-værktøj. [Aktivér fejlfinding](/da/install/prepare-a-panel/) på panelet. [Installér derefter `adb`, og opret forbindelse til panelet](/da/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Installér manuelt og verificér

1. Hent den udgave, der er linket til i rækken for dit panel.

   Hvis du vælger en anden udgave af **Android System WebView**, skal den have pakkenavnet **`com.android.webview`**. Dens ABI skal svare til den i tabellen, og den skal være signeret med samme nøgle som den installerede WebView. 150-udgaverne kræver Android 10 eller nyere.

   Cromite 147 blokerer automatisk afspilning, så kamerastreams i Home Assistant starter ikke af sig selv.

2. Installér udgaven med følgende kommando, og brug navnet på den fil, du hentede:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: Panelet kan ikke acceptere denne udgave. Stop her. Udskiftning med rootadgang på TPA10 er ikke en generel metode til andre paneler.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: Filen har forkert ABI.

3. Kontrollér den aktive WebView og dens version på linjen `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Hvis den gamle WebView stadig er aktiv, skal du åbne **Udviklerindstillinger → WebView-implementering**. Hvis der er flere på listen, skal du vælge den nye dér eller køre:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
