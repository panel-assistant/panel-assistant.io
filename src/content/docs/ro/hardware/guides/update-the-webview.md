---
title: Actualizarea WebView de sistem
description: Actualizează o versiune învechită de Android System WebView ca să poți afișa un tablou de bord Home Assistant pe panoul de perete.
sidebar:
  label: Actualizează WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Dacă tabloul de bord rămâne gol, se afișează incorect, îi lipsesc carduri sau apare mesajul „browser neacceptat”, actualizează **Android System WebView** de pe panou. Această componentă afișează tabloul de bord.

<a id="update-from-home-assistant"></a>

## Actualizare din Home Assistant

1. Deschide **Setări → Sistem → Actualizări** și alege actualizarea panoului. Dacă după numărul versiunii apare **+ WebView**, se va actualiza doar WebView.
2. Instalează actualizarea. Pe un NSPanel Pro 86P sau 120P, aceasta poate include WebView. Pe un TPA10 cu `2.6.8-beta.33`, trebuie mai întâi să înlocuiești WebView folosind accesul root.
3. Dacă actualizarea nu se finalizează, deschide **Setări → Sistem → Reparații**. Alege **Încearcă din nou** în [reparația](/ro/home-assistant/repairs/) pentru actualizarea panoului.

Dacă panoul are **Google Play**, actualizează _Android System WebView_ din Play Store.

Ca să vezi ce versiune ai, selectează **Vizitează** pe pagina panoului din Home Assistant. Deschide **Tablou de bord** și caută _WebView de sistem_.

Alege o versiune WebView care depășește [pragul minim pentru interfața modernă](/ro/hardware/guides/home-assistant-frontend-floor/) din Home Assistant. Sub acest prag, tabloul de bord este mai vechi și mai lent sau poate să nu se afișeze.

<a id="if-the-webview-cannot-be-updated"></a>

## Dacă WebView nu poate fi actualizat

Începând cu 1.1.0-rc2, Panel Assistant poate instala pe unele panouri o aplicație cu propriul motor de navigare, GeckoView. Face acest lucru automat pe un Fire HD 10 sau când WebView de pe un NSPanel Pro sau TPA10 este prea vechi și refuză actualizarea. Panoul are nevoie de aproximativ 1.5 GB de spațiu de stocare liber. Pentru a alege acest motor, setează **Motor pentru următoarea actualizare** la **GeckoView** pe cardul panoului din **Toate panourile**, dacă opțiunea este disponibilă.

Cu GeckoView, notificările panoului nu funcționează, apelurile de pe cardul Anunț nu sună, iar apelurile video transmit doar sunet.

<a id="stock-versions-and-known-working-replacements"></a>

## Versiuni din fabrică și variante de înlocuire verificate

Dacă Home Assistant nu oferă o actualizare WebView, folosește metoda din tabel. Nu am verificat pe un panou variantele marcate „neconfirmată”.

