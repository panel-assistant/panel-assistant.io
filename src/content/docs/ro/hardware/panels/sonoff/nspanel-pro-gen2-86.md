---
title: Sonoff NSPanel Pro Gen2 86
description: Date despre Sonoff NSPanel Pro Gen2 86, modelul NSPanel Pro cu două relee, pe aceeași platformă Rockchip și aceeași ramură de firmware ca 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 inchi, 480 × 480
support: Doar raportul unui proprietar
root: Da, versiune userdebug cu su (raportul unui proprietar)
webview_ships_with: '131.0.6778.200 pe două unități ale unui proprietar. Nu s-a stabilit dacă aceasta este versiunea din fabrică.'
webview_can_reach: 'Nu s-a stabilit pentru acest model'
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
        notes: Raportul acoperă componentele și funcția de proximitate. Nu descrie tabloul de bord.
      - behavior: proximity
        outcome: fails
        notes: Proximitatea funcționa ca senzor Android binar cu profilul NSPanel Pro de primă generație. După ce versiunea 1.0.6 a trecut ambele unități la profilul Gen2, calibrarea salvată nu s-a mai aplicat, iar configurarea ghidată nu a putut fi finalizată. Valoarea brută din /sys/class/st_psensor/psensor_value variază în funcție de distanță.
    limitations:
      - La pornire, aplicația Sonoff de pe panou elimina serviciul de accesibilitate Panel Assistant, așa că proprietarul ține aplicația Sonoff dezactivată.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
---

