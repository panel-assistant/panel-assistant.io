---
title: Järjestelmän WebView’n päivittäminen
description: Päivitä vanhentunut Android System WebView, jotta Home Assistant -kojelauta näkyy seinäpaneelissasi.
sidebar:
  label: Päivitä WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Jos kojelauta jää tyhjäksi tai näkyy virheellisesti, kortteja puuttuu tai näytössä lukee ”selainta ei tueta”, päivitä paneelin **Android System WebView**. Se piirtää kojelaudan.

<a id="update-from-home-assistant"></a>

## Päivitä Home Assistantin kautta

1. Avaa **Asetukset → Järjestelmä → Päivitykset** ja valitse paneelin päivitys. Jos versionumeron perässä lukee **+ WebView**, vain WebView päivittyy.
2. Asenna päivitys. NSPanel Pro 86P- ja 120P-malleissa päivitys voi sisältää WebView’n. Jos TPA10:n versio on `2.6.8-beta.33`, WebView on ensin vaihdettava root-oikeuksilla.
3. Jos päivitys jää kesken, avaa **Asetukset → Järjestelmä → Korjaukset**. Valitse paneelin päivityksen [korjauksessa](/fi/home-assistant/repairs/) **Yritä uudelleen**.

Jos paneelissasi on **Google Play**, päivitä _Android System WebView_ Play Kaupasta.

Voit tarkistaa version valitsemalla paneelin laitesivulla Home Assistantissa **Vieraile**. Avaa **Kojelauta** ja etsi kohta _Järjestelmän WebView_.

Pyri käyttämään Home Assistantin [nykyaikaisen käyttöliittymän vähimmäisversiota](/fi/hardware/guides/home-assistant-frontend-floor/) uudempaa WebView’ta. Jos versio alittaa vähimmäisvaatimuksen, kojelauta on vanhempi ja hitaampi tai se ei välttämättä näy lainkaan.

<a id="if-the-webview-cannot-be-updated"></a>

## Jos WebView'ta ei voi päivittää

Versiosta 1.1.0-rc2 alkaen Panel Assistant voi asentaa joihinkin paneeleihin sovelluksen, jossa on oma selainmoottori GeckoView. Se tekee tämän automaattisesti Fire HD 10:ssä tai jos NSPanel Pron tai TPA10:n WebView on liian vanha ja hylkää päivityksen. Paneelissa on oltava noin 1.5 GB vapaata tallennustilaa. Jos haluat valita GeckoView’n itse, avaa **Kaikki paneelit** ja valitse paneelin kortissa asetuksen **Seuraavan päivityksen selainmoottori** arvoksi **GeckoView**, jos valinta on käytettävissä.

GeckoView’ta käytettäessä paneelin ilmoitukset eivät toimi, Kuulutus-kortista soitetut puhelut eivät hälytä ja videopuheluissa lähetetään vain ääntä.

<a id="stock-versions-and-known-working-replacements"></a>

## Tehdasversiot ja toimiviksi todetut korvaavat versiot

Jos Home Assistant ei tarjoa WebView’ta, käytä taulukossa ilmoitettua päivitystapaa. Merkintä ”ei varmennettu” tarkoittaa, ettemme ole varmistaneet toimivuutta paneelissa.

