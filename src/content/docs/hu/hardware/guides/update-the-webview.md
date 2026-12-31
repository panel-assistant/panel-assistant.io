---
title: A rendszer-WebView frissítése
description: Frissítsd az elavult Android System WebView összetevőt, hogy a fali panelen megjelenhessen a Home Assistant irányítópultja.
sidebar:
  label: A WebView frissítése
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ha az irányítópult üres vagy hibás, hiányoznak róla kártyák, vagy „a böngésző nem támogatott” üzenet jelenik meg, frissítsd a panelen az **Android System WebView** összetevőt. Ez jeleníti meg az irányítópultot.

<a id="update-from-home-assistant"></a>

## Frissítés a Home Assistantból

1. Nyisd meg a **Beállítások → Rendszer → Frissítések** menüpontot, és válaszd ki a panel frissítését. Ha a verziószám után a **+ WebView** felirat látható, csak a WebView változik.
2. Telepítsd a frissítést. Az NSPanel Pro 86P és 120P esetén a frissítés a WebView-t is tartalmazhatja. A `2.6.8-beta.33` verziót futtató TPA10-en előbb rootjoggal le kell cserélni a WebView-t.
3. Ha a frissítés nem fejeződik be, nyisd meg a **Beállítások → Rendszer → Javítások** menüpontot. A panel frissítéséhez tartozó [javításban](/hu/home-assistant/repairs/) válaszd az **Újrapróbálkozás** lehetőséget.

Ha a panelen elérhető a **Google Play**, frissítsd az _Android System WebView_ összetevőt a Play Áruházból.

A verzió megtekintéséhez válaszd a **Felkeresés** lehetőséget a panel eszközoldalán a Home Assistantban. Nyisd meg az **Irányítópultot**, és keresd meg a _Rendszer-WebView_ mezőt.

Érdemes a Home Assistant [modern felületéhez szükséges legkisebb verziónál](/hu/hardware/guides/home-assistant-frontend-floor/) újabb WebView-t használni. Ennél régebbi verzióval az irányítópult régebbi, lassabb változata jelenik meg, vagy az irányítópult egyáltalán nem jelenik meg.

<a id="if-the-webview-cannot-be-updated"></a>

## Ha a WebView nem frissíthető

Az 1.1.0-rc2 verziótól a Panel Assistant egyes panelekre saját böngészőmotorral (GeckoView) rendelkező alkalmazást tud telepíteni. Ezt automatikusan megteszi a Fire HD 10 esetén, illetve ha az NSPanel Pro vagy a TPA10 WebView-verziója túl régi, és elutasítja a frissítést. A panelen körülbelül 1.5 GB szabad tárhelyre van szükség. Ha magad szeretnéd kiválasztani, az **Összes panel** nézetben a panel kártyáján állítsd **A következő frissítés böngészőmotorja** beállítást **GeckoView** értékre, ha elérhető.

A GeckoView használatakor a panel értesítései nem működnek, a Bemondás kártyáról indított hívások nem csörögnek ki, a videohívások pedig csak hangot továbbítanak.

<a id="stock-versions-and-known-working-replacements"></a>

## Gyári verziók és igazoltan működő csereverziók

Ha a Home Assistant nem kínál fel WebView-frissítést, kövesd a táblázatban megadott eljárást. A „nem ellenőrzött” jelölésű megoldásokat még nem ellenőriztük panelen.

