---
title: Aqara Panel Hub S1 Plus
description: De Aqara Panel Hub S1 Plus is vergrendeld en wordt niet ondersteund met de standaardfirmware. Hardwaregegevens voor eigenaars die al een eigen Android-versie op het paneel draaien.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Onderzoek
root: Geen op standaardfirmware; vergrendelde bootloader en productiebuild van het type user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Vereist een upgrade naar een moderne 32-bits armeabi-v7a-WebView op een door de eigenaar ingerichte Android-versie'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant ondersteunt dit paneel niet met de standaardfirmware van Aqara. [Kies een ondersteund paneel](/nl/install/supported-panels/) als je nog op zoek bent.

Deze gegevens zijn bedoeld voor eigenaars die al een eigen Android-versie op het paneel draaien. Ze komen uit firmware `4.5.80_0016.0017`. We hebben geen echt paneel getest. Er wordt geen profiel meegeleverd, dus de paneelapp zou Generic gebruiken, zonder bediening van de relais of de Zigbee-radio.

<a id="stock-firmware"></a>

## Standaardfirmware

Het paneel heeft een vergrendelde bootloader en een vergrendelde productiebuild van Android 10. De instellingenapp `LumiSettings` biedt gebruikers geen ontwikkelaarsopties of ADB-schakelaar. Installatie via ADB zonder root is niet mogelijk. We bieden geen instructies voor ontgrendelen, flashen of het verkrijgen van verhoogde rechten.

<a id="models"></a>

## Modellen

| Kenmerk                               | Waarde                                               |
| ------------------------------------- | ---------------------------------------------------- |
| Model-ID, wereldwijd (EU, US, AU, KR) | `lumi.switch.agl003`                                 |
| Model-ID, China                       | `lumi.switch.acn034`                                 |
| Productcode, wifi                     | `JYMKP01LM`                                          |
| Productcode, USB-Ethernet (`eth0`)    | `JYMKP02LM`                                          |
| Printplaat                            | `Allwinner/peony_evb2/peony-perf1`, platform `peony` |

<a id="apps-webview-and-https"></a>

## Apps, WebView en HTTPS

- **Apps:** alleen 32-bits `armeabi-v7a`-builds werken, `arm64-v8a`-builds niet.
- **WebView:** de meegeleverde Chromium-versie `74.0.3729.186` is te oud voor moderne Home Assistant-dashboards. Vervang deze door de moderne `armeabi-v7a`-build uit [de rij voor dit paneel](/nl/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). We hebben de werking ervan op dit paneel niet bevestigd. Ook de ingebouwde renderer van Panel Assistant heeft deze build nodig.
- **HTTPS:** de standaardcertificaatopslag bevat `ISRG Root X1`, maar geen `ISRG Root X2`. Als je Let's Encrypt gebruikt, moet je certificaatketen rechtstreeks of via een kruishandtekening op `ISRG Root X1` uitkomen. [Een certificaatfout oplossen](/nl/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## De Aqara-apps vervangen

Bij elke start voert `com.lumi.systemmanager` de opdracht `setprop sys.gateway.config 3` uit om de nabijheidssensor te starten. Schakel de app alleen uit als iets anders die opdracht bij het opstarten uitvoert. Anders start de sensor nooit.

Laat `com.lumi.settings` ingeschakeld. De standaardinstellingenapp van Android ontbreekt.

Volgens statische firmwareanalyse komen de volgende apps in aanmerking om uit te schakelen. We hebben dit voor geen van deze apps op een echt paneel getest. `com.lumi.ota` is de update-app.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Overige:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relais en vermogensmeting

Stop eerst de `ha_*`-daemons van de fabrikant (`sys.svc.gateway=100`), die ook de seriële poort proberen te gebruiken. De afneembare wandbasis stuurt de relais aan via `/dev/ttyS3` met `115200 8N1`, zonder directe GPIO- of sysfs-knooppunten.

Opdracht: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| Resource-ID                  | Functie                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| `4.1.85`, `4.2.85`, `4.3.85` | Relais 1 t/m 3                                                                       |
| `0.12.85`                    | Belastingsvermogen (W)                                                               |
| `0.13.85`                    | Totale energie                                                                       |
| `8.0.2014`                   | Beveiliging: `0` normaal, `1` oververhitting (`85 °C`), `2` overbelasting (`2200 W`) |
| `8.0.2022`                   | Firmwareversie van de wandbasis                                                      |

<a id="zigbee-and-thread-radio"></a>

## Zigbee- en Thread-radio

Stop de `zigbee_*`-daemons van de fabrikant (`sys.zigbee.ota=21`) voordat je de radio rechtstreeks gebruikt. Het is een Silicon Labs EFR32MG Multi-PAN-radiocoprocessor (RCP).

| Aansluiting | Waarde                                                    |
| ----------- | --------------------------------------------------------- |
| SPI         | `/dev/spidev2.0`, `4 MHz` in bedrijf, `2 MHz` bij updates |
| Interrupt   | `PH19` / `gpio243`                                        |
| Weksignaal  | `PB8` / `gpio40`                                          |
| Reset       | `PB7` / `gpio39`                                          |

<a id="sensors-sound-and-screen"></a>

## Sensoren, geluid en scherm

- **Nabijheid:** `VI5300`, Android `TYPE_PROXIMITY`, **binair en omgekeerd** (`1.0` = dichtbij, `0.0` = veraf). Na een herstart blijft de sensor inactief totdat `/system/bin/vi5300 -s` wordt uitgevoerd (`setprop sys.gateway.config 3`).
- **Afstand in millimeters:** `/dev/vi5300`. `ioctl` `0x8010700c` leest de afstandsstructuur van 16 bytes. `0x4004700f` stelt de activeringsdrempel in.
- **Omgevingslicht:** `MK6212`, `TYPE_LIGHT`.
- **Geluid:** luidspreker en digitale microfoonarray met 4 kanalen (`AudioRecord`, microfoonregelaars `0` t/m `3` op ALSA-kaart `1`).
- **Scherm:** `720x1440` staand of `1440x720` liggend, pixeldichtheid `240`.
- **Achtergrondverlichting:** `Settings.System.screen_brightness`, `0` t/m `255`. Alleen `system` heeft toegang tot `/sys/class/leds/lcd-backlight/brightness`.
- **Processortemperatuur:** `/sys/class/thermal/thermal_zone0/temp`, in duizendsten van een °C.
- **Niet aanwezig:** camera, accelerometer, gyroscoop, magnetometer, temperatuur- of luchtvochtigheidssensoren.
