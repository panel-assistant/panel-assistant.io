---
title: Shelly Wall Display (alkuperäinen)
description: Alkuperäisen Shelly Wall Displayn laitetiedot. Neljän tuuman MT6580-paneeli, Android 7, koodinimi Stargate.
vendor: Shelly
model: Wall Display (alkuperäinen)
soc: MT6580
android: '7.0'
screen: 4 tuumaa, 480 × 480
support: Selvityksessä
root: Ei selvitetty. OTA-paketti ilmoittaa pohjaksi userdebug-koontiversion. Root-oikeuksia ei ole varmennettu.
webview_ships_with: 'Tehdasversiota ei ole selvitetty'
webview_can_reach: 'Chromium 119.0.6045.194 Shellyn virallisella WebView-ZIP-paketilla. Android 7:n ylin pääversio.'
released: '2023-09 (arvio)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (alkuperäinen)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Vain selvitystietoa. Yhtään tämän mallin laitetta ei ole testattu.** Katso [Wall Display -malliston sivulta](/fi/hardware/panels/shelly/) tietolähteet, laiteohjelmiston OTA-päivitystapa, käyttöoikeudet ja koko mallistoa koskevat tietoturvahuomiot.
:::

:::caution
**Laitteessa toimitetaan Android 7.0**, joka alittaa Panel Assistantin vaatiman Androidin vähimmäisversion.
:::

Alkuperäinen Wall Display, jonka laiteohjelmiston koodinimi on **Stargate**, on [Shelly Wall Display -malliston](/fi/hardware/panels/shelly/) perustason malli. Se on neljän tuuman 480×480-paneeli, jossa on MediaTek MT6580 ja Android 7. Se käyttää samaa vanhempaa **WallDisplay**-OTA-haaraa (armeabi-v7a) kuin [X2](/fi/hardware/panels/shelly/wall-display-x2/).

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

**Verkko-ADB:n käyttö TCP-portissa 5555 ilman tietokonetta: ei osoitettu tällä mallilla.** USB-virheenkorjauksen käyttöönottoa ja valmistajan valikon avaamista ei myöskään ole varmennettu tällä mallilla. [X2i:n menettely](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) on varmennettu vain X2i:llä. Yhteinen laiteohjelmisto ei osoita sen toimivan tässä mallissa. Pyydä Shellyltä oman mallisi ja laiteohjelmistoversiosi ohjeet. Virheenkorjausyhteyskään ei mahdollista asennusta. Android 7.0 alittaa Panel Assistantin vähimmäisvaatimuksen, joten paneelisovellusta ei voi asentaa tähän malliin millään asennustavalla.

<a id="also-sold-as"></a>

## Muita myyntinimiä

Shelly Wall Display, SAWD-0A1XX10EU1, laiteohjelmiston koodinimi Stargate, laitetunnus k400_mt6580_32_n.

|                  |                                                                                                                                                                                                                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Järjestelmäpiiri | MediaTek **MT6580**                                                                                                                                                                                                                                                                                          |
| Näyttö           | **480×480**, neliö, 4 tuumaa                                                                                                                                                                                                                                                                                 |
| Android          | 7.0                                                                                                                                                                                                                                                                                                          |
| ABI              | armeabi-v7a                                                                                                                                                                                                                                                                                                  |
| Anturit          | Lämpötila, kosteus ja ympäristön valo on dokumentoitu. Saatavuutta Androidin rajapinnan kautta ei ole varmennettu.                                                                                                                                                                                           |
| Rele             | 1 lähtö                                                                                                                                                                                                                                                                                                      |
| WebView          | Ei tavallisessa OTA-paketissa. Shelly julkaisee erillisen ZIP-paketin, joka asentaa paketin `com.google.android.webview` version **119.0.6045.194**.                                                                                                                                                         |
| Root-oikeudet    | Tämän mallin tilannetta ei ole selvitetty. OTA-paketti ilmoittaa pohjaksi `userdebug`-koontiversion (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`). `adb root` saattaa toimia, **jos** adb-yhteyden saa muodostettua. Tätä ei ole varmennettu laitteella.                                    |
| Julkaistu        | Noin syyskuussa 2023 (arvio). Shelly esitteli Wall Displayn ensimmäisen kerran IFA-messuilla Berliinissä syyskuussa 2023 ([Maison et Objet Domotiquen artikkeli Shellyn IFA 2023 -mallistosta](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)). |

[Wall Display -malliston sivulla](/fi/hardware/panels/shelly/) kuvataan tarkemmin käyttöoikeuksia koskevat perustelut, `WallDisplay`-haaran OTA-päivitysten päätepisteet ja laiteohjelmistoversioiden historia.

<a id="source"></a>

## Lähde

[Shellyn Wall Display -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
