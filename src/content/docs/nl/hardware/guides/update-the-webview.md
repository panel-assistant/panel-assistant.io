---
title: De systeem-WebView bijwerken
description: Werk een verouderde Android System WebView bij zodat je wandpaneel een Home Assistant-dashboard kan weergeven.
sidebar:
  label: De WebView bijwerken
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Is je dashboard leeg of werkt het niet goed, ontbreken er kaarten of zie je de melding "browser niet ondersteund"? Werk dan de **Android System WebView** van het paneel bij. Die zorgt voor de weergave van het dashboard.

<a id="update-from-home-assistant"></a>

## Bijwerken vanuit Home Assistant

1. Open **Instellingen → Systeem → Updates** en kies de update voor je paneel. Staat er **+ WebView** achter het versienummer, dan wordt alleen de WebView bijgewerkt.
2. Installeer de update. Op een NSPanel Pro 86P of 120P kan de update ook de WebView bevatten. Op een TPA10 met `2.6.8-beta.33` moet je de WebView eerst met roottoegang vervangen.
3. Als de update niet wordt voltooid, open je **Instellingen → Systeem → Reparaties**. Kies **Opnieuw proberen** in de [reparatie](/nl/home-assistant/repairs/) voor de paneelupdate.

Heeft je paneel **Google Play**, werk _Android System WebView_ dan bij via de Play Store.

Kies **Bezoeken** op de apparaatpagina van het paneel in Home Assistant om je versie te bekijken. Open **Dashboard** en zoek _Systeem-WebView_.

Streef naar een WebView boven de [minimumversie voor de moderne frontend](/nl/hardware/guides/home-assistant-frontend-floor/) van Home Assistant. Onder die grens krijg je een oudere, tragere versie van het dashboard of verschijnt het dashboard mogelijk helemaal niet.

<a id="if-the-webview-cannot-be-updated"></a>

## Als de WebView niet kan worden bijgewerkt

Vanaf 1.1.0-rc2 kan Panel Assistant op sommige panelen een app met een eigen browserengine, GeckoView, installeren. Dit gebeurt automatisch op een Fire HD 10 of als de WebView van een NSPanel Pro of TPA10 te oud is en de update weigert. Het paneel heeft ongeveer 1.5 GB vrije opslagruimte nodig. Wil je zelf voor GeckoView kiezen, stel dan in **Alle panelen** op de kaart van het paneel **Browserengine voor de volgende update** in op **GeckoView**, als die optie beschikbaar is.

Met GeckoView werken paneelmeldingen niet, hoor je geen beltoon bij oproepen vanaf de kaart Panel Assistant Omroepbericht en wordt bij videogesprekken alleen geluid verzonden.

<a id="stock-versions-and-known-working-replacements"></a>

## Standaardversies en bewezen alternatieven

Biedt Home Assistant geen WebView aan, volg dan de methode in deze tabel. De opties met de aanduiding "onbevestigd" hebben we niet op een paneel kunnen bevestigen.

