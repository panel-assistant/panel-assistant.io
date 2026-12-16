---
title: Lenovo Smart Display 7, 8 és 10
description: Bizonyítékok a tulajdonos által előkészített Lenovo Smart Display 7 (ivy), 8 (amber) és 10 (blueberry) elkülönített közösségi profiljaihoz.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Ezek a kizárólag importálható közösségi profilok a tulajdonos által előkészített Android Things 8.1 (`OIMK` / `OIMC`) `userdebug` firmware-ek statikus elemzésén alapulnak. Kizárólag az elkülönített közösségi kategóriába tartoznak. A projekt nem mellékeli, nem választja ki automatikusan és nem ellenőrizte őket hardveren. A Panel Assistant nem biztosít rendszerbetöltő-feloldó, EDL- vagy firmware-író eszközöket. A készülék előkészítése, helyreállítása és a ROM karbantartása kívül esik a projekt hatókörén.
:::

A megszűnt felhőszolgáltatású Lenovo Android Things okoskijelzők két hardvercsaládba tartoznak: a Qualcomm Snapdragon 624-es 8 és 10 hüvelykes modellek (`amber` és `blueberry`), valamint a MediaTek MT8167S alapú 7 hüvelykes modell (`ivy`). A két család közös vonása a kizárólag 32 bites `armeabi-v7a` Android 8.1 (API 27) felhasználói környezet és az Android Things perifériák működése.

|                              | Smart Display 8 (`amber`) és 10 (`blueberry`)                                                                                                                                                                      | Smart Display 7 (`ivy`)                                                                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfájl                   | `community-lenovo-smart-display-8-10.yaml` (a Panel Assistant 1.1-hez tervezett profil a [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) könyvtárban) | `community-lenovo-smart-display-7.yaml` (a Panel Assistant 1.1-hez tervezett profil a [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) könyvtárban) |
| Modellszám                   | `SD-8501F` (8 hüvelyk), `SD-X701B` / `SD-X701F` (10 hüvelyk), `SD-X501F` (japán M10, hangszóró-erősítő nélkül)                                                                                                     | `CD-17302F` (7 hüvelyk)                                                                                                                                                                                         |
| A profil egyezési feltételei | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                                                     | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, vagy `oem_product_name: cd-17302f`, vagy `model: cd-17302f`                                                                                                     |
| SoC                          | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                     | MediaTek `MT8167S` (`mt8516` alaplap)                                                                                                                                                                           |
| Android és ABI               | Android Things 8.1 (`OIMK`, API 27, `userdebug`), csak `armeabi-v7a`                                                                                                                                               | Android Things 8.1 (`OIMC`, API 27, `userdebug`) vagy közösségi `ivy-aosp81`, csak `armeabi-v7a`                                                                                                                |
| Kijelző                      | 800×1280 (8,0 hüvelyk, `amber`) vagy 1200×1920 (10,1 hüvelyk, `blueberry`)                                                                                                                                         | 600×1024 (7,0 hüvelyk, `ivy`)                                                                                                                                                                                   |
| Környezeti fény              | Android `TYPE_LIGHT` a `com.google.android.things.sparrow.oem` csomagon át                                                                                                                                         | VCNL4200 `TYPE_LIGHT` a `com.google.android.things.sparrow.oem` (`OIMC`) vagy az `ivy-aosp81` illesztőprogramján át                                                                                             |
| Képernyő kikapcsolása        | `brightness-zero` (0 háttérvilágítás és érintéssel ébreszthető fekete réteg)                                                                                                                                       | `brightness-zero` `OIMC`-n, szokásos Android-alvó mód is elérhető `ivy-aosp81`-en                                                                                                                               |
| WebView és TLS               | Csak `com.android.webview` (`armeabi-v7a`, legfeljebb Chromium 138) vagy beépített megjelenítő. Az `ISRG Root X1` jelen van, az `ISRG Root X2` hiányzik.                                                           | Csak `com.android.webview` (`armeabi-v7a`, legfeljebb Chromium 138) vagy beépített megjelenítő. Az `ISRG Root X1` jelen van, az `ISRG Root X2` hiányzik.                                                        |

<a id="scope-and-owner-provisioned-boundary"></a>

## Hatókör és tulajdonosi előkészítés

A Panel Assistant nem old fel rendszerbetöltőt, nem futtat EDL-betöltőt és nem ír rendszerpartíciót. Ezek a profilok csak akkor alkalmazhatók, ha a tulajdonos már előkészítette saját készülékén a `userdebug` Android Things 8.1 (`OIMK` / `OIMC`) vagy a teljes közösségi AOSP (`ivy-aosp81`) rendszert. A készülékkel értékesített zárolt firmware nem támogatott.

<a id="screen-off-and-wake-behaviour"></a>

## A képernyő kikapcsolása és ébresztése

