---
title: Sonoff NSPanel Pro Gen2 86
description: Date hardware despre Sonoff NSPanel Pro Gen2 86, modelul NSPanel Pro cu două relee, pe aceeași platformă Rockchip și aceeași ramură de firmware ca 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 inchi, 480 × 480
support: Doar raportul unui proprietar
root: Da, versiune userdebug cu su (raportul unui proprietar)
webview_ships_with: '131.0.6778.200 pe firmware-ul 4.10.0 (potrivit unui proprietar)'
webview_can_reach: '155.0.8059.39 cu adb install (potrivit unui proprietar)'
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
        notes: Raportul descrie componentele hardware și funcția de proximitate. Nu descrie tabloul de bord.
      - behavior: proximity
        outcome: fails
        notes: Senzorul de proximitate funcționa ca senzor binar în Android cu profilul NSPanel Pro de primă generație. După ce versiunea 1.0.6 a trecut ambele unități la profilul Gen2, calibrarea salvată nu s-a mai aplicat, iar configurarea ghidată nu a putut fi finalizată. Valoarea brută din /sys/class/st_psensor/psensor_value variază în funcție de distanță.
    limitations:
      - La pornire, aplicația Sonoff de pe panou elimina serviciul de accesibilitate Panel Assistant, așa că proprietarul ține aplicația Sonoff dezactivată.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Accesul inițial pentru depanare

1. Activează **modul dezvoltator eWeLink** în aplicația eWeLink de pe telefon, nu pe panou. Urmează [pașii pentru firmware 1.3.2 și versiunile ulterioare](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access), deoarece poziția portului USB pe Gen2 nu este documentată.
2. Astfel se activează **ADB prin rețea pe portul TCP 5555** și depanarea USB. Ambele se reactivează după fiecare repornire.
3. [Instalează prin rețea](/ro/install/installing-ha-paneld/#over-the-network).

Procedura de depanare a fost confirmată prin examinarea versiunilor internaționale de firmware de la `4.8.0` la `4.9.6`, fără a fi testată pe un panou. Proprietarii au raportat verificarea acestei proceduri pe panouri reale doar pentru versiunile `4.6.0` și `4.7.0`. Dacă panoul se blochează, vezi [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Ce funcționează

- **Instalare:** un proprietar a raportat că, înainte de versiunea 1.0.5 a aplicației panoului, instalarea a decurs fără probleme și aplicația a funcționat. De asemenea, un proprietar are versiunea 1.0.6 instalată pe două panouri.
- **Relee:** începând cu versiunea 1.0.5, aplicația Panel Assistant pentru panou recunoaște modelul Gen2 și comandă ambele relee. Acestea apar ca `switch.<panel>_relay_1` și `_relay_2`.
- **Zigbee:** aplicația panoului nu oferă control Zigbee pe Gen2. Pierzi [comutatorul pentru routerul Zigbee](/ro/hardware/panels/sonoff/#zigbee-gateway) de pe 86P, care permite extinderea unei rețele Zigbee.
- **Proximitate (activarea ecranului când te apropii):** folosește versiunea 1.0.7 sau o versiune ulterioară a aplicației panoului, apoi pornește [configurarea ghidată](/ro/manage/adaptive-proximity/#guided-setup). Versiunea 1.0.7 adaugă senzorii de lumină și de proximitate la profilul Gen2 și poate reutiliza o calibrare compatibilă salvată anterior.
- **Proximitate în versiunea 1.0.6:** un proprietar nu a putut finaliza configurarea pe două panouri după trecerea de la profilul de primă generație. Niciun raport al proprietarilor de aici nu acoperă versiunea 1.0.7.

Dacă unitatea ta Gen2 se comportă diferit, trimite un [raport de eroare sau de asistență](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Specificații

Se vinde sub denumirea NSPanel Pro Gen2 pentru doza de perete europeană de 86 mm, în negru (NSPanel86PB-Relay) și alb (NSPanel86PW-Relay). Modelul mai vechi 86P rulează Android 8.1.

|         |                                                                                                                                                    |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S**, 4× Cortex-A35 cu frecvența de până la 1,5 GHz, Mali-G31 (conform producătorului)                                            |
| Ecran   | **Pătrat, 480×480**, 3,95 inchi (conform producătorului)                                                                                           |
| RAM     | 2 GB (conform producătorului)                                                                                                                      |
| Stocare | 32 GB eMMC (conform producătorului)                                                                                                                |
| Android | **11** (API 30), versiune `userdebug` cu `su`, SELinux în mod permisiv (raportul unui proprietar)                                                  |
| Relee   | **Două**, 5 A pe canal, 10 A în total la sarcină rezistivă (conform producătorului)                                                                |
| Radio   | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, față de MG21 pe [86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/)), Wi-Fi în două benzi, Bluetooth LE |
| Audio   | **Microfon** și **difuzor** (conform producătorului). Microfonul a trecut testul vocal pe ambele unități ale unui proprietar                       |
| Senzori | De lumină și de proximitate (conform producătorului)                                                                                               |
| Sursă   | [Pagina produsului Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)               |

<a id="reported-by-an-owner"></a>

## Raportul unui proprietar

fxsml a raportat aceste date de pe două unități în [android #227](https://github.com/panel-assistant/android/issues/227).

|                                                           | Gen2 86 (ambele unități)                                                                                                                                |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Firmware                                                  | `ns_relay_4.6.0` pe o unitate, `ns_relay_4.7.0` pe cealaltă                                                                                             |
| Produs                                                    | `PX30_Android11`                                                                                                                                        |
| Lumină și proximitate                                     | `2-0048`: `ls_stk3acx` și `ps_stk3acx` (Sensortek)                                                                                                      |
| Tactil                                                    | `1-002e`: `chsc_cap_touch`                                                                                                                              |
| Semnal de proximitate                                     | Senzorul Android furnizează valoarea binară 0 sau 1. În `/sys/class/st_psensor/psensor_value` se găsește o valoare brută care variază într-un interval. |
| [System WebView](/ro/hardware/guides/update-the-webview/) | 131.0.6778.200 instalat                                                                                                                                 |

Valoarea de repaus a senzorului de proximitate diferă între unități, așa că doar abaterea față de valoarea de repaus contează.

Un alt proprietar, pete1, [spune pe forumul eWeLink](https://forum.ewelink.cc/t/209666) că firmware-ul `4.10.0` vine cu WebView 131.0.6778.200. A înlocuit această versiune cu 155.0.8059.39 folosind `adb install`, iar aplicația Home Assistant nu s-a mai închis neașteptat.
