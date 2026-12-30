---
title: Sonoff NSPanel Pro 120P
description: Date hardware pentru Sonoff NSPanel Pro 120P, un panou vertical de 750×1334 cu Rockchip RK3326-S și radio Zigbee integrat.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 inchi, 750 × 1334, portret, disponibil și în orientare peisaj
support: Suport complet
root: userdebug, fără parolă adb. Comanda su permite stingerea iluminării de fundal
webview_ships_with: 'Chromium 129.0.6668.70 pe firmware 4.0.12. Versiunea Chromium nu a fost confirmată pentru alte versiuni de firmware'
webview_can_reach: 'Chromium 138, instalat manual și verificat pe firmware userdebug deschis. Este versiunea majoră maximă pentru Android 8/9'
released: '2024-08 (estimare)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**120P** este varianta înaltă din gama [Sonoff NSPanel Pro](/ro/hardware/panels/sonoff/), denumită după doza de perete europeană de 120 mm. Are suport complet.

[Pagina NSPanel Pro](/ro/hardware/panels/sonoff/) prezintă accesul root, actualizarea WebView și Zigbee. Pentru a alege între cele două dimensiuni, [compară modelul cu varianta pătrată 86P](/ro/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Activează depanarea

Pentru a instala aplicații de pe computer, urmează [pașii pentru adb pe NSPanel Pro](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access). Încearcă mai întâi metoda prin rețea. Disponibilitatea accesului adb prin rețea (portul TCP 5555) depinde de firmware-ul instalat.

:::caution
Pe un panou 120P, alimentarea prin portul USB a declanșat o actualizare din fabrică ce a șters aplicațiile și setările. Folosește USB numai dacă accesul prin rețea nu este disponibil și ești pregătit să configurezi din nou panoul. Portul este ascuns în interiorul carcasei.
:::

<a id="specification"></a>

## Specificații

|                     |                                                                                                                                                                                                                                     |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                 | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, arborele de dispozitive `rockchip,px30`)                                                                                                                                         |
| CPU                 | 4× **Cortex-A35** la maximum **1,512 GHz** (408 MHz în repaus)                                                                                                                                                                      |
| GPU                 | **Mali-G31**                                                                                                                                                                                                                        |
| Ecran               | **750×1334** în orientare portret, **240 dpi** (valoare personalizată 250). Este disponibilă și orientarea peisaj. Panoul este cu aproximativ 1 cm mai îngust și mai lung decât [86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/). |
| RAM                 | **2 GB** (aproximativ 1960 MB utilizabili)                                                                                                                                                                                          |
| Stocare             | eMMC, aproximativ 3,5 GB în `/data`                                                                                                                                                                                                 |
| Android             | 8.1 (API 27)                                                                                                                                                                                                                        |
| ABI                 | arm64-v8a                                                                                                                                                                                                                           |
| Conectivitate radio | **Zigbee 3.0** (coordonator Silicon Labs EFR32, vezi [Gateway Zigbee](/ro/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Fără NFC, IR, Ethernet sau conexiune celulară.                                                |
| Audio               | **Microfon** și **difuzor** integrate. Microfonul funcționează cu [asistentul vocal](/ro/manage/voice-assistant/).                                                                                                                  |
| Lansare             | În jurul datei de 14 august 2024 (estimativ, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                                                        |

Dintre panourile cu suport complet, gama NSPanel Pro oferă **performanțe de bază**. Vezi [la ce să te aștepți de la panoul de control](/ro/hardware/panels/sonoff/#performance-expectations) și [comparația de performanță](/ro/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Verifică ce model ai

Rulează `adb shell getprop ro.product.version`. Pe un 120P, răspunsul începe cu `NSPanel120P_`. Ignoră `ro.product.model` și `ro.product.device`, deoarece și 86P raportează aceeași valoare `px30_evb`.

<a id="firmware-differences"></a>

## Diferențe de firmware

- **Proximitate:** pe firmware 4.x, senzorul indică doar dacă obiectul este aproape sau departe. Vezi [Senzori](/ro/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **ROM complet:** pe [pagina de firmware](/ro/hardware/firmware/nspanel-pro/) este listată doar versiunea **4.0.12** ca ROM complet. Celelalte versiuni de pe pagină sunt actualizări parțiale (diferențiale) sau doar pentru aplicații.

<a id="also-sold-as"></a>

## Alte denumiri

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Și 86P se vinde sub denumirea Gen1. [NSPanel Pro Gen2](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/) și plăcile Tuya S6E și T6E sunt echipamente diferite.
