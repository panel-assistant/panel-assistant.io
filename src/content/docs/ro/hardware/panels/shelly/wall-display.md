---
title: Shelly Wall Display (original)
description: Date hardware pentru Shelly Wall Display original, un panou de 4 inchi cu MT6580 și Android 7, cu numele de cod Stargate.
vendor: Shelly
model: Wall Display (original)
soc: MT6580
android: '7.0'
screen: 4 inchi, 480 × 480
support: În studiu
root: Acces neconfirmat. Compilarea de bază este userdebug, dar accesul root nu a fost verificat
webview_ships_with: 'Versiune din fabrică neconfirmată'
webview_can_reach: 'Chromium 119.0.6045.194 prin arhiva WebView ZIP oficială Shelly, versiunea majoră maximă pentru Android 7'
released: '2023-09 (estimativ)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (original)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Doar date de cercetare. Nu a fost testat niciun exemplar al acestui model.** Vezi [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru surse, mecanismul de actualizare OTA a firmware-ului, modul de acces și observațiile despre securitate comune întregii game.
:::

:::caution
**Vine cu Android 7.0**, o versiune mai veche decât versiunea minimă acceptată de Panel Assistant.
:::

Wall Display original, cu numele de cod de firmware **Stargate**, este modelul de bază al [familiei Shelly Wall Display](/ro/hardware/panels/shelly/). Are un ecran de 4 inchi, 480×480, un MediaTek MT6580 și Android 7. Folosește ramura OTA mai veche **WallDisplay** (armeabi-v7a), ca și [X2](/ro/hardware/panels/shelly/wall-display-x2/).

<a id="initial-debugging-access"></a>

## Acces inițial la depanare

**ADB prin rețea pe portul TCP 5555 fără computer nu a fost verificat pe acest model.** Nici activarea inițială a depanării prin USB și nici deblocarea din meniul producătorului nu au fost verificate pe acest model. [Procedura pentru X2i](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) este confirmată doar pe X2i. Firmware-ul comun nu dovedește că funcționează și aici. Cere de la Shelly procedura pentru modelul și firmware-ul tău. Chiar dacă obții acces la depanare, nu poți instala Panel Assistant. Android 7.0 este sub versiunea minimă acceptată, deci nicio metodă de instalare nu se aplică acestui model.

<a id="also-sold-as"></a>

## Alte denumiri

Shelly Wall Display, SAWD-0A1XX10EU1, nume de cod de firmware Stargate, ID de dispozitiv k400_mt6580_32_n.

|         |                                                                                                                                                                                                                                                                                                      |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | MediaTek **MT6580**                                                                                                                                                                                                                                                                                  |
| Ecran   | **480×480, pătrat**, 4 inchi                                                                                                                                                                                                                                                                         |
| Android | 7.0                                                                                                                                                                                                                                                                                                  |
| ABI     | armeabi-v7a                                                                                                                                                                                                                                                                                          |
| Senzori | Sunt documentați senzori de temperatură, umiditate și lumină ambiantă. Accesul prin API-ul Android nu a fost verificat.                                                                                                                                                                              |
| Releu   | 1 ieșire                                                                                                                                                                                                                                                                                             |
| WebView | Lipsește din OTA standard. Shelly publică o arhivă ZIP separată care instalează `com.google.android.webview` **119.0.6045.194**.                                                                                                                                                                     |
| Root    | Accesul root nu a fost confirmat pe acest model. OTA declară o compilare de bază `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`). Comanda `adb root` ar putea funcționa **dacă** poți stabili o conexiune ADB, dar acest lucru nu a fost confirmat pe un exemplar.        |
| Lansare | Aproximativ în septembrie 2023. Shelly a prezentat prima dată Wall Display la IFA Berlin, în septembrie 2023 ([prezentarea gamei Shelly la IFA Berlin 2023, Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)). |

Vezi [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru explicația completă a modului de acces, adresele de actualizare OTA (ramura `WallDisplay`) și istoricul versiunilor de firmware.

<a id="source"></a>

## Sursă

[Baza de cunoștințe pentru Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
