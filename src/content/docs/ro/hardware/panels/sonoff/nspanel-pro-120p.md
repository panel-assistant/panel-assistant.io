---
title: Sonoff NSPanel Pro 120P
description: Date hardware pentru Sonoff NSPanel Pro 120P, un panou vertical de 750×1334 cu Rockchip RK3326-S și radio Zigbee integrat.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 inchi, 750 × 1334, portret, disponibil și peisaj
support: Suport complet
root: userdebug, fără parolă ADB. Comanda su permite stingerea iluminării de fundal
webview_ships_with: 'Chromium 129.0.6668.70 pe firmware 4.0.12. Versiunea pe alte versiuni de firmware nu a fost confirmată'
webview_can_reach: 'Chromium 138, instalat manual și verificat pe firmware userdebug deschis. Este versiunea majoră maximă pentru Android 8/9'
released: '2024-08 (estimativ)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**120P** este varianta înaltă din gama [Sonoff NSPanel Pro](/ro/hardware/panels/sonoff/), denumită după doza de perete europeană de 120 mm. Pagina descrie specificațiile modelului și diferențele față de [86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/). Pentru obținerea accesului root, actualizarea WebView, LED, senzori, gateway-ul Zigbee și particularitățile firmware-ului, consultă [pagina familiei](/ro/hardware/panels/sonoff/).

<a id="also-sold-as"></a>

## Alte denumiri

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. NSPanel Pro Gen2 și plăcile Tuya S6E și T6E sunt echipamente diferite.

|                     |                                                                                                                                                                                                                                           |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                 | Rockchip **RK3326-S** (aceeași familie PX30/RK3326 ca la 86P, cu `ro.board.platform=rk3326` și arborele de dispozitive `rockchip,px30`)                                                                                                   |
| CPU                 | 4× **Cortex-A35** la maximum **1,512 GHz** (408 MHz în repaus)                                                                                                                                                                            |
| GPU                 | **Mali-G31** (confirmat pe dispozitiv)                                                                                                                                                                                                    |
| Ecran               | **750×1334** în orientare portret, **240 dpi** (valoare personalizată 250). Este disponibilă orientarea peisaj. Panoul este cu aproximativ 1 cm mai îngust și mai lung decât 86P.                                                         |
| RAM                 | **2 GB** (aproximativ 1960 MB utilizabili)                                                                                                                                                                                                |
| Stocare             | eMMC, aproximativ 3,5 GB în `/data`                                                                                                                                                                                                       |
| Android             | 8.1 (API 27)                                                                                                                                                                                                                              |
| ABI                 | arm64-v8a                                                                                                                                                                                                                                 |
| Conectivitate radio | **Zigbee 3.0** (coordonator Silicon Labs EFR32, vezi [pagina familiei](/ro/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Fără NFC, IR, Ethernet sau conexiune celulară.                                                     |
| Lansare             | Aproximativ în august 2024. A intrat la vânzare pe site-ul Sonoff în jurul datei de 14 august 2024 ([articol despre lansare, haade.fr, august 2024](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)). |

Atât `ro.product.model`, cât și `ro.product.device` raportează `px30_evb`, un nume de placă Rockchip comun, care nu permite deosebirea sigură între 120P și 86P. `ro.product.version` raportează forma `NSPanel120P_x.y.z`, specifică modelului 120P (canalul OTA `nspanel-pro-ver120`, ROM-ul complet `SN_3326S_750X1334_…`). În rest, formatul OTA urmează modelul 86P (vezi [pagina de firmware](/ro/hardware/firmware/nspanel-pro/)). Firmware-ul senzorului de proximitate pentru 120P a **păstrat citirile binare pe 4.x**. Pe 86P au revenit citirile pe o plajă de valori în 4.0.12, iar nucleele diferă între modele. Vezi [Senzori](/ro/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) pe pagina familiei. Pe un 120P cu firmware `NSPanel120P_3.7.1` s-au verificat direct `wm size` 750×1334, densitatea 240 și `ro.board.platform=rk3326`.

:::note
Cortex-A35 este un nucleu eficient energetic, cu un randament pe ciclu vizibil mai mic decât A55 (TPA10) sau A72 (WF1589T). Cu 2 GB RAM, gama NSPanel Pro are **performanța de bază** dintre panourile cu suport complet. Vezi [comparația de performanță](/ro/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

Disponibilitatea ADB prin rețea pe portul TCP 5555, fără computer, depinde de firmware-ul instalat. Nu a fost confirmată o opțiune universală de activare. Urmează [pașii inițiali pentru ADB pe NSPanel Pro](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access), inclusiv procedura prin USB pentru firmware-ul tău dacă accesul prin rețea nu este disponibil. Pentru pașii ulteriori de acces root ai deja nevoie de o conexiune de depanare.
