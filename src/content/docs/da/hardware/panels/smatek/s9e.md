---
title: Smatek S9E
description: Tilslut et Smatek S9E, et 10,1-tommers panel med Rockchip RK3566 til indbygning i væggen med to netspændingsrelæer, fire belyste knapper, Zigbee, Ethernet og RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 tommer, 1920 × 1200
support: Testet af fællesskabet
root: Relæer, knap-LED'er, nærhed (en ejer rapporterer, at su virker fra appen)
webview_ships_with: 'Chromium 83 i firmware fra 2024-07; 131 i firmware fra 2025-12'
webview_can_reach: 'Ikke fastslået — root og userdebug alene bekræfter ikke, at en erstatning virker'
released: 'tidligst 2021 (anslået, RK3566 SoC)'
sold_as_note: 'Zigbee-version (Tuya) med to netspændingsrelæer, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-version uden Zigbee-gateway: RS485, fire knapper, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Som S9E-NZ, men strømforsynet via Ethernet (PoE) eller DC 9-24 V i stedet for netspænding'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

1. Slut panelet til Wi-Fi eller Ethernet.
2. Find panelets IP-adresse i Androids indstillinger.
3. Vælg **Tilføj et panel på dit netværk** i [Panel Assistant](/da/install/installing-ha-paneld/#over-the-network), og angiv adressen uden portnummer.

Firmware 1.0.2 og 1.1.0 starter begge automatisk netværks-ADB på TCP-port 5555 ved hver opstart. Panel Assistant prøver selv den port.

Hvis forbindelsen via netværket mislykkes, kan du prøve USB. USB-forbindelsen er ikke bekræftet på en fysisk S9E, og USB-portens placering er ikke dokumenteret.

1. Åbn **Indstillinger → Om tablet**, og tryk syv gange på **Buildnummer**.
2. Aktivér **System → Udviklerindstillinger → USB-fejlfinding**.
3. Afbryd netspændingen, før du tilslutter en computer. Det er ikke dokumenteret, om USB alene kan forsyne panelet med strøm.
4. Tilslut et kabel, der understøtter dataoverførsel, og følg vejledningen i [USB-installationsprogrammet](/da/install/install-over-usb/).

Hvis panelet holder op med at reagere, så se [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Hvad virker i Home Assistant?

En ejer har tændt og slukket relæerne og knap-LED'erne fra Home Assistant på firmware 1.1.0. En ejer rapporterer også, at lyssensoren og det rå nærhedssignal virker.

Appens S9E-profil er eksperimentel, og understøttelsen er ikke bekræftet for alle S9E-enheder eller firmwareversioner.

Relæerne tænder og slukker for **belastninger med netspænding**. Afprøv dem på din egen S9E, før du stoler på dem. De er ikke verificeret på et fysisk panel med 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Funktion                       | I Home Assistant                                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| Relæer                         | `switch.<panel>_relay_1` og `_relay_2`                                                  |
| Knapper F1 til F4              | `event.<panel>_button`: `KEYCODE_F1` til `KEYCODE_F4`, hver med en `_RELEASED`-hændelse |
| Knap-LED'er                    | `light.<panel>_button_led_1` til `_button_led_4`, tændt eller slukket                   |
| Nærhed                         | `binary_sensor.<panel>_proximity` og `sensor.<panel>_proximity_level`                   |
| Lys                            | `sensor.<panel>_illuminance`                                                            |
| Rumtemperatur og luftfugtighed | `sensor.<panel>_room_temperature` og `_room_humidity`, aflæst af roothjælperen          |
| Slukket skærm                  | Bagbelysningen er slukket, mens Android fortsat kører                                   |

- Alt her undtagen lyssensoren bruger rootadgang.
- Knapperne kræver panelapp 1.0.0 eller nyere.
- Nærhed kræver, at du først gennemfører den [guidede opsætning](/da/manage/adaptive-proximity/#guided-setup).
- Appen giver ikke adgang til RGB-status-LED'en, vibrationsmotoren eller LED'erne for Ethernet-aktivitet.

## Hardware

|              |                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------- |
| SoC          | Rockchip **RK3566** (fire Cortex-A55-kerner)                                                        |
| RAM og lager | **2 GB** RAM, **16 GB** eMMC                                                                        |
| Skærm        | **10,1 tommer**, **1920×1200** multitouch                                                           |
| Android      | 11                                                                                                  |
| Forbindelser | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485**                                          |
| Sensorer     | Nærheds**radar**, omgivelses**lys**, **temperatur og luftfugtighed**                                |
| Lyd          | **Fire mikrofoner** og to **højttalere** på 2 W hver. Ingen stemmetest er dokumenteret              |
| Root         | En ejer rapporterer, at `su` virker fra appen på firmware 1.1.0. Ikke verificeret på anden firmware |

Specifikationerne kommer fra Smateks salgsopslag.

<a id="dashboard-looks-broken"></a>

## Dashboardet vises forkert

Kontrollér WebView, som viser dashboardet. Firmware 1.0.2 leveres med Chromium 83 og 1.1.0 med Chromium 131. Ingen WebView-erstatning er verificeret på denne model. Se [Opdatering af systemets WebView](/da/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Sælges også som

Smatek S9, S9E-NZ (uden Zigbee-gateway), S9PE og S9PE-NZ (PoE). Android angiver `S9` som `Build.MODEL` og `rk3566_r` som `Build.DEVICE`.

<a id="firmware-versions"></a>

## Firmwareversioner

Der blev ikke fundet udgivelsesnoter fra producenten til disse to firmwareversioner. Kør `adb shell getprop ro.product.version` for at se din version.

| Firmwarebillede                    | `ro.product.version` | Build                        | Relæklasse            |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Begge firmwarebilleder indeholder samme relædriver og en funktion til at gendanne relæernes tilstand ved opstart. Ingen af delene er testet på et fysisk panel med 1.0.2. Appen søger efter begge relæklassenavne.

De oprindelige downloadlinks fra Smatek virker ikke længere. Kontakt Smateks support eller [ejeren, der delte firmwarebillederne](https://github.com/panel-assistant/android/issues/3), for at få en kopi.

:::caution
Firmware 1.1.0 kan slette panelets data. Den sletter indholdet af `/data`, hvis den ledige plads dér falder til under 100 MB, og opstarten ikke er færdig inden for 180 sekunder.
:::

Firmware 1.0.2 udløser gendannelse efter fem afbrudte opstarter. I 1.1.0 er denne funktion fjernet. Ingen af versionerne har en dokumenteret kombination af strøm- og lydstyrkeknapper til gendannelse. Læs [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes), før du arbejder med partitionerne.

<a id="sources"></a>

## Kilder

- [Smatek S9E-rapporten på GitHub](https://github.com/panel-assistant/android/issues/3): de to firmwarebilleder.
- [Relæer og knap-LED'er virker på firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) og [nærhed via GPIO 18](https://github.com/panel-assistant/android/issues/5): ejerrapporter.
- [seaky/nspanel_pro_tools_apk, sag 98, "Tilføj understøttelse af Smatek S9E"](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): stier til styring.
- [Home Assistant-fællesskabet: "Smatek S9E-berøringspanel"](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Smatek S9E-produktside](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ-netspændingsvariant](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ-PoE-variant](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E-specifikationsblad (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
