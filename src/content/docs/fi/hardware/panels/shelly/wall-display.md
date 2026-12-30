---
title: Shelly Wall Display (alkuperäinen)
description: Alkuperäisen Shelly Wall Displayn laitetiedot. Neljän tuuman MT6580-paneeli, Android 7, koodinimi Stargate.
vendor: Shelly
model: Wall Display (alkuperäinen)
soc: MT6580
android: '7.0'
screen: 4 tuumaa, 480 × 480
support: Selvityksessä
root: Ei selvitetty. Pohjana on userdebug-koontiversio. Root-oikeuksia ei ole varmennettu.
webview_ships_with: 'Tehdasversiota ei ole selvitetty'
webview_can_reach: 'Chromium 119.0.6045.194 Shellyn virallisella WebView-ZIP-paketilla. Uusin Android 7:n tukema Chromium-pääversio.'
released: '2023-09 (arvio)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (alkuperäinen)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Panel Assistantia ei voi asentaa tähän malliin.** Sen Android 7.0 alittaa vähimmäisvaatimuksen, joka on Android 8.0. Jos laiteohjelmiston versio on 2.3.0 tai uudempi, voit silti käyttää Shellyn [sisäänrakennettua Home Assistant -selainta](/fi/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Yhtään tämän mallin laitetta ei ole testattu. Laiteohjelmisto ja päivitykset löytyvät [Wall Display -malliston sivulta](/fi/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

Tälle mallille ei ole varmennettu tapaa ottaa USB-virheenkorjausta käyttöön. Myöskään verkko-ADB:n käyttöä TCP-portissa 5555 ilman tietokonetta ei ole varmennettu.

[X2i:n menettely](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) on varmennettu vain X2i:llä. Yhteinen laiteohjelmisto ei osoita sen toimivan tässä mallissa. Pyydä Shellyltä oman mallisi ja laiteohjelmistoversiosi ohjeet.

<a id="specification"></a>

## Tekniset tiedot

|                                |                                                                                                                                                                                                                                                     |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Malli                          | SAWD-0A1XX10EU1                                                                                                                                                                                                                                     |
| Laiteohjelmisto                | Koodinimi **Stargate**, laitetunnus `k400_mt6580_32_n`, sama vanhempi **WallDisplay**-OTA-haara kuin [X2:ssa](/fi/hardware/panels/shelly/wall-display-x2/)                                                                                          |
| Järjestelmäpiiri               | MediaTek **MT6580**                                                                                                                                                                                                                                 |
| Näyttö                         | **480×480, neliö**, 4 tuumaa                                                                                                                                                                                                                        |
| Android                        | 7.0                                                                                                                                                                                                                                                 |
| ABI                            | armeabi-v7a                                                                                                                                                                                                                                         |
| Ääni                           | Ei ole selvitetty, onko laitteessa **mikrofoni** tai **kaiutin**                                                                                                                                                                                    |
| Anturit                        | Lämpötila, kosteus ja ympäristön valo on dokumentoitu. Saatavuutta Androidin rajapinnan kautta ei ole varmennettu.                                                                                                                                  |
| Rele                           | 1 lähtö                                                                                                                                                                                                                                             |
| WebView (selainmoottori)       | Ei tavallisessa OTA-paketissa. [Shellyn erillinen ZIP-paketti](/fi/hardware/panels/shelly/#webview) asentaa paketin `com.google.android.webview` version **119.0.6045.194**, joka on Android 7:n uusin.                                             |
| Root-oikeudet (täysi hallinta) | Ei selvitetty. OTA-paketti ilmoittaa pohjaksi `userdebug`-koontiversion (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`). `adb root` saattaa siksi toimia, **jos** adb-yhteyden saa muodostettua. Tätä ei ole varmennettu laitteella. |
| Julkaistu                      | Syyskuussa 2023 (arvio). Esiteltiin ensimmäisen kerran samassa kuussa IFA-messuilla Berliinissä ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)).          |

<a id="source"></a>

## Lähde

[Shellyn Wall Display -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
