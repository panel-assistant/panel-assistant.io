---
title: Sonoff NSPanel Pro 86P
description: Date hardware pentru Sonoff NSPanel Pro 86P, un panou pătrat de 480×480 cu Rockchip PX30 și radio Zigbee integrat.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 inchi, 480 × 480, doar portret
support: Suport complet
root: userdebug, fără parolă ADB. Comanda su permite stingerea iluminării de fundal
webview_ships_with: 'Chromium 107 pe firmware 1.5.0 și 3.5.1, respectiv 131 pe 4.0.12'
webview_can_reach: 'Chromium 138, instalat manual și verificat pe firmware userdebug deschis. Este versiunea majoră maximă pentru Android 8/9'
released: '2022-09 (estimativ)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**86P** este varianta pătrată din gama [Sonoff NSPanel Pro](/ro/hardware/panels/sonoff/), denumită după doza de perete europeană de 86 mm. Pagina descrie specificațiile modelului și diferențele față de [120P](/ro/hardware/panels/sonoff/nspanel-pro-120p/). Pentru obținerea accesului root, actualizarea WebView, LED, senzori, gateway-ul Zigbee și particularitățile firmware-ului, consultă [pagina familiei](/ro/hardware/panels/sonoff/).

<a id="also-sold-as"></a>

## Alte denumiri

Sonoff listează modelul alb 86P drept **NSPanel86PW** și modelul gri închis drept **NSPanel86PB**. [Lista de modele Sonoff](https://sonoff.tech/en-us/pages/eu-data-act).

NSPanel Pro 86, NSPanel Pro 86P, NSPanel120P (unele anunțuri pentru 86P reutilizează această denumire), NSPanel Pro Gen1, px30_evb, SN-RKPX30-NSP-01, nspanel-pro. [NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/) are propria pagină. Plăcile Tuya S6E și T6E sunt echipamente diferite.

|                     |                                                                                                                                                                                                                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                 | Rockchip **PX30**                                                                                                                                                                                                                                                                                                           |
| CPU                 | 4× **Cortex-A35** la maximum **1,512 GHz** (408 MHz în repaus)                                                                                                                                                                                                                                                              |
| GPU                 | **Mali-G31** (confirmat pe dispozitiv)                                                                                                                                                                                                                                                                                      |
| Ecran               | **480×480, pătrat** (1:1), aproximativ 4 inchi, 160 dpi (mdpi, apropiată de densitatea fizică de aproximativ 170 ppi), 60 Hz, suprafață de afișare de **480×480 dp**                                                                                                                                                        |
| RAM                 | **2 GB** (aproximativ 1960 MB utilizabili)                                                                                                                                                                                                                                                                                  |
| Stocare             | eMMC, aproximativ 3,5 GB în `/data`                                                                                                                                                                                                                                                                                         |
| Android             | 8.1 (API 27)                                                                                                                                                                                                                                                                                                                |
| ABI                 | arm64-v8a                                                                                                                                                                                                                                                                                                                   |
| Conectivitate radio | **Zigbee 3.0** (coordonator Silicon Labs EFR32, vezi [pagina familiei](/ro/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Fără NFC, IR, Ethernet sau conexiune celulară.                                                                                                                                       |
| Lansare             | Aproximativ în septembrie 2022. Precomenzile s-au deschis în august 2022, iar livrarea era programată începând cu 20 septembrie 2022 ([articol despre precomenzi, CNX Software, august 2022](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)). |

Atât `ro.product.model`, cât și `ro.product.device` raportează `px30_evb`, un nume de placă Rockchip comun, care nu permite deosebirea sigură între 86P și 120P. `ro.product.version` raportează forma `NSPanel86P_x.y.z`, specifică modelului 86P, sau `s6_android_x.y.z` pe unele versiuni de firmware. Actualizările OTA sunt livrate ca ROM complet până la **4.0.12**, inclusiv. Versiunile ulterioare din index sunt livrate ca actualizări diferențiale sau doar pentru aplicație (vezi [pagina de firmware](/ro/hardware/firmware/nspanel-pro/)). Firmware-ul senzorului de proximitate pentru 86P a **restabilit citirile pe o plajă de valori în 4.0.12**. Pe 120P, citirile au rămas binare pe 4.x. Vezi [Senzori](/ro/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) pe pagina familiei.

:::note
Cortex-A35 este un nucleu eficient energetic, cu un randament pe ciclu vizibil mai mic decât A55 (TPA10) sau A72 (WF1589T). Cu 2 GB RAM, gama NSPanel Pro are **performanța de bază** dintre panourile cu suport complet. Vezi [comparația de performanță](/ro/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

Disponibilitatea ADB prin rețea pe portul TCP 5555, fără computer, depinde de firmware-ul instalat. Nu a fost confirmată o opțiune universală de activare. Urmează [pașii inițiali pentru ADB pe NSPanel Pro](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access), inclusiv procedura prin USB pentru firmware-ul tău dacă accesul prin rețea nu este disponibil. Pentru pașii ulteriori de acces root ai deja nevoie de o conexiune de depanare.
