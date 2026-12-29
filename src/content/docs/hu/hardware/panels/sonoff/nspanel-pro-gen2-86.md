---
title: Sonoff NSPanel Pro Gen2 86
description: A Sonoff NSPanel Pro Gen2 86 hardveradatai. A kétrelés NSPanel Pro ugyanarra a Rockchip-platformra és firmware-ágra épül, mint a 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 hüvelyk, 480 × 480
support: Csak tulajdonosi beszámoló
root: Igen, userdebug build su paranccsal (tulajdonosi beszámoló)
webview_ships_with: '131.0.6778.200 a 4.10.0 firmware-en (egy tulajdonos beszámolója)'
webview_can_reach: '155.0.8059.39 az adb install használatával (egy tulajdonos beszámolója)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: A beszámoló a hardverre és a közelségérzékelésre terjed ki. Az irányítópult működéséről nem számol be.
      - behavior: proximity
        outcome: fails
        notes: Az első generációs NSPanel Pro profillal bináris Android-érzékelőként működött. Miután az 1.0.6 mindkét készüléket átállította a Gen2-profilra, a mentett kalibráció már nem lépett érvénybe, és az irányított beállítást nem lehetett befejezni. A /sys/class/st_psensor/psensor_value nyers értéke változik a távolsággal.
    limitations:
      - A Sonoff saját panelalkalmazása indításkor eltávolította a Panel Assistant kisegítő szolgáltatását, ezért a tulajdonos letiltva tartja a Sonoff alkalmazást.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Kezdeti hibakeresési hozzáférés

1. Az **eWeLink fejlesztői módját** az eWeLink telefonos alkalmazásban kapcsold be, ne a panelen. Kövesd az [1.3.2-es és újabb firmware-verziókhoz tartozó lépéseket](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access), mert a Gen2 USB-portjának helye nincs dokumentálva.
2. Ezzel bekapcsolod a **hálózati ADB-t az 5555-ös TCP-porton** és az USB-hibakeresést. Mindkettő minden újraindítás után újra bekapcsol.
3. [Telepítsd hálózaton keresztül](/hu/install/installing-ha-paneld/#over-the-network).

A hibakeresési eljárást a `4.8.0`–`4.9.6` nemzetközi firmware-verziók vizsgálata igazolta, ezeken a verziókon panelen nem tesztelték. Az eljárás fizikai panelen végzett ellenőrzéséről csak a `4.6.0` és a `4.7.0` verziót használó tulajdonosok számoltak be. Ha elakad a panel, lásd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatót.

<a id="what-works"></a>

## Mi működik?

- **Telepítés:** egy tulajdonos szerint a panelalkalmazás 1.0.5-ös verziója előtt a telepítés zökkenőmentes volt, és az alkalmazás működött. Egy tulajdonos két panelre is telepítette az 1.0.6-os verziót.
- **Relék:** a Panel Assistant panelalkalmazásának 1.0.5-ös és újabb verziói felismerik a Gen2-t, és mindkét relét kapcsolják. A relék `switch.<panel>_relay_1` és `_relay_2` néven jelennek meg.
- **Zigbee:** a panelalkalmazás a Gen2-n nem vezérli a Zigbee-t. Nem érhető el a 86P [Zigbee-routerkapcsolója](/hu/hardware/panels/sonoff/#zigbee-gateway), amellyel kiterjeszthető a Zigbee-hálózat.
- **Közelségérzékelés (ébresztés közeledéskor):** használd a panelalkalmazás 1.0.7-es vagy újabb verzióját, majd futtasd az [irányított beállítást](/hu/manage/adaptive-proximity/#guided-setup). Az 1.0.7-es verzió hozzáadja a fény- és közelségérzékelőt a Gen2-profilhoz, és újra fel tudja használni a kompatibilis mentett kalibrációt.
- **Közelségérzékelés az 1.0.6-os verzióban:** egy tulajdonos két panelen sem tudta befejezni a beállítást, miután azok az első generációs profilról a Gen2-profilra váltottak. Az itt szereplő tulajdonosi beszámolók egyike sem terjed ki az 1.0.7-es verzióra.

Ha a Gen2 paneled eltérően viselkedik, küldj [hiba- vagy támogatási jelentést](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Műszaki adatok

Az európai 86 mm-es fali szerelődobozhoz NSPanel Pro Gen2 néven kapható fekete (NSPanel86PB-Relay) és fehér (NSPanel86PW-Relay) kivitelben. A régebbi 86P-n Android 8.1 fut.

|           |                                                                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC       | Rockchip **RK3326-S**, 4× Cortex-A35, legfeljebb 1,5 GHz, Mali-G31 (gyártói adat)                                                                |
| Kijelző   | **Négyzet alakú, 480×480**, 3,95 hüvelyk (gyártói adat)                                                                                          |
| RAM       | 2 GB (gyártói adat)                                                                                                                              |
| Tárhely   | 32 GB eMMC (gyártói adat)                                                                                                                        |
| Android   | **11** (API 30), `userdebug` build `su` paranccsal, megengedő SELinux-mód (tulajdonosi beszámoló)                                                |
| Relék     | **Kettő**, csatornánként 5 A, összesen 10 A ellenállásos terhelésnél (gyártói adat)                                                              |
| Rádiók    | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, míg a [86P-ben](/hu/hardware/panels/sonoff/nspanel-pro-86p/) MG21 van), kétsávos Wi-Fi, Bluetooth LE |
| Hang      | **Mikrofon** és **hangszóró** (gyártói adat). Egy tulajdonos mindkét készülékén sikeres volt a mikrofon hangtesztje.                             |
| Érzékelők | Fény- és közelségérzékelő (gyártói adat)                                                                                                         |
| Forrás    | [Sonoff-termékoldal](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                   |

<a id="reported-by-an-owner"></a>

## Egy tulajdonos beszámolója

fxsml két készülékről közölte ezeket az adatokat az [android #227](https://github.com/panel-assistant/android/issues/227) bejegyzésben.

|                                                           | Gen2 86 (mindkét készülék)                                                                                                                |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Firmware                                                  | Az egyiken `ns_relay_4.6.0`, a másikon `ns_relay_4.7.0`                                                                                   |
| Termék                                                    | `PX30_Android11`                                                                                                                          |
| Fény- és közelségérzékelő                                 | `2-0048`: `ls_stk3acx` és `ps_stk3acx` (Sensortek)                                                                                        |
| Érintésvezérlő                                            | `1-002e`: `chsc_cap_touch`                                                                                                                |
| Közelségjel                                               | Az Android érzékelője bináris értéket ad (0 vagy 1). A `/sys/class/st_psensor/psensor_value` nyers értéke egy tartományon belül változik. |
| [System WebView](/hu/hardware/guides/update-the-webview/) | A telepített verzió 131.0.6778.200                                                                                                        |

A közelségérzékelő nyugalmi értéke készülékenként eltér, ezért csak a nyugalmi értékhez képest mért változás számít.

Egy másik tulajdonos, pete1 [az eWeLink fórumán arról számol be](https://forum.ewelink.cc/t/209666), hogy a `4.10.0` firmware gyárilag a WebView 131.0.6778.200 verzióját tartalmazza. Az `adb install` paranccsal lecserélte a 155.0.8059.39 verzióra, és a Home Assistant alkalmazás azóta nem omlik össze.
