---
title: Tuya T6E
description: A 4 hüvelykes androidos T6E hardveradatai, kereskedelmi változatai és a Panel Assistant-profil korlátai.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 hüvelyk, 480 × 480
support: Teszteletlen
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1, Tuya Zigbee-vel
  - brand: Zemismart
    name: T6E
    note: 4 hüvelykes EU-panel
  - brand: Avatto
    name: T6E
    note: PX30-as Android-változat
  - brand: MOES
    name: T6E
    note: 4 hüvelykes Android-változat
evidence: [documented]
---

Az androidos T6E egy falba építhető, 4 hüvelykes, 480 × 480-as panel. A Smatek műszaki adatai szerint Rockchip PX30 processzorral, Android 8.1-gyel, 1 GB RAM-mal, 8 GB tárhellyel, 2,4 GHz-es Wi-Fi-vel, BLE-vel és Tuya Zigbee-átjáróval rendelkezik. A [Smatek S6E](/hu/hardware/panels/smatek/s6e/) rokon kialakítás, két vezetékes relével. [Tuya-panel-összehasonlítás](https://pages.tuya.com/iot/Touch-Control-Panel), [a Smatek T6E termékoldala](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

<a id="also-sold-as"></a>

## További kereskedelmi változatok

- A Zemismart 4 hüvelykes, EU-s T6E panelt kínál Tuya és Alexa kiadásban. [Zemismart T6E termékoldal](https://www.zemismart.com/products/t6e).
- Az egyik Avatto T6E kézikönyve PX30-at és Android 8.1-et ad meg. Az Avatto a T6E nevet egy Linuxot és RK3308B-S processzort használó, Smart Control Panel S nevű változatra is használja. A konkrét hirdetésben ellenőrizd az operációs rendszert és a processzort. [Az androidos T6E kézikönyve (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [a linuxos T6E termékoldala](https://avattoeg.com/product/smart-control-panel-s/).
- Egy kereskedő MOES márkájú, 4 hüvelykes androidos panelt kínál T6E néven. [A MOES T6E hirdetése](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Panel Assistant-profil

Azokban a kiadásokban, amelyek pusztán közös Android-azonosítók alapján illesztik a Sonoff NSPanel Pro profilt, a `px30` vagy `rk3326` szöveget tartalmazó modell- vagy eszköznév, illetve az `s6_android_` előtagú termékverzió miatt egy T6E vagy S6E a Sonoff nevét és beállításait kaphatja. A Sonoff-profil a Sonoff Zigbee-átjáró könyvtárát és a gyári navigációs sáv elrejtését feltételezi. Felismeri az eWeLink indítóalkalmazás csomagját, de nem tartalmaz S6E-relékiosztást. [Beszámoló egy lehetséges S6E alaplapra telepített lemezképről](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-tulajdonosok beszélgetése](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Az S6E-tulajdonosok beszámolói szerint a Zigbee-rádió a `ttyS5` eszközön érhető el, egy teszthez létre kellett hozni a Sonoff-átjáró könyvtárát, a relék pedig a `gpio114` és a `gpio115` vonalon vannak. A Tools karbantartója azt is megfigyelte, hogy egy T6E és egy Sonoff 86P rendszerösszetevői hasonlóak voltak, a nem rendszeralkalmazások broadcast üzeneteit mégis eltérően kezelték. A Panel Assistant telepítését, valamint a rádió és a relék vezérlését ezeken a változatokon továbbra sem igazolták. [Beszámoló a Zigbee soros portjáról](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [beszámoló az átjáró könyvtáráról](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [beszámoló az S6E reléiről](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [a T6E firmware összehasonlítása](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
