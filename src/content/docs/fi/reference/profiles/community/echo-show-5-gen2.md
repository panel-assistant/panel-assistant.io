---
title: Echo Show 5 Gen 2 (omistajan LineageOS-raportti)
description: Yhden omistajan havainnot vuoden 2021 Echo Show 5:stä, jossa on LineageOS 18.1. Sivulla kerrotaan, mitä ei ole varmennettu ja mitä muita paneeleita kannattaa harkita Home Assistantille.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Yksi osallistuja ilmoitti ha-paneld-sovelluksen toimivan hyvin vuoden 2021 Echo Show 5:ssä (2. sukupolvi, `cronos`), jossa oli yhteisön LineageOS 18.1 -näköistiedosto. Panel Assistant ei ole vielä varmistanut toimivuutta laitteella. Alkuperäistä Fire OS:ää ei tueta. Jos olet ostamassa näyttöä Home Assistant -kojelautaa varten, suosittelemme toista paneelia. [Osallistujan raportti](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Jos omistat laitteen jo

Raportti koskee yhtä laitetta, jossa oli valmiiksi LineageOS 18.1 (Android 11). Heinäkuun 2026 raportit osoittavat, että ha-paneld toimi Generic-profiililla ja että myöhempi alustava, sovelluksen mukana toimitettu profiili tunnisti laitteen. Home Assistant -yhteyttä, kojelaudan ja kosketuksen toimintaa, himmennystä, lepotilaa ja herätystä, ympäristön valon lukemia eikä nykyistä profiililuonnosta ole varmennettu. Raportti ei vahvista myöskään muiden Echo Show -mallien tai Kids-version toimivuutta. [Ensimmäinen raportti](https://github.com/panel-assistant/android/issues/28), [täydentävät diagnostiikkatiedot](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [alkuperäiset havainnot](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Jos paneelissasi on jo LineageOS 18.1, voit kokeilla `cronos`-mallin [YAML-luonnosta](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) [käsin tehtävän tuonnin ohjeella](/fi/reference/profiles/community/). Linkitetty 1.0:n `cronos`-luonnos käyttää jo `brightness-zero`-sammutusta ja edeltää version 1.1.0 LineageOS-tunnistetarkistuksia ja siirtymistä toimintaan ilman root-oikeuksia. Versiosta 1.1.0 alkaen MT8163-perheelle on kolme käsin tuotavaa profiilia. `community-cronos-lineageos18.yaml` (profiilirevisio `1.2.0`) lisää arvon `setting_defaults.dashboard_zoom: 85` `cronos`-mallin 960×480-näytölle. `community-amazon-echo-show-lineageos18.yaml` (profiilirevisio `1.1.0`) kattaa Echo Show 5/8 -mallit `checkers`, `cronos` ja `crown`, joissa on Solteam `JSA1214`. `community-amazon-echo-spot-lineageos18.yaml` (profiilirevisio `1.0.0`) kattaa 1. sukupolven Echo Spotin (`rook`), jossa on 2,5 tuuman pyöreä 480×480-näyttö ja TI `OPT3001` -ympäristön valoanturi (`sensors.proximity: false`). Kameran suljinpalvelua ei ole. Kaikki kolme vaativat `ro.product.system.device`-arvon ja vastaavan LineageOS-koontitunnisteen (`ro.build.display.id` tai `ro.lineage.device`), joten Fire OS:n tehdasversio ei voi täsmätä. Ne toimivat ilman root-oikeuksia (`platform.su_form: none`, `platform.app_can_su: false`) ja käyttävät Androidin `AccessibilityService`-palvelua etäkosketuksiin, kuvakaappauksiin ja navigointipalkin ohjaukseen ilman sovellustason `su`-komentoa. Näyttö sammutetaan oletuksena `brightness-zero`-menetelmällä, kunnes laitetesti osoittaa, voiko `accessibility-lock`-lukituksen jälkeen herättää näytön koskettamalla vai tarvitaanko äänenvoimakkuuspainiketta. Echo Show 5/8:n fyysisen kameran sulkimen kytkintä voi vain lukea. Koodinimi `rook` tarkoittaa 1. sukupolven Echo Spotia, ei 2. sukupolven Echo Show 8:aa. Tarkista uudelleenkäynnistyksen jälkeen aktiivinen profiili, Home Assistant -yhteys ja kaikki tarvitsemasi näyttötoiminnot ennen valvomatonta käyttöä.

Ilmoitetun taustavalon laitesolmun ja arvojen perusteella ei voi todeta, että kirkkausajuria tuetaan tai että laitteiston turvalliset rajat tunnetaan.

Jos laitteessa on alkuperäinen Fire OS, käytä sitä Echo-laitteena tai valitse Home Assistantille toinen paneeli. Projekti ei tue siirtymistä alkuperäisestä Fire OS:stä LineageOS:ään. Yhteisön ROM-versioiden ylläpito ja laitteen palautus eivät kuulu projektin tuen piiriin.

<a id="amazons-platform"></a>

## Amazonin alusta

<a id="verified-facts"></a>

### Varmennetut tiedot

Amazon ilmoittaa toimittavansa vuoden 2021 Echo Show 5:lle tietoturvapäivityksiä vähintään 31. joulukuuta 2029 asti. Amazon luettelee mallin myös Matter-älykotiohjaukseen sopivaksi. Raportoidun laitteen 5,5 tuuman näyttö ja 1 Gt RAM-muistia on syytä ottaa huomioon, jos suunnittelet runsassisältöistä kojelautaa. [Amazonin tietoturvapäivitysten luettelo](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [Amazonin Matter-yhteensopivuus](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [laiteraportti](https://github.com/panel-assistant/android/issues/28).

Amazon myy sponsoroitua mainostilaa Echo Show -laitteiden aloitusnäytöissä. Ohjesivun mukaan omistajat voivat poistaa mainosten personoinnin käytöstä, mutta sponsoroituja mainoksia voi silti näkyä. [Amazon Ads -ilmoitus](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [Amazonin mainosasetukset](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Yhteisön näkemyksiä

Osa Echo-laitteiden omistajista vastustaa maksettujen mainosten näyttämistä jo ostamissaan laitteissa ja pitää sitä laitteilla ansaitsemisen jatkamisena oston jälkeen. Osa harrastajista pitää Echo-laitteiden uudelleenkäytön rajoituksia valmistajalukkona. [Echo-omistajien keskustelu](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [harrastajien keskustelu](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### Panel Assistantin näkemys

Suosimme laitteita, joiden omistajille on dokumentoitu tapa asentaa ja käyttää omia ohjelmistoja. Pidämme ostoehtojen yksipuolisia muutoksia oston jälkeen ja laajamittaista kotitalouden tietojen keruuta kohtuuttomina. Home Assistant -kojelautaa varten painotamme dokumentoitua asennustapaa ja toimivuutta, joka on varmennettu laiteohjelmistolla, jota todella voit käyttää.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Parempia vaihtoehtoja Home Assistant -kojelautaan

Vertaile [paneelioppaassa](/fi/install/supported-panels/) kunkin mallin toimivuudesta saatavilla olevia tietoja. Tarkista tarkka malli ja laiteohjelmisto ennen ostamista. Echo on pöydälle tarkoitettu näyttö. Seinäpaneeli saattaa vaatia sopivan asennusrasian, verkkovirtakytkennän ja asentajan. Ota myös nämä kustannukset huomioon vertailussa.

Nämä Ison-Britannian myynti-ilmoitukset tarkistettiin 22. marraskuuta 2026. Hyväkuntoinen käytetty vuoden 2021 Echo Show 5 maksoi **£44.98 toimitettuna**. **Uusi** Echo Show 5 Gen 3 maksoi **£69.99**, ja vakiotoimitus riippui postinumerosta. Gen 3:n ilmoitus on erillinen hintavertailu, eikä se kerro mitään Gen 2 -yhteensopivuudesta. Kumpikaan alla hinnoitelluista uusista seinäpaneeleista ei ollut käytettyä Echoa halvempi. [Käytetyn Gen 2:n myynti-ilmoitus](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [uuden Gen 3:n myynti-ilmoitus](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Paneeli                                                                                                                              | Milloin kannattaa harkita                                                                                                                                                                                                                                               | Tarkistettu hinta                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/fi/hardware/panels/sonoff/nspanel-pro-86p/)                                                                | Kompakti seinäpaneeli muutamalle ohjaimelle. Tarkista, miten virheenkorjaus saadaan käyttöön kyseisellä laiteohjelmistolla, ja huomioi pienempi näyttö. Kyseessä on alkuperäinen 86P.                                                                                   | **£75 uutena**, ilmoituksen mukaan vakiotoimitus sisältyi hintaan. [SONOFFin myyntisivu](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                |
| [Shelly Wall Display X2i](/fi/hardware/panels/shelly/wall-display-x2i/)                                                              | Suurempi seinäpaneeli, jonka asennusta ilman root-oikeuksia on testattu tietyllä laiteohjelmistolla. Tarkista, miten virheenkorjaus otetaan ensimmäisen kerran käyttöön saamallasi laiteohjelmistoversiolla. X2i:n toimivuudesta on omaa näyttöä Shelly-tuoteperheessä. | **£159.99 uutena**, sisältää arvonlisäveron ja myyjän ehtojen mukaan oikeuttaa maksuttomaan vakiotoimitukseen Isossa-Britanniassa. [Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/fi/hardware/panels/tuya/tpa10/)                                                                                        | 10,1 tuuman seinäpaneeli suuremmalle kojelaudalle. Tarkista root-oikeudet tarjoavan laiteohjelmiston ja WebView'n vaatimukset ennen tilaamista.                                                                                                                         | Varastossa olevan laitteen hintaa toimitettuna Isoon-Britanniaan ei varmennettu.                                                                                                                                    |
| [Sonoff NSPanel Pro 120P](/fi/hardware/panels/sonoff/nspanel-pro-120p/) ja [Electron WF1589T](/fi/hardware/panels/electron/wf1589t/) | Kaksi muuta projektin testaamaa mallia. Vertaa laitesivuilta niiden rakennetta ja laiteohjelmistokohtaista asennustapaa.                                                                                                                                                | Hintaa ei ilmoiteta tässä.                                                                                                                                                                                          |
