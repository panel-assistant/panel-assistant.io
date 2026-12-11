---
title: Shelly Wall Display X2
description: Shelly Wall Display X2:n laitetiedot. 6,9 tuuman SC7731E-paneeli, Android 8.1, koodinimi Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 tuumaa, 1440 × 720
support: Testaamaton
root: Tämän mallin tilannetta ei ole selvitetty
webview_ships_with: 'Ei selvitetty'
webview_can_reach: 'Ei selvitetty. Mallille ei ole varmennettua tapaa päivittää WebView-toteutusta.'
released: '2025-01 (arvio)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Yhtään tämän mallin laitetta ei ole testattu.** Panel Assistant valitsee mallille mukana toimitettavan vanhempien Shelly-mallien profiilin, jota ei ole vielä käytetty yhdelläkään X2:lla. Katso [Wall Display -malliston sivulta](/fi/hardware/panels/shelly/) tietolähteet, laiteohjelmiston OTA-päivitystapa, käyttöoikeudet ja koko mallistoa koskevat tietoturvahuomiot.
:::

Wall Display X2, jonka laiteohjelmiston koodinimi on **Pegasus**, on 6,9 tuuman 1440×720-paneeli, jossa on Spreadtrum/UNISOC SC7731E (Cortex-A7) ja Android 8.1. Se käyttää samaa vanhempaa **WallDisplay**-OTA-haaraa (armeabi-v7a) kuin [alkuperäinen malli](/fi/hardware/panels/shelly/wall-display/).

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

**Verkko-ADB:n käyttö TCP-portissa 5555 ilman tietokonetta: ei osoitettu tällä mallilla.** USB-virheenkorjauksen käyttöönottoa ja valmistajan valikon avaamista ei myöskään ole varmennettu tällä mallilla. [X2i:n menettely](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) on varmennettu vain X2i:llä. Yhteinen laiteohjelmisto ei osoita sen toimivan tässä mallissa. Pyydä Shellyltä oman mallisi ja laiteohjelmistoversiosi ohjeet. Käytä [USB-asennusohjelmaa](/fi/install/install-over-usb/) vasta, kun USB-virheenkorjaus ja USB-tiedonsiirtoyhteys ovat käytettävissä. Root-oikeudet mahdollistava koontiversio ei yksin ota virheenkorjausta käyttöön.

<a id="also-sold-as"></a>

## Muita myyntinimiä

Shelly Wall Display X2, SAWD-2A1XX10EU1, laiteohjelmiston koodinimi Pegasus, laitetunnus e500_7731e_32u_o.

|                  |                                                                                                                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                                                                                                                                            |
| Näyttö           | **1440×720**, 6,9 tuumaa                                                                                                                                                                                                                                            |
| Android          | 8.1                                                                                                                                                                                                                                                                 |
| ABI              | armeabi-v7a                                                                                                                                                                                                                                                         |
| Anturit          | Lämpötila, kosteus, ympäristön valo ja lähestyminen on dokumentoitu. Saatavuutta Androidin rajapinnan kautta ei ole varmennettu.                                                                                                                                    |
| Rele             | 1 lähtö                                                                                                                                                                                                                                                             |
| Root-oikeudet    | Tämän mallin tilannetta ei ole selvitetty. Juuri tämän mallin OTA-koontityypistä ei ole näyttöä.                                                                                                                                                                    |
| Julkaistu        | Noin tammikuussa 2025 (arvio). Julkistettiin Shellyn Gen4-sarjan yhteydessä CES 2025 -messuilla ([Shellyn oma CES 2025 -lehdistötiedote](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)). |

[Wall Display -malliston sivulla](/fi/hardware/panels/shelly/) kuvataan tarkemmin käyttöoikeuksia koskevat perustelut, `WallDisplay`-haaran OTA-päivitysten päätepisteet ja laiteohjelmistoversioiden historia.

<a id="source"></a>

## Lähde

[Shellyn Wall Display X2 -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2).
