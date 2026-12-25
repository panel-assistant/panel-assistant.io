---
title: Viiteopas
description: Paneelisovelluksen tekninen viiteopas käsittelee Home Assistant -entiteettejä, laiteprofiileja, tietoturvaratkaisuja ja sovelluksen koontia.
sidebar:
  label: Yleiskatsaus
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Et tarvitse näitä sivuja Panel Assistantin asentamiseen.

<a id="control-and-security"></a>

## Ohjaus ja tietoturva

- [Ohjauksen ja Home Assistantin viiteopas](/fi/reference/api/) kattaa paneelin automatisointiin tarkoitetut entiteetit ja palvelut sekä paneelin omat verkkosivut ja päätepisteet HTTP-portissa (oletuksena 8888).
- [Tietoturvaratkaisut](/fi/reference/security/) -sivulla kerrotaan, kehen paneeli luottaa, mitä se avaa verkossasi ja miten voit rajoittaa pääsyä.

<a id="device-profiles"></a>

## Laiteprofiilit

- [Yhteisön paneeliprofiilit](/fi/reference/profiles/community/) ovat käsin tuotavia luonnoksia lähinnä paneeleille, joille ei ole sisäänrakennettua profiilia. Tarkista ensin [tuetut paneelit](/fi/install/supported-panels/).
  - [Echo Show 5 Gen 2 (LineageOS)](/fi/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/fi/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/fi/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 ja 10](/fi/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/fi/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/fi/reference/profiles/community/sunworld-yc-sm55p/)
- [Ajonaikaisten paneeliprofiilien ohje](/fi/reference/profiles/) kertoo, mikä profiili on ja miten kirjoitat, testaat ja otat käyttöön oman profiilisi.
- [Profiilin muoto ja yhteensopivuus](/fi/reference/profiles/format/) -sivulla kuvataan schema-2-muodon kentät ja säännöt.
- [Profiilien testaus ja vianmääritys](/fi/reference/profiles/testing/) -sivulla kuvataan laitteistotestit ja palautustoimet.
- [Profiilien jakaminen ja kehitykseen osallistuminen](/fi/reference/profiles/sharing/) -sivulla kerrotaan, miten jaat profiilin turvallisesti ja ehdotat sitä paneelisovellukseen.
- [Laiteprofiilien arkkitehtuuri](/fi/reference/profiles/architecture/) kertoo, miten sovellus valitsee profiilin.

<a id="the-code"></a>

## Lähdekoodi

- [Kehitysympäristö](/fi/reference/development-environment/) kattaa työkaluketjun, koontiskriptit ja eriytettyjen versioiden allekirjoittamisen.
- [Lähdekoodikierros DeepWikissä](https://deepwiki.com/panel-assistant/android).
