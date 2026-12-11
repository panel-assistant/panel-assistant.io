---
title: Shelly Wall Display (originalmodellen)
description: Hårdvarufakta om den ursprungliga Shelly Wall Display, en panel på 4 tum med MT6580 och Android 7, med kodnamnet Stargate.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
vendor: Shelly
model: Wall Display (originalmodellen)
soc: MT6580
android: '7.0'
screen: 4 tum, 480 × 480
support: Under utredning
root: Obekräftat. OTA-paketet anger ett userdebug-basbygge.
webview_ships_with: 'Fabriksversionen är obekräftad'
webview_can_reach: 'Chromium 119.0.6045.194 via Shellys officiella WebView-ZIP. Högsta huvudversionen för Android 7.'
released: '2023-09 (uppskattat)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (originalmodellen)
  order: 1
---

:::note
**Endast undersökt. Inget exemplar av modellen har testats.** På [seriesidan för Wall Display](/sv/hardware/panels/shelly/) finns källor och gemensamma uppgifter om OTA-uppdateringar, åtkomst och säkerhet.
:::

:::caution
**Levereras med Android 7.0**, som är äldre än den lägsta Android-version som Panel Assistant stöder.
:::

Den ursprungliga Wall Display, med kodnamnet **Stargate** i firmware, är instegsmodellen i [Shelly Wall Display-serien](/sv/hardware/panels/shelly/). Den har en skärm på 4 tum och 480 × 480, MediaTek MT6580 och Android 7. Den använder den äldre OTA-grenen **WallDisplay** (armeabi-v7a), precis som [X2](/sv/hardware/panels/shelly/wall-display-x2/).

<a id="initial-debugging-access"></a>

## Första åtkomst till felsökning

**ADB via nätverket på TCP-port 5555 utan dator har inte bekräftats på den här modellen.** Det är också obekräftat om USB-felsökning kan aktiveras för första gången och om tillverkarens meny kan låsas upp. [Förfarandet för X2i](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) är bara verifierat på X2i. Gemensam firmware visar inte att det fungerar här. Fråga Shelly hur du gör med just din modell och firmwareversion. Även med åtkomst till felsökning går det inte att installera panelappen. Android 7.0 är för gammalt för Panel Assistant, så det finns ingen installationsväg för den här modellen.

<a id="also-sold-as"></a>

## Säljs även som

Shelly Wall Display, SAWD-0A1XX10EU1, kodnamn Stargate i firmware, enhets-ID k400_mt6580_32_n.

|           |                                                                                                                                                                                                                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | MediaTek **MT6580**                                                                                                                                                                                                                                                                                     |
| Skärm     | **Kvadratisk, 480 × 480**, 4 tum                                                                                                                                                                                                                                                                        |
| Android   | 7.0                                                                                                                                                                                                                                                                                                     |
| ABI       | armeabi-v7a                                                                                                                                                                                                                                                                                             |
| Sensorer  | Temperatur, luftfuktighet och omgivningsljus finns dokumenterade. Åtkomst via Androids API är obekräftad.                                                                                                                                                                                               |
| Relä      | 1 utgång                                                                                                                                                                                                                                                                                                |
| WebView   | Ingår inte i det vanliga OTA-paketet. Shelly publicerar en separat ZIP-fil som installerar `com.google.android.webview` **119.0.6045.194**.                                                                                                                                                             |
| Root      | Åtkomst har inte bekräftats på den här modellen. OTA-paketet anger ett `userdebug`-basbygge (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), så `adb root` kan fungera **om** en adb-anslutning kan upprättas. Detta har inte bekräftats på något exemplar.                              |
| Lansering | Omkring september 2023 (uppskattat). Shelly visade upp Wall Display för första gången på IFA Berlin i september 2023 ([Maison et Objet Domotique om Shellys produkter på IFA Berlin 2023](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)). |

På [seriesidan för Wall Display](/sv/hardware/panels/shelly/) beskrivs åtkomstmodellen närmare. Där finns också adresserna för OTA-uppdateringar (grenen `WallDisplay`) och versionshistoriken för firmware.

<a id="source"></a>

## Källa

[Shellys kunskapsbas om Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
