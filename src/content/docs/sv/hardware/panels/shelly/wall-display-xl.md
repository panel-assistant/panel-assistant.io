---
title: Shelly Wall Display XL
description: Hårdvarufakta om Shelly Wall Display XL, en panel på 10,1 tum med RK3566 och Android 11, med kodnamnet Blake.
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 tum
support: Otestad
root: Rootåtkomst har inte bekräftats på den här modellen
webview_ships_with: 'Google WebView 131.0.6778.105 i den firmwareversion som ägaren rapporterat'
webview_can_reach: 'Obekräftat. Signeraren för den installerade versionen och uppdateringsvägen är fortfarande obekräftade.'
released: '2025-09 (uppskattat)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
---

:::danger[Behåll firmware 2.8.5 eller äldre]
**Uppgradera inte din Shelly Wall Display XL till firmware 2.8.6 eller 2.8.7 förrän kompatibiliteten har verifierats.** I firmware 2.8.6 och 2.8.7 finns inte längre kontrollen som gjorde det möjligt att undanta enskilda modeller från enhetsägarens låsning av startappen. I stället finns en bevakare för `ACTION_PREFERRED_ACTIVITY_CHANGED`. Varje gång Stargates huvudaktivitet körs eller HOME-appen ändras återställer bevakaren ovillkorligen Shellys Stargate som beständig föredragen HOME-app. Firmware 2.8.6 tar också bort **Uninstall all updates**. Se [modellfamiljens firmwarevarning](/sv/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Ägare har lämnat diagnostik och rådata för inmatningshändelser i [supportärendet för XL](https://github.com/panel-assistant/android/issues/165).** Uppgifterna fastställer hårdvarans identifierare och händelsekoderna nedan. Panel Assistants knapphantering, väckning vid närhet och relästyrning behöver fortfarande verifieras på en XL. På [seriesidan för Wall Display](/sv/hardware/panels/shelly/) finns källor och gemensamma uppgifter om OTA-uppdateringar, åtkomst och säkerhet.
:::

Wall Display XL, med kodnamnet **Blake** i firmware, har en skärm på 10,1 tum, Rockchip RK3566 (Cortex-A55) och Android 11. Det är den största och mest kraftfulla modellen i [Shelly Wall Display-serien](/sv/hardware/panels/shelly/). Den använder den nyare OTA-grenen **WallDisplayV2** (arm64-v8a) tillsammans med [X1i](/sv/hardware/panels/shelly/wall-display-x1i/), [X2i](/sv/hardware/panels/shelly/wall-display-x2i/), Maverick och Dayna, och har tillgång till den inbyggda AppStore.

<a id="initial-debugging-access"></a>

## Första åtkomst till felsökning

**ADB via nätverket på TCP-port 5555 utan dator har inte bekräftats på den här modellen.** Det är också obekräftat om USB-felsökning kan aktiveras för första gången och om tillverkarens meny kan låsas upp. [Förfarandet för X2i](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) är bara verifierat på X2i. Gemensam firmware visar inte att det fungerar här. Fråga Shelly hur du gör med just din modell och firmwareversion. Använd [USB-installationsprogrammet](/sv/install/install-over-usb/) först när USB-felsökning och en USB-anslutning för dataöverföring är tillgängliga. Att ett bygge stöder root räcker inte för att aktivera felsökning.

<a id="also-sold-as"></a>

## Säljs även som

Shelly Wall Display XL, kodnamn Blake i firmware.

|           |                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Rockchip **RK3566**, Cortex-A55                                                                                                                                                                                                                                                                                                                                                                                       |
| Skärm     | 10,1 tum                                                                                                                                                                                                                                                                                                                                                                                                              |
| Android   | 11                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ABI       | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                                             |
| Sensorer  | Ägarens diagnostik listar Android-sensorer för ljus och närhet med väckning. Rörelsehändelser via `gpio_keys` behöver verifieras genom ett fysiskt test av nära och långt borta.                                                                                                                                                                                                                                      |
| Relä      | 1 utgång                                                                                                                                                                                                                                                                                                                                                                                                              |
| Root      | Rootåtkomst har inte bekräftats på den här modellen. Det moderna OTA-paketet anger ingen typ av bygge. På en [Wall Display X2i](/sv/hardware/panels/shelly/wall-display-x2i/) med fabriksfirmware 2.5.4 kunde utvecklaralternativ och USB-felsökning låsas upp i appen Inställningar. Därefter gick det att ansluta via adb, fortfarande utan rootåtkomst. Det har inte testats om samma sak gäller den här modellen. |
| Lansering | Omkring september 2025 (uppskattat). Shelly lanserade XL i Europa omkring den 10 september 2025 ([Notebookcheck om lanseringen, september 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html)).                                                                                                                                                                    |

:::caution
XL:s inbyggda webbläsare för Home Assistant hade problem med visning och layout i Home Assistants frontend 2025.12 och en förhandsversion av 2026.1. Se [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) och `#28746`, samt [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665) för Core-kompatibilitet. En app som använde systemets WebView visade innehållet korrekt på samma exemplar, vilket visar att problemet gällde den inbyggda webbläsarens WebView och inte hårdvaran.
:::

<a id="owner-reported-hardware"></a>

## Hårdvaruuppgifter från ägare

[Diagnostik och inmatningsdata från ägare](https://github.com/panel-assistant/android/issues/165) identifierar XL som **Shelly Blake**, med skärm på 1280 × 800, Android 11 och Google WebView 131.0.6778.105 i den rapporterade firmwaren. Inmatningsenheterna matchas efter namn. Deras `event`-nummer kan ändras mellan omstarter eller modeller.

| Inmatningsenhet | Rapporterade händelser | Vad som är känt                                                                                                                                 |
| --------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `adc-keys`      | `KEY_F1`–`KEY_F4`      | Fyra knappar på framsidan, i ordning uppifrån och ned                                                                                           |
| `rk805 pwrkey`  | `KEY_F10`              | Knapp för att slå på och av skärmen                                                                                                             |
| `gpio_keys`     | `KEY_F5`, `KEY_F6`     | Rörelsehändelser. Inspelningarna tyder på att F5 betyder nära och F6 långt bort. Det behöver verifieras i ett fysiskt test där avståndet anges. |

**Stöd för XL:s knappar och närhetssensor finns från panelapp 1.0.1.** Appen matchar inmatningsenheternas namn ovan och kan ta emot händelser som vanlig app via Androids tillgänglighetstjänst när den är aktiverad. F5/F6 hanteras separat som närhetshändelser och används inte som knapptryckningar på kontrollpanelen.

Råa Linux-inmatningshändelser visar inte att Android skickar samma knapphändelser till Panel Assistants tillgänglighetstjänst. Det behövs en inspelning på själva XL-panelen via vägen utan root innan knappåtgärder eller väckning vid närhet kan bekräftas. [X2i](/sv/hardware/panels/shelly/wall-display-x2i/) saknar fysiska knappar och kan därför inte användas för att verifiera XL:s reglage.

Androids sensortjänst listar vanliga sensorer för ljus och närhet med väckning, utan krav på särskilda behörigheter. Ägarens inspelning visar aktiva ljusmätningar. Kalibrerade närhetsvärden och väckningsbeteendet har inte fastställts. Råsensorfilen `/sys/class/st_psensor/psensor_value` från X2i saknades på den här XL-panelen.

Diagnostikexporten listar också `/sys/class/strelay/relay1`. I Panel Assistant 1.1 erbjuder XL:s profil styrning av det enda reläet via filen med omvänd polaritet. Reläet slås på när appen skriver `0`. Reläet visas bara när panelappen kan läsa och skriva filen utan root. Reläplintarna fungerar inte när panelen får ström via USB. Det är ännu inte bekräftat på ett XL-exemplar att filen styr reläet. Den fungerande relästyrningen utan förhöjd behörighet som uppmättes på X2i gäller den hårdvaran och firmwaren.

Ägaren löste den ursprungliga rapporten om hög CPU-belastning. Kontrollpanelen visade fyra kameror. Med en tom kontrollpanel återgick processorns sammanlagda lediga kapacitet till cirka **360 % av 400 %** över de fyra kärnorna. Rapporten visar inget CPU-fel i Panel Assistant.

De nyare standardinställningarna för Shelly bygger på [vad som uppmättes med X2i:s firmware](/sv/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line), däribland fullständig skärmavstängning utan rootåtkomst och navigering med Tillbaka och Hem, utan Senaste appar. XL:s egna reglage behöver fortfarande verifieras på ett fysiskt exemplar. Panel Assistant har inte visats kunna starta om den här modellen utan rootåtkomst eller ett hjälpprogram med förhöjd behörighet.

På [seriesidan för Wall Display](/sv/hardware/panels/shelly/) beskrivs åtkomstmodellen närmare. Där finns också adresserna för OTA-uppdateringar (grenen `WallDisplayV2`) och versionshistoriken för firmware.

<a id="source"></a>

## Källa

[Shellys kunskapsbas om Wall Display XL](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl).