Az Android Things `OIMK` és `OIMC` buildjeiben a `PowerManagerService` elutasít minden alváskérést (`goToSleep()` és `lockNow()`). Az `amber` és `blueberry` modelleken a Himax MIPI-DSI panel áramtalanítása az érintéses ébresztést is letiltja. Mindkét közösségi profil `brightness-zero` módot használ. A `0` fényerő teljesen elsötétíti a háttérvilágítást, miközben a teljes képernyős fekete réteg aktívan tartja az érintést az ébresztéshez. A 7 hüvelykes, teljes közösségi AOSP-t (`ivy-aosp81`) futtató készülékeken a tulajdonos helyben a szokásos Android-alvó módra is átállhat.

<a id="keep-list-and-package-disable-recommendations"></a>

## Megtartandó és letiltható csomagok

Mindkét profil választható és ajánlott letiltásokat ad meg a nem használt Google és Android Things kezelőfelületi és telemetriai csomagokhoz, a gyártói perifériaszolgáltatás megtartásával:

- **A `com.google.android.things.sparrow.oem` csomagot mindig hagyd engedélyezve.** Az Android Things `OIMK` és `OIMC` buildjein a `sparrow.oem` tartalmazza a felhasználói térben futó Android Things PIO-illesztőprogramot a környezetifény-érzékelőhöz (az `ivy` VCNL4200 érzékelőjéhez is) és a fizikai hangerőgombokhoz. Letiltása megszünteti a környezetifény-érzékelést és a hangerőgombok működését. `OIMK` alatt a `com.google.assistant.gallium.client.androidthingshost` csomagot is hagyd engedélyezve.
- **Biztonságosan letiltható `amber` / `blueberry` (`OIMK`) esetén:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` és `com.google.android.things.customcheckin`.
- **Biztonságosan letiltható `ivy` (`OIMC`) esetén:** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` és `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Hardveradatok és ismert sajátosságok

- **A 8 hüvelykes `amber` és a 10 hüvelykes `blueberry` megkülönböztetése:** a tulajdonosok gyakran a 10 hüvelykes `blueberry` `OIMK` rendszerképét futtatják a 8 hüvelykes `amber` készüléken. Ezért a `ro.oem.product.model` mindkettőn `Lenovo Smart Display 10` lehet. A profil a `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` és `ro.oem.product.brand=Lenovo` értékre illeszkedik, kizárva a nem Lenovo márkájú `iot_msm8x53_som` készülékeket. A 8 és 10 hüvelykes kijelzőt a fizikai felbontás (`800×1280`, illetve `1200×1920`) különbözteti meg.
- **Hangszóró nélküli japán M10:** az `SD-X501F` (japán M10) a `blueberry` alaplapot 8 hüvelykes panellel párosítja. Nincs benne hangszóró-erősítő, így ezen a változaton nem érhető el a hangszórós lejátszás.
- **Az `amber` / `blueberry` mikrofonerősítése (`mixer_paths.xml`):** a gyári `/system/etc/mixer_paths.xml` nem állítja be a `DEC1 Volume` és `DEC2 Volume` értéket a `speaker-dmic-endfire-TERT_MI2S_TX` útvonalon. Az alapértelmezett 0 dB túl halk az ébresztőszóhoz vagy az Assist hangbemenethez. Ha a tulajdonos `userdebug` builden hangrögzítést szeretne, a `/system/etc/mixer_paths.xml` fájlban hozzá kell adnia a `DEC1 Volume=108` és `DEC2 Volume=108` beállítást.
- **Kizárólag 32 bites `armeabi-v7a` és TLS-tanúsítványok:** a `ro.product.cpu.abilist64` mindhárom modellen üres, így a 64 bites `arm64-v8a` APK-k és natív csomagok nem futnak. Android 8.1-en (API 27) a rendszerszintű WebView kizárólag `armeabi-v7a` `com.android.webview` builddel, legfeljebb Chromium 138-ra frissíthető. Használható az `armeabi-v7a` beépített megjelenítő is. A rendszerszintű tanúsítványtárban az `ISRG Root X1` (`6187b673.0`) jelen van, az `ISRG Root X2` (`8794b4e3.0`) hiányzik. A Let's Encrypt-tanúsítványt kiszolgáló fordított proxy küldje az alapértelmezett, `ISRG Root X1`-re visszavezethető láncot.
- **Beviteli mód és időzóna-adatbázis:** az `OIMK` rendszert futtató 10 hüvelykes `SD-X701B` készülékeken a Lenovo képernyő-billentyűzete esetenként nem jelenik meg. Használj másik beviteli módot, vagy állítsd be a Wi-Fi-t ADB-n keresztül. A gyári `OIMK` (2021) és `OIMC` (2019) buildekben rögzített `/system/usr/share/zoneinfo/tzdata` fájl van. Ha a tulajdonos nem frissíti a fájlt, a kijelzett idő egy órával eltérhet a nyári időszámítás miatt.

<a id="first-activation"></a>

## Első aktiválás

A [közösségi katalógus útmutatója](/hu/reference/profiles/community/) alapján importáld a Panel Assistant 1.1-hez tervezett `community-lenovo-smart-display-8-10.yaml` vagy `community-lenovo-smart-display-7.yaml` fájlt a [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) könyvtárból. Ellenőrizd, hogy az előnézet megfelel a készülék adatainak, majd aktiváld a profilt, amikor látod és meg tudod érinteni a panelt.
