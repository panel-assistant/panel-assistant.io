---
title: Sonoff NSPanel Pro Gen2 86
description: Hardwaregegevens van de Sonoff NSPanel Pro Gen2 86, de NSPanel Pro met twee relais op hetzelfde Rockchip-platform en in dezelfde firmwarereeks als de 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 inch, 480 × 480
support: Alleen gemeld door een eigenaar
root: Ja, userdebug-build met su (melding van een eigenaar)
webview_ships_with: '131.0.6778.200 op firmware 4.10.0 (volgens één eigenaar)'
webview_can_reach: '155.0.8059.39 via adb install (volgens één eigenaar)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: De melding gaat over hardware en nabijheidsdetectie. Het dashboard wordt niet beschreven.
      - behavior: proximity
        outcome: fails
        notes: Nabijheidsdetectie werkte als binaire Android-sensor onder het NSPanel Pro-profiel van de eerste generatie. Nadat 1.0.6 beide apparaten op het Gen2-profiel had overgezet, werd de opgeslagen kalibratie niet meer toegepast en kon de begeleide instelling niet worden voltooid. De ruwe waarde in /sys/class/st_psensor/psensor_value verandert met de afstand.
    limitations:
      - Bij het starten verwijderde Sonoffs eigen paneelapp de toegankelijkheidsservice van Panel Assistant. Daarom laat de eigenaar de Sonoff-app uitgeschakeld.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Eerste toegang voor foutopsporing

1. Schakel de **eWeLink-ontwikkelaarsmodus** in via de eWeLink-app op je telefoon, niet op het paneel. Volg de [stappen voor firmware 1.3.2 en hoger](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access), omdat niet is vastgelegd waar de USB-poort van de Gen2 zit.
2. Hiermee schakel je **netwerk-ADB op TCP-poort 5555** en USB-foutopsporing in. Beide worden na elke herstart opnieuw ingeschakeld.
3. [Installeer via het netwerk](/nl/install/installing-ha-paneld/#over-the-network).

Deze foutopsporingsprocedure is bevestigd door onderzoek van de internationale firmware `4.8.0` tot en met `4.9.6`, zonder tests op een paneel. Eigenaren hebben alleen voor firmware `4.6.0` en `4.7.0` tests van deze procedure op echte panelen gemeld. Loopt het paneel vast, zie dan [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Wat werkt

- **Installatie:** een eigenaar meldde dat de installatie vóór versie 1.0.5 van de paneelapp soepel verliep en werkte. Een eigenaar heeft ook 1.0.6 op twee panelen geïnstalleerd.
- **Relais:** vanaf versie 1.0.5 herkent de paneelapp van Panel Assistant de Gen2 en schakelt de app beide relais. Ze verschijnen als `switch.<panel>_relay_1` en `_relay_2`.
- **Zigbee:** op de Gen2 kun je Zigbee niet bedienen via de paneelapp. Je mist de [Zigbee-routerschakelaar](/nl/hardware/panels/sonoff/#zigbee-gateway) van de 86P, waarmee je een Zigbee-netwerk uitbreidt.
- **Nabijheidsdetectie (het paneel activeren als je dichterbij komt):** gebruik versie 1.0.7 of hoger van de paneelapp en doorloop daarna de [begeleide instelling](/nl/manage/adaptive-proximity/#guided-setup). Die versie voegt de licht- en nabijheidssensor toe aan het Gen2-profiel en kan een compatibele opgeslagen kalibratie hergebruiken.
- **Nabijheidsdetectie in 1.0.6:** een eigenaar kon de instelling op twee panelen niet voltooien na de overstap van het profiel van de eerste generatie. Geen van de hier vermelde meldingen van eigenaren gaat over 1.0.7.

Gedraagt je Gen2 zich anders, stuur dan een [bugmelding of supportrapport](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Specificaties

Sonoff verkoopt dit paneel voor een Europese inbouwdoos van 86 mm als NSPanel Pro Gen2 in zwart (NSPanel86PB-Relay) en wit (NSPanel86PW-Relay). De oudere 86P draait op Android 8.1.

|          |                                                                                                                                                    |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**: 4× Cortex-A35 tot 1,5 GHz, Mali-G31 (opgave van de fabrikant)                                                               |
| Scherm   | **Vierkant, 480×480**, 3,95 inch (opgave van de fabrikant)                                                                                         |
| RAM      | 2 GB (opgave van de fabrikant)                                                                                                                     |
| Opslag   | 32 GB eMMC (opgave van de fabrikant)                                                                                                               |
| Android  | **11** (API 30), `userdebug`-build met `su`, SELinux in permissive-modus (melding van een eigenaar)                                                |
| Relais   | **Twee**, 5 A per kanaal, 10 A totale resistieve belasting (opgave van de fabrikant)                                                               |
| Radio’s  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, waar de [86P](/nl/hardware/panels/sonoff/nspanel-pro-86p/) een MG21 heeft), dualbandwifi, Bluetooth LE |
| Audio    | **Microfoon** en **luidspreker** (opgave van de fabrikant). Op beide apparaten van een eigenaar doorstond de microfoon de spraaktest               |
| Sensoren | Licht en nabijheid (opgave van de fabrikant)                                                                                                       |
| Bron     | [Productpagina van Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)               |

<a id="reported-by-an-owner"></a>

## Gemeld door een eigenaar

In [android #227](https://github.com/panel-assistant/android/issues/227) meldde fxsml de volgende gegevens van twee apparaten.

|                                                           | Gen2 86 (beide apparaten)                                                                                                    |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Firmware                                                  | `ns_relay_4.6.0` op het ene apparaat, `ns_relay_4.7.0` op het andere                                                         |
| Product                                                   | `PX30_Android11`                                                                                                             |
| Licht en nabijheid                                        | `2-0048`: `ls_stk3acx` en `ps_stk3acx` (Sensortek)                                                                           |
| Aanraakbediening                                          | `1-002e`: `chsc_cap_touch`                                                                                                   |
| Nabijheidssignaal                                         | Via de Android-sensor alleen 0 of 1. In `/sys/class/st_psensor/psensor_value` kan de ruwe waarde een reeks waarden aannemen. |
| [System WebView](/nl/hardware/guides/update-the-webview/) | 131.0.6778.200 geïnstalleerd                                                                                                 |

De rustwaarde van de nabijheidssensor verschilt per apparaat. Daarom telt alleen de verandering ten opzichte van de rustwaarde.

Een andere eigenaar, pete1, [meldt op het eWeLink-forum](https://forum.ewelink.cc/t/209666) dat firmware `4.10.0` wordt geleverd met WebView 131.0.6778.200. Na vervanging door 155.0.8059.39 via `adb install` crashte de Home Assistant-app niet meer.
