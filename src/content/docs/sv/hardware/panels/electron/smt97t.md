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
---

:::note
Den här sidan och panelappens profil `zx-smt97` bygger på [en ägares hårdvarurapport](https://github.com/panel-assistant/ha-integration/issues/37). Profilen ingår från panelappens version 1.0.5. Relästödet bygger på ägarens beskrivning av tillverkarens relägränssnitt och har ännu inte bekräftats på en enhet som kör Panel Assistant.
:::

SMT97T är en väggpanel på 9,7 tum med Android 13 från **Electron** (ELC). Den rapporterar exakt samma modell- och enhetsnamn, `rk3566_t`, som [SMT156](/sv/hardware/panels/electron/smt156/). Panelappen skiljer dem därför åt med firmwarens byggsträng, `ro.build.display.id`, som börjar med `ZX-SMT97`.

<a id="initial-debugging-access"></a>

## Felsökningsåtkomst första gången

**Nätverks-ADB på TCP-port 5555 utan dator har inte fastställts.** Ägarrapporten visar inte hur felsökning aktiveras första gången på en ny panel.

**Det är inte heller fastställt hur USB-felsökning aktiveras första gången.** Be leverantören om felsökningsinstruktioner för just din firmware och en bekräftelse på att det finns en USB-port för data. Om panelen har USB-felsökning använder du [USB-installationsprogrammet](/sv/install/install-over-usb/).

En fungerande ADB-anslutning krävs för att kontrollera rootåtkomst. Rootåtkomst och åtkomst till felsökning första gången är två olika frågor.

<a id="what-the-owner-reported"></a>

## Uppgifter från ägaren

|                         |                                                                                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Profilens identifiering | Modell och enhet `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                            |
| SoC                     | Rockchip rk3566                                                                                                                             |
| Android                 | 13 (API 33), `userdebug`-version, SELinux i tillåtande läge                                                                                 |
| Kontrollpanel           | Fungerar i stående läge, även med ett kort som visar kamerans liveström                                                                     |
| Ljusstyrka och viloläge | Fungerar från Home Assistant. Den fysiska strömknappen rapporteras ännu inte till Home Assistant                                            |
| RGB-lysdiod             | Fungerar, även med färg och effekter                                                                                                        |
| Ljussensor              | Rapporterar bara värden i grova steg                                                                                                        |
| Närhet                  | Inga mätvärden. Panelen vaknar inte av en handrörelse                                                                                       |
| Högtalare och mikrofon  | Fungerar, inklusive väckningsordet som känns igen på enheten                                                                                |
| Reläer                  | **Två**, GPIO 4 och 5 på tillverkarens enhet `/dev/gpio_control`, som kan användas av en vanlig app. Panelappen styr dem från version 1.0.5 |

<a id="relays"></a>

## Reläer

Reläerna exponeras inte som en sysfs-klass, till skillnad från dem på [NSPanel Pro Gen2](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/). Tillverkarens reläapp växlar reläerna med ett ioctl-anrop till `/dev/gpio_control` och skickar GPIO-numret som argument. Relä 1 använder GPIO 4 och relä 2 använder GPIO 5. Alla användare har läs- och skrivåtkomst till enhetsnoden, så panelappen styr den med egen nativ kod, utan root eller hjälpprogram. Reläerna visas bara i Home Assistant när enhetsnoden finns, och SMT97-profilen kan inte väljas på annan hårdvara.

Om du har en SMT97T får du gärna skicka en [felrapport eller supportrapport](https://github.com/panel-assistant/android/issues/new/choose). Det är särskilt värdefullt att få bekräftat att båda reläerna kan växlas och rapporterar sitt tillstånd.
