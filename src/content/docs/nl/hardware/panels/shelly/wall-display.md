---
title: Shelly Wall Display (oorspronkelijk)
description: Hardwaregegevens van de oorspronkelijke Shelly Wall Display, een 4-inch MT6580-paneel met Android 7, codenaam Stargate.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Shelly
model: Wall Display (oorspronkelijk)
soc: MT6580
android: '7.0'
screen: 4 inch, 480 × 480
support: Onderzoek
root: Niet vastgesteld; userdebug-basisbuild, niet bevestigd
webview_ships_with: 'Fabrieksversie niet vastgesteld'
webview_can_reach: 'Chromium 119.0.6045.194 via de officiële WebView-ZIP van Shelly; 119 is de hoogste hoofdversie voor Android 7'
released: '2023-09 (geschat)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (oorspronkelijk)
  order: 1
---

**Panel Assistant kan niet op dit model worden geïnstalleerd.** Het draait op Android 7.0, lager dan de minimaal vereiste versie Android 8.0. Met firmware 2.3.0 of hoger kun je wel de [ingebouwde Home Assistant-browser van Shelly](/nl/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware) gebruiken.

Er is geen exemplaar van dit model getest. Informatie over firmware en updates vind je op de [Wall Display-familiepagina](/nl/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Eerste toegang voor foutopsporing

Voor dit model is geen methode bevestigd om USB-foutopsporing in te schakelen. Ook is niet vastgesteld of netwerk-ADB op TCP-poort 5555 zonder computer mogelijk is.

De [X2i-procedure](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) is alleen bevestigd op de X2i. Gedeelde firmware bewijst niet dat deze procedure ook hier werkt. Vraag Shelly om de procedure voor jouw model en firmware.

<a id="specification"></a>

## Specificaties

|                           |                                                                                                                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Model                     | SAWD-0A1XX10EU1                                                                                                                                                                                                                      |
| Firmware                  | Codenaam **Stargate**, apparaat-ID `k400_mt6580_32_n`, ouder OTA-kanaal **WallDisplay**, gedeeld met de [X2](/nl/hardware/panels/shelly/wall-display-x2/)                                                                            |
| SoC                       | MediaTek **MT6580**                                                                                                                                                                                                                  |
| Scherm                    | **480×480 vierkant**, 4 inch                                                                                                                                                                                                         |
| Android                   | 7.0                                                                                                                                                                                                                                  |
| ABI                       | armeabi-v7a                                                                                                                                                                                                                          |
| Audio                     | Niet vastgesteld of het model een **microfoon** of **luidspreker** heeft                                                                                                                                                             |
| Sensoren                  | Temperatuur, luchtvochtigheid en omgevingslicht gedocumenteerd; beschikbaarheid via de Android-API niet geverifieerd                                                                                                                 |
| Relais                    | 1 uitgang                                                                                                                                                                                                                            |
| WebView (browserengine)   | Niet in de standaard-OTA; de [afzonderlijke ZIP van Shelly](/nl/hardware/panels/shelly/#webview) installeert `com.google.android.webview` **119.0.6045.194**, de nieuwste versie voor Android 7                                      |
| Root (volledige controle) | Niet vastgesteld. De OTA vermeldt een `userdebug`-basisbuild (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), dus `adb root` werkt mogelijk **als** adb verbinding kan maken. Dit is niet op een exemplaar bevestigd. |
| Uitgebracht               | September 2023 (schatting); die maand voor het eerst getoond op IFA Berlin ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                 |

<a id="source"></a>

## Bron

[Shelly Wall Display-kennisbank](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
