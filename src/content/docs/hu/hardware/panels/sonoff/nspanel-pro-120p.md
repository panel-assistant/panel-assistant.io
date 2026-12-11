---
title: Sonoff NSPanel Pro 120P
description: A Sonoff NSPanel Pro 120P műszaki adatai. Álló, 750×1334 képpontos Rockchip RK3326-S panel beépített Zigbee-rádióval.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 hüvelyk, 750 × 1334, álló vagy fekvő tájolás
support: Teljes
root: 'userdebug, adb-jelszó nélkül. A háttérvilágítás kikapcsolásához su kell.'
webview_ships_with: 'Chromium 129.0.6668.70 a 4.0.12 firmware-en. Más firmware-eken nem ismert.'
webview_can_reach: 'Chromium 138. Külső telepítés nyitott userdebug firmware-en ellenőrizve. Ez az Android 8/9 által támogatott legmagasabb főverzió.'
released: '2024-08 (becslés)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

A **120P** a [Sonoff NSPanel Pro](/hu/hardware/panels/sonoff/) sorozat magasabb változata, amely az európai 120 mm-es fali szerelődobozról kapta a nevét. Ezen az oldalon a modell saját műszaki adatai és a [86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/) modelltől eltérő részletek szerepelnek. A többi témát, köztük a rootjog megszerzését, a WebView frissítését, a LED-et, az érzékelőket, a Zigbee-átjárót és a firmware sajátosságait a [család áttekintő oldala](/hu/hardware/panels/sonoff/) ismerteti. Az alábbi részek a megfelelő szakaszokra hivatkoznak.

<a id="also-sold-as"></a>

## Más elnevezések

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Az NSPanel Pro Gen2, valamint a Tuya S6E és T6E alaplapok külön hardverek.

|            |                                                                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC        | Rockchip **RK3326-S** (a 86P-vel azonos PX30/RK3326-család, `ro.board.platform=rk3326`, az eszközfában `rockchip,px30`)                                                                                            |
| CPU        | 4× **Cortex-A35**, legfeljebb **1,512 GHz** (üresjáratban 408 MHz)                                                                                                                                                 |
| GPU        | **Mali-G31** (eszközön ellenőrizve)                                                                                                                                                                                |
| Kijelző    | **750×1334** képpontos, álló tájolás, **240 dpi** (felülbírálva 250), fekvő tájolás is elérhető. Kb. 1 cm-rel keskenyebb és hosszabb a 86P-nél.                                                                    |
| RAM        | **2 GB** (kb. 1960 MB használható)                                                                                                                                                                                 |
| Tárhely    | eMMC, a `/data` kb. 3,5 GB                                                                                                                                                                                         |
| Android    | 8.1 (API 27)                                                                                                                                                                                                       |
| ABI        | arm64-v8a                                                                                                                                                                                                          |
| Rádiók     | **Zigbee 3.0** (Silicon Labs EFR32-koordinátor, lásd a [család áttekintő oldalát](/hu/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi és Bluetooth. NFC, infravörös kapcsolat, Ethernet és mobilhálózat nincs.     |
| Megjelenés | Kb. 2024. augusztus (becslés). A Sonoff webhelyén 2024. augusztus 14. körül indult az értékesítés. [haade.fr, 2024. augusztus](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site) |

A `ro.product.model` és a `ro.product.device` egyaránt a `px30_evb` nevet adja vissza. Ez egy közös Rockchip-alaplapnév, amely alapján a 120P és a 86P nem különböztethető meg megbízhatóan. A `ro.product.version` a 120P-re jellemző `NSPanel120P_x.y.z` alakot adja vissza (OTA-csatorna: `nspanel-pro-ver120`, teljes ROM: `SN_3326S_750X1334_…`). Az OTA-formátum egyébként egyezik a 86P-ével. Lásd a [firmware-oldalt](/hu/hardware/firmware/nspanel-pro/). A 120P közelségmérése **bináris maradt a 4.x ágon** (a 86P-n a 4.0.12 visszaállította a többértékű mérést, a modellek kernelei eltérnek). Lásd az [érzékelőkről szóló szakaszt](/hu/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct). Működő 120P-n, `NSPanel120P_3.7.1` firmware-rel ellenőrizve: `wm size` 750×1334, sűrűség 240, `ro.board.platform=rk3326`.

:::note
Az energiahatékonyságra tervezett Cortex-A35 mag azonos órajelen számottevően kisebb teljesítményű, mint az A55 (TPA10) vagy az A72 (WF1589T). A 2 GB RAM-mal az NSPanel Pro a teljes mértékben támogatott panelek között **a belépőszintet képviseli**. Lásd a [teljesítmény-összehasonlítást](/hu/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

A számítógép nélküli, 5555-ös TCP-porton működő hálózati ADB elérhetősége a telepített firmware-től függ. Általánosan használható kapcsoló nem ismert. Kövesd [az NSPanel Pro kezdeti ADB-lépéseit](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access), hálózati hozzáférés hiányában a firmware-hez tartozó USB-s eljárást is. A későbbi rootlépésekhez már működő hibakeresési kapcsolat kell.
