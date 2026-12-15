---
title: Shelly Wall Display X1i
description: Hårdvarufakta om Shelly Wall Display X1i, en panel på 4 tum med RK3326-S och Android 11, med kodnamnet Cally.
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 tum, 720 × 720
support: Otestad
root: Rootåtkomst har inte bekräftats på den här modellen
webview_ships_with: 'Obekräftat'
webview_can_reach: 'Obekräftat. Det finns ingen verifierad väg att uppdatera WebView-implementationen på den här modellen.'
released: '2026-07 (uppskattat)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
---

:::danger[Behåll firmware 2.8.5 eller äldre]
**Uppgradera inte din Shelly Wall Display X1i till firmware 2.8.6 eller 2.8.7 förrän kompatibiliteten har verifierats.** I firmware 2.8.6 och 2.8.7 finns inte längre kontrollen som gjorde det möjligt att undanta enskilda modeller från enhetsägarens låsning av startappen. I stället finns en bevakare för `ACTION_PREFERRED_ACTIVITY_CHANGED`. Varje gång Stargates huvudaktivitet körs eller HOME-appen ändras återställer bevakaren ovillkorligen Shellys Stargate som beständig föredragen HOME-app. Firmware 2.8.6 tar också bort **Uninstall all updates**. Se [modellfamiljens firmwarevarning](/sv/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Inget exemplar av modellen har testats.** På [seriesidan för Wall Display](/sv/hardware/panels/shelly/) finns källor och gemensamma uppgifter om OTA-uppdateringar, åtkomst och säkerhet.
:::

Wall Display X1i, med kodnamnet **Cally** i firmware, har en skärm på 4 tum och 720 × 720, Rockchip RK3326-S (Cortex-A35) och Android 11. Den använder den nyare OTA-grenen **WallDisplayV2** (arm64-v8a) tillsammans med [X2i](/sv/hardware/panels/shelly/wall-display-x2i/), [XL](/sv/hardware/panels/shelly/wall-display-xl/), Maverick och Dayna, och har tillgång till den inbyggda AppStore.

<a id="initial-debugging-access"></a>

## Första åtkomst till felsökning

**ADB via nätverket på TCP-port 5555 utan dator har inte bekräftats på den här modellen.** Det är också obekräftat om USB-felsökning kan aktiveras för första gången och om tillverkarens meny kan låsas upp. [Förfarandet för X2i](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) är bara verifierat på X2i. Gemensam firmware visar inte att det fungerar här. Fråga Shelly hur du gör med just din modell och firmwareversion. Använd [USB-installationsprogrammet](/sv/install/install-over-usb/) först när USB-felsökning och en USB-anslutning för dataöverföring är tillgängliga. Att ett bygge stöder root räcker inte för att aktivera felsökning.

<a id="also-sold-as"></a>

## Säljs även som

Shelly Wall Display X1i, kodnamn Cally i firmware.

|           |                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                                                                                                                                                                                                                                                     |
| Skärm     | **Kvadratisk, 720 × 720**, 4 tum                                                                                                                                                                                                                                                                                                                                                                                      |
| Android   | 11                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ABI       | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                                             |
| Sensorer  | Omgivningsljus och närhet finns dokumenterade. Saknar temperatur- och luftfuktighetssensor. Åtkomst via Androids API är obekräftad.                                                                                                                                                                                                                                                                                   |
| Relä      | Utbytbar bas med 1 utgång som standard. En bas med 2 utgångar finns som tillval.                                                                                                                                                                                                                                                                                                                                      |
| Root      | Rootåtkomst har inte bekräftats på den här modellen. Det moderna OTA-paketet anger ingen typ av bygge. På en [Wall Display X2i](/sv/hardware/panels/shelly/wall-display-x2i/) med fabriksfirmware 2.5.4 kunde utvecklaralternativ och USB-felsökning låsas upp i appen Inställningar. Därefter gick det att ansluta via adb, fortfarande utan rootåtkomst. Det har inte testats om samma sak gäller den här modellen. |
| Lansering | Omkring juli 2026 (uppskattat). Shelly presenterade X1i den 15 juli 2026 ([TechBuzz Ireland om lanseringen, juli 2026](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/)).                                                                                                                                                                     |

Från Panel Assistant 1.0 använder X1i den gemensamma Shelly-profilen. Profilen bygger på vad som uppmättes på [X2i](/sv/hardware/panels/shelly/wall-display-x2i/) med den här firmwaren, nämligen fullständig skärmavstängning utan rootåtkomst och navigering med Tillbaka och Hem, utan Senaste appar. X1i:s egna sensorer kontrolleras på panelen när Panel Assistant startar. Inget X1i-exemplar har verifierats än. Ägarrapporter är välkomna. Läs mer om [vad X2i visar om resten av serien](/sv/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

På [seriesidan för Wall Display](/sv/hardware/panels/shelly/) beskrivs åtkomstmodellen närmare. Där finns också adresserna för OTA-uppdateringar (grenen `WallDisplayV2`) och versionshistoriken för firmware.

<a id="source"></a>

## Källa

[Shellys kunskapsbas om Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