| Panou                                            | ABI                     | WebView din fabrică                                                                                                               | Cum actualizezi                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------ | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                           | arm64-v8a               | Chromium **107.0.5304.105** pe firmware 1.5.0 și 3.5.1, respectiv **131.0.6778.200** pe 4.0.12                                    | **Instalează manual** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), versiune verificată                                    |
| NSPanel Pro 120P (RK3326-S)                      | arm64-v8a               | Chromium **129.0.6668.70** pe firmware 4.0.12. Nu s-a stabilit versiunea WebView pentru alte versiuni de firmware                 | **Instalează manual** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), versiune verificată                                                                                                                                                                                                                               |
| Smatek T6E / S6E și Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` pe Android 8.1                                                                                              | **Instalează manual** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (neconfirmată)                                                                                                                                                                                                                                     |
| Lenovo ThinkSmart View (LineageOS 15.1)          | **doar armeabi-v7a**    | `com.android.webview` pe Android 8.1                                                                                              | **Instalează manual** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (neconfirmată)                                                                                                                                                                                                                                     |
| Aqara Panel Hub S1 Plus (R818)                   | **doar armeabi-v7a**    | Chromium **74.0.3729.186** (prea vechi)                                                                                           | **Instalează manual** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) doar dacă folosești deja pe panou propria versiune de Android (neconfirmată)                                                                                                                                                                   |
| Amazon Echo Show 5/8 Gen 1 și 2 (LineageOS 18.1) | **doar armeabi-v7a**    | `com.android.webview` pe Android 11                                                                                               | **Instalează manual** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Ține cont că ai doar 1 GB de RAM (neconfirmată)                                                                                                                                                                                               |
| Tuya TPA10 (rk3566)                              | armeabi-v7a             | **Chrome 83** (prea vechi) pe 2.6.8-beta.33, **141.0.7390.111** pe 3.6.023 (potrivit unui proprietar)                             | Pe 2.6.8-beta.33, [înlocuiește WebView o singură dată folosind accesul root](/ro/hardware/panels/tuya/tpa10/#webview-update-this-first) cu [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Instalarea manuală obișnuită este refuzată. O actualizare ulterioară cu aceeași semnătură a adus versiunea 156.0.8078.47 |
| Electron WF1589T (rk3576)                        | arm64-v8a               | WebView din Google Play                                                                                                           | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                     |
| ZHICAI SMT1019 / WF2489T (rk3576)                | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** pe Android 14                                                                     | **Google Play**. Nu instala manual `com.android.webview`, deoarece este posibil ca panoul să nu îl selecteze                                                                                                                                                                                                                                                                                                        |
| ZX-SMT156 (RK3566_T)                             | arm64-v8a               | Google WebView **149.0.7827.164** (versiune raportată de un proprietar)                                                           | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                     |
| Sunworld YC-SM55P (P76S01)                       | **doar arm64-v8a**      | `com.google.android.webview` pe Android 14                                                                                        | **Google Play**. Nu instala niciodată manual `com.android.webview`, deoarece Android îl ignoră                                                                                                                                                                                                                                                                                                                      |
| Shelly Wall Display, modelul original (MT6580)   | armeabi-v7a             | **Versiune necunoscută** (Android 7)                                                                                              | [Arhiva ZIP oficială Shelly](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (neconfirmată). Aplică arhiva **înainte de** `2.8.x` sau reaplică ulterior `2.8.x`, ca să păstrezi certificatul `ISRG Root X2`. Vezi [WebView pe Shelly](/ro/hardware/panels/shelly/#webview)                                            |
| Shelly Wall Display X2 (SC7731E)                 | armeabi-v7a             | **Versiune necunoscută** (Android 8.1)                                                                                            | Metodă nestabilită                                                                                                                                                                                                                                                                                                                                                                                                  |
| Shelly Wall Display X2i (RK3326-S)               | arm64-v8a               | Chromium **131.0.6778.200** pe firmware-ul din fabrică 2.5.4                                                                      | Înainte de 2.8.5, rămâne la **131** și acceptă doar WebView de la producător. Firmware-ul 2.8.5 îi permite proprietarului să aleagă WebView din setări, dar furnizorii disponibili nu au fost verificați                                                                                                                                                                                                            |
| Shelly Wall Display X1i                          | arm64-v8a               | **Versiune necunoscută** (Android 11)                                                                                             | Metodă nestabilită                                                                                                                                                                                                                                                                                                                                                                                                  |
| Shelly Wall Display XL                           | arm64-v8a               | Google WebView **131.0.6778.105** (versiune raportată de un proprietar)                                                           | Metodă nestabilită                                                                                                                                                                                                                                                                                                                                                                                                  |
| Smatek S9E (rk3566)                              | **arm64-v8a**           | Chromium **83.0.4103.120** pe firmware din 2024-07 și **131.0.6778.200** pe firmware din 2025-12                                  | Metodă nestabilită                                                                                                                                                                                                                                                                                                                                                                                                  |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2         | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** pe modelul de 10 inchi din generația a 2-a cu firmware 3051355900018050 | **Doar actualizări de la Meta**. Serviciul de actualizare Meta a instalat WebView 16.0.1 (Chromium **138.0.7204.180**) pe un exemplar testat de 10 inchi din generația a 2-a. Celelalte modele nu au fost verificate                                                                                                                                                                                                |
| Amazon Fire HD 10 (generația a 11-a, `KFTRWI`)   | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** pe Fire OS 7.3.3.1 (`PS7331.4494N`)                                               | **Doar prin Amazon OTA sau Amazon Appstore**. Nu instala manual `com.android.webview` sau `com.google.android.webview`                                                                                                                                                                                                                                                                                              |

Chromium 138 este ultima versiune majoră pentru Android 8 și 9 și nu mai primește remedieri de securitate. Versiunea de Android nu este suficientă pentru a stabili dacă un panou acceptă un WebView mai nou. Dacă în dreptul panoului tău scrie **Metodă nestabilită**, nu cunoaștem nicio variantă de înlocuire funcțională, așa că nu instala manual nicio versiune de înlocuire.

Dacă panoul tău nu apare în tabel, nu avem o variantă de înlocuire confirmată pentru el.

<a id="provider-regimes"></a>

## Reguli de selectare a furnizorului WebView

Android ignoră sau respinge orice WebView pe care firmware-ul nu îl acceptă. Instalează doar pachetul indicat în tabel pentru panoul tău.

<a id="vendor-locked-panels"></a>

### Panouri care acceptă doar WebView de la producător

Meta Portal și Fire HD 10 acceptă doar WebView de la producătorul lor. Doar o actualizare de la producător îl poate înlocui.

### Shelly Wall Display V2

Pe panourile V2 (X1i, X2i, XL, U1 și D1) cu firmware 2.8.5 sau ulterior, folosește setările WebView ale firmware-ului.

<a id="manual-fallback"></a>

## Metoda manuală alternativă

Urmează acești pași doar dacă în tabel scrie **Instalează manual**. Ai nevoie de un computer cu utilitarul Android `adb`. [Activează depanarea](/ro/install/prepare-a-panel/) pe panou, apoi [instalează `adb` și conectează-l la panou](/ro/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Instalare manuală și verificare

1. Descarcă versiunea folosind linkul din dreptul panoului tău.

   Orice altă versiune de **Android System WebView** pe care o alegi trebuie să aibă numele de pachet **`com.android.webview`**. ABI-ul trebuie să corespundă celui din tabel, iar versiunea trebuie să fie semnată cu aceeași cheie ca WebView instalat. Versiunile 150 necesită Android 10 sau mai nou.

   Cromite 147 blochează redarea automată, așa că fluxurile video ale camerelor din Home Assistant nu pornesc singure.

2. Instalează versiunea folosind numele fișierului descărcat:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: panoul nu poate accepta această versiune. Oprește-te aici. Înlocuirea cu acces root de pe TPA10 nu este o metodă generală pentru alte panouri.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: fișierul are un ABI greșit.

3. Verifică WebView activ și versiunea acestuia pe linia `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Dacă vechiul WebView este încă activ, deschide **Opțiuni pentru dezvoltatori → Implementare WebView**. Dacă apar mai multe opțiuni, selectează noul WebView de acolo sau rulează:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
