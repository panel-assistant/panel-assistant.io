---
title: Lenovo Smart Display 7, 8 és 10
description: Közösségi profilok a tulajdonos által előkészített Lenovo Smart Display 7 (ivy), 8 (amber) és 10 (blueberry) készülékekhez.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ezek a profilok csak olyan kijelzőkön működnek, amelyekre a tulajdonos már telepítette az Android Things 8.1 `userdebug` buildjét. A zárolt gyári szoftver nem támogatott, és egyik profil sem illeszkedik hozzá. A Panel Assistant nem oldja fel a kijelzők zárolását, és nem ír rájuk firmware-t.

A profilok a firmware elemzésén alapulnak, hardveren még nem tesztelték őket. A panelalkalmazás soha nem választja ki őket automatikusan.

<a id="import-the-profile"></a>

## A profil importálása

Mindkét profilhoz Panel Assistant 1.1 szükséges.

1. Hasonlítsd össze a panel eszközadatait az alábbi **Mindegyiknek egyeznie kell** sorban szereplő értékekkel. A kis- és nagybetűk közötti különbséget hagyd figyelmen kívül. A 3. lépésben található **Ellenőrzés** gomb ezt nem vizsgálja.

   A [közösségi oldalon](/hu/reference/profiles/community/#trying-a-community-profile-safely) megtalálod, hol keresd a legfontosabb adatokat. Az `oem_product_name` értékének lekérdezéséhez futtasd az `adb shell getprop ro.oem.product.name` parancsot.

2. Töltsd le a modelledhez tartozó fájlt a [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) könyvtárból.
3. Az importáláshoz kövesd a [közösségi profilokra vonatkozó lépéseket](/hu/reference/profiles/community/#trying-a-community-profile-safely).
4. Csak akkor aktiváld a profilt, amikor látod és meg tudod érinteni a panelt.

<a id="models-and-match-rules"></a>

## Modellek és egyezési feltételek

|                            | Smart Display 8 (`amber`) és 10 (`blueberry`)                                                                                                                                                                   | Smart Display 7 (`ivy`)                                                                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilfájl                 | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                      | `community-lenovo-smart-display-7.yaml`                                                                                                              |
| Modellszámok               | `SD-8501F` (8 hüvelyk), `SD-X701B` / `SD-X701F` (10 hüvelyk)                                                                                                                                                    | `CD-17302F` (7 hüvelyk)                                                                                                                              |
| Mindegyiknek egyeznie kell | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` vagy `sd-x701f` + `build_display` kezdete `oimk` + `build_type: userdebug` vagy `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` kezdete `oimc` + `build_type: userdebug` vagy `eng` |
| Lapka                      | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                  | MediaTek `MT8167S` (`mt8516` alaplap)                                                                                                                |
| Android                    | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                             | Android Things 8.1 (`OIMC`, API 27)                                                                                                                  |
| Kijelző                    | 800×1280 (8,0 hüvelyk) vagy 1200×1920 (10,1 hüvelyk)                                                                                                                                                            | 600×1024 (7,0 hüvelyk)                                                                                                                               |

Mindhárom modellen:

- **Alkalmazások:** csak 32 bites `armeabi-v7a`.
- **Fényérzékelő:** `TYPE_LIGHT` a `com.google.android.things.sparrow.oem` csomagon keresztül (a 7-es modellen VCNL4200).
- **Képernyő kikapcsolása:** a firmware nem engedélyezi a szokásos alvó módot, ezért a profil a `brightness-zero` módot használja. A háttérvilágítás teljesen elsötétül. Az ébresztéshez koppints a képernyőre. A 8-as és 10-es modellen a képernyő áramtalanítása az érintéses ébresztést is letiltja.
- **WebView:** csak `com.android.webview`, legfeljebb Chromium 138.

Egy 8 hüvelykes készülék `Lenovo Smart Display 10` néven is azonosíthatja magát. Mindkét mérethez ugyanaz a profil használható.

Két változathoz egyik profil sem illeszkedik:

- **Japán M10 (`SD-X501F`):** nem tud hangot lejátszani hangszórón keresztül.
- **Smart Display 7 `ivy-aosp81` rendszerrel:** saját másolatra van szükséged a profilból. Igazítsd a rendszerhez az egyezési feltételeket, a képernyő kikapcsolásának módját, a csomagokra vonatkozó ajánlásokat és a WebView verziókorlátját. Ez a build támogatja az Android szokásos alvó módját.

<a id="packages-you-can-disable"></a>

## Letiltható csomagok

Soha ne tiltsd le a `com.google.android.things.sparrow.oem` csomagot. Nélküle a fényérzékelő és a hangerőgombok nem működnek. A 8-as és 10-es modellen a `com.google.assistant.gallium.client.androidthingshost` csomagot is hagyd engedélyezve.

Mindhárom modellen biztonságosan letiltható:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Csak egyes modelleken tiltható le biztonságosan:

- **Smart Display 8 és 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` és `com.google.assistant.core`

<a id="known-problems"></a>

## Ismert problémák

- **Elavult WebView:** [frissítsd a WebView-t](/hu/hardware/guides/update-the-webview/). Az alkalmazás beépített megjelenítője is ezt használja. Az útmutatóban nincs olyan build, amelynek működését ezeken a kijelzőkön igazolták.
- **Let's Encrypt-tanúsítványok:** a rendszerből hiányzik az `ISRG Root X2`. A fordított proxy az `ISRG Root X1`-re visszavezethető lánccal szolgálja ki az alapértelmezett tanúsítványt.
- **A 8-as és 10-es modellen túl halk a mikrofon a hangvezérléshez:** szerkeszd a `/system/etc/mixer_paths.xml` fájlt. Add hozzá a `DEC1 Volume=108` és `DEC2 Volume=108` beállítást a `speaker-dmic-endfire-TERT_MI2S_TX` útvonalhoz.
- **Nem jelenik meg a képernyő-billentyűzet:** az `OIMK` rendszert futtató 10 hüvelykes `SD-X701B` készüléken előfordulhat, hogy a Lenovo billentyűzete nem jelenik meg. Használj másik billentyűzetalkalmazást, vagy állítsd be a Wi-Fi-t ADB-n keresztül.
- **Az óra egy órával eltér:** a nyári időszámítás hibás lehet, amíg nem frissíted a `/system/usr/share/zoneinfo/tzdata` fájlt.
