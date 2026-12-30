---
title: Smatek S9E
description: Koble til Smatek S9E, et 10,1-tommers Rockchip RK3566-panel for innfelling med to nettreleer, fire belyste knapper, Zigbee, Ethernet og RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 tommer, 1920 × 1200
support: Testet av fellesskapet
root: Releer, knappelys, nærhet (su fra appen er rapportert å virke)
webview_ships_with: 'Chromium 83 på fastvare fra 2024-07; 131 på fastvare fra 2025-12'
webview_can_reach: 'Ikke fastslått — root og userdebug alene bekrefter ikke at en erstatning fungerer'
released: 'tidligst 2021 (anslått, RK3566 SoC)'
sold_as_note: 'Zigbee (Tuya)-versjon med to nettreleer, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-versjon uten Zigbee-gateway: RS485, fire knapper, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Som S9E-NZ, med strøm over Ethernet (PoE) eller DC 9-24 V i stedet for nettspenning'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Første tilgang til feilsøking

1. Koble panelet til Wi-Fi eller Ethernet.
2. Finn IP-adressen i Android-innstillingene.
3. I [Panel Assistant](/nb/install/installing-ha-paneld/#over-the-network) velger du **Legg til et panel på nettverket ditt** og skriver inn adressen uten portnummer.

Både fastvare 1.0.2 og 1.1.0 starter nettverks-ADB på TCP-port 5555 automatisk ved hver oppstart. Panel Assistant prøver denne porten automatisk.

Hvis tilkoblingen over nettverket mislykkes, kan du prøve USB. Det er ikke bekreftet at dette fungerer på en fysisk S9E, og det er ikke dokumentert hvor USB-porten sitter.

1. Åpne **Innstillinger → Om nettbrettet** og trykk på **Delversjonsnummer** sju ganger.
2. Slå på **System → Utvikleralternativer → USB-feilsøking**.
3. Koble fra nettstrømmen før du kobler til en datamaskin. Det er ikke dokumentert om USB alene gir panelet nok strøm.
4. Koble til en kabel som støtter dataoverføring, og følg instruksjonene i [USB-installasjonsprogrammet](/nb/install/install-over-usb/).

Hvis panelet slutter å svare, se [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Hva fungerer i Home Assistant?

En eier har slått releer og knappelys av og på fra Home Assistant på fastvare 1.1.0. En eier rapporterer også at lyssensoren og råsignalet fra nærhetssensoren fungerer.

Appens S9E-profil er eksperimentell, og støtte er ikke bekreftet for alle S9E-enheter eller fastvareversjoner.

Releene slår **laster med nettspenning** av og på. Test dem på din egen S9E før du stoler på dem. De er ikke verifisert på et fysisk panel med 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Funksjon                       | I Home Assistant                                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| Releer                         | `switch.<panel>_relay_1` og `_relay_2`                                                  |
| Knapper F1 til F4              | `event.<panel>_button`: `KEYCODE_F1` til `KEYCODE_F4`, hver med en `_RELEASED`-hendelse |
| Knappelys                      | `light.<panel>_button_led_1` til `_button_led_4`, på eller av                           |
| Nærhet                         | `binary_sensor.<panel>_proximity` og `sensor.<panel>_proximity_level`                   |
| Lys                            | `sensor.<panel>_illuminance`                                                            |
| Romtemperatur og luftfuktighet | `sensor.<panel>_room_temperature` og `_room_humidity`, lest av root-hjelperen           |
| Skjerm av                      | Baklyset slås av, Android forblir på                                                    |

- Alt her unntatt lyssensoren bruker root-tilgang.
- Knappene krever panelapp 1.0.0 eller nyere.
- For å bruke nærhetssensoren må du først fullføre [det veiledede oppsettet](/nb/manage/adaptive-proximity/#guided-setup).
- Appen gir ikke tilgang til RGB-statuslyset, vibrasjonsmotoren eller aktivitetslysene for Ethernet.

<a id="hardware"></a>

## Maskinvare

|                |                                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566** (fire Cortex-A55-kjerner)                                                               |
| RAM og lagring | **2 GB** RAM, **16 GB** eMMC                                                                                |
| Skjerm         | **10,1 tommer**, **1920×1200**, flerberøring                                                                |
| Android        | 11                                                                                                          |
| Tilkobling     | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485**                                                  |
| Sensorer       | Nærhets**radar**, omgivelses**lys**, **temperatur og luftfuktighet**                                        |
| Lyd            | **Fire mikrofoner** og to **høyttalere** på 2 W hver. Ingen stemmetest er dokumentert                       |
| Root           | En eier rapporterer at `su` fungerer fra appen på fastvare 1.1.0. Dette er ikke bekreftet på annen fastvare |

Spesifikasjonene kommer fra Smateks salgsoppføring.

<a id="dashboard-looks-broken"></a>

## Dashbordet vises feil

Sjekk WebView, som viser dashbordet. Fastvare 1.0.2 leveres med Chromium 83 og 1.1.0 med Chromium 131. Ingen WebView-erstatning er bekreftet på denne modellen. Se [Oppdatere systemets WebView](/nb/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Selges også som

Smatek S9, S9E-NZ (uten Zigbee-gateway), S9PE og S9PE-NZ (PoE). Android rapporterer `Build.MODEL` `S9` og `Build.DEVICE` `rk3566_r`.

<a id="firmware-versions"></a>

## Fastvareversjoner

Det er ikke funnet utgivelsesmerknader fra produsenten for disse to fastvareversjonene. Kjør `adb shell getprop ro.product.version` for å se hvilken versjon du har.

| Bilde                              | `ro.product.version` | Bygg                         | Reléklasse            |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Begge fastvarebildene har samme relédriver og en funksjon som gjenoppretter releenes tilstand når strømmen slås på. Ingen av delene er testet på et fysisk panel med 1.0.2. Appen ser etter begge reléklassenavnene.

De opprinnelige nedlastingslenkene fra Smatek fungerer ikke lenger. Kontakt Smatek-støtte eller [eieren som delte fastvarebildene](https://github.com/panel-assistant/android/issues/3) for å få en kopi.

:::caution
Fastvare 1.1.0 kan slette innholdet på panelet. Den sletter alt på `/data` hvis ledig plass der faller under 100 MB og oppstarten ikke fullføres innen 180 sekunder.
:::

Fastvare 1.0.2 utløser gjenoppretting etter fem avbrutte oppstarter. Denne funksjonen er fjernet i 1.1.0. Ingen av versjonene har en dokumentert kombinasjon av strøm- og volumknapper for gjenoppretting. Les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes) før du arbeider med partisjoner.

<a id="sources"></a>

## Kilder

- [Smatek S9E-rapporten på GitHub](https://github.com/panel-assistant/android/issues/3): de to fastvarebildene.
- [Releer og knappelys fungerer på fastvare 1.1.0](https://github.com/panel-assistant/android/issues/93) og [nærhetsregistrering via GPIO 18](https://github.com/panel-assistant/android/issues/5): eierrapporter.
- [seaky/nspanel_pro_tools_apk sak 98, «Legg til støtte for Smatek S9E»](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): filstier for styring.
- [Home Assistant-forumet: «Smatek S9E-berøringspanel»](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Smatek S9E-produktside](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ-variant med nettspenning](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ PoE-variant](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E-spesifikasjonsark (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