:::note
**Vândut ca produs nou, construit pe aceeași platformă.** Gen2 86 este modelul cu două relee din [gama NSPanel Pro](/ro/hardware/panels/sonoff/). Folosește aceeași ramură de firmware ca [86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/), dar rulează Android 11 în loc de 8.1. De la versiunea 1.0.5, aplicația panoului are un profil dedicat NSPanel Pro Gen2, care recunoaște identificatorul de produs `PX30_Android11` și comandă cele două relee. Proprietarul fxsml a instalat Panel Assistant 1.0.6 pe două unități Gen2 și a raportat datele de mai jos. Îi mulțumim pentru contribuție. Dacă unitatea ta Gen2 se comportă diferit, ne ajută un [raport de eroare sau de asistență](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff comercializează NSPanel Pro Gen2 86 ca panou nou pentru doza de perete europeană de 86 mm, în negru (NSPanel86PB-Relay) și alb (NSPanel86PW-Relay). Față de 86P, se schimbă componentele din jurul aceleiași platforme: două relee, un modul radio Zigbee mai nou și varianta RK3326-S a cipului Rockchip. Începe cu [pagina gamei](/ro/hardware/panels/sonoff/), unde găsești informațiile comune despre accesul root, actualizările WebView și gateway-ul Zigbee. Merită să raportezi orice diferență observată la Gen2.

## Accesul inițial pentru depanare

Versiunile internaționale de firmware examinate (de la `4.8.0` la `4.9.6`) folosesc aceeași procedură eWeLink pentru modul dezvoltator ca [modelele originale 86P și 120P cu versiunea 4.x](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access). Activarea modului dezvoltator pornește **ADB prin rețea pe portul TCP 5555** și depanarea USB, salvează această setare în `vendor_storage` de la Rockchip și o reaplică la fiecare repornire.

Datele de pe dispozitive funcționale provin în continuare din rapoartele proprietarului pe `4.6.0` și `4.7.0`. Comportamentul versiunilor de la `4.8.0` la `4.9.6` a fost verificat prin examinarea firmware-ului, fără testare pe banc. Dacă panoul se blochează, vezi [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Se mai vinde și sub denumirile

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, panou de control pentru locuință inteligentă NSPanel Pro Gen2 cu releu cu două canale, format 86.

|         |                                                                                                                                                            |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **RK3326-S**, 4× Cortex-A35 la până la 1,5 GHz, Mali-G31 (conform producătorului)                                                                 |
| Ecran   | **Pătrat, 480×480**, 3,95 inchi (conform producătorului)                                                                                                   |
| RAM     | 2 GB (conform producătorului)                                                                                                                              |
| Stocare | 32 GB eMMC (conform producătorului)                                                                                                                        |
| Android | **11** (API 30), versiune `userdebug` cu `su`, SELinux în mod permisiv (raportul unui proprietar)                                                          |
| Relee   | **Două**, 5 A pe canal, 10 A în total la sarcină rezistivă (conform producătorului). Le comandă profilul Gen2 de la versiunea 1.0.5 a aplicației panoului. |
| Radio   | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, față de MG21 pe 86P), Wi-Fi în două benzi, Bluetooth LE                                                        |
| Senzori | De lumină și de proximitate, plus difuzor și microfon (conform producătorului)                                                                             |
| Sursă   | [Pagina produsului Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                       |

<a id="reported-by-an-owner"></a>

## Raportul unui proprietar

fxsml a raportat aceste date de pe două unități Gen2 86 cu relee în [android #227](https://github.com/panel-assistant/android/issues/227), una cu firmware `ns_relay_4.6.0` și cealaltă cu `ns_relay_4.7.0`. Datele coincid la ambele unități și diferă în câteva privințe de [NSPanel Pro original](/ro/hardware/panels/sonoff/).

|                       | Gen2 86 (ambele unități)                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Firmware              | `ns_relay_4.6.0` și `ns_relay_4.7.0`                                                                                           |
| Android               | 11 (API 30), `userdebug`, `su` disponibil, SELinux în mod permisiv                                                             |
| Produs                | `PX30_Android11`                                                                                                               |
| Lumină și proximitate | `2-0048`: `ls_stk3acx` și `ps_stk3acx` (Sensortek). Panourile originale folosesc `2-0046` `stk3a5x`.                           |
| Tactil                | `1-002e`: `chsc_cap_touch`                                                                                                     |
| Semnal de proximitate | Senzorul Android furnizează valoarea binară 0 sau 1. În `/sys/class/st_psensor/psensor_value` apare o valoare brută variabilă. |
| WebView de sistem     | Versiunea instalată este 131.0.6778.200. Nu s-a stabilit dacă este cea din fabrică sau rezultatul unei actualizări.            |

Valoarea de repaus a senzorului de proximitate diferă între unități, ca la panourile originale. De aceea contează doar abaterea față de valoarea de repaus. Pe unitatea cu 4.7.0, valoarea brută era de aproximativ 5.780 când nu se afla nimeni în fața panoului, aproximativ 7.950 când cineva stătea la distanța normală de utilizare și între 28.000 și 36.000 cu mâna la aproximativ 10 cm.

În versiunea 1.0.6, configurarea ghidată a proximității nu a putut fi terminată pe niciuna dintre unități după trecerea de la profilul NSPanel Pro de primă generație la profilul Gen2. Versiunea 1.0.7 a aplicației panoului include profilul Gen2 în revizia 1.0.2, care declară microfonul și senzorii de lumină și proximitate. Aplicația poate reutiliza și o calibrare de proximitate compatibilă, salvată pentru același senzor sub profilul anterior. Raportul despre cele două unități este anterior acestor modificări.

<a id="what-carries-over-from-the-86p"></a>

## Ce se păstrează de la 86P

Sonoff livrează aceeași ramură de firmware pentru Gen2 și panourile originale, iar versiunea 4.7.0 le acoperă pe ambele. Înainte de versiunea 1.0.5, aplicația panoului selecta profilul NSPanel Pro după numele plăcii RK3326. Instalarea, tabloul de bord, comanda ecranului și funcțiile comune NSPanel Pro se desfășurau ca pe 86P, lucru confirmat de un proprietar pe un Gen2. Începând cu 1.0.5, Gen2 are un profil propriu, care adaugă controlul releelor. Versiunea Android, cipul senzorului și controlerul tactil diferă de cele ale modelului 86P, așa cum se arată mai sus.
