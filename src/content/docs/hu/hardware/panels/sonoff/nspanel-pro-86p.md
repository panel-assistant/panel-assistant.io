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
released: '2022-09 (becslés)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

A **86P** a [Sonoff NSPanel Pro](/hu/hardware/panels/sonoff/) sorozat négyzetes változata, amely az európai 86 mm-es fali szerelődobozról kapta a nevét. Ezen az oldalon a modell saját műszaki adatai és a [120P](/hu/hardware/panels/sonoff/nspanel-pro-120p/) modelltől eltérő részletek szerepelnek. A többi témát, köztük a rootjog megszerzését, a WebView frissítését, a LED-et, az érzékelőket, a Zigbee-átjárót és a firmware sajátosságait a [család áttekintő oldala](/hu/hardware/panels/sonoff/) ismerteti. Az alábbi részek a megfelelő szakaszokra hivatkoznak.

<a id="also-sold-as"></a>

## Más elnevezések

A Sonoff a fehér 86P-t **NSPanel86PW**, a sötétszürkét **NSPanel86PB** néven sorolja fel. [A Sonoff modelljegyzéke](https://sonoff.tech/en-us/pages/eu-data-act).

NSPanel Pro 86, NSPanel Pro 86P, NSPanel120P (egyes 86P-hirdetések is ezt a nevet használják), NSPanel Pro Gen1, px30_evb, SN-RKPX30-NSP-01, nspanel-pro. Az [NSPanel Pro Gen2 86](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/) külön oldalon szerepel. A Tuya S6E és T6E alaplapok külön hardverek.

|            |                                                                                                                                                                                                                                                                                        |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **PX30**                                                                                                                                                                                                                                                                      |
| CPU        | 4× **Cortex-A35**, legfeljebb **1,512 GHz** (üresjáratban 408 MHz)                                                                                                                                                                                                                     |
| GPU        | **Mali-G31** (eszközön ellenőrizve)                                                                                                                                                                                                                                                    |
| Kijelző    | **480×480 képpontos, négyzetes** (1:1), kb. 4 hüvelyk, 160 dpi (mdpi, jól illeszkedik a kb. 170 ppi fizikai képpontsűrűséghez), 60 Hz, **480×480 dp** megjelenítési terület                                                                                                            |
| RAM        | **2 GB** (kb. 1960 MB használható)                                                                                                                                                                                                                                                     |
| Tárhely    | eMMC, a `/data` kb. 3,5 GB                                                                                                                                                                                                                                                             |
| Android    | 8.1 (API 27)                                                                                                                                                                                                                                                                           |
| ABI        | arm64-v8a                                                                                                                                                                                                                                                                              |
| Rádiók     | **Zigbee 3.0** (Silicon Labs EFR32-koordinátor, lásd a [család áttekintő oldalát](/hu/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi és Bluetooth. NFC, infravörös kapcsolat, Ethernet és mobilhálózat nincs.                                                                         |
| Megjelenés | Kb. 2022. szeptember (becslés). Az előrendelés 2022 augusztusában indult, a szállítást 2022. szeptember 20-tól tervezték. [CNX Software, 2022. augusztus](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/) |

A `ro.product.model` és a `ro.product.device` egyaránt a `px30_evb` nevet adja vissza. Ez egy közös Rockchip-alaplapnév, amely alapján a 86P és a 120P nem különböztethető meg megbízhatóan. A `ro.product.version` a 86P-re jellemző `NSPanel86P_x.y.z`, egyes firmware-eken a `s6_android_x.y.z` alakot adja vissza. Az OTA-frissítés **4.0.12**-ig teljes ROM-ként érkezik. A későbbi indexelt kiadások különbségcsomagok vagy csak az alkalmazást frissítik. Lásd a [firmware-oldalt](/hu/hardware/firmware/nspanel-pro/). A 86P firmware-e **a 4.0.12-ben visszaállította a többértékű közelségmérést** (a 120P a 4.x ágon bináris maradt). Lásd az [érzékelőkről szóló szakaszt](/hu/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).

:::note
Az energiahatékonyságra tervezett Cortex-A35 mag azonos órajelen számottevően kisebb teljesítményű, mint az A55 (TPA10) vagy az A72 (WF1589T). A 2 GB RAM-mal az NSPanel Pro a teljes mértékben támogatott panelek között **a belépőszintet képviseli**. Lásd a [teljesítmény-összehasonlítást](/hu/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

A számítógép nélküli, 5555-ös TCP-porton működő hálózati ADB elérhetősége a telepített firmware-től függ. Általánosan használható kapcsoló nem ismert. Kövesd [az NSPanel Pro kezdeti ADB-lépéseit](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access), hálózati hozzáférés hiányában a firmware-hez tartozó USB-s eljárást is. A későbbi rootlépésekhez már működő hibakeresési kapcsolat kell.
