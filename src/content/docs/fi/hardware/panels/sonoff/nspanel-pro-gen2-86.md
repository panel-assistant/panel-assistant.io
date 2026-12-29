---
title: Sonoff NSPanel Pro Gen2 86
description: Sonoff NSPanel Pro Gen2 86:n laitteistotiedot. Kahden releen NSPanel Pro käyttää samaa Rockchip-alustaa ja laiteohjelmiston versiohaaraa kuin 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 tuumaa, 480 × 480
support: Vain omistajan raportti
root: Kyllä, userdebug-koontiversio, jossa on su (omistajan raportti)
webview_ships_with: '131.0.6778.200 laiteohjelmistossa 4.10.0 (yhden omistajan ilmoitus)'
webview_can_reach: '155.0.8059.39 adb install -komennolla asennettuna (yhden omistajan ilmoitus)'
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
        notes: Raportti käsittelee laitteistoa ja lähestymisanturia. Kojelaudan toimintaa ei kuvata.
      - behavior: proximity
        outcome: fails
        notes: Toimi binäärisenä Android-anturina ensimmäisen sukupolven NSPanel Pro -profiililla. Kun 1.0.6 siirsi molemmat laitteet Gen2-profiiliin, tallennettu kalibrointi ei enää ollut käytössä eikä opastettua käyttöönottoa voinut viimeistellä. Tiedoston /sys/class/st_psensor/psensor_value raaka-arvo muuttuu etäisyyden mukaan.
    limitations:
      - Sonoffin oma paneelisovellus poisti käynnistyessään Panel Assistantin esteettömyyspalvelun, joten omistaja pitää Sonoffin sovelluksen poissa käytöstä.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

1. Ota **eWeLinkin kehittäjätila** käyttöön puhelimen eWeLink-sovelluksessa, älä paneelissa. Noudata [laiteohjelmistoversion 1.3.2 ja uudempien versioiden ohjeita](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access), sillä Gen2:n USB-portin sijaintia ei ole dokumentoitu.
2. Tämä ottaa käyttöön **verkko-ADB:n TCP-portissa 5555** sekä USB-virheenkorjauksen. Molemmat palautuvat käyttöön jokaisen uudelleenkäynnistyksen jälkeen.
3. [Asenna verkon kautta](/fi/install/installing-ha-paneld/#over-the-network).

Menetelmä varmistettiin tutkimalla kansainvälisiä laiteohjelmistoversioita `4.8.0`–`4.9.6`. Sitä ei testattu paneelilla. Omistajien raportteja tämän virheenkorjausmenettelyn toimivuudesta oikeilla paneeleilla on vain versioista `4.6.0` ja `4.7.0`. Jos paneeli jumittuu, katso [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Mikä toimii

- **Asennus:** erään omistajan mukaan asennus sujui ongelmitta ja sovellus toimi jo ennen paneelisovelluksen versiota 1.0.5. Eräällä omistajalla on myös versio 1.0.6 asennettuna kahteen paneeliin.
- **Releet:** Panel Assistantin paneelisovelluksen versio 1.0.5 tai uudempi tunnistaa Gen2:n ja ohjaa molempia releitä. Ne näkyvät tunnuksilla `switch.<panel>_relay_1` ja `_relay_2`.
- **Zigbee:** paneelisovelluksella ei voi ohjata Zigbeetä Gen2:ssa. Käytettävissä ei ole 86P:n [Zigbee-reitittimen kytkintä](/fi/hardware/panels/sonoff/#zigbee-gateway), jolla voi laajentaa Zigbee-verkkoa.
- **Lähestymistunnistus (paneeli herää lähestyessäsi):** käytä paneelisovelluksen versiota 1.0.7 tai uudempaa ja suorita sitten [opastettu käyttöönotto](/fi/manage/adaptive-proximity/#guided-setup). Versio 1.0.7 lisää Gen2-profiiliin valo- ja lähestymisanturin ja voi käyttää uudelleen yhteensopivaa tallennettua kalibrointia.
- **Lähestymistunnistus versiossa 1.0.6:** eräs omistaja ei saanut käyttöönottoa päätökseen kahdessa paneelissa, kun ne olivat siirtyneet pois ensimmäisen sukupolven profiilista. Yksikään tässä mainittu omistajan raportti ei koske versiota 1.0.7.

Jos Gen2-laitteesi toimii eri tavalla, lähetä [virheraportti tai tukiraportti](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Tekniset tiedot

EU:n 86 mm:n seinärasiaan tarkoitettua mallia myydään nimellä NSPanel Pro Gen2 mustana (NSPanel86PB-Relay) ja valkoisena (NSPanel86PW-Relay). Vanhemmassa 86P:ssä on Android 8.1.

|                  |                                                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri | Rockchip **RK3326-S**: 4× Cortex-A35, enintään 1,5 GHz, Mali-G31 (valmistajan ilmoitus)                                                            |
| Näyttö           | **Neliö, 480×480**, 3,95 tuumaa (valmistajan ilmoitus)                                                                                             |
| RAM              | 2 Gt (valmistajan ilmoitus)                                                                                                                        |
| Tallennustila    | 32 Gt eMMC (valmistajan ilmoitus)                                                                                                                  |
| Android          | **11** (API 30), `userdebug`-koontiversio, jossa on `su`, SELinux sallivassa tilassa (omistajan raportti)                                          |
| Releet           | **Kaksi**, 5 A kanavaa kohden ja yhteensä 10 A resistiivistä kuormaa (valmistajan ilmoitus)                                                        |
| Radiot           | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, [86P:ssä](/fi/hardware/panels/sonoff/nspanel-pro-86p/) on MG21), kaksitaajuuksinen Wi-Fi, Bluetooth LE |
| Ääni             | **Mikrofoni** ja **kaiutin** (valmistajan ilmoitus). Mikrofoni läpäisi äänitestin omistajan molemmissa laitteissa                                  |
| Anturit          | Valo- ja lähestymisanturi (valmistajan ilmoitus)                                                                                                   |
| Lähde            | [Sonoffin tuotesivu](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                     |

<a id="reported-by-an-owner"></a>

## Omistajan raportoimat tiedot

fxsml raportoi [android-tiketissä #227](https://github.com/panel-assistant/android/issues/227) seuraavat tiedot kahdesta laitteesta.

|                                                           | Gen2 86 (molemmat laitteet)                                                                                               |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Laiteohjelmisto                                           | Toisessa `ns_relay_4.6.0`, toisessa `ns_relay_4.7.0`                                                                      |
| Tuote                                                     | `PX30_Android11`                                                                                                          |
| Valo ja lähestymistunnistus                               | `2-0048`: `ls_stk3acx` ja `ps_stk3acx` (Sensortek)                                                                        |
| Kosketus                                                  | `1-002e`: `chsc_cap_touch`                                                                                                |
| Lähestymissignaali                                        | Androidin anturista binääriarvo 0 tai 1, tiedostosta `/sys/class/st_psensor/psensor_value` useita arvoja saava raaka-arvo |
| [System WebView](/fi/hardware/guides/update-the-webview/) | 131.0.6778.200 asennettuna                                                                                                |

Lähestymisanturin lepoarvo vaihtelee laitteiden välillä, joten vain muutos lepoarvosta on olennainen.

Toinen omistaja, pete1, [kertoo eWeLink-foorumilla](https://forum.ewelink.cc/t/209666), että laiteohjelmistossa `4.10.0` on valmiina WebView 131.0.6778.200. Hän korvasi sen versiolla 155.0.8059.39 komennolla `adb install`, minkä jälkeen Home Assistant -sovellus lakkasi kaatumasta.
