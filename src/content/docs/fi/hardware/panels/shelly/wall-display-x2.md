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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Yhtään tämän mallin laitetta ei ole testattu.** Pyydä Shellyltä ohjeet USB-virheenkorjauksen käyttöönottoon omalla mallillasi ja laiteohjelmistoversiollasi. Kun USB-virheenkorjaus on käytössä, käytä [USB-asennusohjelmaa](/fi/install/install-over-usb/) ja USB-tiedonsiirtokaapelia.

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

[X2i:n kehittäjätilan avaaminen](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) on varmennettu vain X2i:llä. Asennusta ilman tietokonetta verkko-ADB:n kautta TCP-portissa 5555 ei ole varmennettu X2:lla.

<a id="panel-profile"></a>

## Paneelin profiili

Paneelisovelluksen versiosta 1.0.10 alkaen X2:lla on oma profiili, joka perustuu Shellyn laiteohjelmistoon. Profiilia ei ole varmennettu oikealla paneelilla. Sovellus valitsee profiilin alla olevan koodinimen tai mallinumeron perusteella. Jos paneeli ilmoittaa vain piirilevynsä nimen `e500_7731e`, se saa Shellyn vanhan yhteisen profiilin.

<a id="specifications"></a>

## Tekniset tiedot

|                      |                                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Mallinumero          | SAWD-2A1XX10EU1                                                                                                                 |
| Koodinimi            | Pegasus                                                                                                                         |
| Laitetunnus          | e500_7731e_32u_o                                                                                                                |
| Järjestelmäpiiri     | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                        |
| Näyttö               | **1440×720**, 6,9 tuumaa                                                                                                        |
| Android              | 8.1                                                                                                                             |
| ABI                  | armeabi-v7a                                                                                                                     |
| Ääni                 | **Mikrofoni** ja 0,8 W:n **kaiutin** on dokumentoitu. Puhetoimintoja ei ole testattu.                                           |
| Anturit              | Lämpötila-, kosteus-, valo- ja läheisyysanturit on dokumentoitu. Ei ole varmennettu, voivatko sovellukset lukea niiden tietoja. |
| Rele                 | 1 lähtö. Katso [releen ohjaus](/fi/hardware/panels/shelly/#built-in-sensors-and-relay).                                         |
| Root-oikeudet        | Ei selvitetty                                                                                                                   |
| Laiteohjelmistohaara | **WallDisplay** (vanha)                                                                                                         |
| Julkaistu            | Tammikuussa 2025 (arvio)                                                                                                        |

Laiteohjelmistopäivitykset ja käyttöoikeudet: [Wall Display -mallisto](/fi/hardware/panels/shelly/).

<a id="source"></a>

## Lähde

- [Shellyn Wall Display X2 -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Shellyn CES 2025 -lehdistösivu](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
