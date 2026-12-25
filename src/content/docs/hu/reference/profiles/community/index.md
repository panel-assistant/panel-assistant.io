---
title: Közösségi panelprofilok
description: Importálj közösségi profilt, főleg ha a panelhez nincs beépített profil, vagy engedélyezd a profilban nem szereplő kamerát.
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Keresd meg a paneledet a [katalógusban](#catalogue), töltsd le a hozzá tartozó YAML-fájlt, majd kövesd a verziódhoz tartozó lépéseket. Ha nem szerepel a listán, [írhatsz hozzá profilt](/hu/reference/profiles/).

A panelalkalmazás soha nem választja ki automatikusan ezeket a profilokat. Egy profil módosított panelre vagy egyetlen dokumentált telepítésre is vonatkozhat. A listán való szereplés nem jelenti azt, hogy a ha-paneld panelalkalmazás a gyári állapotú panelen is fut.

<a id="trying-a-community-profile-safely"></a>

## Közösségi profil biztonságos kipróbálása

Csak akkor próbáld ki a profilt, ha valaki látja és meg tudja érinteni a panelt. Kövesd a [profiltesztelési ellenőrzőlistát](/hu/reference/profiles/testing/).

Importálás előtt olvasd át a YAML-fájlt. A benne megadott firmware-nek, a módosításoknak és egy teljes [illesztési csoport](/hu/reference/profiles/format/#match) minden szabályának meg kell felelnie a panelednek.

A panel adatait a `http://<panel-ip>:8888/diag` címen nézheted meg. A `Device` mező végén a modell neve, majd zárójelben az eszköz neve szerepel. A `Firmware` a `build_display` értéke, a `ha-paneld` pedig az alkalmazás verziója. A katalógusban `ro.…` néven szereplő értékek lekérdezéséhez futtasd az `adb shell getprop` parancsot úgy, hogy utána írod az adott nevet.

<a id="released-panel-app-10"></a>

### A kiadott 1.0-s panelalkalmazás

1. Nyisd meg a panel eszközoldalát a Home Assistantban, válaszd a **Megnyitás** műveletet, majd nyisd meg a **Profil** lapot. Vagy nyisd meg a `http://<panel-ip>:8888/profiles` címet (alapértelmezett port).
2. Exportáld az aktív verziót, és [készíts teljes biztonsági mentést a panelről](/hu/manage/updates-and-recovery/#make-a-backup).
3. Válaszd az **Importálás**, majd a **YAML ellenőrzése** műveletet. Ne folytasd, ha az eszközazonosítók nem egyeznek teljesen, hiányzik egy szükséges illesztőprogram, vagy az ellenőrzés nem biztonságos bemeneti hozzárendelést jelez.
4. Válaszd a **Verzió mentése** műveletet.
5. Válaszd az **Aktiválás** műveletet. A panelalkalmazás újraindul.
6. Ellenőrizd az aktív verziót, majd teszteld a kezelőszerveket és a Home Assistant-entitásokat. A sikeres aktiválás nem bizonyítja, hogy mindegyik működik.
7. Mielőtt felügyelet nélkül hagyod a panelt, próbáld ki a **Visszagörgetés** műveletet. Ha az alkalmazás nem indul el megfelelően, magától visszatérhet az utolsó működő profilhoz.

Az **Automatikus kiválasztás** visszaállítja a panelt a beépített profiljára, vagy ha egyik sem illeszkedik, a Generic profilra.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 az 1.1-es panelalkalmazással

1. [Készíts teljes biztonsági mentést a panelről](/hu/manage/updates-and-recovery/#make-a-backup).

   A Home Assistantban nyisd meg az **Összes panel** → **Profilok** menüpontot, majd az aktív profilt. Másold ki a teljes szövegét, és őrizd meg az új YAML-fájllal együtt.

2. Válaszd az **Új profil** műveletet, és cseréld le a szerkesztő tartalmát az új YAML-fájl szövegére.
3. Az **Ellenőrzés ezen a panelen** mezőben válaszd ki a panelt, majd válaszd az **Ellenőrzés** műveletet. Ne folytasd, ha hiányzik egy szükséges illesztőprogram, vagy az ellenőrzés nem biztonságos bemeneti hozzárendelést jelez.

   Az **Ellenőrzés** nem figyelmeztet, ha a profil más hardverhez készült, ezért magad vesd össze az illesztési szabályokat a panel adataival.

4. Válaszd a **Profil mentése** műveletet. Ha ehelyett megosztott profilt szerkesztesz, a mentés az összes hozzárendelt panelt frissítheti.
5. Kattints a paneled nevét feltüntető **Kipróbálás ezen a panelen** gombra. A panelalkalmazás újraindul.
6. Ellenőrizd a futó verziót, majd teszteld a kezelőszerveket és a Home Assistant-entitásokat. A sikeres aktiválás nem bizonyítja, hogy mindegyik működik.
7. Mielőtt felügyelet nélkül hagyod a panelt, próbáld ki a visszaállítást. A **Saját panelek** részen válaszd az **Automatikus** lehetőséget vagy a panel előző profilját.

Ha bármelyik verziónál elsötétül a képernyő, vagy nem reagál, kövesd [ezeket a helyreállítási lépéseket](/hu/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Kamera engedélyezése olyan panelen, amelynek profiljában nem szerepel kamera

A legtöbb működő kamerával felszerelt panelen nem kell módosítani a profilt. Ha a felület nem kínálja fel a kamerát, nyisd meg a panel eszközoldalát a Home Assistantban, válaszd a **Megnyitás**, majd a **Beállítás** műveletet. A Kamera kártyán az alábbi okok egyike jelenik meg:

- **A profil letiltja.** A `hardware.camera: false` olyan eszközt jelöl, amely nem használható helyiségkameraként, például HDMI-rögzítő bemenetet. Ha szeretnéd, hogy a kamera megjelenjen a választható eszközök között, töröld a sort, vagy állítsd az értéket `true`-ra.
- **Az Android nem talált kamerát.** Ha a panelen mégis van kamera, add meg a profiljában a `hardware.camera: true` értéket.
- **Az Android még nem válaszolt.** Várj néhány másodpercet, majd töltsd újra a **Beállítás** lapot.

A profil módosításához készíts róla egy szerkesztett másolatot, és alkalmazd a panelen az [1.1-es lépések](/hu/reference/profiles/#panel-assistant-11) vagy az [1.0-s lépések](/hu/reference/profiles/#panel-app-10) szerint. A `hardware.camera` mezőt a [formátumleírás](/hu/reference/profiles/format/#platform-and-hardware) ismerteti.

Ha olyan kamerát adsz meg, amely nincs a panelen, a megnyitás `no_camera_id` hibával meghiúsul. Kikapcsolt képernyő mellett a kamera csak akkor működik, ha a panelen van működő LED-jelző.

A kamera kikapcsolva marad, amíg nem engedélyezed. Ha a Home Assistant-entitásán keresztül kapcsolod be, a panel a saját képernyőjén jóváhagyást kér.

<a id="catalogue"></a>

## Katalógus

Az alábbi profilok mind tervezetek. A külön hivatkozás nélküli fájlok a [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) könyvtárban találhatók, és a Panel Assistant 1.1-et igénylik az 1.1-es panelalkalmazással.

A feloldás, a firmware írása és a ROM karbantartása kívül esik az útmutató hatókörén.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 és Echo Spot

Olyan MT8163-as készülékekhez, amelyekre a tulajdonos LineageOS 18.1-et telepített. A gyári Fire OS nem támogatott. Keresd meg a készüléked kódnevét a [modelltáblázatban](/hu/hardware/panels/amazon/echo-show-5-gen2/#models), majd olvasd el [a profil alapjául szolgáló adatokról szóló megjegyzéseket](/hu/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` és `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

A hivatkozott `cronos` tervezethez az 1.1-es panelalkalmazás szükséges. Az 1.0-s alkalmazással használd a [`cronos` tervezet 1.0-s változatát](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), amely a `brightness-zero` módszerrel kapcsolja ki a képernyőt.

Az 1.0-s változat nem ellenőrzi a LineageOS jelenlétét, és az alkalmazások számára elérhető rootjogot feltételez. Csak akkor illeszkedik, ha az Android-modellnév pontosan `AMZN Echo Show 5 (2nd Generation)`.

A Panel Assistant 1.1-ben mindhárom tervezet:

- megköveteli a `ro.product.system.device` értékét és egy LineageOS-buildazonosítót;
- rootjog nélkül, az Android `AccessibilityService` szolgáltatásával, alkalmazásszintű `su` nélkül működik;
- alapértelmezés szerint a `brightness-zero` módszerrel kapcsolja ki a képernyőt;
- a `rook` modellen nem számít közelségérzékelőre, mivel az `OPT3001` csak a környezeti fényt méri;
- a Show 5/8 kameratakarójának kapcsolóját csak olvashatóként kezeli.

A hivatkozott `cronos` tervezet a `dashboard_zoom: 85` beállítást is tartalmazza.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 és S1 Pro

A tulajdonos által előkészített készülékekhez. A gyári készülékeken nincs a tulajdonos számára elérhető ADB-beállítás. Az előkészítéshez FEL (S1) vagy MediaTek BROM/fastboot (S1 Pro) szükséges.

|                  | MagicPad S1                                            | MagicPad S1 Pro                                     |
| ---------------- | ------------------------------------------------------ | --------------------------------------------------- |
| Fájl             | `community-aqara-magicpad-s1.yaml`                     | `community-aqara-magicpad-s1-pro.yaml`              |
| Modell           | `lumi.controller.a4acn1`                               | `lumi.controller.acn002` / `AIP10A`                 |
| Processzor       | Allwinner R311                                         | MediaTek MT8788                                     |
| Android          | 8.1                                                    | 9                                                   |
| ABI              | Csak `armeabi-v7a`                                     | `arm64-v8a` + `armeabi-v7a`                         |
| Közelségérzékelő | Fordított jelű `Si1151` `TYPE_PROXIMITY`               | Fordított jelű `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Rádió            | UART-on csatlakozó `EFR32MG21` a `/dev/ttyS2` eszközön | Nincs Zigbee-rádió                                  |
| Relék            | Nincsenek                                              | Nincsenek                                           |

### JBL Link View

- `community-jbl-link-view.yaml`: a tulajdonos által előkészített, Android Things 8.1-et (`OIMK.211005.001`) futtató `opal` készülékekhez.
- A `ro.oem.product.brand` értékének `jbl`-nek kell lennie, kis- és nagybetűktől függetlenül, így a profil soha nem illeszkedik a Lenovo Smart Display 8/10 modellekhez.
- A képernyőt a `brightness-zero` módszerrel kapcsolja ki.
- Hagyd engedélyezve a `com.google.android.things.sparrow.oem` csomagot. Lásd [a profil alapjául szolgáló adatokról szóló megjegyzéseket](/hu/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: a tulajdonos által előkészített, gyári Android 10 Go rendszert futtató `CD-24502F` (`Helios`) készülékekhez.
- 32 bites `armeabi-v7a` indítóalkalmazással vagy kioszk módban, rootjog nélkül használható. Lásd [a profil alapjául szolgáló adatokról szóló megjegyzéseket](/hu/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 és 10

- `community-lenovo-smart-display-8-10.yaml`: a tulajdonos által előkészített, Android Things `OIMK` rendszert futtató 8-as (`amber`) és 10-es (`blueberry`) készülékekhez.
- `community-lenovo-smart-display-7.yaml`: a tulajdonos által előkészített 7-es (`ivy`) készülékekhez, kizárólag `OIMC` rendszerrel. A közösségi `ivy-aosp81` rendszerhez nem illeszkedik.
- Vesd össze a modellszámot és a firmware-t [a profilok alapjául szolgáló adatokról szóló megjegyzésekkel](/hu/reference/profiles/community/lenovo-smart-display/).
- Mindkét profil kizárólag a 32 bites `armeabi-v7a` ABI-t támogatja, és a `brightness-zero` módszerrel kapcsolja ki a képernyőt.
- Hagyd engedélyezve a `com.google.android.things.sparrow.oem` csomagot.

### Lenovo ThinkSmart View

A [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) olyan készülékekhez készült, amelyekre a tulajdonos LineageOS 15.1-et (Android 8.1) telepített. A `lenovo starview` / `starfire` azonosítókhoz illeszkedik.

- A képernyőt a `KEYCODE_SLEEP` paranccsal kapcsolja ki.
- Az érintés nem ébreszti fel a panelt, de a hangerőgomb igen.
- A közreműködő igazolta, hogy a Home Assistantból csökkenthető a fényerő, kikapcsolható a képernyő és felébreszthető a panel. Lásd a [beállítás lépéseit](/hu/reference/profiles/community/lenovo-thinksmart-view/).

A hivatkozott tervezethez (`0.4.1`) az 1.1-es panelalkalmazás szükséges, és teljesülnie kell a `ro.lineage.device=starfire` feltételnek. Az 1.0-s alkalmazással használd a [`0.3.0` tervezetet](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

A [`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) a [Portworld YC-SM10P](/hu/hardware/panels/portworld/yc-sm10p/) RK3566-os, Android 11-et futtató változatához készült. Az alkalmazások számára elérhető rootjogot igényel. Az 1.0-s és az 1.1-es verzióhoz ugyanazt a fájlt használd.

### Raspberry Pi 4

A [`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) a KonstaKANG LineageOS (Android 16) rendszerhez és külön vásárolt érintőképernyőhöz készült. Az érintés csak akkor ébreszti fel a képernyőt, ha hozzáadtad az érintőképernyőhöz tartozó Android bemeneti konfigurációs fájlt. Az 1.0-s és az 1.1-es verzióhoz ugyanazt a fájlt használd.

### Sunworld YC-SM55P

Először próbáld ki a beépített `sunworld-p76s01` profilt. A panelalkalmazás 1.0.10-es verziójától a build megjelenített azonosítójának `P76S01-` előtagjára illeszkedik az YC-SM55P és az YC-SM08P modellen is. Az 1.1-es verzióban a mozgásérzékelőt is kiolvassa, ha van ilyen a panelen.

A [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) alapja egy közreműködő 5,5 hüvelykes, RK3576S processzoros YC-SM55P készüléke.

- A készülék Portworld P76S01 alaplapot használ. Ugyanez az alaplap található a 8 hüvelykes YC-SM08P-ben és annak Wiren Board, ALLNET és herry-24 márkájú változataiban is.
- Az opcionális érzékelők és a kamera letiltva maradnak, amíg valódi panelen nem tesztelik őket. Lásd [a profil alapjául szolgáló adatokról szóló megjegyzéseket](/hu/reference/profiles/community/sunworld-yc-sm55p/).
- A hivatkozott tervezethez az 1.1-es panelalkalmazás szükséges. Az 1.0-s alkalmazással használd a [`0.1.0` verziót](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
