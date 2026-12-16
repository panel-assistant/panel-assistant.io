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
webview_ships_with: '131.0.6778.200 omistajan kahdessa laitteessa. Tehdasversiota ei ole varmistettu.'
webview_can_reach: 'Tämän mallin osalta ei ole varmistettu'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (kaksi relettä)
    firmware:
      build: ns_relay_4.6.0 ja ns_relay_4.7.0 (kaksi laitetta), tuote PX30_Android11, userdebug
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
        notes: Toimi binäärisenä Android-anturina ensimmäisen sukupolven NSPanel Pro -profiililla. Kun 1.0.6 siirsi molemmat laitteet Gen2-profiiliin, tallennettu kalibrointi ei enää soveltunut eikä opastettua käyttöönottoa voinut viimeistellä. Tiedoston /sys/class/st_psensor/psensor_value raaka-arvo muuttuu etäisyyden mukaan.
    limitations:
      - Sonoffin oma paneelisovellus poisti käynnistyessään Panel Assistantin esteettömyyspalvelun, joten omistaja pitää Sonoffin sovelluksen poissa käytöstä.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
---

:::note
**Myydään uutena tuotteena, vaikka alusta on sama.** Gen2 86 on [NSPanel Pro -sarjan](/fi/hardware/panels/sonoff/) kahden releen malli. Se käyttää samaa laiteohjelmiston versiohaaraa kuin [86P](/fi/hardware/panels/sonoff/nspanel-pro-86p/), mutta Android-versio on 11 eikä 8.1. Paneelisovelluksen versiosta 1.0.5 alkaen sillä on oma NSPanel Pro Gen2 -profiili, joka tunnistaa tuotetunnuksen `PX30_Android11` ja ohjaa laitteen kahta relettä. Omistajalla fxsml on Panel Assistant 1.0.6 asennettuna kahteen Gen2-laitteeseen, ja hän raportoi alla olevat tiedot. Kiitos, fxsml! Jos Gen2-laitteesi poikkeaa kuvauksesta, [virheraportti tai tukiraportti](https://github.com/panel-assistant/android/issues/new/choose) auttaa.
:::

Sonoff markkinoi NSPanel Pro Gen2 86:ta uutena paneelina eurooppalaiseen 86 mm:n seinärasiaan. Mallia saa mustana (NSPanel86PB-Relay) ja valkoisena (NSPanel86PW-Relay). Alusta on sama kuin 86P:ssä, mutta muu laitteisto poikkeaa siitä: kaksi relettä, uudempi Zigbee-radio ja Rockchip-piirin RK3326-S-versio. Aloita [malliperheen sivulta](/fi/hardware/panels/sonoff/), jolla käsitellään yhteiset asiat root-oikeuksista ja WebView-päivityksistä Zigbee-yhdyskäytävään. Ilmoita mielellään Gen2-laitteesta löytämistäsi eroista.

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden ensimmäinen käyttöönotto

Tutkituissa kansainvälisissä laiteohjelmistoversioissa (`4.8.0`–`4.9.6`) eWeLinkin kehittäjätila otetaan käyttöön samoin kuin [alkuperäisissä 86P- ja 120P-paneeleissa 4.x-versioilla](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access). Kehittäjätilan käyttöönotto kytkee päälle **verkko-ADB:n TCP-portissa 5555** sekä USB-virheenkorjauksen. Asetus tallentuu Rockchipin `vendor_storage`-osioon ja otetaan uudelleen käyttöön jokaisella käynnistyksellä.

Toiminta fyysisillä laitteilla on edelleen varmennettu omistajien raporteilla versioista `4.6.0` ja `4.7.0`. Versioiden `4.8.0`–`4.9.6` toiminta on varmennettu laiteohjelmiston tarkastelulla, ei laitteistotestillä. Jos paneeli jumittuu, katso [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Muut myyntinimet

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type.

|                  |                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Järjestelmäpiiri | Rockchip **RK3326-S**: 4× Cortex-A35, enintään 1,5 GHz, Mali-G31 (valmistajan ilmoitus)                                                                            |
| Näyttö           | **Neliö, 480×480**, 3,95 tuumaa (valmistajan ilmoitus)                                                                                                             |
| RAM              | 2 Gt (valmistajan ilmoitus)                                                                                                                                        |
| Tallennustila    | 32 Gt eMMC (valmistajan ilmoitus)                                                                                                                                  |
| Android          | **11** (API 30), `userdebug`-koontiversio, jossa on `su`, SELinux sallivassa tilassa (omistajan raportti)                                                          |
| Releet           | **Kaksi**, 5 A kanavaa kohden ja yhteensä 10 A resistiivistä kuormaa (valmistajan ilmoitus). Gen2-profiili ohjaa releitä paneelisovelluksen versiosta 1.0.5 alkaen |
| Radiot           | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, 86P:ssä on MG21), kaksitaajuuksinen Wi‑Fi, Bluetooth LE                                                                |
| Anturit          | Valo- ja lähestymisanturi, kaiutin ja mikrofoni (valmistajan ilmoitus)                                                                                             |
| Lähde            | [Sonoffin tuotesivu](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                                     |

<a id="reported-by-an-owner"></a>

## Omistajan raportoimat tiedot

fxsml raportoi [android-tiketissä #227](https://github.com/panel-assistant/android/issues/227) seuraavat tiedot kahdesta releillä varustetusta Gen2 86 -laitteesta. Toisessa oli laiteohjelmisto `ns_relay_4.6.0` ja toisessa `ns_relay_4.7.0`. Tiedot pätevät kumpaankin laitteeseen ja poikkeavat useassa kohdassa [alkuperäisestä NSPanel Prosta](/fi/hardware/panels/sonoff/).

|                             | Gen2 86 (molemmat laitteet)                                                                                     |
| --------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Laiteohjelmisto             | `ns_relay_4.6.0` ja `ns_relay_4.7.0`                                                                            |
| Android                     | 11 (API 30), `userdebug`, `su` käytettävissä, SELinux sallivassa tilassa                                        |
| Tuote                       | `PX30_Android11`                                                                                                |
| Valo ja lähestymistunnistus | `2-0048`: `ls_stk3acx` ja `ps_stk3acx` (Sensortek). Alkuperäiset paneelit käyttävät anturia `2-0046` `stk3a5x`  |
| Kosketus                    | `1-002e`: `chsc_cap_touch`                                                                                      |
| Lähestymissignaali          | Androidin anturista binäärinen 0 tai 1, tiedostosta `/sys/class/st_psensor/psensor_value` vaihteleva raaka-arvo |
| Järjestelmän WebView        | 131.0.6778.200 asennettuna. Ei ole varmistettu, oliko versio esiasennettu vai päivitetty                        |

Lähestymisanturin lepoarvo vaihtelee kahden laitteen välillä kuten alkuperäisissäkin paneeleissa, joten vain muutos lepoarvosta on olennainen. Versiota 4.7.0 käyttävässä laitteessa raaka-arvo oli noin 5 780, kun paneelin edessä ei ollut ketään, noin 7 950 normaalilla käyttöetäisyydellä ja 28 000–36 000, kun käsi oli noin 10 cm:n päässä paneelista.

Versiossa 1.0.6 lähestymisanturin opastettua käyttöönottoa ei voinut viimeistellä kummassakaan laitteessa sen jälkeen, kun ensimmäisen sukupolven NSPanel Pro -profiili vaihtui Gen2-profiiliin. Paneelisovelluksen versio 1.0.7 sisältää Gen2-profiilin revision 1.0.2, jossa määritellään mikrofoni sekä valo- ja lähestymisanturi. Sovellus voi myös käyttää uudelleen yhteensopivaa lähestymiskalibrointia, joka on tallennettu samalle anturille aiemmassa profiilissa. Kahden laitteen raportti on ajalta ennen näitä muutoksia.

<a id="what-carries-over-from-the-86p"></a>

## Mikä toimii kuten 86P:ssä

Sonoff julkaisee Gen2:n ja alkuperäisten paneelien laiteohjelmistot samassa versiohaarassa. Julkaisu 4.7.0 kattaa molemmat. Ennen paneelisovelluksen versiota 1.0.5 sovelluksen NSPanel Pro -profiili tunnisti laitteen RK3326-emolevyn nimen perusteella. Asennus, kojelauta, näytön ohjaus ja yhteiset NSPanel Pro -toiminnot toimivat siksi kuten 86P:ssä, minkä eräs omistaja on vahvistanut Gen2-laitteella. Versiosta 1.0.5 alkaen Gen2:lla on oma profiili, joka lisää releiden ohjauksen. Android-versio, anturipiiri ja kosketusohjain poikkeavat 86P:stä edellä kuvatulla tavalla.
