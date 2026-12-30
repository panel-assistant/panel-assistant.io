---
title: Sonoff NSPanel Pro 86P
description: A Sonoff NSPanel Pro 86P műszaki adatai. Négyzetes, 480×480 képpontos Rockchip PX30 panel beépített Zigbee-rádióval.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 hüvelyk, 480 × 480, csak álló tájolás
support: Teljes
root: 'userdebug, adb-jelszó nélkül. A háttérvilágítás kikapcsolásához su kell.'
webview_ships_with: 'Chromium 107 az 1.5.0 és 3.5.1 firmware-en, 131 a 4.0.12-n'
webview_can_reach: 'Chromium 138. Külső telepítés nyitott userdebug firmware-en ellenőrizve. Ez az Android 8/9 által támogatott legmagasabb főverzió.'
released: '2022-09 (becsült)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## A hibakeresés bekapcsolása

A számítógép csatlakoztatásához kövesd [az NSPanel Pro hibakeresési útmutatójának](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access) a firmware-edre vonatkozó lépéseit. Először a hálózati csatlakozást próbáld meg, mert az USB-port a készülékházon belül van. Ha a panel nem csatlakozik a hálózaton keresztül, kövesd az USB-s lépéseket.

Az [NSPanel Pro oldala](/hu/hardware/panels/sonoff/) a WebView frissítését, a LED-et, az érzékelőket, a Zigbee-t és a firmware sajátosságait is ismerteti.

<a id="specifications"></a>

## Műszaki adatok

|            |                                                                                                                                                                                                     |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **PX30**                                                                                                                                                                                   |
| CPU        | 4× **Cortex-A35**, legfeljebb **1,512 GHz**                                                                                                                                                         |
| GPU        | **Mali-G31**                                                                                                                                                                                        |
| Kijelző    | **480×480 képpontos, négyzetes** (1:1), kb. 4 hüvelyk, 160 dpi (mdpi, fizikai képpontsűrűség kb. 170 ppi), 60 Hz, **480×480 dp** megjelenítési terület                                              |
| RAM        | **2 GB** (kb. 1960 MB használható)                                                                                                                                                                  |
| Tárhely    | eMMC, a `/data` kb. 3,5 GB                                                                                                                                                                          |
| Android    | 8.1 (API 27)                                                                                                                                                                                        |
| ABI        | arm64-v8a                                                                                                                                                                                           |
| Rádiók     | **Zigbee 3.0** ([Silicon Labs EFR32-koordinátor](/hu/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi és Bluetooth. NFC, infravörös kapcsolat, Ethernet és mobilhálózat nincs.                       |
| Hang       | Beépített **mikrofon** és **hangszóró**. A mikrofon működik a [hangasszisztenssel](/hu/manage/voice-assistant/).                                                                                    |
| Megjelenés | A szállítás kezdetét 2022. szeptember 20-ra tervezték ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

Teljesítmény szempontjából az NSPanel Pro sorozat a belépőszintet képviseli a teljes mértékben támogatott panelek között. Lásd a [teljesítmény-összehasonlítást](/hu/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Ellenőrizd, melyik modelled van

A **86P** az első generációs NSPanel Pro négyzetes változata, amely az európai 86 mm-es fali szerelődobozról kapta a nevét. A [120P](/hu/hardware/panels/sonoff/nspanel-pro-120p/) a magasabb változat. Az [NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) szintén négyzetes, de két reléje van, és Android 11 fut rajta.

- **86P vagy 120P azonosítása szoftveresen:** futtasd az `adb shell getprop ro.product.version` parancsot. A 86P az `NSPanel86P_x.y.z`, egyes firmware-verziókon pedig az `s6_android_x.y.z` értéket adja vissza. A `ro.product.model` és a `ro.product.device` értékét hagyd figyelmen kívül, mert mindkét panelen `px30_evb` az értékük.
- **Sonoff-modellszámok:** az **NSPanel86PW** fehér, az **NSPanel86PB** sötétszürke ([a Sonoff modelljegyzéke](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Ezeken a neveken is kapható:** NSPanel Pro 86 és NSPanel Pro Gen1. A 120P-t is árulják Gen1 néven.
- **Egyéb elnevezések:** SN-RKPX30-NSP-01 és nspanel-pro. Egyes 86P-hirdetésekben az NSPanel120P név szerepel, ezért ellenőrizd, hogy négyzetes-e a kijelző.

A Tuya S6E és T6E alaplapok eltérő hardverek. A firmware cseréje után egy feltehetően S6E típusú készülék [szintén az `s6_android_1.0.2` értéket adta vissza](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736).

## Firmware

A jegyzékben a **3.0.0**-ig terjedő verziókhoz és a **4.0.12**-höz szerepelnek teljes ROM-ok. A [firmware-oldalon](/hu/hardware/firmware/nspanel-pro/) szereplő többi kiadás különbségcsomag vagy csak az alkalmazást frissíti.

A **4.0.12**-es firmware visszaállította a 86P-n a [többértékű közelségmérést](/hu/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
