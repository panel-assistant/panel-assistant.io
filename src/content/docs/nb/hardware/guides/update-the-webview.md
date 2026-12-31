---
title: Oppdater systemets WebView
description: Oppdater en utdatert Android System WebView slik at veggpanelet kan vise et dashbord fra Home Assistant.
sidebar:
  label: Oppdater WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hvis dashbordet er tomt, vises feil, mangler kort eller viser meldingen «nettleseren støttes ikke», må du oppdatere **Android System WebView** på panelet. Det er den som viser dashbordet.

<a id="update-from-home-assistant"></a>

## Oppdater fra Home Assistant

1. Åpne **Innstillinger → System → Oppdateringer** og velg oppdateringen for panelet. Hvis det står **+ WebView** etter versjonsnummeret, oppdateres bare WebView.
2. Installer oppdateringen. På NSPanel Pro 86P eller 120P kan den inkludere WebView. På en TPA10 med `2.6.8-beta.33` må du først bytte ut WebView med root-tilgang.
3. Hvis oppdateringen ikke fullføres, åpner du **Innstillinger → System → Reparasjoner**. Velg **Prøv igjen** i [reparasjonen](/nb/home-assistant/repairs/) for paneloppdateringen.

Hvis panelet har **Google Play**, oppdaterer du _Android System WebView_ fra Google Play-butikken.

Velg **Besøk** på panelets enhetsside i Home Assistant for å se hvilken versjon du har. Åpne **Dashbord** og finn _System WebView_.

Sikt mot en WebView-versjon over [minsteversjonen for det moderne grensesnittet](/nb/hardware/guides/home-assistant-frontend-floor/) i Home Assistant. Med en lavere versjon får du et eldre og tregere dashbord, eller det kan hende at dashbordet ikke vises.

<a id="if-the-webview-cannot-be-updated"></a>

## Hvis WebView ikke kan oppdateres

Fra 1.1.0-rc2 kan Panel Assistant installere en app med egen nettlesermotor, GeckoView, på enkelte paneler. Dette skjer automatisk på Fire HD 10 eller når WebView på NSPanel Pro eller TPA10 er for gammel og avviser oppdateringen. Panelet trenger omtrent 1.5 GB ledig lagringsplass. Hvis valget er tilgjengelig, kan du velge GeckoView ved å sette **Nettlesermotor for neste oppdatering** til **GeckoView** på panelets kort i **Alle paneler**.

Med GeckoView fungerer ikke panelvarsler, anrop fra Fellesmelding-kortet ringer ikke, og videosamtaler sender bare lyd.

<a id="stock-versions-and-known-working-replacements"></a>

## Fabrikkversjoner og erstatninger som vi vet fungerer

Hvis Home Assistant ikke tilbyr noen WebView, bruker du metoden i tabellen. Vi har ikke bekreftet at alternativene merket «ubekreftet» virker på et panel.

