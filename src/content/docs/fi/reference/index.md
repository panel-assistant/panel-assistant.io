---
title: Tekninen viite
description: Paneelisovelluksen tekninen viite. Home Assistant -entiteetit, laiteprofiilit, tietoturvaratkaisut ja sovelluksen koostaminen.
sidebar:
  label: Yleiskatsaus
  order: 0
---

Näillä sivuilla kuvataan paneelisovelluksen toimintaa. Löydät tiedot sen rajapinnoista, paneelimallien kuvaamiseen käytettävästä profiilimuodosta ja niitä koskevista tietoturvapäätöksistä. Voit asentaa Panel Assistantin ja käyttää sitä ilman näitä tietoja.

<a id="interfaces"></a>

## Rajapinnat

- [Ohjaus ja Home Assistant -viite](/fi/reference/api/) kattaa paneelin automatisointiin tarkoitetut entiteetit ja palvelut sekä paneelin omat sivut ja päätepisteet HTTP-portissa (oletuksena 8888).
- [Tietoturvaratkaisuissa](/fi/reference/security/) kuvataan luottamusmalli, hyökkäyspinta ja tehdyt valinnat.

<a id="device-profiles"></a>

## Laiteprofiilit

- [Ajonaikaisten paneeliprofiilien ohje](/fi/reference/profiles/) kertoo, mikä profiili on ja miten sellainen kirjoitetaan, testataan ja otetaan käyttöön.
- [Profiilin muoto ja yhteensopivuus](/fi/reference/profiles/format/) on skeeman version 2 kattava kenttäviite.
- [Profiilien testaus ja vianmääritys](/fi/reference/profiles/testing/) kuvaa vaiheittaisen laitetestin ja palautustoimet.
- [Profiilien jakaminen ja kehitykseen osallistuminen](/fi/reference/profiles/sharing/) kattaa alkuperätiedot, turvallisen jakamisen ja sovelluksen mukana toimittamisen vaatimukset.
- [Laiteprofiilien arkkitehtuuri](/fi/reference/profiles/architecture/) kertoo, miten sovellus etsii profiileja, sovittaa ne laitteisiin ja ottaa ne käyttöön.
- [Yhteisön paneeliprofiilit](/fi/reference/profiles/community/) ovat profiileja, joita ei toimiteta sovelluksen mukana.
  - [Echo Show 5 Gen 2 (LineageOS)](/fi/reference/profiles/community/echo-show-5-gen2/)
  - [Lenovo ThinkSmart View (LineageOS)](/fi/reference/profiles/community/lenovo-thinksmart-view/)
  - [JBL Link View (opal)](/fi/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/fi/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 ja 10](/fi/reference/profiles/community/lenovo-smart-display/)
  - [Sunworld YC-SM55P](/fi/reference/profiles/community/sunworld-yc-sm55p/)

<a id="the-code"></a>

## Lähdekoodi

- [Kehitysympäristö](/fi/reference/development-environment/) esittelee työkalut ja koontiskriptit sekä kertoo, mitä eriytetyn version ylläpitäjän tulee tietää allekirjoittamisesta.
- [Lähdekoodikierros DeepWikissä](https://deepwiki.com/panel-assistant/android) tutustuttaa ha-paneld-sovelluksen lähdekoodiin.
