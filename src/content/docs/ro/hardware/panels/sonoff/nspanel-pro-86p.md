---
title: Sonoff NSPanel Pro 86P
description: Date hardware pentru Sonoff NSPanel Pro 86P, un panou pătrat de 480×480 cu Rockchip PX30 și radio Zigbee integrat.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 inchi, 480 × 480, doar portret
support: Suport complet
root: userdebug, fără parolă adb. Comanda su permite stingerea iluminării de fundal
webview_ships_with: 'Chromium 107 pe firmware 1.5.0 și 3.5.1, respectiv 131 pe 4.0.12'
webview_can_reach: 'Chromium 138, instalat manual și verificat pe firmware userdebug deschis. Este versiunea majoră maximă pentru Android 8/9'
released: '2022-09 (estimare)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Activează depanarea

Pentru a conecta un computer, urmează [pașii de depanare pentru NSPanel Pro](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access) corespunzători versiunii tale de firmware. Încearcă mai întâi conectarea prin rețea, deoarece portul USB se află în interiorul carcasei. Dacă panoul nu se conectează prin rețea, urmează pașii pentru USB.

[Pagina NSPanel Pro](/ro/hardware/panels/sonoff/) prezintă și actualizarea WebView, LED-ul, senzorii, Zigbee și particularitățile firmware-ului.

<a id="specifications"></a>

## Specificații

|                     |                                                                                                                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC                 | Rockchip **PX30**                                                                                                                                                                                      |
| CPU                 | 4× **Cortex-A35** la maximum **1,512 GHz**                                                                                                                                                             |
| GPU                 | **Mali-G31**                                                                                                                                                                                           |
| Ecran               | **480×480, pătrat** (1:1), aproximativ 4 inchi, 160 dpi (mdpi, densitate fizică de aproximativ 170 ppi), 60 Hz, suprafață de afișare de **480×480 dp**                                                 |
| RAM                 | **2 GB** (aproximativ 1960 MB utilizabili)                                                                                                                                                             |
| Stocare             | eMMC, aproximativ 3,5 GB în `/data`                                                                                                                                                                    |
| Android             | 8.1 (API 27)                                                                                                                                                                                           |
| ABI                 | arm64-v8a                                                                                                                                                                                              |
| Conectivitate radio | **Zigbee 3.0** ([coordonator Silicon Labs EFR32](/ro/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Fără NFC, IR, Ethernet sau conexiune celulară.                                        |
| Audio               | **Microfon** și **difuzor** integrate. Microfonul funcționează cu [asistentul vocal](/ro/manage/voice-assistant/)                                                                                      |
| Lansare             | Livrările erau programate începând cu 20 septembrie 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

Dintre panourile cu suport complet, gama NSPanel Pro oferă performanțe de bază. Vezi [comparația de performanță](/ro/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Verifică ce model ai

**86P** este varianta pătrată din prima generație NSPanel Pro, denumită după doza de perete europeană de 86 mm. [120P](/ro/hardware/panels/sonoff/nspanel-pro-120p/) este varianta înaltă. [NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/) este tot pătrat, dar are două relee și rulează Android 11.

- **86P sau 120P, identificare prin software:** rulează `adb shell getprop ro.product.version`. Un 86P afișează `NSPanel86P_x.y.z` sau, pe unele versiuni de firmware, `s6_android_x.y.z`. Ignoră `ro.product.model` și `ro.product.device`: ambele panouri raportează `px30_evb`.
- **Coduri de model Sonoff:** **NSPanel86PW** este alb, iar **NSPanel86PB** este gri închis ([lista de modele Sonoff](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Comercializat și sub denumirile:** NSPanel Pro 86 și NSPanel Pro Gen1. Și modelul 120P se vinde sub denumirea Gen1.
- **Alte denumiri:** SN-RKPX30-NSP-01 și nspanel-pro. Unele anunțuri pentru 86P folosesc denumirea NSPanel120P, așa că verifică dacă ecranul este pătrat.

Plăcile Tuya S6E și T6E au hardware diferit. Un dispozitiv presupus a fi un S6E [a afișat și el `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) după înlocuirea firmware-ului.

## Firmware

Indexul include ROM-uri complete până la versiunea **3.0.0** inclusiv și pentru versiunea **4.0.12**. Celelalte versiuni de pe [pagina de firmware](/ro/hardware/firmware/nspanel-pro/) sunt actualizări diferențiale sau doar pentru aplicație.

Pe modelul 86P, firmware-ul **4.0.12** a restabilit posibilitatea de a [citi o gamă de valori ale senzorului de proximitate](/ro/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
