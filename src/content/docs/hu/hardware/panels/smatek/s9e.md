---
title: Smatek S9E
description: A Smatek S9E hardveradatai. Ez a 10,1 hüvelykes Rockchip RK3566 falba építhető panel két hálózati relével, négy LED-világítású gombbal, radaros közelségérzékelővel, Zigbee-vel, Ethernettel és RS485-tel rendelkezik.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 hüvelyk, 1920 × 1200
support: Közösség által tesztelt
root: Relék, gomb-LED-ek, közelségérzékelés (az alkalmazás su használatát működőként jelentették)
webview_ships_with: 'Chromium 83 a 2024-07 firmware-en; 131 a 2025-12 firmware-en'
webview_can_reach: 'Nem állapították meg – a rootjog és a userdebug önmagában nem igazolja egy csere kompatibilitását'
released: '2021-nél nem korábban (becslés, RK3566 SoC)'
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
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
---

Az itt dokumentált két verzióhoz nem találtunk gyártói firmware-kiadási megjegyzéseket. Összehasonlításuk e rendszerképeken alapul.

:::note
A specifikációk a Smatek termékoldaláról származnak. A vezérlési módok forrása a [seaky/nspanel_pro_tools_apk 98. hibajegye](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), a Home Assistant közösségi témája és tulajdonosi beszámolók. Egy tulajdonos az 1.1.0 firmware-en Home Assistantból kapcsolta a reléket és a gomb-LED-eket ([93. hibajegy](https://github.com/panel-assistant/android/issues/93)). A mellékelt S9E profil kísérleti. A firmware-rendszerképek és a tulajdonosi beszámolók egyes hozzáférési módokat igazolnak az alább megnevezett firmware-en; nem igazolják minden S9E készülék teljes támogatását.
:::

10,1 hüvelykes **1920×1200** RK3566 falba építhető panel a TPA10-zel azonos SoC-családból, **két alaplapi hálózati relével**, négy LED-világítású gombbal, radaros közelségérzékelővel, valamint **Zigbee-vel, Ethernettel és RS485-tel**.

<span id="initial-debugging-access"></span>

## Kezdeti hibakeresési hozzáférés

Mindkét vizsgált gyári firmware-build (`S9_Android_1.0.2` / `20240712` és `S9_Android_1.1.0` / `20251202`) gyári Android 11-et futtat (`Launcher3QuickStep` és a gyári Beállítások alkalmazás, gyártói kioszkkorlátozás nélkül), és **minden indításkor automatikusan bekapcsolja a hálózati ADB-t az 5555-ös TCP-porton**. Csatlakoztasd a panelt Wi-Fi- vagy Ethernet-hálózathoz, nézd meg az IP-címét az Android beállításaiban, és add meg a Panel Assistantnak a `<ip>:5555` címet.

Ha az USB-t választod, az Android 11 szabványos **Beállítások → A táblagépről → Buildszám** (koppints hétszer) → **Rendszer → Fejlesztői beállítások → USB-hibakeresés** útvonala is működik adatátvitelre alkalmas kábellel és az [USB-telepítővel](/hu/install/install-over-usb/). A rootjog és a kezdeti hibakeresési hozzáférés két külön kérdés. Ha elakad a panel, lásd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatót.

<span id="also-sold-as"></span>

## Más néven is kapható

Smatek S9E, Smatek S9, S9E-NZ (Zigbee-átjáró nélkül), S9PE, S9PE-NZ (PoE-változat), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 és S9_Android_1.1.0.

:::tip
A **relék hálózati terhelést kapcsolnak** (root sysfs; egy tulajdonos az 1.1.0 firmware-en működőként jelentette). A mellékelt [S9E profil](#buttons-f1-to-f4-keyevents-app-direct) a root segédprogramon keresztül olvassa a négy **F1–F4** gombot. Előbb ellenőrizd a WebView-t: a 2024-07 firmware **Chromium 83** verzióval érkezik.
:::

|                |                                                                                                                                                                                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566** (négy Cortex-A55 mag), a TPA10-zel azonos SoC-család                                                                                                                                                                                                                                      |
| RAM és tárhely | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                                  |
| Kijelző        | **10,1 hüvelykes**, **1920×1200** többérintéses kijelző                                                                                                                                                                                                                                                       |
| Android        | 11                                                                                                                                                                                                                                                                                                            |
| Kapcsolatok    | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (PoE-változat is létezik: **S9PE**)                                                                                                                                                                                                                |
| Érzékelők      | Közelségi **radar**, környezeti **fény**, **hőmérséklet és páratartalom**                                                                                                                                                                                                                                     |
| Bemenetek      | **4 fizikai gomb** külön LED-ekkel                                                                                                                                                                                                                                                                            |
| Relék          | **2 alaplapi hálózati relé**                                                                                                                                                                                                                                                                                  |
| Root           | A gyártói alkalmazásban rootparancs-elérési út van (`execRootCmd`). Egy tulajdonos szerint az `su` az alkalmazás korlátozott környezetéből működött az 1.1.0 firmware-en. Más firmware-en az alkalmazásoldali root és a segédprogramos hozzáférés nem ellenőrzött.                                            |
| Megjelenés     | Nem állapítható meg biztosan; az RK3566 SoC-család körülbelül 2021-ben került piacra, ez a panelhez talált legjobb alsó időhatár ([RK3566-adatlapról szóló beszámoló, CNX Software, 2020. december](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)). |

:::danger
Az alábbi műveletek **rootjogú sysfs-írások**, a relék pedig **hálózati feszültségű terhelést** kapcsolnak. Egy tulajdonos szerint az 1.1.0-n működnek a relék és a gombok LED-jei. A gyári rendszerképek vizsgálata igazolja, hogy az 1.0.2 és az 1.1.0 `boot.img` fájljában ugyanaz a Linux 4.19.232 `st_relay`/`st-relay-timer` illesztőprogram van, és az `uboot.img` mindkét verzióban visszaállítja a bekapcsoláskori reléállapotot az U-Boot `vendor_storage`-ban tárolt `ralaysave` alapján. Az 1.0.2 működését még nem ellenőrizték fizikai készüléken. Mielőtt erre támaszkodnál, teszteld a saját S9E panelt.
:::

:::tip
A régebbi firmware **Chromium 83** verzióval érkezik. A 2025-12 firmware Chromium 131-et tartalmaz. E modellen WebView-cserét nem ellenőriztek. A rootjog és a userdebug build önmagában nem igazolja a csere kompatibilitását. Lásd a [Rendszer WebView frissítése](/hu/hardware/guides/update-the-webview/) útmutatót.
:::

:::tip
Az S9E-nek négy előlapi funkciógombja van, de nincs dokumentált bekapcsoló- és hangerőgombos helyreállítási kombinációja. Az 1.0.2 és az 1.1.0 egyaránt engedélyezi a hálózati ADB-t az 5555-ös TCP-porton indításkor. **Az 1.1.0 U-Boot verziójából eltávolították az öt megszakított indítás utáni `smatekrepair`/`user_reboot_count` helyreállítást**, amely az 1.0.2 U-Boot verziójában még megvan. Az 1.1.0 a `storage_detection.sh` szkriptet is hozzáadja. Ha a `/data` szabad helye 100 MB alá esik, és az indítás 180 másodpercen belül nem fejeződik be, a szkript helyreállítási módban törölteti a `/data` tartalmát. Mielőtt a partíciókhoz nyúlnál, olvasd el a [Firmware mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes) útmutatót.
:::

<span id="firmware-versions"></span>

## Firmware-verziók

Két gyári rendszerképet elemeztek. Ezek AOSP dinamikuspartíciós formátumú, blokkalapú OTA `.zip` fájlok: a `.new.dat.br` kitömörítése `brotli -d` paranccsal, a super rendszerkép kibontása `lpunpack` eszközzel végezhető, majd a `build.prop` és init `.rc` fájlok a `strings` paranccsal kereshetők. Mindkettő `Build.MODEL` **`S9`**, `Build.DEVICE` **`rk3566_r`** értéket és Android 11-et jelent; a gyártói buildkód a **`ro.product.version`** mezőben van:

| Rendszerkép                        | `ro.product.version` | Build                        | Reléosztály           |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**A relé sysfs-osztálya megváltozott a két dokumentált firmware-rendszerkép között.** Az 1.0.2 rendszerkép `/sys/class/st_relay`, az 1.1.0 pedig `/sys/class/strelay` elérési utat használ. Utóbbi [egy tulajdonos beszámolójában](https://github.com/panel-assistant/android/issues/3) is megjelenik. A panelalkalmazás mindkét osztálynevet megvizsgálja, és azt használja, amelyet a panel elérhetővé tesz. Lásd [Relék](#relays-strelay-or-st_relay-class-root).
:::

Mindkét képet a Smatek bejelentője osztotta meg: `S9_1920x1200_20240712_Android_US` (**1.0.2**) és `S9_1920x1200_20251202_Android_US` (**1.1.0**). A `docs.smatek.store:10001` címen lévő eredeti Smatek-letöltési hivatkozások már nem érhetők el; másolatért keresd a Smatek támogatását vagy a bejelentőt.

Mindkét rendszerkép termékverziója S9 előtagú. A mellékelt profil az előtagot használja egyik illeszkedési feltételként. Az illeszkedő profil nem igazolja más firmware hardveres hozzáférési módjait.

<span id="relays-strelay-or-st_relay-class-root"></span>

## Relék: `strelay` vagy `st_relay` osztály (root)

A panelalkalmazás `switch.<panel>_relay1` és `switch.<panel>_relay2` néven teszi elérhetővé a két hálózati relét, kizárólag olyan panelen, amely rendelkezik a relé sysfs-osztályával.

:::note
**Az osztálynév firmware-függő** (lásd [Firmware-verziók](#firmware-versions)): a dokumentált 1.0.2 rendszerképben `st_relay`, az 1.1.0-ban `strelay`. A gyári képek vizsgálata szerint mindkét verzió ugyanazt a Linux 4.19.232 `st_relay`/`st-relay-timer` illesztőprogramot tartalmazza a `boot.img` fájlban, és az `uboot.img` mindkét verzióban visszaállítja a reléállapotot bekapcsoláskor az U-Boot `vendor_storage`-ban tárolt `ralaysave` alapján. A panelalkalmazás **mindkét** nevet vizsgálja. Az 1.0.2 működését fizikai készüléken még nem ellenőrizték.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<span id="buttons-f1-to-f4-through-the-root-helper"></span>

## Gombok: `F1`–`F4` a root segédprogramon keresztül

A panelalkalmazás 1.0.8 verziójának és az 1.1-es fejlesztői alkalmazásnak a mellékelt, kísérleti S9E profiljával a root segédprogram evdev útján olvassa a négy gombot. A Home Assistant `KEYCODE_F1`–`KEYCODE_F4` eseményt kap az `event.<panel>_button` entitáson, és a gomb felengedésekor a megfelelő `_RELEASED` eseményt. A profil kizárólagosan lefoglalja a gombokat, hogy az Android akadálymentesítésén keresztül ne jelentse kétszer az egyes lenyomásokat.

<span id="led-per-button-gpio-backlight"></span>

## LED: gombonkénti GPIO-háttérvilágítás

Minden gombhoz LED tartozik a `/sys/class/gpio/gpio<16+keycode>/value` alatt: az F1–F4 gomboknál ez **GPIO 147–150**. Mindegyik egyszínű, be- vagy kikapcsolt állapotú. A panelalkalmazás `light.<panel>_button_led1`–`light.<panel>_button_led4` néven teszi elérhetővé őket (`su` útján kapcsolva), a profil `hardware.button_led_gpio_base` értékétől számolva. A LED-ek **nem** a `/sys/class/leds` alatt vannak, ahol az S9E-n csak az `mmc2::` SD-kártya-LED található; ezek nyers GPIO-k.

:::note
**Firmware-elemzés:** az init szkriptek **csak a `gpio113`** kivezetést exportálják. A gomb-LED-ek **gpio147–gpio150 kivezetései indításkor nincsenek exportálva**, így `/sys/class/gpio/gpioNNN/value` fájljaik az exportálásig nem léteznek. A panelalkalmazás minden kivezetést igény szerint, az első írás előtt exportál és kimenetre állít; ezért működnek a LED-ek az indításkori exportálás hiánya ellenére is.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
A firmware **RGB állapotjelző LED-et** (`led_r`, `led_g`, `led_b`), **rezgőmotort** és **Ethernet-aktivitási LED-eket** is tartalmaz. A panelalkalmazás egyiket sem teszi elérhetővé.
:::

<span id="sensors-proximity-comes-from-gpio-18-not-sensormanager"></span>

## Érzékelők: a közelség GPIO 18-ról érkezik, nem a `SensorManager` felületéről

:::caution
A `SensorManager` közelségérzékelőt regisztrál `Proximity=yes · Binary · 0/1 cm` jellemzőkkel. A bejelentő S9E készülékén ez nem adott eseményeket, miközben a fényérzékelő működött (körülbelül 46 lx). A bejelentő a `gpio18` közelségjelét igazolta. [Kiegészítő beszámoló](https://github.com/panel-assistant/android/issues/5).
:::

Az alkalmazás S9E profilja a root segédprogramon keresztül GPIO 18-ról olvassa a közelséget.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

Az S9E profil `sensors.proximity_gpio: 18` értéket deklarál. A root segédprogram nyitva tartja az érték leíróját, és azonnal továbbítja a változásokat, ahol a kernel támogatja a GPIO-éleket. Máskülönben ugyanazt a leírót másodpercenként kétszer újraellenőrzi. A leíró elvesztését kifejezetten jelenti, ezért a Home Assistant elérhetetlennek mutatja az érzékelőt, amíg a helyreállt segédprogram-adatfolyam meg nem adja az aktuális értéket. A jel ugyanazt az irányított beállítást és mentett kalibrációt használja, mint az Android-érzékelők. A kalibrált jelenlét- és mozdulatkimenetek sikeres beállítás után válnak elérhetővé. Egy bejelentő igazolta, hogy GPIO 18 értéke **távol 0, közel 1**, és az irányított beállítás méri a végpontokat. A környezeti fényt a `SensorManager` kezeli. A mellékelt profilban a szobahőmérséklet és páratartalom a root segédprogram közvetlen I²C-érzékelőeljárását használja.

<span id="access-model-summary"></span>

## A hozzáférési módok összefoglalása

- **Relék:** `switch.<panel>_relay1` és `switch.<panel>_relay2` a relé sysfs-osztályán keresztül (root); `strelay` és `st_relay` is vizsgált.
- **Gombok:** `event.<panel>_button`, `KEYCODE_F1`–`KEYCODE_F4` és a megfelelő `_RELEASED` eseményekkel a root segédprogramon keresztül.
- **Gomb-LED-ek:** `light.<panel>_button_led1`–`light.<panel>_button_led4` `su` útján (GPIO 147–150, igény szerint exportálva).
- **Közelség:** kalibrált `binary_sensor.<panel>_proximity` és normalizált `sensor.<panel>_proximity_level` a root segédprogram nyitva tartott `gpio18` eseményfolyamából.
- **Fény:** `sensor.<panel>_illuminance` a `SensorManager` útján, működőként jelentve.
- **Szobahőmérséklet és páratartalom:** a root segédprogram olvassa a profilban megadott közvetlen I²C-eljárással.
- **Képernyő kikapcsolása:** a mellékelt profil `su-blpower` módot választ a háttérvilágítás kikapcsolásához, miközben az Android interaktív marad. Az alkalmazás először a root segédprogramot próbálja, és ha az nem válaszol, használhat alkalmazásoldali `su` hozzáférést.

<span id="sources"></span>

## Források

- [Smatek S9E-beszámoló a GitHubon](https://github.com/panel-assistant/android/issues/3): a bejelentő `/diag` adatai (észlelési karakterláncok, `SensorManager` közelség), a reléosztály átnevezése `st_relay` névről `strelay` névre, valamint a két firmware-rendszerkép.
- A bejelentő által megosztott Smatek S9E gyári firmware-ek: 1.0.2 (20240712) és 1.1.0 (20251202), a két elemzett kép. Az eredeti Smatek-letöltési hivatkozások (`docs.smatek.store:10001`) már nem érhetők el.
- [seaky/nspanel_pro_tools_apk 98. hibajegy, „Smatek S9E támogatásának hozzáadása”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): relé (`st_relay`), gombok (131–134 billentyűkód), gomb-LED-ek (GPIO 147–150) és közelségérzékelés (GPIO 18) hozzáférési módjai.
- [Home Assistant-közösség: „Smatek S9E érintőpanel”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView-frissítés, GPIO 18 közelségszkriptek, integrációs megjegyzések.
- [Smatek S9E termékoldal](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ hálózati változat](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ PoE-változat](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E specifikációs adatlap (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): csak képet tartalmazó szkennelt forrásadatlap, amelyből szöveg nem nyerhető ki.
