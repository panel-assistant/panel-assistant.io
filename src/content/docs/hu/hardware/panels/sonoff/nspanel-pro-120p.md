---
title: Sonoff NSPanel Pro 120P
description: A Sonoff NSPanel Pro 120P műszaki adatai. Álló, 750×1334 képpontos Rockchip RK3326-S panel beépített Zigbee-rádióval.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 hüvelyk, 750 × 1334, álló tájolás, fekvő tájolás is elérhető
support: Teljes
root: 'userdebug, adb-jelszó nélkül. A háttérvilágítás kikapcsolásához su kell.'
webview_ships_with: 'Chromium 129.0.6668.70 a 4.0.12 firmware-en. Más firmware-eken nem ismert.'
webview_can_reach: 'Chromium 138. Külső telepítés nyitott userdebug firmware-en ellenőrizve. Ez az Android 8/9 által támogatott legmagasabb főverzió.'
released: '2024-08 (becsült)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A **120P** a [Sonoff NSPanel Pro](/hu/hardware/panels/sonoff/) sorozat magasabb változata, amely az európai 120 mm-es fali szerelődobozról kapta a nevét. Teljes körű támogatást élvez.

Az [NSPanel Pro oldala](/hu/hardware/panels/sonoff/) ismerteti a rootjog megszerzését, a WebView frissítését és a Zigbee-t. A két méret közötti választáshoz [hasonlítsd össze a négyzet alakú 86P-vel](/hu/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## A hibakeresés bekapcsolása

Ha a számítógépedről szeretnél alkalmazásokat telepíteni, kövesd az [NSPanel Pro adb-beállítási lépéseit](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access). Először a hálózati csatlakozást próbáld meg. A telepített firmware-től függ, hogy elérhető-e a hálózati adb az 5555-ös TCP-porton.

:::caution
Egy 120P-n az USB-porton keresztüli tápellátás gyári frissítést indított el, amely törölte az alkalmazásokat és a beállításokat. Csak akkor használj USB-t, ha nincs hálózati hozzáférés, és készen állsz a panel újbóli beállítására. A port a készülékház belsejében található.
:::

<a id="specification"></a>

## Műszaki adatok

|            |                                                                                                                                                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, az eszközfában `rockchip,px30`)                                                                                                                   |
| CPU        | 4× **Cortex-A35**, legfeljebb **1,512 GHz** (üresjáratban 408 MHz)                                                                                                                                   |
| GPU        | **Mali-G31**                                                                                                                                                                                         |
| Kijelző    | **750×1334** képpontos, álló tájolás, **240 dpi** (felülbírálva 250), fekvő tájolás is elérhető. Kb. 1 cm-rel keskenyebb és hosszabb az [86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/)-nél.      |
| RAM        | **2 GB** (kb. 1960 MB használható)                                                                                                                                                                   |
| Tárhely    | eMMC, a `/data` kb. 3,5 GB                                                                                                                                                                           |
| Android    | 8.1 (API 27)                                                                                                                                                                                         |
| ABI        | arm64-v8a                                                                                                                                                                                            |
| Rádiók     | **Zigbee 3.0** (Silicon Labs EFR32-koordinátor, lásd a [Zigbee-átjárót](/hu/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi és Bluetooth. NFC, infravörös kapcsolat, Ethernet és mobilhálózat nincs. |
| Hang       | Beépített **mikrofon** és **hangszóró**. A mikrofon működik a [hangasszisztenssel](/hu/manage/voice-assistant/).                                                                                     |
| Megjelenés | 2024. augusztus 14. körül (becslés, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                                  |

Teljesítményét tekintve az NSPanel Pro sorozat a teljes mértékben támogatott panelek között **a belépőszintet képviseli**. Nézd meg, [mire számíthatsz az irányítópult használatakor](/hu/hardware/panels/sonoff/#performance-expectations), valamint a [teljesítmény-összehasonlítást](/hu/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## A modell azonosítása

Futtasd az `adb shell getprop ro.product.version` parancsot. A 120P-n a válasz `NSPanel120P_` előtaggal kezdődik. A `ro.product.model` és a `ro.product.device` értékét hagyd figyelmen kívül, mert az 86P is ugyanazt a `px30_evb` értéket adja vissza.

<a id="firmware-differences"></a>

## A firmware-verziók közötti különbségek

- **Közelségérzékelés:** a 4.x firmware-rel az érzékelő csak azt jelzi, hogy valami közel vagy távol van. Lásd az [Érzékelők](/hu/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) szakaszt.
- **Teljes ROM:** a [firmware-oldalon](/hu/hardware/firmware/nspanel-pro/) csak a **4.0.12** szerepel teljes ROM-ként. Az ott felsorolt többi kiadás részleges (diff) vagy kizárólag az alkalmazást érintő frissítés.

<a id="also-sold-as"></a>

## Más elnevezések

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Az 86P-t is árulják Gen1 néven. Az [NSPanel Pro Gen2](/hu/hardware/panels/sonoff/nspanel-pro-gen2-86/), valamint a Tuya S6E és T6E alaplapok külön hardverek.
