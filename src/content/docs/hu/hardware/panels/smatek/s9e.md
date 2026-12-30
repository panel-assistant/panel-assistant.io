---
title: Smatek S9E
description: Csatlakoztasd a Smatek S9E panelt. Ez a 10,1 hüvelykes, falba építhető Rockchip RK3566 panel két hálózati relével, négy megvilágított gombbal, Zigbee-vel, Ethernettel és RS485-tel rendelkezik.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 hüvelyk, 1920 × 1200
support: Közösség által tesztelt
root: Relék, gomb-LED-ek, közelségérzékelés (egy beszámoló szerint az su működik az alkalmazásból)
webview_ships_with: 'Chromium 83 a 2024-07 firmware-en; 131 a 2025-12 firmware-en'
webview_can_reach: 'Nem ismert – a rootjog és a userdebug önmagában nem igazolja, hogy a WebView lecserélhető'
released: 'legkorábban 2021 (becsült, RK3566 SoC)'
sold_as_note: 'Zigbee (Tuya) változat két hálózati relével, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-változat Zigbee-átjáró nélkül: RS485, négy gomb, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Az S9E-NZ változata, hálózati feszültség helyett Etherneten (PoE) vagy DC 9-24 V-ról táplálva'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Kezdeti hibakeresési hozzáférés

