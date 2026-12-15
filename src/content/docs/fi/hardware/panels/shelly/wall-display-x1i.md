---
title: Shelly Wall Display X1i
description: Shelly Wall Display X1i:n laitetiedot. Neljän tuuman RK3326-S-paneeli, Android 11, koodinimi Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 tuumaa, 720 × 720
support: Testaamaton
root: Tämän mallin tilannetta ei ole selvitetty
webview_ships_with: 'Ei selvitetty'
webview_can_reach: 'Ei selvitetty. Mallille ei ole varmennettua tapaa päivittää WebView-toteutusta.'
released: '2026-07 (arvio)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Pysy laiteohjelmistoversiossa 2.8.5 tai sitä vanhemmassa]
**Älä päivitä Shelly Wall Display X1i -paneelia laiteohjelmistoversioon 2.8.6 tai 2.8.7 ennen kuin yhteensopivuus on varmennettu.** Laiteohjelmistoversioissa 2.8.6 ja 2.8.7 on poistettu tarkistus, jolla tietyt mallit voitiin ohittaa, kun laitteen omistaja lukitsi aloitussovelluksen. Tilalle on lisätty `ACTION_PREFERRED_ACTIVITY_CHANGED`-tapahtuman valvonta. Aina kun Stargaten pääaktiviteetti suoritetaan tai HOME-sovellus vaihtuu, valvonta asettaa Shellyn Stargaten ehdoitta uudelleen pysyvästi ensisijaiseksi HOME-sovellukseksi. Laiteohjelmistoversio 2.8.6 poistaa myös toiminnon **Uninstall all updates**. Katso [malliston laiteohjelmistovaroitus](/fi/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Yhtään tämän mallin laitetta ei ole testattu.** Katso [Wall Display -malliston sivulta](/fi/hardware/panels/shelly/) tietolähteet, laiteohjelmiston OTA-päivitystapa, käyttöoikeudet ja koko mallistoa koskevat tietoturvahuomiot.
:::

Wall Display X1i, jonka laiteohjelmiston koodinimi on **Cally**, on neljän tuuman 720×720-paneeli, jossa on Rockchip RK3326-S (Cortex-A35) ja Android 11. Se käyttää samaa uudempaa **WallDisplayV2**-OTA-haaraa (arm64-v8a) kuin [X2i](/fi/hardware/panels/shelly/wall-display-x2i/), [XL](/fi/hardware/panels/shelly/wall-display-xl/), Maverick ja Dayna. Siinä on käytettävissä sisäinen AppStore.

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

**Verkko-ADB:n käyttö TCP-portissa 5555 ilman tietokonetta: ei osoitettu tällä mallilla.** USB-virheenkorjauksen käyttöönottoa ja valmistajan valikon avaamista ei myöskään ole varmennettu tällä mallilla. [X2i:n menettely](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) on varmennettu vain X2i:llä. Yhteinen laiteohjelmisto ei osoita sen toimivan tässä mallissa. Pyydä Shellyltä oman mallisi ja laiteohjelmistoversiosi ohjeet. Käytä [USB-asennusohjelmaa](/fi/install/install-over-usb/) vasta, kun USB-virheenkorjaus ja USB-tiedonsiirtoyhteys ovat käytettävissä. Root-oikeudet mahdollistava koontiversio ei yksin ota virheenkorjausta käyttöön.

<a id="also-sold-as"></a>

## Muita myyntinimiä

Shelly Wall Display X1i, laiteohjelmiston koodinimi Cally.

|                  |                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Järjestelmäpiiri | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                                                                                                                                                                                                                                      |
| Näyttö           | **720×720**, neliö, 4 tuumaa                                                                                                                                                                                                                                                                                                                                                                           |
| Android          | 11                                                                                                                                                                                                                                                                                                                                                                                                     |
| ABI              | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                              |
| Anturit          | Ympäristön valo ja lähestyminen on dokumentoitu. Ei lämpötila- tai kosteusanturia. Saatavuutta Androidin rajapinnan kautta ei ole varmennettu.                                                                                                                                                                                                                                                         |
| Rele             | Vaihdettava pohja. Vakiona yksi lähtö, lisävarusteena kahden lähdön pohja.                                                                                                                                                                                                                                                                                                                             |
| Root-oikeudet    | Tämän mallin tilannetta ei ole selvitetty. Uudemman haaran OTA-paketti ei ilmoita koontityyppiä. Tehdaslaiteohjelmistolla 2.5.4 testatussa [Wall Display X2i:ssä](/fi/hardware/panels/shelly/wall-display-x2i/) kehittäjäasetukset ja USB-virheenkorjaus voidaan avata asetussovelluksesta. Sen jälkeen adb-yhteyden voi muodostaa ilman root-oikeuksia. Toimiiko sama tällä mallilla, on testaamatta. |
| Julkaistu        | Noin heinäkuussa 2026 (arvio). Shelly julkisti X1i:n 15.7.2026 ([TechBuzz Irelandin julkaisuartikkeli, heinäkuu 2026](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/)).                                                                                                                                                       |

Panel Assistant 1.0:sta alkaen X1i käyttää Shellyn yhteistä profiilia, joka hyödyntää [X2i:llä](/fi/hardware/panels/shelly/wall-display-x2i/) tästä laiteohjelmistosta tehtyjä havaintoja. X2i:llä näyttö sammui kokonaan ilman root-oikeuksia, ja Takaisin- ja Aloitusnäyttö-toiminnot toimivat, mutta viimeaikaisten sovellusten näkymä ei ollut käytettävissä. X1i:n omat anturit tarkistetaan paneelissa Panel Assistantin käynnistyessä. Toimintaa ei ole vielä varmennettu yhdelläkään X1i:llä, joten omistajien raportit ovat tervetulleita. Katso [Mitä X2i kertoo muista malleista](/fi/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

[Wall Display -malliston sivulla](/fi/hardware/panels/shelly/) kuvataan tarkemmin käyttöoikeuksia koskevat perustelut, `WallDisplayV2`-haaran OTA-päivitysten päätepisteet ja laiteohjelmistoversioiden historia.

<a id="source"></a>

## Lähde

[Shellyn Wall Display X1i -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
