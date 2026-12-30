---
title: Shelly Wall Display (originalmodellen)
description: Maskinvareopplysninger om den opprinnelige Shelly Wall Display, et 4-tommers panel med MT6580, Android 7 og kodenavnet Stargate.
vendor: Shelly
model: Wall Display (originalmodellen)
soc: MT6580
android: '7.0'
screen: 4 tommer, 480 × 480
support: Under utredning
root: 'Ikke fastslått. Grunnversjonen er av typen userdebug, men root-tilgang er ikke bekreftet.'
webview_ships_with: 'Fabrikkversjonen er ikke fastslått'
webview_can_reach: 'Chromium 119.0.6045.194 via Shellys offisielle WebView-ZIP. 119 er den høyeste hovedversjonen for Android 7.'
released: '2023-09 (anslått)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (originalmodellen)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Panel Assistant kan ikke installeres på denne modellen.** Den har Android 7.0, som er eldre enn minstekravet Android 8.0. Med fastvare 2.3.0 eller nyere kan du fortsatt bruke Shellys [innebygde nettleser for Home Assistant](/nb/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Ingen enheter av denne modellen er testet. Du finner informasjon om fastvare og oppdateringer på [seriesiden for Wall Display](/nb/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Tilgang til feilsøking første gang

Ingen fremgangsmåte for å aktivere USB-feilsøking er bekreftet på denne modellen. ADB over nettverket på TCP-port 5555 uten datamaskin er heller ikke bekreftet.

[Fremgangsmåten for X2i](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) er bare bekreftet på X2i. Felles fastvare er ingen garanti for at den virker her. Be Shelly om fremgangsmåten for din modell og fastvare.

<a id="specification"></a>

## Spesifikasjoner

|                          |                                                                                                                                                                                                                                                 |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell                   | SAWD-0A1XX10EU1                                                                                                                                                                                                                                 |
| Fastvare                 | Kodenavn **Stargate**, enhets-ID `k400_mt6580_32_n`, eldre OTA-kanal **WallDisplay**, delt med [X2](/nb/hardware/panels/shelly/wall-display-x2/)                                                                                                |
| SoC                      | MediaTek **MT6580**                                                                                                                                                                                                                             |
| Skjerm                   | **Kvadratisk, 480×480**, 4 tommer                                                                                                                                                                                                               |
| Android                  | 7.0                                                                                                                                                                                                                                             |
| ABI                      | armeabi-v7a                                                                                                                                                                                                                                     |
| Lyd                      | Det er ikke fastslått om modellen har **mikrofon** eller **høyttaler**                                                                                                                                                                          |
| Sensorer                 | Temperatur, luftfuktighet og omgivelseslys er dokumentert. Tilgang via Androids API er ubekreftet.                                                                                                                                              |
| Relé                     | 1 utgang                                                                                                                                                                                                                                        |
| WebView (nettlesermotor) | Ikke med i den vanlige OTA-oppdateringen. [Shellys separate ZIP-fil](/nb/hardware/panels/shelly/#webview) installerer `com.google.android.webview` **119.0.6045.194**, den nyeste versjonen for Android 7                                       |
| Root (full kontroll)     | Ikke fastslått. OTA-oppdateringen oppgir at grunnversjonen er av typen `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), så `adb root` kan fungere **hvis** adb kan koble til. Dette er ikke bekreftet på noen enhet. |
| Lansert                  | September 2023 (anslag). Vist for første gang på IFA Berlin samme måned ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                               |

<a id="source"></a>

## Kilde

[Shellys kunnskapsbase for Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
