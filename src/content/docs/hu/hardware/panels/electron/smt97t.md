---
title: SMT97T
description: Az Electron SMT97T egy 9,7 hüvelykes, Rockchip rk3566 alapú falipanel, két relével és az alkalmazásból közvetlenül vezérelhető RGB LED-del. A ZX-SMT97 buildazonosító alapján ismerhető fel.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 hüvelyk
support: Csak tulajdonosi beszámoló
root: Nem igazolt
webview_ships_with: 'Nem igazolt'
webview_can_reach: 'Nem igazolt'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
---

:::note
Ez az oldal és a panelalkalmazás `zx-smt97` profilja [egy tulajdonos hardverbeszámolóján](https://github.com/panel-assistant/ha-integration/issues/37) alapul. A profil a panelalkalmazás 1.0.5-ös verziójával érkezik. A relék támogatása a gyártói reléinterfész tulajdonosi leírásán alapul, és még nem ellenőrizték Panel Assistantot futtató készüléken.
:::

Az SMT97T az **Electron** (ELC) 9,7 hüvelykes, Android 13-at futtató falipanelje. A modell és az eszköz azonosítója egyaránt `rk3566_t`, pontosan úgy, mint az [SMT156](/hu/hardware/panels/electron/smt156/) esetében. A panelalkalmazás ezért a firmware `ro.build.display.id` buildazonosítója alapján különbözteti meg őket. Az SMT97T értéke `ZX-SMT97` előtaggal kezdődik.

<a id="initial-debugging-access"></a>

## A hibakeresés első bekapcsolása

**Nem igazolt, hogy számítógép nélkül elérhető-e a hálózati ADB az 5555-ös TCP-porton.** A tulajdonosi beszámoló nem tér ki arra, hogyan lehet először bekapcsolni a hibakeresést egy új panelen.

**Az USB-hibakeresés első bekapcsolásának menete sem ismert.** Kérd el a forgalmazótól a pontos firmware-verzióhoz tartozó hibakeresési útmutatót, és kérdezd meg, van-e a panelen adatátvitelre alkalmas USB-port. Ha a firmware lehetővé teszi az USB-hibakeresést, használd az [USB-telepítőt](/hu/install/install-over-usb/).

A rootjog ellenőrzéséhez már működő ADB-kapcsolat kell. A roothozzáférés és a hibakeresés első bekapcsolása külön kérdés.

<a id="what-the-owner-reported"></a>

## A tulajdonos tapasztalatai

|                              |                                                                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A profil egyezési feltételei | Modell és eszköz `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                                                                            |
| SoC                          | Rockchip rk3566                                                                                                                                                                             |
| Android                      | 13 (API 33), `userdebug` build, SELinux megengedő módban                                                                                                                                    |
| Irányítópult                 | Álló tájolással működik, az élő kameraképet mutató kártyával együtt.                                                                                                                        |
| Fényerő és alvó mód          | Mindkettő vezérelhető a Home Assistantból. A fizikai bekapcsológomb eseményeit a panel még nem jelenti a Home Assistantnak.                                                                 |
| RGB LED                      | A színek beállítása és az effektek is működnek.                                                                                                                                             |
| Fényérzékelő                 | Csak nagy lépésekben változó értékeket jelez.                                                                                                                                               |
| Közelségérzékelés            | Nincs mért érték. Kézmozdulattal nem ébreszthető a panel.                                                                                                                                   |
| Hangszóró és mikrofon        | Működnek, a készüléken felismert ébresztőszóval együtt.                                                                                                                                     |
| Relék                        | **Két** relé, a gyártó `/dev/gpio_control` eszközén a 4-es és 5-ös GPIO-n. Egy közönséges alkalmazás is használhatja az eszközt. A panelalkalmazás az 1.0.5-ös verziótól vezérli a reléket. |

<a id="relays"></a>

## Relék

A relék az [NSPanel Pro Gen2](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) reléitől eltérően nem sysfs-osztályként érhetők el. A gyártó reléalkalmazása a `/dev/gpio_control` eszközön egy ioctl-hívással kapcsolja őket. A hívás argumentuma a GPIO száma. Az 1. relé a 4-es, a 2. relé az 5-ös GPIO-hoz tartozik. Az eszközfájl bármely felhasználó számára olvasható és írható, ezért a panelalkalmazás saját natív kódjával, rootjog és segédprogram nélkül vezérli a reléket. A relék csak akkor jelennek meg a Home Assistantban, ha az eszközfájl létezik, az SMT97 profil pedig más hardveren nem választható ki.

Ha van SMT97T paneled, egy [hibajegy vagy támogatási jelentés](https://github.com/panel-assistant/android/issues/new/choose) sokat segít, különösen ha megerősíti, hogy mindkét relé kapcsolható és visszajelzi az állapotát.