| Paneel                                          | ABI                     | Standaard-WebView                                                                                                           | Bijwerken                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                          | arm64-v8a               | Chromium **107.0.5304.105** op firmware 1.5.0 en 3.5.1, **131.0.6778.200** op 4.0.12                                        | **Handmatig installeren**: [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), geverifieerd            |
| NSPanel Pro 120P (RK3326-S)                     | arm64-v8a               | Chromium **129.0.6668.70** op firmware 4.0.12, voor andere firmware niet vastgesteld                                        | **Handmatig installeren**: [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), geverifieerd                                                                                                                                                                                                       |
| Smatek T6E / S6E en Sznaner 86M (PX30)          | arm64-v8a + armeabi-v7a | `com.android.webview` op Android 8.1                                                                                        | **Handmatig installeren**: [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (onbevestigd)                                                                                                                                                                                                       |
| Lenovo ThinkSmart View (LineageOS 15.1)         | **alleen armeabi-v7a**  | `com.android.webview` op Android 8.1                                                                                        | **Handmatig installeren**: [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (onbevestigd)                                                                                                                                                                                                       |
| Aqara Panel Hub S1 Plus (R818)                  | **alleen armeabi-v7a**  | Chromium **74.0.3729.186** (te oud)                                                                                         | **Handmatig installeren**: [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) alleen als je op het paneel al een eigen Android-versie gebruikt (onbevestigd)                                                                                                                                  |
| Amazon Echo Show 5/8 Gen 1 & 2 (LineageOS 18.1) | **alleen armeabi-v7a**  | `com.android.webview` op Android 11                                                                                         | **Handmatig installeren**: [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Houd rekening met de 1 GB RAM (onbevestigd)                                                                                                                                                                    |
| Tuya TPA10 (rk3566)                             | armeabi-v7a             | **Chrome 83** (te oud) op 2.6.8-beta.33; **141.0.7390.111** op 3.6.023 (volgens een eigenaar)                               | Op 2.6.8-beta.33 [eenmalig met roottoegang vervangen](/nl/hardware/panels/tuya/tpa10/#webview-update-this-first) door [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk); een gewone sideload wordt geweigerd. Een update met dezelfde ondertekenaar bracht de versie daarna op 156.0.8078.47 |
| Electron WF1589T (rk3576)                       | arm64-v8a               | Google Play-WebView                                                                                                         | **Google Play**                                                                                                                                                                                                                                                                                                                                                                           |
| ZHICAI SMT1019 / WF2489T (rk3576)               | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** op Android 14                                                               | **Google Play**. Installeer `com.android.webview` niet handmatig, want het paneel selecteert die mogelijk niet                                                                                                                                                                                                                                                                            |
| ZX-SMT156 (RK3566_T)                            | arm64-v8a               | Google WebView **149.0.7827.164** (gemeld door een eigenaar)                                                                | **Google Play**                                                                                                                                                                                                                                                                                                                                                                           |
| Sunworld YC-SM55P (P76S01)                      | **alleen arm64-v8a**    | `com.google.android.webview` op Android 14                                                                                  | **Google Play**. Installeer `com.android.webview` nooit handmatig, want Android negeert die                                                                                                                                                                                                                                                                                               |
| Shelly Wall Display, origineel model (MT6580)   | armeabi-v7a             | **Onbekend** (Android 7)                                                                                                    | [Officiële Shelly-ZIP](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (onbevestigd). Installeer de ZIP **vóór** `2.8.x` of installeer `2.8.x` daarna opnieuw om het certificaat `ISRG Root X2` te behouden. Zie [Shelly WebView](/nl/hardware/panels/shelly/#webview)                      |
| Shelly Wall Display X2 (SC7731E)                | armeabi-v7a             | **Onbekend** (Android 8.1)                                                                                                  | Niet vastgesteld                                                                                                                                                                                                                                                                                                                                                                          |
| Shelly Wall Display X2i (RK3326-S)              | arm64-v8a               | Chromium **131.0.6778.200** op fabrieksfirmware 2.5.4                                                                       | Vóór 2.8.5 blijft de WebView op **131** en kan alleen de fabrikant die bijwerken. Vanaf firmware 2.8.5 kun je zelf de WebView kiezen in de instellingen, maar de aangeboden providers zijn niet geverifieerd                                                                                                                                                                              |
| Shelly Wall Display X1i                         | arm64-v8a               | **Onbekend** (Android 11)                                                                                                   | Niet vastgesteld                                                                                                                                                                                                                                                                                                                                                                          |
| Shelly Wall Display XL                          | arm64-v8a               | Google WebView **131.0.6778.105** (gemeld door een eigenaar)                                                                | Niet vastgesteld                                                                                                                                                                                                                                                                                                                                                                          |
| Smatek S9E (rk3566)                             | **arm64-v8a**           | Chromium **83.0.4103.120** op firmware 2024-07, **131.0.6778.200** op firmware 2025-12                                      | Niet vastgesteld                                                                                                                                                                                                                                                                                                                                                                          |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2        | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** op firmware 3051355900018050 van de 10-inch Portal (2e generatie) | **Alleen updates van Meta**. De updater van Meta installeerde WebView 16.0.1 (Chromium **138.0.7204.180**) op een geteste 10-inch Portal (2e generatie). Andere modellen zijn niet geverifieerd                                                                                                                                                                                           |
| Amazon Fire HD 10 (11e generatie, `KFTRWI`)     | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** op Fire OS 7.3.3.1 (`PS7331.4494N`)                                         | **Alleen via Amazon OTA of Appstore**. Installeer `com.android.webview` of `com.google.android.webview` niet handmatig                                                                                                                                                                                                                                                                    |

Chromium 138 is de laatste hoofdversie voor Android 8 en 9 en krijgt geen beveiligingsupdates meer. Aan de Android-versie alleen kun je niet zien of een paneel een nieuwere WebView accepteert. Staat er bij je paneel **Niet vastgesteld**, dan kennen we geen werkende vervanging. Installeer dus geen vervangende WebView handmatig.

Staat je paneel niet in de tabel, dan hebben we geen bevestigde vervanging.

<a id="provider-regimes"></a>

## Regels voor WebView-providers

Android negeert of weigert een WebView die je firmware niet accepteert. Installeer alleen het pakket dat in de tabel bij je paneel staat.

<a id="vendor-locked-panels"></a>

### Door de leverancier vergrendelde panelen

Meta Portal en Fire HD 10 accepteren alleen de eigen WebView van hun fabrikant. Alleen een update van de fabrikant kan die vervangen.

### Shelly Wall Display V2

Gebruik op V2-panelen (X1i, X2i, XL, U1 en D1) met firmware 2.8.5 of nieuwer de WebView-instellingen van de firmware.

<a id="manual-fallback"></a>

## Handmatig bijwerken als alternatief

Volg deze stappen alleen als er in de tabel **Handmatig installeren** staat. Je hebt een computer nodig met het Android-hulpmiddel `adb`. [Schakel foutopsporing in](/nl/install/prepare-a-panel/) op het paneel en [installeer `adb` en maak verbinding](/nl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Handmatig installeren en verifiëren

1. Download de build via de link bij je paneel in de tabel.

   Kies je een andere **Android System WebView**, dan moet die de pakketnaam **`com.android.webview`** hebben. De ABI moet overeenkomen met die in de tabel en de build moet met dezelfde sleutel zijn ondertekend als de geïnstalleerde WebView. De 150-builds vereisen Android 10 of nieuwer.

   Cromite 147 blokkeert automatisch afspelen, waardoor camerastreams van Home Assistant niet vanzelf starten.

2. Installeer de build met de naam van het bestand dat je hebt gedownload:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: het paneel kan deze build niet accepteren. Stop hier. De vervanging met root voor de TPA10 is geen algemene methode voor andere panelen.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: het bestand heeft de verkeerde ABI.

3. Controleer de actieve WebView en het versienummer op de regel `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Is de oude WebView nog actief, open dan **Ontwikkelaarsopties → WebView-implementatie**. Staan er meerdere WebViews in de lijst, kies dan daar de nieuwe of voer deze opdracht uit:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
