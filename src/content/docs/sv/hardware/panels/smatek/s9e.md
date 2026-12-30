---
title: Smatek S9E
description: Anslut en Smatek S9E, en 10,1-tums panel med Rockchip RK3566 för infällning i vägg med två nätspänningsreläer, fyra belysta knappar, Zigbee, Ethernet och RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 tum, 1920 × 1200
support: Testad av användare
root: Reläer, knapplysdioder, närhet (su från appen rapporteras fungera)
webview_ships_with: 'Chromium 83 i fast programvara från 2024-07; 131 i versionen från 2025-12'
webview_can_reach: 'Inte fastställt — root och userdebug verifierar inte i sig ett byte'
released: 'tidigast 2021 (uppskattat, RK3566 SoC)'
sold_as_note: 'Zigbee-version (Tuya) med två nätspänningsreläer, AC 100–240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-version utan Zigbee-gateway: RS485, fyra knappar, AC 100–240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Som S9E-NZ, men drivs via Ethernet (PoE) eller DC 9–24 V i stället för nätspänning'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Kom igång med felsökning

1. Anslut panelen till Wi-Fi eller Ethernet.
2. Läs av panelens IP-adress i Android-inställningarna.
3. Välj **Lägg till en panel i ditt nätverk** i [Panel Assistant](/sv/install/installing-ha-paneld/#over-the-network) och ange adressen utan portnummer.

Både version 1.0.2 och 1.1.0 av den fasta programvaran startar automatiskt nätverks-ADB på TCP-port 5555 vid varje uppstart. Panel Assistant provar den porten automatiskt.

Prova USB om nätverksanslutningen misslyckas. USB har inte bekräftats fungera på en fysisk S9E och USB-portens placering är inte dokumenterad.

1. Öppna **Inställningar → Om surfplattan** och tryck på **Versionsnummer** sju gånger.
2. Aktivera **System → Utvecklaralternativ → USB-felsökning**.
3. Koppla bort nätspänningen innan du ansluter en dator. Det är inte dokumenterat om panelen kan drivas enbart via USB.
4. Anslut en kabel som kan överföra data och följ anvisningarna i [USB-installationsprogrammet](/sv/install/install-over-usb/).

Om panelen slutar svara, se [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Vad som fungerar i Home Assistant

En ägare har slagit på och av reläerna och knapparnas lysdioder från Home Assistant med fast programvara 1.1.0. En ägare rapporterar också att ljussensorn och den obearbetade närhetssignalen fungerar.

Appens S9E-profil är experimentell. Stödet är inte bekräftat för alla S9E-enheter eller versioner av den fasta programvaran.

Reläerna kopplar till och från **laster som drivs med nätspänning**. Testa dem på din egen S9E innan du förlitar dig på dem. De har inte verifierats på en fysisk panel med version 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Funktion                         | I Home Assistant                                                                               |
| -------------------------------- | ---------------------------------------------------------------------------------------------- |
| Reläer                           | `switch.<panel>_relay_1` och `_relay_2`                                                        |
| Knappar F1 till F4               | `event.<panel>_button`: `KEYCODE_F1` till `KEYCODE_F4`, var och en med en `_RELEASED`-händelse |
| Knapplysdioder                   | `light.<panel>_button_led_1` till `_button_led_4`, på eller av                                 |
| Närhet                           | `binary_sensor.<panel>_proximity` och `sensor.<panel>_proximity_level`                         |
| Ljus                             | `sensor.<panel>_illuminance`                                                                   |
| Rumstemperatur och luftfuktighet | `sensor.<panel>_room_temperature` och `_room_humidity`, avlästa av root-hjälpprogrammet        |
| Släckt skärm                     | Bakgrundsbelysningen släcks medan Android fortsätter att köras                                 |

- Alla funktioner här utom ljussensorn använder root-åtkomst.
- Knapparna kräver panelappen 1.0.0 eller senare.
- För närhet måste du först slutföra den [guidade inställningen](/sv/manage/adaptive-proximity/#guided-setup).
- Appen ger inte åtkomst till RGB-statuslysdioden, vibrationsmotorn eller aktivitetslysdioderna för Ethernet.

<a id="hardware"></a>

## Hårdvara

|                 |                                                                                                                         |
| --------------- | ----------------------------------------------------------------------------------------------------------------------- |
| SoC             | Rockchip **RK3566** (fyra Cortex-A55-kärnor)                                                                            |
| RAM och lagring | **2 GB** RAM, **16 GB** eMMC                                                                                            |
| Skärm           | **10,1 tum**, **1920×1200**, stöd för multipek                                                                          |
| Android         | 11                                                                                                                      |
| Anslutningar    | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485**                                                              |
| Sensorer        | Närhets**radar**, omgivnings**ljus**, **temperatur och luftfuktighet**                                                  |
| Ljud            | **Fyra mikrofoner** och två **högtalare** på 2 W vardera. Inget rösttest är dokumenterat                                |
| Root            | En ägare rapporterar att `su` fungerar från appen med fast programvara 1.1.0. Det är inte verifierat på andra versioner |

Specifikationerna kommer från Smateks produktannons.

<a id="dashboard-looks-broken"></a>

## Instrumentpanelen visas fel

Kontrollera WebView, som visar instrumentpanelen. Version 1.0.2 av den fasta programvaran levereras med Chromium 83 och 1.1.0 med Chromium 131. Inget WebView-byte har verifierats på denna modell. Se [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Säljs även som

Smatek S9, S9E-NZ (utan Zigbee-gateway), S9PE och S9PE-NZ (PoE). Android rapporterar `Build.MODEL` som `S9` och `Build.DEVICE` som `rk3566_r`.

<a id="firmware-versions"></a>

## Versioner av fast programvara

Inga versionsanteckningar från tillverkaren hittades för de här två versionerna. Kör `adb shell getprop ro.product.version` för att se vilken version du har.

| Avbildning                         | `ro.product.version` | Bygge                        | Reläklass             |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Båda avbildningarna innehåller samma relädrivrutin och en funktion som återställer reläernas tillstånd vid uppstart. Varken drivrutinen eller återställningen har testats på en fysisk panel med version 1.0.2. Appen söker efter båda reläklassnamnen.

Smateks ursprungliga nedladdningslänkar fungerar inte längre. Kontakta Smateks support eller [ägaren som delade avbildningarna](https://github.com/panel-assistant/android/issues/3) för att få en kopia.

:::caution
Version 1.1.0 av den fasta programvaran kan radera panelens innehåll. Den raderar `/data` om det lediga utrymmet där sjunker under 100 MB och uppstarten inte slutförs inom 180 sekunder.
:::

Version 1.0.2 aktiverar återställningsläget efter fem avbrutna uppstarter. I 1.1.0 har den funktionen tagits bort. Ingen av versionerna har någon dokumenterad kombination av ström- och volymknappar för återställning. Läs [Säkerhetskopiering och återställning av fast programvara](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes) innan du arbetar med partitionerna.

<a id="sources"></a>

## Källor

- [Smatek S9E-rapporten på GitHub](https://github.com/panel-assistant/android/issues/3): de två avbildningarna av den fasta programvaran.
- [Fungerande reläer och knapplysdioder med fast programvara 1.1.0](https://github.com/panel-assistant/android/issues/93) och [närhet via GPIO 18](https://github.com/panel-assistant/android/issues/5): ägarrapporter.
- [seaky/nspanel_pro_tools_apk ärende 98, ”Lägg till stöd för Smatek S9E”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): styrvägar.
- [Home Assistant-forumet: ”Smatek S9E-pekskärmspanel”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Smatek S9E:s produktsida](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ med nätspänning](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ med PoE](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E:s specifikationsblad (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
