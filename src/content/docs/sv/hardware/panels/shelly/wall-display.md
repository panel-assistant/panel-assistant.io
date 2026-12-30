---
title: Shelly Wall Display (originalmodellen)
description: Hårdvarufakta om originalmodellen av Shelly Wall Display, en 4-tumspanel med MT6580 och Android 7. Kodnamnet är Stargate.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Shelly
model: Wall Display (originalmodellen)
soc: MT6580
android: '7.0'
screen: 4 tum, 480 × 480
support: Under utredning
root: Rootåtkomst är obekräftad. OTA-paketet anger ett basbygge av typen userdebug.
webview_ships_with: 'Fabriksversionen är obekräftad'
webview_can_reach: 'Chromium 119.0.6045.194 via Shellys officiella WebView-ZIP. Högsta huvudversionen för Android 7.'
released: '2023-09 (uppskattat)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (originalmodellen)
  order: 1
---

**Panel Assistant kan inte installeras på den här modellen.** Den har Android 7.0, men det krävs minst Android 8.0. Med firmware 2.3.0 eller senare kan du fortfarande använda Shellys [inbyggda webbläsare för Home Assistant](/sv/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Inget exemplar av modellen har testats. Firmware och uppdateringar finns på [seriesidan för Wall Display](/sv/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Åtkomst till felsökning för första gången

Det finns inget bekräftat sätt att aktivera USB-felsökning på den här modellen. Det är inte heller bekräftat att det går att använda ADB via nätverket på TCP-port 5555 utan dator.

[Förfarandet för X2i](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) är bara verifierat på X2i. Gemensam firmware visar inte att det fungerar här. Fråga Shelly hur du gör med just din modell och firmwareversion.

<a id="specification"></a>

## Specifikation

|                          |                                                                                                                                                                                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Modell                   | SAWD-0A1XX10EU1                                                                                                                                                                                                                                        |
| Firmware                 | Kodnamn **Stargate**, enhets-ID `k400_mt6580_32_n`, äldre OTA-gren **WallDisplay** som delas med [X2](/sv/hardware/panels/shelly/wall-display-x2/)                                                                                                     |
| SoC                      | MediaTek **MT6580**                                                                                                                                                                                                                                    |
| Skärm                    | **Kvadratisk, 480 × 480**, 4 tum                                                                                                                                                                                                                       |
| Android                  | 7.0                                                                                                                                                                                                                                                    |
| ABI                      | armeabi-v7a                                                                                                                                                                                                                                            |
| Ljud                     | Det är obekräftat om modellen har **mikrofon** eller **högtalare**                                                                                                                                                                                     |
| Sensorer                 | Temperatur, luftfuktighet och omgivningsljus finns dokumenterade. Åtkomst via Androids API är obekräftad.                                                                                                                                              |
| Relä                     | 1 utgång                                                                                                                                                                                                                                               |
| WebView (webbläsarmotor) | Ingår inte i det vanliga OTA-paketet. [Shellys separata ZIP-fil](/sv/hardware/panels/shelly/#webview) installerar `com.google.android.webview` **119.0.6045.194**, den senaste versionen för Android 7                                                 |
| Root (full kontroll)     | Åtkomst har inte bekräftats. OTA-paketet anger ett `userdebug`-basbygge (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), så `adb root` kan fungera **om** en adb-anslutning kan upprättas. Detta har inte bekräftats på något exemplar. |
| Lansering                | September 2023 (uppskattat). Modellen visades upp för första gången på IFA Berlin samma månad ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                |

<a id="source"></a>

## Källa

[Shellys kunskapsbas om Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
