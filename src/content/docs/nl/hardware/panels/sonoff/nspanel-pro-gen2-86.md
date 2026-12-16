---
title: Sonoff NSPanel Pro Gen2 86
description: Hardwaregegevens van de Sonoff NSPanel Pro Gen2 86, de NSPanel Pro met twee relais op hetzelfde Rockchip-platform en in dezelfde firmwarereeks als de 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 inch, 480 × 480
support: Alleen gemeld door eigenaar
root: Ja, userdebug-build met su (melding van een eigenaar)
webview_ships_with: '131.0.6778.200 op twee apparaten van een eigenaar. Of deze versie af fabriek is geïnstalleerd, is niet vastgesteld.'
webview_can_reach: 'Niet vastgesteld voor dit model'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (twee relais)
    firmware:
      build: ns_relay_4.6.0 en ns_relay_4.7.0 (twee apparaten), product PX30_Android11, userdebug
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
        notes: Nabijheidsdetectie werkte als binaire Android-sensor onder het NSPanel Pro-profiel van de eerste generatie. Nadat 1.0.6 beide apparaten op het Gen2-profiel had overgezet, gold de opgeslagen kalibratie niet meer en kon de begeleide instelling niet worden voltooid. De ruwe waarde in /sys/class/st_psensor/psensor_value reageert op afstand.
    limitations:
      - Bij het starten verwijderde Sonoffs eigen paneelapp de toegankelijkheidsservice van Panel Assistant. Daarom laat de eigenaar de Sonoff-app uitgeschakeld.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Verkocht als nieuw product, gebouwd op hetzelfde platform.** De Gen2 86 is het model met twee relais in de [NSPanel Pro-reeks](/nl/hardware/panels/sonoff/). Het gebruikt dezelfde firmwarereeks als de [86P](/nl/hardware/panels/sonoff/nspanel-pro-86p/), maar draait op Android 11 in plaats van 8.1. Sinds versie 1.0.5 heeft de paneelapp een eigen NSPanel Pro Gen2-profiel. Het herkent de productaanduiding `PX30_Android11` van de Gen2 en schakelt zijn twee relais. Eigenaar fxsml heeft Panel Assistant 1.0.6 op twee Gen2-apparaten geïnstalleerd en de onderstaande gegevens gemeld. Bedankt, fxsml! Als jouw Gen2 afwijkt, helpt een [bugmelding of supportrapport](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff verkoopt de NSPanel Pro Gen2 86 als nieuw paneel voor een Europese inbouwdoos van 86 mm, in zwart (NSPanel86PB-Relay) en wit (NSPanel86PW-Relay). Ten opzichte van de 86P is de hardware rond hetzelfde platform gewijzigd: twee relais, een nieuwere Zigbee-radio en de RK3326-S-variant van de Rockchip-chip. Begin op de [familiepagina](/nl/hardware/panels/sonoff/) voor alles van roottoegang en WebView-updates tot de Zigbee-gateway. Meld verschillen die je op een Gen2 tegenkomt.

## Eerste toegang voor foutopsporing

De onderzochte internationale firmware (`4.8.0` tot en met `4.9.6`) gebruikt voor de eWeLink-ontwikkelaarsmodus dezelfde stappen als de [oorspronkelijke 86P en 120P met firmware 4.x](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access). Als je de ontwikkelaarsmodus inschakelt, worden **netwerk-ADB op TCP-poort 5555** en USB-foutopsporing ingeschakeld. Het paneel bewaart die instelling in Rockchip `vendor_storage` en past ze na elke herstart opnieuw toe.

Voor bevestiging op echte apparaten zijn er nog steeds alleen eigenaarsmeldingen voor `4.6.0` en `4.7.0`. Het gedrag van `4.8.0` tot en met `4.9.6` is bevestigd door firmwareonderzoek, zonder tests op echte hardware. Loopt het paneel vast, zie dan [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Ook verkocht als

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 smart-homebedieningspaneel met tweekanaalsrelais, type 86.

|          |                                                                                                                                                 |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**, 4× Cortex-A35 tot 1,5 GHz, Mali-G31 (opgave van de fabrikant)                                                            |
| Scherm   | **480×480 vierkant**, 3,95 inch (opgave van de fabrikant)                                                                                       |
| RAM      | 2 GB (opgave van de fabrikant)                                                                                                                  |
| Opslag   | 32 GB eMMC (opgave van de fabrikant)                                                                                                            |
| Android  | **11** (API 30), `userdebug`-build met `su`, SELinux in permissive-modus (melding van een eigenaar)                                             |
| Relais   | **Twee**, 5 A per kanaal en 10 A totale resistieve belasting (opgave van de fabrikant). Geschakeld door het Gen2-profiel vanaf paneelapp 1.0.5. |
| Radio’s  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, waar de 86P een MG21 heeft), dualbandwifi, Bluetooth LE                                             |
| Sensoren | Licht en nabijheid, luidspreker en microfoon (opgave van de fabrikant)                                                                          |
| Bron     | [Productpagina van Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)            |

<a id="reported-by-an-owner"></a>

## Gemeld door een eigenaar

In [android #227](https://github.com/panel-assistant/android/issues/227) meldde fxsml het volgende over twee Gen2 86-apparaten met relais, één met firmware `ns_relay_4.6.0` en één met `ns_relay_4.7.0`. De gegevens komen overeen op beide apparaten en wijken op meerdere punten af van de [oorspronkelijke NSPanel Pro](/nl/hardware/panels/sonoff/).

|                    | Gen2 86 (beide apparaten)                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Firmware           | `ns_relay_4.6.0` en `ns_relay_4.7.0`                                                                              |
| Android            | 11 (API 30), `userdebug`, `su` beschikbaar, SELinux in permissive-modus                                           |
| Product            | `PX30_Android11`                                                                                                  |
| Licht en nabijheid | `2-0048`: `ls_stk3acx` en `ps_stk3acx` (Sensortek). De oorspronkelijke panelen gebruiken `2-0046` `stk3a5x`.      |
| Aanraakbediening   | `1-002e`: `chsc_cap_touch`                                                                                        |
| Nabijheidssignaal  | Binair 0 of 1 via de Android-sensor. Een ruwe waarde met een bereik in `/sys/class/st_psensor/psensor_value`.     |
| Systeem-WebView    | 131.0.6778.200 geïnstalleerd. Of deze versie af fabriek aanwezig was of later is bijgewerkt, is niet vastgesteld. |

De basiswaarde van de nabijheidssensor verschilt tussen beide apparaten, net als bij de oorspronkelijke panelen. Daarom telt alleen de verandering ten opzichte van de rustwaarde. Op het apparaat met 4.7.0 was de ruwe waarde ongeveer 5.780 zonder iemand ervoor, ongeveer 7.950 met iemand op bedieningsafstand en 28.000 tot 36.000 met een hand op circa 10 cm afstand.

Op 1.0.6 kon de begeleide instelling voor nabijheidsdetectie op geen van beide apparaten worden voltooid nadat het paneel van het NSPanel Pro-profiel van de eerste generatie op het Gen2-profiel was overgegaan. Paneelapp 1.0.7 bevat revisie 1.0.2 van het Gen2-profiel, waarin de microfoon, de lichtsensor en de nabijheidssensor zijn opgegeven. De app kan ook een compatibele nabijheidskalibratie hergebruiken die onder het vorige profiel voor dezelfde sensor is opgeslagen. De melding over de twee apparaten dateert van vóór deze wijzigingen.

<a id="what-carries-over-from-the-86p"></a>

## Wat van de 86P is overgenomen

Sonoff levert de Gen2 en de oorspronkelijke panelen in dezelfde firmwarereeks. Release 4.7.0 geldt voor beide. <span lang="en">Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so installation, the dashboard, screen control and the shared NSPanel Pro behaviour work as on the 86P, and an owner has confirmed this on a Gen2.</span> Vanaf 1.0.5 heeft de Gen2 een eigen profiel dat de relais toevoegt. De Android-versie, sensorchip en aanraakcontroller verschillen van de 86P, zoals hierboven beschreven.
