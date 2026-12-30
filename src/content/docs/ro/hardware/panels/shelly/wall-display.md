---
title: Shelly Wall Display (original)
description: Date hardware pentru Shelly Wall Display original, un panou de 4 inchi cu MT6580 și Android 7, cu numele de cod Stargate.
vendor: Shelly
model: Wall Display (original)
soc: MT6580
android: '7.0'
screen: 4 inchi, 480 × 480
support: În studiu
root: Acces neconfirmat. Versiunea de bază este de tip userdebug
webview_ships_with: 'Versiune din fabrică neconfirmată'
webview_can_reach: 'Chromium 119.0.6045.194 prin arhiva ZIP oficială pentru WebView de la Shelly. Chromium 119 este ultima versiune majoră pentru Android 7'
released: '2023-09 (estimare)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (original)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Panel Assistant nu poate fi instalat pe acest model.** Android 7.0 este sub versiunea minimă acceptată, Android 8.0. Dacă ai firmware 2.3.0 sau o versiune ulterioară, poți folosi în continuare [browserul pentru Home Assistant integrat în firmware-ul Shelly](/ro/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Nu a fost testat niciun exemplar al acestui model. Găsești informații despre firmware și actualizări pe [pagina familiei Wall Display](/ro/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

Nu a fost confirmată nicio metodă de activare a depanării prin USB pe acest model. Nici accesul ADB prin rețea pe portul TCP 5555 fără computer nu a fost confirmat.

[Procedura pentru X2i](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) este confirmată doar pe X2i. Firmware-ul comun nu dovedește că funcționează și aici. Solicită companiei Shelly procedura pentru modelul și versiunea ta de firmware.

<a id="specification"></a>

## Specificații

|                            |                                                                                                                                                                                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model                      | SAWD-0A1XX10EU1                                                                                                                                                                                                                                                     |
| Firmware                   | Nume de cod **Stargate**, ID de dispozitiv `k400_mt6580_32_n`, ramura OTA mai veche **WallDisplay**, comună cu [X2](/ro/hardware/panels/shelly/wall-display-x2/)                                                                                                    |
| SoC                        | MediaTek **MT6580**                                                                                                                                                                                                                                                 |
| Ecran                      | **480×480, pătrat**, 4 inchi                                                                                                                                                                                                                                        |
| Android                    | 7.0                                                                                                                                                                                                                                                                 |
| ABI                        | armeabi-v7a                                                                                                                                                                                                                                                         |
| Audio                      | Nu s-a stabilit dacă are **microfon** sau **difuzor**                                                                                                                                                                                                               |
| Senzori                    | Sunt documentați senzori de temperatură, umiditate și lumină ambiantă. Accesul prin API-ul Android nu a fost verificat.                                                                                                                                             |
| Releu                      | 1 ieșire                                                                                                                                                                                                                                                            |
| WebView (motor de browser) | Lipsește din actualizarea OTA standard. [Arhiva ZIP separată de la Shelly](/ro/hardware/panels/shelly/#webview) instalează `com.google.android.webview` **119.0.6045.194**, cea mai nouă versiune pentru Android 7.                                                 |
| Root (control deplin)      | Acces neconfirmat. Actualizarea OTA declară o versiune de bază de tip `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), deci `adb root` ar putea funcționa **dacă** adb se poate conecta. Acest lucru nu a fost confirmat pe un exemplar. |
| Lansare                    | Septembrie 2023 (estimativ). Modelul a fost prezentat pentru prima dată la IFA Berlin în aceeași lună ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)).                    |

<a id="source"></a>

## Sursă

[Baza de cunoștințe pentru Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
