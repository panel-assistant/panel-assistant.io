---
title: SMT97T
description: Hårdvarufakta om Electron SMT97T, en väggpanel på 9,7 tum med Rockchip rk3566, två reläer och en RGB-lysdiod som appen styr direkt. Panelen identifieras av byggsträngen ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 tum
support: Endast ägarrapport
root: Inte fastställt
webview_ships_with: 'Inte fastställt'
webview_can_reach: 'Inte fastställt'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Fråga leverantören hur du aktiverar USB-felsökning för just din firmware. Be leverantören bekräfta att panelen har en USB-port för data. En laddningsport kan sakna stöd för dataöverföring.

Om USB-felsökning är tillgänglig använder du [USB-installationsprogrammet](/sv/install/install-over-usb/) med en dator och en USB-datakabel.

Den här panelen kräver version 1.0.5 eller senare av panelappen, som då fick stöd för profilen `zx-smt97`.

Uppgifterna om panelen på 9,7 tum från **Electron** (ELC) kommer från [en ägares hårdvarurapport](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Åtkomst till felsökning första gången

- **Nätverks-ADB på TCP-port 5555 utan dator:** Inte fastställt. Ingen metod är känd ännu.
- **Aktivering av USB-felsökning första gången:** Inte fastställt. Fråga leverantören.
- **Root:** Inte fastställt. En fungerande ADB-anslutning krävs för att kontrollera rootåtkomst.

<a id="what-the-owner-reported"></a>

## Uppgifter från ägaren

|                         |                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------- |
| Profilens fingeravtryck | Modell och enhet `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106` |
| SoC                     | Rockchip rk3566                                                                  |
| Android                 | 13 (API 33), `userdebug`-version, SELinux i tillåtande läge                      |
| Kontrollpanel           | Fungerar i stående läge, även med ett kort som visar kamerans liveström          |
| Ljusstyrka och viloläge | Fungerar från Home Assistant. Strömknappen rapporteras ännu inte dit             |
| RGB-lysdiod             | Fungerar, även med färg och effekter                                             |
| Ljussensor              | Rapporterar bara värden i grova steg                                             |
| Närhet                  | Inga mätvärden. Panelen vaknar inte av en handrörelse                            |
| Högtalare och mikrofon  | Fungerar, inklusive väckningsordet som känns igen på enheten                     |
| Reläer                  | **Två**, GPIO 4 (relä 1) och GPIO 5 (relä 2) på `/dev/gpio_control`              |

[SMT156](/sv/hardware/panels/electron/smt156/) rapporterar samma modell- och enhetsnamn. På SMT97T börjar firmwarens namn (`ro.build.display.id`) med `ZX-SMT97`.

<a id="relays"></a>

## Reläer

Från version 1.0.5 kan panelappen växla båda reläerna utan root eller hjälpprogram. Ingen har ännu bekräftat detta på en SMT97T som kör Panel Assistant. Reläerna visas bara i Home Assistant när tillverkarens relägränssnitt `/dev/gpio_control` finns.

[Berätta gärna för oss](https://github.com/panel-assistant/android/issues/new/choose) om båda reläerna växlar och rapporterar sitt tillstånd.
