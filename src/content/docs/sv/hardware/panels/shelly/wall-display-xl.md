---
title: Shelly Wall Display XL
description: Hårdvarufakta om Shelly Wall Display XL, en panel på 10,1 tum med RK3566 och Android 11, med kodnamnet Blake.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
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
**Vänta med att uppgradera till firmware 2.8.6 eller senare.** Versionerna 2.8.6 och 2.8.7 ersätter din valda startskärm med Shellys. Det händer varje gång Shellys app körs eller startappen ändras.

Du kan inte ångra uppgraderingen via Shellys inställningsmeny eftersom **Avinstallera alla uppdateringar** har tagits bort. Se [firmwarevarningen](/sv/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installera Panel Assistant

<a id="initial-debugging-access"></a>

### Kom igång med felsökning

Installationen kräver USB-felsökning, och det finns ännu inget bekräftat sätt att aktivera den på XL. ADB via nätverket på TCP-port 5555 utan dator har inte heller bekräftats.

1. Fråga Shelly hur du aktiverar USB-felsökning för din modell och firmwareversion. [Förfarandet för X2i](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), en mindre Shelly-panel, är bara verifierat på den modellen.
2. När USB-felsökning fungerar via en USB-anslutning för dataöverföring använder du [USB-installationsprogrammet](/sv/install/install-over-usb/).

<a id="what-to-expect"></a>

## Vad du kan förvänta dig

Ingen har ännu bekräftat att knappåtgärder, väckning vid närhet eller relästyrning fungerar på en XL.

- **Knappar och väckning vid närhet:** stöd finns i panelappen från version 1.0.1. Det kräver [tillgänglighetstjänsten](/sv/install/installing-ha-paneld/#on-the-panel), som appen aktiverar när den startar.
- **Relä (den inbyggda strömbrytaren):** kräver panelappen 1.1. Appen erbjuder bara relästyrning när den kan läsa och skriva till reläfilen utan rootåtkomst. Reläet fungerar inte när panelen får ström via USB.
- **Skärm:** [resultaten från X2i](/sv/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) visar att skärmen kan stängas av helt utan rootåtkomst och att knapparna Tillbaka och Hem finns, men inte Senaste appar. Det har inte kontrollerats på en XL.
- **Omstart:** det är inte bekräftat att Panel Assistant kan starta om panelen utan rootåtkomst eller ett hjälpprogram med förhöjd behörighet.
- **Shellys inbyggda webbläsare för Home Assistant:** den hade [visningsproblem](https://github.com/home-assistant/frontend/issues/28755) med Home Assistants frontend 2025.12 och en förhandsversion av 2026.1. En app som använde systemets WebView visade innehållet korrekt.

<a id="specifications"></a>

## Specifikationer

[Shellys kunskapsbas](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|              |                                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC          | Rockchip **RK3566**, Cortex-A55                                                                                                                  |
| Skärm        | 10,1 tum, 1280×800                                                                                                                               |
| Android      | 11                                                                                                                                               |
| ABI          | arm64-v8a                                                                                                                                        |
| WebView      | Google WebView 131.0.6778.105 i den rapporterade firmwareversionen                                                                               |
| Firmwaregren | **WallDisplayV2**, med inbyggd AppStore                                                                                                          |
| Ljud         | **Fyra mikrofoner** och två **högtalare** på 2 W vardera enligt dokumentationen. Inget rösttest har dokumenterats                                |
| Sensorer     | Ljussensor och närhetssensor för väckning                                                                                                        |
| Relä         | 1 utgång                                                                                                                                         |
| Rootåtkomst  | Inte bekräftad                                                                                                                                   |
| Lansering    | [Europalansering omkring den 10 september 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Hårdvaruuppgifter från ägare

Uppgifterna kommer från [diagnostik och inspelade inmatningshändelser från ägare](https://github.com/panel-assistant/android/issues/165). Panelen identifierar sig som **Shelly Blake**.

| Inmatningsenhet | Rapporterade händelser | Vad som är känt                                          |
| --------------- | ---------------------- | -------------------------------------------------------- |
| `adc-keys`      | `KEY_F1`–`KEY_F4`      | Fyra knappar på framsidan, i ordning uppifrån och ned    |
| `rk805 pwrkey`  | `KEY_F10`              | Knapp för att slå på och av skärmen                      |
| `gpio_keys`     | `KEY_F5`, `KEY_F6`     | Rörelsehändelser. F5 antas betyda nära och F6 långt bort |

- **Ljussensor:** ger mätvärden utan särskild behörighet.
- **Närhetssensor:** finns med i listan och kräver ingen behörighet. Kalibrerade mätvärden och väckningsbeteendet har inte fastställts.
- **Fil med rådata från närhetssensorn:** `/sys/class/st_psensor/psensor_value` saknades.
- **Reläfil:** `/sys/class/strelay/relay1`, med inverterad logik (`0` slår på reläet).