1. Csatlakoztasd a panelt Wi-Fi- vagy Ethernet-hálózathoz.
2. Nézd meg az IP-címét az Android beállításaiban.
3. A [Panel Assistantban](/hu/install/installing-ha-paneld/#over-the-network) válaszd a **Panel hozzáadása a hálózaton** lehetőséget, és add meg az IP-címet portszám nélkül.

Az 1.0.2 és az 1.1.0 firmware is minden indításkor automatikusan elindítja a hálózati ADB-t az 5555-ös TCP-porton. A Panel Assistant magától megpróbál csatlakozni ezen a porton.

Ha a hálózati csatlakozás nem sikerül, próbáld meg USB-n keresztül. Ezt még nem ellenőrizték valódi S9E panelen, és az USB-port helyéről sincs adat.

1. Nyisd meg a **Beállítások → A táblagépről** menüt, és koppints hétszer a **Buildszám** elemre.
2. Kapcsold be a **Rendszer → Fejlesztői beállítások → USB-hibakeresés** lehetőséget.
3. A számítógép csatlakoztatása előtt válaszd le a panelt az elektromos hálózatról. Nem ismert, hogy az USB önmagában elegendő-e a panel tápellátásához.
4. Csatlakoztass egy adatátvitelre alkalmas kábelt, és kövesd az [USB-telepítő](/hu/install/install-over-usb/) útmutatásait.

Ha a panel nem reagál, lásd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatót.

<a id="what-works-in-home-assistant"></a>

## Mi működik a Home Assistantban?

Egy tulajdonos az 1.1.0 firmware-en Home Assistantból kapcsolta a reléket és a gomb-LED-eket. Egy tulajdonosi beszámoló szerint a fényérzékelő és a nyers közelségjel is működik.

Az alkalmazás S9E-profilja kísérleti, és a támogatást még nem erősítették meg minden S9E panelen és firmware-verzión.

A relék **hálózati feszültségű terhelést** kapcsolnak. Mielőtt a működésükre hagyatkoznál, teszteld őket a saját S9E paneleden. Az 1.0.2 firmware-t futtató valódi panelen még nem ellenőrizték őket.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Vezérlő                          | A Home Assistantban                                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------------------- |
| Relék                            | `switch.<panel>_relay_1` és `_relay_2`                                                          |
| F1–F4 gombok                     | `event.<panel>_button`: `KEYCODE_F1`–`KEYCODE_F4`, mindegyikhez `_RELEASED` esemény is tartozik |
| Gomb-LED-ek                      | `light.<panel>_button_led_1`–`_button_led_4`, be- vagy kikapcsolva                              |
| Közelség                         | `binary_sensor.<panel>_proximity` és `sensor.<panel>_proximity_level`                           |
| Fény                             | `sensor.<panel>_illuminance`                                                                    |
| Szobahőmérséklet és páratartalom | `sensor.<panel>_room_temperature` és `_room_humidity`, a root segédprogram olvassa              |
| Képernyő kikapcsolása            | A háttérvilágítás kikapcsol, az Android tovább működik                                          |

- A fényérzékelő kivételével az itt felsorolt összes funkció rootjogot használ.
- A gombokhoz a panelalkalmazás 1.0.0-s vagy újabb verziója szükséges.
- A közelségérzékeléshez előbb végezd el az [irányított beállítást](/hu/manage/adaptive-proximity/#guided-setup).
- Az alkalmazás nem teszi elérhetővé az RGB állapotjelző LED-et, a rezgőmotort és az Ethernet-aktivitást jelző LED-eket.

<a id="hardware"></a>

## Hardver

|                |                                                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566** (négy Cortex-A55 mag)                                                                           |
| RAM és tárhely | **2 GB** RAM, **16 GB** eMMC                                                                                        |
| Kijelző        | **10,1 hüvelykes**, **1920×1200** többérintéses kijelző                                                             |
| Android        | 11                                                                                                                  |
| Kapcsolatok    | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485**                                                          |
| Érzékelők      | Közelségi **radar**, környezeti **fény**, **hőmérséklet és páratartalom**                                           |
| Hang           | **Négy mikrofon** és két 2 W-os **hangszóró**. Beszédtesztről nincs adat.                                           |
| Root           | Egy tulajdonos szerint az `su` működik az alkalmazásból az 1.1.0 firmware-en. Más firmware-en még nem ellenőrizték. |

A specifikációk a Smatek termékoldaláról származnak.

<a id="dashboard-looks-broken"></a>

## Hibásan jelenik meg az irányítópult

Ellenőrizd az irányítópultot megjelenítő WebView-t. Az 1.0.2 firmware Chromium 83-at, az 1.1.0 pedig Chromium 131-et tartalmaz. Ezen a modellen még nem ellenőrizték a WebView cseréjét. Lásd a [Rendszer WebView frissítése](/hu/hardware/guides/update-the-webview/) útmutatót.

<a id="also-sold-as"></a>

## Más néven is kapható

Smatek S9, S9E-NZ (Zigbee-átjáró nélkül), S9PE és S9PE-NZ (PoE). Az Android szerint a `Build.MODEL` értéke `S9`, a `Build.DEVICE` értéke pedig `rk3566_r`.

<a id="firmware-versions"></a>

## Firmware-verziók

Ehhez a két verzióhoz nem találtunk gyártói firmware-kiadási megjegyzéseket. A saját verziód megtekintéséhez futtasd az `adb shell getprop ro.product.version` parancsot.

| Rendszerkép                        | `ro.product.version` | Build                        | Reléosztály           |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Mindkét rendszerkép ugyanazt a relé-illesztőprogramot tartalmazza, és bekapcsoláskor visszaállítja a relék állapotát. Az 1.0.2 firmware-t futtató valódi panelen egyiket sem tesztelték. Az alkalmazás mindkét reléosztálynevet ellenőrzi.

Az eredeti Smatek-letöltési hivatkozások már nem működnek. Másolatért keresd a Smatek ügyfélszolgálatát vagy [a rendszerképeket megosztó tulajdonost](https://github.com/panel-assistant/android/issues/3).

:::caution
Az 1.1.0 firmware törölheti a panel adatait. Ha a `/data` partíción a szabad hely 100 MB alá csökken, és az indítás 180 másodpercen belül nem fejeződik be, a firmware törli a partíció tartalmát.
:::

Az 1.0.2 firmware öt megszakított indítás után helyreállítást indít. Az 1.1.0-ból ezt a funkciót eltávolították. Egyik verzióhoz sincs dokumentált helyreállítási gombkombináció a bekapcsoló- és hangerőgombokkal. Mielőtt a partíciókhoz nyúlnál, olvasd el a [Firmware mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes) útmutatót.

<a id="sources"></a>

## Források

- [Smatek S9E-beszámoló a GitHubon](https://github.com/panel-assistant/android/issues/3): a két firmware-rendszerkép.
- [Működő relék és gomb-LED-ek az 1.1.0 firmware-en](https://github.com/panel-assistant/android/issues/93) és [közelségérzékelés a GPIO 18-on keresztül](https://github.com/panel-assistant/android/issues/5): tulajdonosi beszámolók.
- [seaky/nspanel_pro_tools_apk 98. hibajegy, „Smatek S9E támogatásának hozzáadása”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): vezérlési útvonalak.
- [Home Assistant-közösség: „Smatek S9E érintőpanel”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Smatek S9E termékoldal](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ hálózati változat](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ PoE-változat](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E specifikációs adatlap (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