| Paneeli                                          | ABI                     | WebView’n tehdasversio                                                                                                               | Päivitystapa                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                           | arm64-v8a               | Chromium **107.0.5304.105** laiteohjelmistoversioissa 1.5.0 ja 3.5.1, **131.0.6778.200** versiossa 4.0.12                            | **Asenna käsin** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), varmennettu                                                   |
| NSPanel Pro 120P (RK3326-S)                      | arm64-v8a               | Chromium **129.0.6668.70** laiteohjelmistoversiossa 4.0.12. Muita laiteohjelmistoversioita ei ole varmennettu                        | **Asenna käsin** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), varmennettu                                                                                                                                                                                                                                              |
| Smatek T6E / S6E ja Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | Android 8.1:n `com.android.webview`                                                                                                  | **Asenna käsin** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (ei varmennettu)                                                                                                                                                                                                                                          |
| Lenovo ThinkSmart View (LineageOS 15.1)          | **vain armeabi-v7a**    | Android 8.1:n `com.android.webview`                                                                                                  | **Asenna käsin** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (ei varmennettu)                                                                                                                                                                                                                                          |
| Aqara Panel Hub S1 Plus (R818)                   | **vain armeabi-v7a**    | Chromium **74.0.3729.186** (liian vanha)                                                                                             | **Asenna käsin** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) vain, jos paneelissa on jo käytössä oma Android-versiosi (ei varmennettu)                                                                                                                                                                             |
| Amazon Echo Show 5/8 Gen 1 ja 2 (LineageOS 18.1) | **vain armeabi-v7a**    | Android 11:n `com.android.webview`                                                                                                   | **Asenna käsin** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Huomioi, että RAM-muistia on vain 1 Gt (ei varmennettu)                                                                                                                                                                                              |
| Tuya TPA10 (rk3566)                              | armeabi-v7a             | **Chrome 83** (liian vanha) versiossa 2.6.8-beta.33, **141.0.7390.111** versiossa 3.6.023 (omistajan ilmoitus)                       | Versiossa 2.6.8-beta.33 [vaihda WebView kerran root-oikeuksilla](/fi/hardware/panels/tuya/tpa10/#webview-update-this-first) versioon [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Tavallinen asennus APK-tiedostosta hylätään. Sen jälkeen päivitys samalla allekirjoitusavaimella onnistui versioon 156.0.8078.47 |
| Electron WF1589T (rk3576)                        | arm64-v8a               | Google Playn WebView                                                                                                                 | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                       |
| ZHICAI SMT1019 / WF2489T (rk3576)                | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** Android 14:ssä                                                                       | **Google Play**. Älä asenna `com.android.webview`-pakettia käsin, sillä paneeli ei välttämättä valitse sitä                                                                                                                                                                                                                                                                                                           |
| ZX-SMT156 (RK3566_T)                             | arm64-v8a               | Google WebView **149.0.7827.164** (omistajan ilmoittama)                                                                             | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                       |
| Sunworld YC-SM55P (P76S01)                       | **vain arm64-v8a**      | Android 14:n `com.google.android.webview`                                                                                            | **Google Play**. Älä koskaan asenna `com.android.webview`-pakettia käsin, sillä Android ohittaa sen                                                                                                                                                                                                                                                                                                                   |
| Shelly Wall Display, alkuperäinen (MT6580)       | armeabi-v7a             | **Tuntematon** (Android 7)                                                                                                           | [Shellyn virallinen ZIP-paketti](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (ei varmennettu). Asenna se **ennen** versiota `2.8.x` tai asenna `2.8.x` sen jälkeen uudelleen, jotta `ISRG Root X2` -varmenne säilyy. Katso [Shellyn WebView](/fi/hardware/panels/shelly/#webview)                                   |
| Shelly Wall Display X2 (SC7731E)                 | armeabi-v7a             | **Tuntematon** (Android 8.1)                                                                                                         | Ei tiedossa                                                                                                                                                                                                                                                                                                                                                                                                           |
| Shelly Wall Display X2i (RK3326-S)               | arm64-v8a               | Chromium **131.0.6778.200** tehtaan laiteohjelmistoversiossa 2.5.4                                                                   | Ennen versiota 2.8.5 WebView pysyy versiossa **131**, ja vain valmistajan toteutus on sallittu. Laiteohjelmistoversiosta 2.8.5 alkaen omistaja voi valita WebView-toteutuksen asetuksista, mutta tarjolla olevia toteutuksia ei ole varmennettu                                                                                                                                                                       |
| Shelly Wall Display X1i                          | arm64-v8a               | **Tuntematon** (Android 11)                                                                                                          | Ei tiedossa                                                                                                                                                                                                                                                                                                                                                                                                           |
| Shelly Wall Display XL                           | arm64-v8a               | Google WebView **131.0.6778.105** (omistajan ilmoittama)                                                                             | Ei tiedossa                                                                                                                                                                                                                                                                                                                                                                                                           |
| Smatek S9E (rk3566)                              | **arm64-v8a**           | Chromium **83.0.4103.120** laiteohjelmistossa 2024-07, **131.0.6778.200** laiteohjelmistossa 2025-12                                 | Ei tiedossa                                                                                                                                                                                                                                                                                                                                                                                                           |
| Meta Portal Gen 1, Gen 2, Go ja Plus Gen 2       | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** 2. sukupolven 10 tuuman mallissa laiteohjelmistoversiolla 3051355900018050 | **Vain Metan päivitykset**. Metan oma päivitystoiminto asensi testattuun 2. sukupolven 10 tuuman laitteeseen WebView 16.0.1:n (Chromium **138.0.7204.180**). Muita malleja ei ole varmennettu                                                                                                                                                                                                                         |
| Amazon Fire HD 10 (11. sukupolvi, `KFTRWI`)      | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** Fire OS 7.3.3.1:ssä (`PS7331.4494N`)                                                 | **Vain Amazon OTA tai Amazon Appstore**. Älä asenna `com.android.webview`- tai `com.google.android.webview`-pakettia käsin                                                                                                                                                                                                                                                                                            |

Chromium 138 on viimeinen Android 8:aa ja 9:ää tukeva pääversio, eikä se enää saa tietoturvakorjauksia. Pelkkä Android-versio ei kerro, hyväksyykö paneeli uudemman WebView’n. Jos paneelisi rivillä lukee **Ei tiedossa**, emme tiedä toimivaa korvaavaa versiota, joten älä asenna sellaista käsin.

Jos paneeliasi ei ole luettelossa, meillä ei ole sille varmennettua korvaavaa versiota.

<a id="provider-regimes"></a>

## Laiteohjelmiston sallimat WebView-toteutukset

Android ohittaa tai hylkää WebView-toteutuksen, jota laiteohjelmisto ei hyväksy. Asenna vain paneelisi rivillä mainittu paketti.

<a id="vendor-locked-panels"></a>

### Valmistajan lukitsemat paneelit

Meta Portal ja Fire HD 10 hyväksyvät vain valmistajansa oman WebView’n. Sen voi vaihtaa vain valmistajan päivityksellä.

### Shelly Wall Display V2

Jos V2-paneelissasi (X1i, X2i, XL, U1 tai D1) on laiteohjelmistoversio 2.8.5 tai uudempi, käytä laiteohjelmiston WebView-asetuksia.

<a id="manual-fallback"></a>

## Manuaalinen vaihtoehto

Noudata näitä ohjeita vain, jos taulukossa lukee **Asenna käsin**. Tarvitset tietokoneen, jossa on Androidin `adb`-työkalu. [Ota virheenkorjaus käyttöön](/fi/install/prepare-a-panel/) paneelissa ja [asenna sitten `adb` ja muodosta yhteys paneeliin](/fi/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Manuaalinen asennus ja tarkistus

1. Lataa koontiversio paneelisi rivillä olevasta linkistä.

   Jos valitset jonkin muun **Android System WebView** -koontiversion, sen paketin nimen on oltava **`com.android.webview`**. Sen ABI:n on vastattava taulukossa ilmoitettua ABI:a, ja sen on oltava allekirjoitettu samalla avaimella kuin asennettu WebView. Version 150 koontiversiot vaativat Android 10:n tai uudemman.

   Cromite 147 estää automaattisen toiston, joten Home Assistantin kameravirrat eivät käynnisty itsestään.

2. Asenna koontiversio käyttämällä lataamasi tiedoston nimeä:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: paneeli ei voi hyväksyä tätä koontiversiota. Lopeta tähän. TPA10:n WebView’n vaihtaminen root-oikeuksilla ei ole yleispätevä menetelmä muille paneeleille.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: tiedoston ABI on väärä.

3. Tarkista aktiivinen WebView-toteutus ja sen versio riviltä `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Jos vanha WebView on edelleen käytössä, avaa **Kehittäjäasetukset → WebView-toteutus**. Jos luettelossa on useita toteutuksia, valitse uusi toteutus tai suorita komento:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
