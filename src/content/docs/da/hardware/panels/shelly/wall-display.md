---
title: 'Shelly Wall Display (originalmodellen)'
description: 'Hardwareoplysninger om det oprindelige Shelly Wall Display, et MT6580-panel på 4 tommer med Android 7 og kodenavnet Stargate.'
vendor: Shelly
model: 'Wall Display (originalmodellen)'
soc: MT6580
android: '7.0'
screen: '4 tommer, 480 × 480'
support: 'Under undersøgelse'
root: 'Ikke fastslået. Grundbuild af typen userdebug, ikke bekræftet'
webview_ships_with: 'Fabriksversionen er ikke fastslået'
webview_can_reach: 'Chromium 119.0.6045.194 via Shellys officielle WebView-ZIP. Sidste hovedversion til Android 7'
released: '2023-09 (anslået)'
evidence: [firmware, documented]
sidebar:
  label: 'Wall Display (originalmodellen)'
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Panel Assistant kan ikke installeres på denne model.** Den kører Android 7.0, som ligger under minimumskravet på Android 8.0. Med firmware 2.3.0 eller nyere kan du stadig bruge Shellys [indbyggede Home Assistant-browser](/da/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Ingen fysisk enhed af denne model er testet. Du finder oplysninger om firmware og opdateringer på [siden om Wall Display-serien](/da/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

Der er ingen bekræftet metode til at aktivere USB-fejlfinding på denne model. Det er heller ikke fastslået, om du kan bruge netværks-ADB på TCP-port 5555 uden en computer.

[Fremgangsmåden for X2i](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er kun bekræftet på X2i. Fælles firmware viser ikke, at den virker her. Spørg Shelly om fremgangsmåden til din model og firmware.

<a id="specification"></a>

## Specifikationer

|                        |                                                                                                                                                                                                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model                  | SAWD-0A1XX10EU1                                                                                                                                                                                                                                             |
| Firmware               | Kodenavn **Stargate**, enheds-id `k400_mt6580_32_n`, ældre OTA-spor **WallDisplay**, som modellen deler med [X2](/da/hardware/panels/shelly/wall-display-x2/)                                                                                               |
| SoC                    | MediaTek **MT6580**                                                                                                                                                                                                                                         |
| Skærm                  | **480×480, kvadratisk**, 4 tommer                                                                                                                                                                                                                           |
| Android                | 7.0                                                                                                                                                                                                                                                         |
| ABI                    | armeabi-v7a                                                                                                                                                                                                                                                 |
| Lyd                    | Det er ikke fastslået, om modellen har **mikrofon** eller **højttaler**                                                                                                                                                                                     |
| Sensorer               | Temperatur, luftfugtighed og omgivelseslys er dokumenteret. Adgang via Androids API er ikke verificeret                                                                                                                                                     |
| Relæ                   | 1 udgang                                                                                                                                                                                                                                                    |
| WebView (browsermotor) | Medfølger ikke i den almindelige OTA-opdatering. [Shellys særskilte ZIP-fil](/da/hardware/panels/shelly/#webview) installerer `com.google.android.webview` **119.0.6045.194**, den nyeste version til Android 7                                             |
| Root (fuld kontrol)    | Ikke fastslået. OTA-pakken angiver et grundbuild af typen `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`). Derfor kan `adb root` muligvis virke, **hvis** adb kan oprette forbindelse. Det er ikke bekræftet på en fysisk enhed. |
| Udgivet                | September 2023 (estimat). Først vist på IFA Berlin samme måned ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                                                    |

<a id="source"></a>

## Kilde

[Shellys vidensbase om Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