| Panel                                            | ABI                     | Fabrikkversjon av WebView                                                                                                      | Slik oppdaterer du                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                           | arm64-v8a               | Chromium **107.0.5304.105** med fastvare 1.5.0 og 3.5.1, **131.0.6778.200** med 4.0.12                                         | **Installer manuelt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), verifisert             |
| NSPanel Pro 120P (RK3326-S)                      | arm64-v8a               | Chromium **129.0.6668.70** med fastvare 4.0.12. Versjonen med annen fastvare er ikke fastslått                                 | **Installer manuelt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), verifisert                                                                                                                                                                                                        |
| Smatek T6E / S6E og Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` på Android 8.1                                                                                           | **Installer manuelt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (ubekreftet)                                                                                                                                                                                                       |
| Lenovo ThinkSmart View (LineageOS 15.1)          | **kun armeabi-v7a**     | `com.android.webview` på Android 8.1                                                                                           | **Installer manuelt** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (ubekreftet)                                                                                                                                                                                                       |
| Aqara Panel Hub S1 Plus (R818)                   | **kun armeabi-v7a**     | Chromium **74.0.3729.186** (for gammel)                                                                                        | **Installer manuelt** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) bare hvis du allerede kjører din egen Android-versjon på panelet (ubekreftet)                                                                                                                                  |
| Amazon Echo Show 5/8 Gen 1 og 2 (LineageOS 18.1) | **kun armeabi-v7a**     | `com.android.webview` på Android 11                                                                                            | **Installer manuelt** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Husk at panelet bare har 1 GB RAM (ubekreftet)                                                                                                                                                                |
| Tuya TPA10 (rk3566)                              | armeabi-v7a             | **Chrome 83** (for gammel) på 2.6.8-beta.33, **141.0.7390.111** på 3.6.023 (ifølge en eier)                                    | På 2.6.8-beta.33 må du [bytte WebView én gang med root-tilgang](/nb/hardware/panels/tuya/tpa10/#webview-update-this-first) til [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Vanlig sideinnlasting avvises. En påfølgende oppdatering med samme signatur ga versjon 156.0.8078.47 |
| Electron WF1589T (rk3576)                        | arm64-v8a               | Google Play WebView                                                                                                            | **Google Play**                                                                                                                                                                                                                                                                                                                                                                     |
| ZHICAI SMT1019 / WF2489T (rk3576)                | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** på Android 14                                                                  | **Google Play**. Ikke installer `com.android.webview` manuelt. Det er ikke sikkert at panelet velger den                                                                                                                                                                                                                                                                            |
| ZX-SMT156 (RK3566_T)                             | arm64-v8a               | Google WebView **149.0.7827.164** (rapportert av en eier)                                                                      | **Google Play**                                                                                                                                                                                                                                                                                                                                                                     |
| Sunworld YC-SM55P (P76S01)                       | **kun arm64-v8a**       | `com.google.android.webview` på Android 14                                                                                     | **Google Play**. Installer aldri `com.android.webview` manuelt. Android ignorerer den                                                                                                                                                                                                                                                                                               |
| Shelly Wall Display, originalmodell (MT6580)     | armeabi-v7a             | **Ukjent** (Android 7)                                                                                                         | [Shellys offisielle ZIP-fil](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (ubekreftet). Installer den **før** `2.8.x`, eller installer `2.8.x` på nytt etterpå, slik at du beholder sertifikatet `ISRG Root X2`. Se [WebView på Shelly](/nb/hardware/panels/shelly/#webview)       |
| Shelly Wall Display X2 (SC7731E)                 | armeabi-v7a             | **Ukjent** (Android 8.1)                                                                                                       | Ikke fastslått                                                                                                                                                                                                                                                                                                                                                                      |
| Shelly Wall Display X2i (RK3326-S)               | arm64-v8a               | Chromium **131.0.6778.200** med fabrikkfastvare 2.5.4                                                                          | Før 2.8.5 forblir WebView på versjon **131**, og bare leverandørens WebView kan brukes. Med fastvare 2.8.5 kan eieren velge WebView i innstillingene, men alternativene er ikke verifisert                                                                                                                                                                                          |
| Shelly Wall Display X1i                          | arm64-v8a               | **Ukjent** (Android 11)                                                                                                        | Ikke fastslått                                                                                                                                                                                                                                                                                                                                                                      |
| Shelly Wall Display XL                           | arm64-v8a               | Google WebView **131.0.6778.105** (rapportert av en eier)                                                                      | Ikke fastslått                                                                                                                                                                                                                                                                                                                                                                      |
| Smatek S9E (rk3566)                              | **arm64-v8a**           | Chromium **83.0.4103.120** med fastvare fra 2024-07, **131.0.6778.200** med fastvare fra 2025-12                               | Ikke fastslått                                                                                                                                                                                                                                                                                                                                                                      |
| Meta Portal Gen 1, Gen 2, Go og Plus Gen 2       | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** på 10-tommersmodellen av 2. generasjon med fastvare 3051355900018050 | **Kun oppdateringer fra Meta**. Metas egen oppdateringsfunksjon installerte WebView 16.0.1 (Chromium **138.0.7204.180**) på en testet 10-tommersmodell av 2. generasjon. Andre modeller er ikke verifisert                                                                                                                                                                          |
| Amazon Fire HD 10 (11. generasjon, `KFTRWI`)     | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** på Fire OS 7.3.3.1 (`PS7331.4494N`)                                            | **Kun Amazon OTA eller Appstore**. Ikke installer `com.android.webview` eller `com.google.android.webview` manuelt                                                                                                                                                                                                                                                                  |

Chromium 138 er siste hovedversjon for Android 8 og 9 og får ikke lenger sikkerhetsrettelser. Android-versjonen alene avgjør ikke om panelet godtar en nyere WebView. Hvis det står **Ikke fastslått** i raden for panelet ditt, kjenner vi ikke til noen erstatning som virker. Ikke installer en erstatning manuelt.

Hvis panelet ditt ikke står i tabellen, har vi ingen bekreftet erstatning.

<a id="provider-regimes"></a>

## Hvilke WebView-implementeringer godtar panelet?

Android ignorerer eller avviser en WebView som fastvaren ikke godtar. Installer bare pakken som står i raden for panelet ditt.

<a id="vendor-locked-panels"></a>

### Paneler låst til leverandøren

Meta Portal og Fire HD 10 godtar bare leverandørens egen WebView. Bare en oppdatering fra leverandøren kan erstatte den.

### Shelly Wall Display V2

På V2-paneler (X1i, X2i, XL, U1 og D1) med fastvare 2.8.5 eller nyere bruker du fastvarens WebView-innstillinger.

<a id="manual-fallback"></a>

## Manuell reservemetode

Følg disse trinnene bare hvis det står **Installer manuelt** i tabellen. Du trenger en datamaskin med Android-verktøyet `adb`. [Slå på feilsøking](/nb/install/prepare-a-panel/) på panelet, og [installer deretter `adb` og koble til panelet](/nb/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Installer manuelt og verifiser

1. Last ned utgaven via lenken i raden for panelet ditt.

   Hvis du velger en annen utgave av **Android System WebView**, må den ha pakkenavnet **`com.android.webview`**. ABI-en må samsvare med tabellen, og utgaven må være signert med samme nøkkel som den installerte WebView-versjonen. Utgavene av versjon 150 krever Android 10 eller nyere.

   Cromite 147 blokkerer automatisk avspilling, så kamerastrømmer i Home Assistant starter ikke av seg selv.

2. Installer utgaven med navnet på filen du lastet ned:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: Panelet kan ikke godta denne utgaven. Stopp her. Bytte med root-tilgang på TPA10 er ikke en generell metode for andre paneler.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: Filen har feil ABI.

3. Sjekk hvilken WebView som er aktiv, og hvilken versjon den har, på linjen `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Hvis den gamle WebView-versjonen fortsatt er aktiv, åpner du **Utvikleralternativer → WebView-implementering**. Hvis det er flere alternativer, velger du den nye der eller kjører:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
