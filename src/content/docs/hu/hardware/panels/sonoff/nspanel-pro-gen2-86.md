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
webview_ships_with: '131.0.6778.200 egy tulajdonos két készülékén. A gyári verzió nem ismert.'
webview_can_reach: 'Ennél a modellnél nem ismert'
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
---

:::note
**Új termékként árulják, a platformja megegyezik.** A Gen2 86 az [NSPanel Pro termékcsalád](/hu/hardware/panels/sonoff/) kétrelés tagja. A [86P-vel](/hu/hardware/panels/sonoff/nspanel-pro-86p/) azonos firmware-ágat használ, de Android 8.1 helyett Android 11 fut rajta. Az 1.0.5-ös panelalkalmazástól saját NSPanel Pro Gen2-profilja van. Ez felismeri a Gen2 `PX30_Android11` termékazonosítóját és kapcsolja a két relét. Köszönjük fxsml tulajdonosnak, aki két Gen2 készülékre telepítette a Panel Assistant 1.0.6-os verzióját, és beszámolt az alábbiakról. Ha a te Gen2 paneled eltérően viselkedik, küldhetsz [hiba- vagy támogatási jelentést](https://github.com/panel-assistant/android/issues/new/choose).
:::

A Sonoff az európai 86 mm-es fali szerelődobozba szánt új panelként forgalmazza az NSPanel Pro Gen2 86-ot, fekete (NSPanel86PB-Relay) és fehér (NSPanel86PW-Relay) kivitelben. A 86P platformja megmaradt, de a köré épített hardver változott. Két relét, újabb Zigbee rádiót és a Rockchip lapka RK3326-S változatát kapta. Kiindulásként használd a [termékcsalád oldalát](/hu/hardware/panels/sonoff/), amely a közös tudnivalókat ismerteti a root hozzáféréstől és a WebView frissítésétől a Zigbee átjáróig. A Gen2-n tapasztalt eltéréseket érdemes jelezni.

<a id="initial-debugging-access"></a>

## Kezdeti hibakeresési hozzáférés

A vizsgált nemzetközi firmware-verziókon (`4.8.0`–`4.9.6`) ugyanúgy kapcsolható be az eWeLink fejlesztői módja, mint az [eredeti 86P és 120P paneleken, 4.x firmware-rel](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access). A fejlesztői mód bekapcsolása engedélyezi a **hálózati ADB-t az 5555-ös TCP-porton** és az USB-hibakeresést. A beállítás a Rockchip `vendor_storage` partíciójára kerül, és minden újraindításkor újra érvénybe lép.

A működő készülékekről továbbra is tulajdonosi beszámolók igazolják a `4.6.0` és `4.7.0` verzió viselkedését. A `4.8.0`–`4.9.6` verziókon firmware-vizsgálat igazolta a működést, fizikai készüléken végzett teszt még nem. Ha elakad a panel, lásd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutatót.

<a id="also-sold-as"></a>

## Ezeken a neveken is kapható

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 kétcsatornás relés okosotthon-vezérlőpanel, 86-os kivitel.

|           |                                                                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Rockchip **RK3326-S**, 4× Cortex-A35, legfeljebb 1,5 GHz, Mali-G31 (gyártói adat)                                                                 |
| Kijelző   | **Négyzet alakú, 480×480**, 3,95 hüvelyk (gyártói adat)                                                                                           |
| RAM       | 2 GB (gyártói adat)                                                                                                                               |
| Tárhely   | 32 GB eMMC (gyártói adat)                                                                                                                         |
| Android   | **11** (API 30), `userdebug` build `su` paranccsal, megengedő SELinux-mód (tulajdonosi beszámoló)                                                 |
| Relék     | **Kettő**, csatornánként 5 A, összesen 10 A ellenállásos terhelésnél (gyártói adat). A Gen2-profil az 1.0.5-ös panelalkalmazástól kapcsolja őket. |
| Rádiók    | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, míg a 86P-ben MG21 van), kétsávos Wi-Fi, Bluetooth LE                                                 |
| Érzékelők | Fény- és közelségérzékelő, továbbá hangszóró és mikrofon (gyártói adat)                                                                           |
| Forrás    | [Sonoff-termékoldal](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                    |

<a id="reported-by-an-owner"></a>

## Egy tulajdonos beszámolója

fxsml két relés Gen2 86 készülékről közölte ezeket az adatokat az [android #227](https://github.com/panel-assistant/android/issues/227) bejegyzésben. Az egyiken `ns_relay_4.6.0`, a másikon `ns_relay_4.7.0` firmware futott. Az adatok a két készüléken megegyeznek, és több ponton eltérnek az [eredeti NSPanel Pro](/hu/hardware/panels/sonoff/) adataitól.

|                           | Gen2 86 (mindkét készülék)                                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Firmware                  | `ns_relay_4.6.0` és `ns_relay_4.7.0`                                                                              |
| Android                   | 11 (API 30), `userdebug`, elérhető a `su`, megengedő SELinux-mód                                                  |
| Termék                    | `PX30_Android11`                                                                                                  |
| Fény- és közelségérzékelő | `2-0048`: `ls_stk3acx` és `ps_stk3acx` (Sensortek). Az eredeti panelekben `2-0046` `stk3a5x` van.                 |
| Érintésvezérlő            | `1-002e`: `chsc_cap_touch`                                                                                        |
| Közelségjel               | Az Android bináris, 0 vagy 1 értéket ad. A `/sys/class/st_psensor/psensor_value` változó nyers értéket tartalmaz. |
| Rendszer-WebView          | A telepített verzió 131.0.6778.200. Nem ismert, hogy gyárilag került-e a készülékre, vagy frissítéssel.           |

A közelségérzékelő nyugalmi értéke a két készüléken eltér, akárcsak az eredeti paneleken. Ezért csak a nyugalmi értékhez képest mért változás számít. A 4.7.0-s készüléken a nyers érték körülbelül 5780 volt, amikor senki nem állt a panel előtt, 7950 körül szokásos használati távolságból, és 28 000 és 36 000 között, amikor egy kéz nagyjából 10 cm-re volt.

Az 1.0.6-os alkalmazással egyik készüléken sem lehetett befejezni az irányított közelségbeállítást, miután a panel az első generációs NSPanel Pro profilról a Gen2-profilra váltott. A panelalkalmazás 1.0.7-es verziója a Gen2-profil 1.0.2-es revízióját tartalmazza, amely megadja a mikrofont, valamint a fény- és közelségérzékelőt. Az alkalmazás újra felhasználhatja az ugyanahhoz az érzékelőhöz a korábbi profil alatt mentett kompatibilis közelségkalibrációt. A két készülékről szóló beszámoló e változások előtt készült.

<a id="what-carries-over-from-the-86p"></a>

## Ami a 86P-ről megmaradt

A Sonoff ugyanazon a firmware-ágon ad ki frissítéseket a Gen2-höz és az eredeti panelekhez. A 4.7.0-s kiadás mindkettőt lefedi. Az 1.0.5-ös panelalkalmazás előtt az alkalmazás az RK3326 alaplapnév alapján választotta az NSPanel Pro profilt. A telepítés, az irányítópult, a kijelzővezérlés és az NSPanel Pro közös funkciói így ugyanúgy működtek, mint a 86P-n. Ezt egy tulajdonos is megerősítette egy Gen2 készüléken. Az 1.0.5-ös verziótól a Gen2 saját profilt kapott, amely a relék kezelését is hozzáadja. Az Android-verzió, az érzékelő lapkája és az érintésvezérlő a fentiek szerint eltér a 86P-től.
