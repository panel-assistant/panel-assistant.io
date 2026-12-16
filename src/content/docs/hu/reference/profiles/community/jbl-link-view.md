---
title: JBL Link View (opal)
description: Hardver- és beállítási tudnivalók a tulajdonos által előkészített, Android Things 8.1-et futtató JBL Link View (opal) kizárólag importálható közösségi profiljához.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Ez a kizárólag importálható közösségi profil a tulajdonos által előkészített JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) firmware-ének statikus elemzésén alapul. A projekt nem mellékeli, nem választja ki automatikusan és nem ellenőrizte hardveren. A Panel Assistant nem biztosít rendszerbetöltő-feloldó, EDL- vagy firmware-író eszközöket.
:::

A JBL Link View (`opal`) egy 8,0 hüvelykes asztali okoskijelző két 10 W-os sztereó hangszóróval és fizikai takarócsúszka mögötti 5 MP-es előlapi kamerával. Android Things 8.1.0-t (`OIMK.211005.001`) futtat Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) lapkán, kizárólag 32 bites `armeabi-v7a` felhasználói környezettel.

|                              |                                                                                                                                                                             |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A profil egyezési feltételei | `iot_msm8x53_som` modell, `msm8x53_som` eszköz és `jbl` értékű `ro.oem.product.brand`                                                                                       |
| SoC                          | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), nyolc Cortex-A53 mag                                                                                                       |
| Android                      | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                            |
| Felhasználói ABI             | Kizárólag 32 bites `armeabi-v7a` (a `ro.product.cpu.abilist64` üres)                                                                                                        |
| Kijelző                      | 800×1280, fekvő tájolású MIPI-DSI, 8,0 hüvelyk, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                  |
| Rootjog                      | Nem szükséges (`su_form: none`, `app_can_su: false`)                                                                                                                        |
| Érzékelők                    | Android környezetifény-érzékelés (`TYPE_LIGHT`) a `ro.hardware.sensors=iot` útján (`com.google.android.things.sparrow.oem`)                                                 |
| Kamera és hang               | 5 MP-es előlapi kamera a keretbe épített takaróval, két digitális mikrofon és két 10 W-os sztereó hangszóró (a rögzítési funkciót készülékes tesztig nem adja meg a profil) |
| Relék és rádiók              | Nincs beépített relé, Zigbee- vagy Thread-rádió                                                                                                                             |
| Képernyő kikapcsolása        | `brightness-zero` (`0` fényerő és teljes képernyős fekete réteg, érintéses ébresztéssel)                                                                                    |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Az `iot_msm8x53_som` azonosítása márka alapján

A JBL Link View ugyanazokat a `ro.product.model=iot_msm8x53_som` és `ro.product.device=msm8x53_som` értékeket használja, mint a Lenovo Smart Display 8 és 10 (`amber` / `blueberry`). A profil mindkét alaptulajdonság mellett a `ro.oem.product.brand=JBL` feltételt is megköveteli, így nem illeszkedik Lenovo Smart Display készülékre vagy márkajelölés nélküli `iot_msm8x53_som` alaplapra.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Az Android Things `OIMK` sajátosságai és megtartandó csomagjai

- **A képernyő kikapcsolása:** az `OIMK.211005.001` elutasítja az Android szokásos `PowerManager.goToSleep()` és `lockNow()` hívásait. A `brightness-zero` mód `0`-ra állítja a háttérvilágítás fényerejét, és a teljes képernyőt fekete, érintéssel ébreszthető réteggel fedi.
- **Tartsd meg a `com.google.android.things.sparrow.oem` csomagot.** Ez tartalmazza a környezeti fény méréséhez és a fizikai gombokhoz szükséges felhasználói térben futó Android Things PIO-illesztőprogramot. A `sparrow.oem` letiltása megszünteti a környezetifény-érzékelést.
- **A két digitális mikrofon erősítése a `mixer_paths.xml` fájlban:** a gyári `/system/etc/mixer_paths.xml` nem állítja be a `DEC1 Volume` és `DEC2 Volume` értéket a `speaker-dmic-endfire-TERT_MI2S_TX` útvonalon. A rögzítés így 0 dB-en marad, ami túl halk az ébresztőszóhoz vagy az Assist hangvezérléshez. A tulajdonos által előkészített `userdebug` rendszeren a `DEC1 Volume=108` és `DEC2 Volume=108` beállítás visszaállítja a megfelelő erősítést.
- **2021-es `tzdata`:** a gyári `/system/usr/share/zoneinfo/tzdata` fájl 2021-es szabályokat használ. Ahol azóta megváltozott a nyári időszámítás, ott a tulajdonos frissítése nélkül egyórás eltérés jelentkezhet.

<a id="webview-and-tls-trust"></a>

## WebView és megbízható TLS-tanúsítványok

A felhasználói környezet kizárólag 32 bites `armeabi-v7a`, és a `config_webview_packages.xml` API 27-en csak a `com.android.webview` csomagot engedélyezi. A gyári AOSP `com.android.webview` elavult. A rendszerszintű tanúsítványtárban az `ISRG Root X1` (`6187b673.0`) jelen van, az `ISRG Root X2` (`8794b4e3.0`) hiányzik. Frissítsd az API 27-es `armeabi-v7a` `com.android.webview` csomagot (legfeljebb Chromium 138-ra), vagy használd az `armeabi-v7a` beépített megjelenítőt.

<a id="first-activation"></a>

## Első aktiválás

A [közösségi katalógus útmutatója](/hu/reference/profiles/community/) alapján importáld a Panel Assistant 1.1-hez tervezett `docs/profiles/unofficial/community-jbl-link-view.yaml` fájlt. Ellenőrizd és aktiváld úgy, hogy valaki lássa és meg tudja érinteni a kijelzőt. Újraindítás után:

1. Ellenőrizd, hogy a Profilok oldalon az `Unofficial JBL Link View (opal)` aktív, és a rendszer nem váltott vissza a Generic profilra.
2. Ellenőrizd a fényerő csökkentését, a `brightness-zero` képernyő-kikapcsolást és az érintéses ébresztést a panel kezelőfelületén és a Home Assistantból is.
3. Ellenőrizd, hogy a mért környezeti fény követi a fényviszonyok változását, és a `com.google.android.things.sparrow.oem` továbbra is engedélyezve van.
4. Próbáld ki a <span lang="en">**Rollback**</span> (Visszagörgetés) műveletet, mielőtt felügyelet nélkül használod a profilt.
