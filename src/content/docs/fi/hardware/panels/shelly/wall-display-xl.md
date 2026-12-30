---
title: Shelly Wall Display XL
description: Shelly Wall Display XL:n laitetiedot. 10,1 tuuman RK3566-paneeli, Android 11, koodinimi Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 tuumaa
support: Testaamaton
root: Root-oikeuksien saatavuutta ei ole vahvistettu tässä mallissa
webview_ships_with: 'Google WebView 131.0.6778.105 ilmoittajan käyttämässä laiteohjelmistossa'
webview_can_reach: 'Ei selvitetty. Asennetun version allekirjoittajaa ja päivitystapaa ei ole varmennettu.'
released: '2025-09 (arvio)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Pysy laiteohjelmistoversiossa 2.8.5 tai sitä vanhemmassa]
**Älä vielä päivitä laiteohjelmistoversioon 2.8.6 tai sitä uudempaan.** Versiot 2.8.6 ja 2.8.7 korvaavat valitsemasi aloitusnäytön Shellyn aloitusnäytöllä. Näin käy aina, kun Shellyn sovellus suoritetaan tai aloitussovellus vaihtuu.

Et voi perua päivitystä Shellyn asetusvalikosta, koska **Poista kaikki päivitykset** -toiminto on poistettu. Katso [laiteohjelmistovaroitus](/fi/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Asenna Panel Assistant

<a id="initial-debugging-access"></a>

### Virheenkorjausyhteyden käyttöönotto

Asennus vaatii USB-virheenkorjauksen, mutta sen käyttöönottoon ei ole varmennettua tapaa XL:llä. Myöskään verkko-ADB:n käyttöä TCP-portissa 5555 ilman tietokonetta ei ole varmennettu.

1. Kysy Shellyltä, miten USB-virheenkorjaus otetaan käyttöön omalla mallillasi ja laiteohjelmistoversiollasi. Pienemmälle Shelly-paneelille [X2i:lle tarkoitettu menettely](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) on varmennettu vain kyseisellä mallilla.
2. Kun USB-virheenkorjaus toimii USB-tiedonsiirtoyhteyden kautta, käytä [USB-asennusohjelmaa](/fi/install/install-over-usb/).

<a id="what-to-expect"></a>

## Mitä voit odottaa

Kukaan ei ole vielä vahvistanut, että painikkeet, lähestyttäessä herääminen tai releen kytkentä toimivat XL:ssä.

- **Painikkeet ja herääminen lähestyttäessä:** tuki on mukana paneelisovelluksen versiosta 1.0.1 alkaen. Se vaatii [esteettömyyspalvelun](/fi/install/installing-ha-paneld/#on-the-panel), jonka sovellus ottaa käyttöön käynnistyessään.
- **Rele (sisäinen kytkin):** vaatii paneelisovelluksen version 1.1. Sovellus tarjoaa releen ohjauksen vain, jos se voi lukea releen tiedostoa ja kirjoittaa siihen ilman root-oikeuksia. Rele ei toimi, kun paneeli saa virtansa USB:stä.
- **Näyttö:** [X2i:llä tehtyihin havaintoihin](/fi/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) kuuluvat näytön täydellinen sammutus ilman root-oikeuksia sekä Takaisin- ja Aloitusnäyttö-painikkeet ilman Viimeaikaiset sovellukset -painiketta. Näitä ei ole tarkistettu XL:llä.
- **Uudelleenkäynnistys:** ei ole varmennettu, voiko paneelin käynnistää uudelleen Panel Assistantista ilman root-oikeuksia tai korotetuin oikeuksin toimivaa apupalvelua.
- **Shellyn sisäinen Home Assistant -selain:** selaimessa oli [näyttöongelmia](https://github.com/home-assistant/frontend/issues/28755) Home Assistantin käyttöliittymäversiolla 2025.12 ja version 2026.1 ennakkojulkaisulla. Järjestelmän WebView’ta käyttävä sovellus näytti näkymän oikein.

<a id="specifications"></a>

## Tekniset tiedot

[Shellyn tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                      |                                                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri     | Rockchip **RK3566**, Cortex-A55                                                                                              |
| Näyttö               | 10,1 tuumaa, 1280×800                                                                                                        |
| Android              | 11                                                                                                                           |
| ABI                  | arm64-v8a                                                                                                                    |
| WebView              | Google WebView 131.0.6778.105 raportoidussa laiteohjelmistossa                                                               |
| Laiteohjelmistohaara | **WallDisplayV2**, mukana sisäinen AppStore                                                                                  |
| Ääni                 | Dokumentaation mukaan **neljä mikrofonia** ja kaksi 2 W:n **kaiutinta**. Puhetestiä ei ole kirjattu.                         |
| Anturit              | Valoanturi ja herättävä lähestymisanturi                                                                                     |
| Rele                 | 1 lähtö                                                                                                                      |
| Root-oikeudet        | Ei selvitetty                                                                                                                |
| Julkaistu            | [Euroopassa noin 10.9.2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Omistajien ilmoittamat laitetiedot

Tiedot perustuvat [omistajien diagnostiikka- ja syötetallenteisiin](https://github.com/panel-assistant/android/issues/165). Paneeli ilmoittaa nimekseen **Shelly Blake**.

| Syötelaite     | Raportoidut tapahtumat | Selvitetyt tiedot                                                           |
| -------------- | ---------------------- | --------------------------------------------------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`      | Neljä etupainiketta ylhäältä alas                                           |
| `rk805 pwrkey` | `KEY_F10`              | Näytön virtapainike                                                         |
| `gpio_keys`    | `KEY_F5`, `KEY_F6`     | Liiketapahtumia. F5:n on päätelty tarkoittavan ”lähellä” ja F6:n ”kaukana”. |

- **Valoanturi:** antaa lukemia ilman käyttöoikeutta.
- **Lähestymisanturi:** näkyy anturiluettelossa eikä vaadi käyttöoikeutta. Kalibroituja lukemia ja herätyksen toimintaa ei ole varmennettu.
- **Lähestymisanturin raakatiedosto:** `/sys/class/st_psensor/psensor_value` puuttui.
- **Releen tiedosto:** `/sys/class/strelay/relay1`, käänteinen toiminta (`0` kytkee releen päälle).
