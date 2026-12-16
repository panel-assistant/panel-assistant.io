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

:::caution[Figyelj az Android nélküli RK3308-as Linux-változatokra (TPP01-Z)]
A kereskedők azonos hirdetésekben kínálnak ugyanolyan külsejű, 4 hüvelykes Tuya paneleket Rockchip RK3308 processzorral (256 MB RAM, 256 MB SPI NAND, Linux 5.10), általában `TPP01-Z` vagy Smatek `P6EL` Linux néven. Ezeken nem futnak Android-alkalmazások, így a Panel Assistant sem. Csak az Android 8.1-et és Rockchip PX30-at használó változatok kompatibilisek (`T6E`, `S6E`, valamint Sznaner `86M`, `FX`, `F7`, 1–2 GB RAM-mal és 8 GB eMMC-vel).
:::

<a id="also-sold-as"></a>

## További kereskedelmi változatok

- A Zemismart 4 hüvelykes, EU-s T6E panelt kínál Tuya és Alexa kiadásban. [Zemismart T6E termékoldal](https://www.zemismart.com/products/t6e).
- Az egyik Avatto T6E kézikönyve PX30-at és Android 8.1-et ad meg. Az Avatto a T6E nevet egy Linuxot és RK3308B-S processzort használó, Smart Control Panel S nevű változatra is használja. A konkrét hirdetésben ellenőrizd az operációs rendszert és a processzort. [Az androidos T6E kézikönyve (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [a linuxos T6E termékoldala](https://avattoeg.com/product/smart-control-panel-s/).
- Egy kereskedő MOES márkájú, 4 hüvelykes androidos panelt kínál T6E néven. [A MOES T6E hirdetése](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Panel Assistant-profil

A jelenlegi kiadásokban, amelyek pusztán közös Android-azonosítók alapján illesztik a Sonoff NSPanel Pro profilt, a `px30` vagy `rk3326` szöveget tartalmazó modell- vagy eszköznév, illetve az `s6_android_` előtagú termékverzió miatt egy T6E vagy S6E a Sonoff nevét és beállításait kaphatja. A Sonoff-profil a Sonoff Zigbee-átjáró könyvtárát és a gyári navigációs sáv elrejtését feltételezi. Felismeri az eWeLink indítóalkalmazás csomagját, de nem tartalmaz S6E-relékiosztást. A Panel Assistant 1.1-ben ezekhez a panelekhez külön, kísérleti `smatek-t6e-s6e` (Smatek T6E/S6E) és `sznaner-px30` (Sznaner 86M 4 hüvelyk, FX 6,8 hüvelyk és F7 7 hüvelyk) profil tartozik, amelyek a `px30_evb` eszközöket futás közben különböztetik meg. Ezeket működő készüléken még nem ellenőriztük. [Beszámoló egy lehetséges S6E-alaplapra telepített lemezképről](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-tulajdonosok beszélgetése](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Mindkét család firmware-elemzése Android 8.1-et (API 27, `arm64-v8a` + `armeabi-v7a`), kizárólag `com.android.webview` csomagot (legfeljebb Chromium 138) és `ISRG Root X1` tanúsítványt jelez, `ISRG Root X2` nélkül. A modern Home Assistant-irányítópultokhoz API 27-es panelen frissített `com.android.webview` (legfeljebb Chromium 138) vagy a beépített megjelenítő, HTTPS esetén pedig X1-re visszavezethető tanúsítvány kell. Az S6E firmware-e és tulajdonosi beszámolói szerint a Zigbee-rádió a `/dev/ttyS5` eszközön érhető el (az `/oem/ember-host/bin/*` és a `ty_launcher` leállítása után), és egyes változatokon `twi.1`-re kötött CHT8305 hőmérséklet- és páratartalom-érzékelő és `gpio114`/`gpio115` relévonal is van. A Sznaner `86M`/`FX`/`F7` rendszerképei a `/proc/vendor/relay_{first..forth}` reléfelületet és a `/dev/ttyS3` eszközön a Zigbee-rádiót teszik elérhetővé. A Panel Assistant telepítését, valamint a relé- és rádióvezérlést ezeken a változatokon még nem ellenőrizték működő eszközön. [Beszámoló a Zigbee soros portjáról](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [beszámoló az átjáró könyvtáráról](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [beszámoló az S6E reléiről](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [a T6E firmware összehasonlítása](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
