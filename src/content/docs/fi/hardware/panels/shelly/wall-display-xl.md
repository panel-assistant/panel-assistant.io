---
title: Shelly Wall Display XL
description: Shelly Wall Display XL:n laitetiedot. 10,1 tuuman RK3566-paneeli, Android 11, koodinimi Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 tuumaa
support: Testaamaton
root: Tämän mallin tilannetta ei ole selvitetty
webview_ships_with: 'Google WebView 131.0.6778.105 raportoijan laiteohjelmistolla'
webview_can_reach: 'Ei selvitetty. Asennetun version allekirjoittajaa ja päivitystapaa ei ole varmennettu.'
released: '2025-09 (arvio)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Pysy laiteohjelmistoversiossa 2.8.5 tai sitä vanhemmassa]
**Älä päivitä Shelly Wall Display XL -paneelia laiteohjelmistoversioon 2.8.6 tai 2.8.7 ennen kuin yhteensopivuus on varmennettu.** Laiteohjelmistoversioissa 2.8.6 ja 2.8.7 on poistettu tarkistus, jolla tietyt mallit voitiin ohittaa, kun laitteen omistaja lukitsi aloitussovelluksen. Tilalle on lisätty `ACTION_PREFERRED_ACTIVITY_CHANGED`-tapahtuman valvonta. Aina kun Stargaten pääaktiviteetti suoritetaan tai HOME-sovellus vaihtuu, valvonta asettaa Shellyn Stargaten ehdoitta uudelleen pysyvästi ensisijaiseksi HOME-sovellukseksi. Laiteohjelmistoversio 2.8.6 poistaa myös toiminnon **Uninstall all updates**. Katso [malliston laiteohjelmistovaroitus](/fi/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Omistajat ovat toimittaneet diagnostiikkatietoja ja raakoja syötetapahtumia [XL:n tukiraporttiin](https://github.com/panel-assistant/android/issues/165).** Ne osoittavat alla luetellut laitetunnukset ja syötekoodit. Panel Assistantin painiketoiminnot, lähestymisherätys ja releen kytkentä on vielä varmennettava XL:llä. Katso [Wall Display -malliston sivulta](/fi/hardware/panels/shelly/) tietolähteet, laiteohjelmiston OTA-päivitystapa, käyttöoikeudet ja koko mallistoa koskevat tietoturvahuomiot.
:::

Wall Display XL, jonka laiteohjelmiston koodinimi on **Blake**, on 10,1 tuuman Rockchip RK3566 (Cortex-A55) -paneeli, jossa on Android 11. Se on [Shelly Wall Display -malliston](/fi/hardware/panels/shelly/) suurin ja suorituskykyisin malli. Se käyttää samaa uudempaa **WallDisplayV2**-OTA-haaraa (arm64-v8a) kuin [X1i](/fi/hardware/panels/shelly/wall-display-x1i/), [X2i](/fi/hardware/panels/shelly/wall-display-x2i/), Maverick ja Dayna. Siinä on käytettävissä sisäinen AppStore.

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

**Verkko-ADB:n käyttö TCP-portissa 5555 ilman tietokonetta: ei osoitettu tällä mallilla.** USB-virheenkorjauksen käyttöönottoa ja valmistajan valikon avaamista ei myöskään ole varmennettu tällä mallilla. [X2i:n menettely](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) on varmennettu vain X2i:llä. Yhteinen laiteohjelmisto ei osoita sen toimivan tässä mallissa. Pyydä Shellyltä oman mallisi ja laiteohjelmistoversiosi ohjeet. Käytä [USB-asennusohjelmaa](/fi/install/install-over-usb/) vasta, kun USB-virheenkorjaus ja USB-tiedonsiirtoyhteys ovat käytettävissä. Root-oikeudet mahdollistava koontiversio ei yksin ota virheenkorjausta käyttöön.

<a id="also-sold-as"></a>

## Muita myyntinimiä

Shelly Wall Display XL, laiteohjelmiston koodinimi Blake.

|                  |                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Järjestelmäpiiri | Rockchip **RK3566**, Cortex-A55                                                                                                                                                                                                                                                                                                                                                                        |
| Näyttö           | 10,1 tuumaa                                                                                                                                                                                                                                                                                                                                                                                            |
| Android          | 11                                                                                                                                                                                                                                                                                                                                                                                                     |
| Anturit          | Omistajan diagnostiikassa näkyvät Androidin valoanturi ja herättävä lähestymisanturi. `gpio_keys`-liiketapahtumat on varmennettava fyysisesti lähellä ja kaukana.                                                                                                                                                                                                                                      |
| Rele             | 1 lähtö                                                                                                                                                                                                                                                                                                                                                                                                |
| Root-oikeudet    | Tämän mallin tilannetta ei ole selvitetty. Uudemman haaran OTA-paketti ei ilmoita koontityyppiä. Tehdaslaiteohjelmistolla 2.5.4 testatussa [Wall Display X2i:ssä](/fi/hardware/panels/shelly/wall-display-x2i/) kehittäjäasetukset ja USB-virheenkorjaus voidaan avata asetussovelluksesta. Sen jälkeen adb-yhteyden voi muodostaa ilman root-oikeuksia. Toimiiko sama tällä mallilla, on testaamatta. |
| Julkaistu        | Noin syyskuussa 2025 (arvio). Shelly toi XL:n Euroopan markkinoille noin 10.9.2025 ([Notebookcheckin julkaisuartikkeli, syyskuu 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html)).                                                                                                                                                               |

:::caution
XL:n sisäisessä Home Assistant -selaimessa oli piirto- ja asetteluongelmia Home Assistantin käyttöliittymäversiolla 2025.12 ja version 2026.1 ennakkojulkaisulla. Katso [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) ja `#28746` sekä Core-yhteensopivuudesta [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665). Saman laitteen järjestelmän WebView’ta käyttävä sovellus piirsi näkymän oikein. Tämä osoittaa, että ongelma koski sisäisen selaimen WebView’ta eikä laitteen rautaa.
:::

<a id="owner-reported-hardware"></a>

## Omistajien ilmoittamat laitetiedot

[Omistajien diagnostiikka- ja syötetiedot](https://github.com/panel-assistant/android/issues/165) tunnistavat XL:n nimellä **Shelly Blake**. Raportoidussa laiteohjelmistossa näyttö on 1280×800, Android-versio 11 ja WebView Google WebView 131.0.6778.105. Syötelaitteet tunnistetaan nimien perusteella, sillä `event`-numerot voivat vaihtua käynnistysten tai mallien välillä.

| Syötelaite     | Raportoidut tapahtumat | Selvitetyt tiedot                                                                                                                                                                    |
| -------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `adc-keys`     | `KEY_F1`–`KEY_F4`      | Neljä etupainiketta ylhäältä alas                                                                                                                                                    |
| `rk805 pwrkey` | `KEY_F10`              | Näytön virtapainike                                                                                                                                                                  |
| `gpio_keys`    | `KEY_F5`, `KEY_F6`     | Liiketapahtumia. Tallenteet viittaavat siihen, että F5 tarkoittaa lähellä ja F6 kaukana. Tulkinta on vielä tarkistettava fyysisellä kokeella, jossa etäisyys merkitään havaintoihin. |

**XL:n mallikohtainen painike- ja lähestymistuki on saatavilla paneelisovelluksen versiosta 1.0.1 alkaen.** Se tunnistaa yllä olevat syötelaitteet nimeltä ja käyttää tavalliselle sovellukselle tarjottua Androidin esteettömyyspalvelua, kun palvelu on käytössä. F5 ja F6 käsitellään lähestymistapahtumina erillään kojelaudan painalluksista.

Raaoista Linuxin syötetapahtumista ei voi päätellä, toimittaako Android samat näppäintapahtumat Panel Assistantin esteettömyyspalvelulle. Tämä ilman root-oikeuksia toimiva yhteystapa vaatii tapahtumien tallennuksen laitteelta ennen painiketoimintojen tai lähestymisherätyksen varmentamista. [X2i:ssä](/fi/hardware/panels/shelly/wall-display-x2i/) ei ole fyysisiä painikkeita, joten sillä ei voi varmentaa XL:n ohjaimia.

Androidin anturipalvelu luettelee tavallisen valoanturin ja herättävän lähestymisanturin, jotka eivät vaadi käyttöoikeuksia. Omistajan tallenteessa näkyy aktiivisia valolukemia, mutta se ei osoita kalibroituja lähestymislukemia eikä herätyksen toimintaa. X2i:n anturin raakalukemat sisältävää tiedostoa `/sys/class/st_psensor/psensor_value` ei ollut tällä XL:llä.

Diagnostiikkaviennissä näkyy myös `/sys/class/strelay/relay1`. Panel Assistant 1.1:ssä XL:n profiili tarjoaa yhden releen ohjauksen tiedoston kautta käänteisellä napaisuudella. Rele kytkeytyy päälle kirjoittamalla `0`. Rele tulee näkyviin vain, jos paneelisovellus voi lukea tiedostoa ja kirjoittaa siihen ilman root-oikeuksia. Releliittimet eivät toimi, kun paneeli saa virtansa USB:stä. Tiedoston vaikutusta releeseen ei ole vielä varmennettu XL:llä. X2i:llä mitattu releen ohjaustapa ilman korotettuja oikeuksia koskee sen omaa laitteistoa ja laiteohjelmistoa.

Omistaja selvitti alkuperäisen ilmoituksen korkeasta suoritinkuormasta. Kojelauta näytti neljää kameraa. Tyhjällä kojelaudalla neljän ytimen yhteenlaskettu joutokäyntiosuus palautui noin tasolle **360 % kaikkiaan 400 %:sta**. Raportti ei osoita Panel Assistantin suoritinkuormaan liittyvää vikaa.

Uudempien Shelly-mallien oletukset perustuvat [X2i:n laiteohjelmistosta tehtyihin havaintoihin](/fi/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line). Niihin kuuluvat näytön täydellinen sammutus ilman root-oikeuksia sekä Takaisin- ja Aloitusnäyttö-toiminnot ilman Viimeaikaiset sovellukset -toimintoa. XL:n omat ohjaimet on vielä varmennettava fyysisesti. Panel Assistantin mahdollisuutta käynnistää tämä malli uudelleen ilman root-oikeuksia tai korotetuin oikeuksin toimivaa apupalvelua ei ole osoitettu.

[Wall Display -malliston sivulla](/fi/hardware/panels/shelly/) kuvataan tarkemmin käyttöoikeuksia koskevat perustelut, `WallDisplayV2`-haaran OTA-päivitysten päätepisteet ja laiteohjelmistoversioiden historia.

<a id="source"></a>

## Lähde

[Shellyn Wall Display XL -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl).