| Panel                                            | ABI                     | Gyári WebView                                                                                                                    | A frissítés módja                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------ | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                           | arm64-v8a               | Chromium **107.0.5304.105** az 1.5.0 és a 3.5.1 firmware-ben, illetve **131.0.6778.200** a 4.0.12 verzióban                      | **Kézi telepítés** – [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), ellenőrzött                            |
| NSPanel Pro 120P (RK3326-S)                      | arm64-v8a               | Chromium **129.0.6668.70** a 4.0.12 firmware-ben. Más firmware-verzióknál nem ismert                                             | **Kézi telepítés** – [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), ellenőrzött                                                                                                                                                                                                                       |
| Smatek T6E / S6E és Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` Android 8.1-en                                                                                             | **Kézi telepítés** – [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (nem ellenőrzött)                                                                                                                                                                                                                  |
| Lenovo ThinkSmart View (LineageOS 15.1)          | **csak armeabi-v7a**    | `com.android.webview` Android 8.1-en                                                                                             | **Kézi telepítés** – [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (nem ellenőrzött)                                                                                                                                                                                                                  |
| Aqara Panel Hub S1 Plus (R818)                   | **csak armeabi-v7a**    | Chromium **74.0.3729.186** (túl régi)                                                                                            | **Kézi telepítés** – [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) csak akkor, ha már a saját Android-rendszered fut rajta (nem ellenőrzött)                                                                                                                                                      |
| Amazon Echo Show 5/8 Gen 1 és 2 (LineageOS 18.1) | **csak armeabi-v7a**    | `com.android.webview` Android 11-en                                                                                              | **Kézi telepítés** – [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Vedd figyelembe, hogy csak 1 GB RAM áll rendelkezésre (nem ellenőrzött)                                                                                                                                                       |
| Tuya TPA10 (rk3566)                              | armeabi-v7a             | **Chrome 83** (túl régi) a 2.6.8-beta.33 verzión, **141.0.7390.111** a 3.6.023 verzión (egy tulajdonos beszámolója)              | A 2.6.8-beta.33 verzión [egyszeri csere rootjoggal](/hu/hardware/panels/tuya/tpa10/#webview-update-this-first) a [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) verzióra. A rendszer elutasítja az egyszerű kézi telepítést. Ezután azonos aláíróval sikerült a 156.0.8078.47 verzióra frissíteni  |
| Electron WF1589T (rk3576)                        | arm64-v8a               | Google Play WebView                                                                                                              | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                    |
| ZHICAI SMT1019 / WF2489T (rk3576)                | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** Android 14-en                                                                    | **Google Play**. Ne telepítsd kézzel a `com.android.webview` csomagot, mert előfordulhat, hogy a panel nem választja ki                                                                                                                                                                                                                                                                            |
| ZX-SMT156 (RK3566_T)                             | arm64-v8a               | Google WebView **149.0.7827.164** (egy tulajdonos beszámolója szerint)                                                           | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                    |
| Sunworld YC-SM55P (P76S01)                       | **csak arm64-v8a**      | `com.google.android.webview` Android 14-en                                                                                       | **Google Play**. Soha ne telepítsd kézzel a `com.android.webview` csomagot, mert az Android figyelmen kívül hagyja                                                                                                                                                                                                                                                                                 |
| Shelly Wall Display, eredeti (MT6580)            | armeabi-v7a             | **Ismeretlen** (Android 7)                                                                                                       | [A Shelly hivatalos ZIP-fájlja](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (nem ellenőrzött). Telepítsd a `2.8.x` **előtt**, vagy utána telepítsd újra a `2.8.x` verziót, hogy megmaradjon az `ISRG Root X2` tanúsítvány. Lásd a [Shelly WebView](/hu/hardware/panels/shelly/#webview) szakaszt |
| Shelly Wall Display X2 (SC7731E)                 | armeabi-v7a             | **Ismeretlen** (Android 8.1)                                                                                                     | Nincs igazolt csereverzió                                                                                                                                                                                                                                                                                                                                                                          |
| Shelly Wall Display X2i (RK3326-S)               | arm64-v8a               | Chromium **131.0.6778.200** a 2.5.4 gyári firmware-ben                                                                           | A 2.8.5 előtti firmware-rel a **131**-es verzió marad, és csak a gyártó frissítheti. A 2.8.5-ös firmware beállításaiban a tulajdonos már választhat WebView-t, de a felkínált szolgáltatókat még nem ellenőriztük                                                                                                                                                                                  |
| Shelly Wall Display X1i                          | arm64-v8a               | **Ismeretlen** (Android 11)                                                                                                      | Nincs igazolt csereverzió                                                                                                                                                                                                                                                                                                                                                                          |
| Shelly Wall Display XL                           | arm64-v8a               | Google WebView **131.0.6778.105** (egy tulajdonos beszámolója szerint)                                                           | Nincs igazolt csereverzió                                                                                                                                                                                                                                                                                                                                                                          |
| Smatek S9E (rk3566)                              | **arm64-v8a**           | Chromium **83.0.4103.120** a 2024-07 firmware-ben, illetve **131.0.6778.200** a 2025-12 firmware-ben                             | Nincs igazolt csereverzió                                                                                                                                                                                                                                                                                                                                                                          |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2         | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** a 10 hüvelykes, 2. generációs modellen a 3051355900018050 firmware-rel | **Csak a Meta frissítései**. A Meta saját frissítője egy tesztelt, 10 hüvelykes, 2. generációs készülékre a WebView 16.0.1-et (Chromium **138.0.7204.180**) telepítette. A többi modellt még nem ellenőriztük                                                                                                                                                                                      |
| Amazon Fire HD 10 (11. gen., `KFTRWI`)           | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** Fire OS 7.3.3.1 (`PS7331.4494N`) rendszeren                                      | **Csak az Amazon OTA-frissítéseivel vagy az Amazon Appstore-ból**. Ne telepítsd kézzel a `com.android.webview` vagy a `com.google.android.webview` csomagot                                                                                                                                                                                                                                        |

A Chromium 138 az utolsó főverzió az Android 8 és 9 rendszerhez, és már nem kap biztonsági javításokat. Az Android verziójából önmagában nem derül ki, hogy a panel elfogad-e újabb WebView-t. Ha a paneled sorában a **Nincs igazolt csereverzió** szöveg szerepel, nem ismerünk működő csereverziót, ezért ne telepíts kézzel másik WebView-t.

Ha a paneled nem szerepel a listán, nincs hozzá igazolt csereverziónk.

<a id="provider-regimes"></a>

## A WebView-szolgáltató kiválasztási szabályai

Az Android figyelmen kívül hagyja vagy elutasítja a firmware által nem engedélyezett WebView-t. Csak a paneled sorában megnevezett csomagot telepítsd.

<a id="vendor-locked-panels"></a>

### A gyártó által zárolt panelek

A Meta Portal és a Fire HD 10 csak a gyártó saját WebView-ját fogadja el. Ezt csak gyártói frissítés cserélheti le.

### Shelly Wall Display V2

A 2.8.5-ös vagy újabb firmware-t futtató V2 paneleken (X1i, X2i, XL, U1 és D1) a firmware WebView-beállításait használd.

<a id="manual-fallback"></a>

## Kézi frissítés végső esetben

Csak akkor kövesd ezeket a lépéseket, ha a táblázatban a **Kézi telepítés** szerepel. Olyan számítógépre lesz szükséged, amelyen elérhető az Android `adb` eszköze. [Kapcsold be a hibakeresést](/hu/install/prepare-a-panel/) a panelen, majd [telepítsd az `adb` eszközt, és csatlakozz a panelhez](/hu/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Kézi telepítés és ellenőrzés

1. Töltsd le a paneled sorában megadott hivatkozásról a telepítőcsomagot.

   Ha másik **Android System WebView**-kiadást választasz, a csomag neve csak **`com.android.webview`** lehet. Az ABI-nak meg kell egyeznie a táblázatban megadottal, és a csomagot ugyanazzal a kulccsal kellett aláírni, mint a telepített WebView-t. A 150-es kiadásokhoz Android 10 vagy újabb verzió kell.

   A Cromite 147 letiltja az automatikus lejátszást, ezért a Home Assistant kameráinak élőképe nem indul el magától.

2. Telepítsd a letöltött fájl nevével:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: a panel nem fogadja el ezt a kiadást. Itt állj meg. A TPA10-en rootjogosultsággal végzett WebView-csere más paneleken nem alkalmazható általánosan.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: a fájl ABI-ja nem megfelelő.

3. Ellenőrizd az aktív WebView-t és a verzióját a `Current WebView package` sorban:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Ha még mindig a régi WebView aktív, nyisd meg a **Fejlesztői beállítások → WebView-implementáció** menüpontot. Ha több lehetőséget is felsorol, válaszd ki ott az újat, vagy futtasd a következő parancsot:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
