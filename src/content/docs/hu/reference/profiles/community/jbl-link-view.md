---
title: JBL Link View (opal)
description: A tulajdonos által előkészített, Android Things 8.1-et futtató JBL Link View (opal) készülékek közösségi profiljának importálása és ellenőrzése.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ezt a közösségi profilt olyan JBL Link View (`opal`) készüléken használd, amelyet már magad előkészítettél. A katalógusban való szereplés nem jelenti azt, hogy a panelalkalmazás gyári állapotban is fut a kijelzőn. A Panel Assistant nem biztosít feloldó vagy firmware-író eszközöket.

A profil az `OIMK.211005.001` firmware statikus elemzésén alapul, és a projekt csapata nem tesztelte hardveren.

<a id="try-the-profile"></a>

## A profil kipróbálása

A következő lépéseket úgy végezd el, hogy valaki lássa és meg tudja érinteni a kijelzőt.

1. A [közösségi katalógus útmutatója](/hu/reference/profiles/community/#trying-a-community-profile-safely) alapján importáld, ellenőrizd és aktiváld a `community-jbl-link-view.yaml` fájlt. A [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) könyvtárból töltheted le. A használatához Panel Assistant 1.1 szükséges.
2. A panelalkalmazás újraindul. Ellenőrizd, hogy a Profilok oldalon az `Unofficial JBL Link View (opal)` aktív, és a rendszer nem váltott vissza az Általános profilra.
3. Ellenőrizd a fényerő csökkentését, a képernyő kikapcsolását és az érintéses ébresztést a panel kezelőfelületén és a Home Assistantból is.
4. Ellenőrizd, hogy a mért értékek követik a fényviszonyok változását. Soha ne tiltsd le a `com.google.android.things.sparrow.oem` csomagot, mert ez működteti a fényérzékelőt és a fizikai gombokat.
5. Mielőtt felügyelet nélkül hagyod a panelt, próbáld ki a módosítás visszavonását. A Profilok oldalon a **Saját panelek** alatt válaszd az **Automatikus** lehetőséget, ellenőrizd, hogy megváltozott-e a profil, majd válaszd ki újra ezt a profilt.

<a id="update-webview"></a>

## A WebView frissítése

Frissítsd az elavult gyári WebView-t, amelyet a beépített megjelenítő is használ. A `com.android.webview` API 27-hez készült `armeabi-v7a` változatát használd, mert ez a firmware más csomagot nem fogad el. A profil által engedélyezett legújabb verzió a Chromium 138.

A rendszerszintű tanúsítványtárban az `ISRG Root X1` (`6187b673.0`) jelen van, az `ISRG Root X2` (`8794b4e3.0`) hiányzik.

<a id="known-problems"></a>

## Ismert problémák

- **Halk mikrofonok:** gyári beállításokkal túl halkak az ébresztőszó felismeréséhez vagy az Assist hangvezérléshez. `userdebug` rendszeren add hozzá a `DEC1 Volume=108` és a `DEC2 Volume=108` beállítást a `/system/etc/mixer_paths.xml` fájl `speaker-dmic-endfire-TERT_MI2S_TX` útvonalához.
- **Pontatlan óra:** a `/system/usr/share/zoneinfo/tzdata` fájl 2021-es. Ha azóta megváltoztak nálad a nyári időszámítás szabályai, frissítsd a fájlt, különben az óra egy órát is tévedhet.

<a id="hardware-and-profile-facts"></a>

## Hardver- és profiladatok

|                              |                                                                                                                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A profil egyezési feltételei | `iot_msm8x53_som` modell, `msm8x53_som` eszköz és `jbl` értékű `ro.oem.product.brand`                                                                                               |
| Nem illeszkedik              | Lenovo Smart Display 8 és 10 (`amber` / `blueberry`) készülékekre vagy márkajelölés nélküli `iot_msm8x53_som` alaplapra                                                             |
| SoC                          | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), nyolc Cortex-A53 mag                                                                                                               |
| Android                      | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                    |
| A felhasználói tér ABI-ja    | Kizárólag 32 bites `armeabi-v7a` (a `ro.product.cpu.abilist64` üres)                                                                                                                |
| Kijelző                      | 800×1280, fekvő tájolású MIPI-DSI, 8,0 hüvelyk, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                          |
| Rootjog                      | Nem szükséges (`su_form: none`, `app_can_su: false`)                                                                                                                                |
| Érzékelők                    | Az Android környezeti fényérzékelője (`TYPE_LIGHT`) a `ro.hardware.sensors=iot` beállításon keresztül (`com.google.android.things.sparrow.oem`)                                     |
| Kamera és hang               | 5 MP-es előlapi kamera takarócsúszkával, két mikrofon, két 10 W-os sztereó hangszóró (a készüléken végzett tesztig a profil nem jelzi a kamerás és mikrofonos rögzítés támogatását) |
| Relék és rádiók              | Nincs relé, Zigbee- vagy Thread-rádió                                                                                                                                               |
| Képernyő kikapcsolása        | `brightness-zero`: a háttérvilágítás fényereje `0`, és egy réteg gondoskodik az érintéses ébresztésről, mert a firmware nem engedi az Android alvó módját                           |
