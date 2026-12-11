---
title: Sonoff NSPanel Pro 86P
description: Sonoff NSPanel Pro 86P:n laitetiedot. Neliönmuotoinen 480×480-paneeli, jossa on Rockchip PX30 ja sisäinen Zigbee-radio.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 tuumaa, 480 × 480, vain pystysuunta
support: Täysi tuki
root: userdebug, ei adb-salasanaa. Taustavalon sammuttamiseen tarvitaan su.
webview_ships_with: 'Chromium 107 laiteohjelmistoversioilla 1.5.0 ja 3.5.1, Chromium 131 versiolla 4.0.12'
webview_can_reach: 'Chromium 138 on varmennettu käsin asennettuna avoimella userdebug-laiteohjelmistolla. Android 8:n ja 9:n ylin pääversio.'
released: '2022-09 (arvio)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**86P** on [Sonoff NSPanel Pro -sarjan](/fi/hardware/panels/sonoff/) neliönmuotoinen malli. Sen nimi viittaa EU:n 86 mm:n seinärasiaan. Tällä sivulla ovat mallin tekniset tiedot ja erot [120P:hen](/fi/hardware/panels/sonoff/nspanel-pro-120p/). Root-oikeuksien käyttöönotto, WebView’n päivitys, LED, anturit, Zigbee-yhdyskäytävä ja laiteohjelmistoversioiden erityispiirteet kuvataan [malliston sivulla](/fi/hardware/panels/sonoff/).

<a id="also-sold-as"></a>

## Muita myyntinimiä

Sonoffin luettelossa valkoisen 86P:n tunnus on **NSPanel86PW** ja tummanharmaan 86P:n tunnus **NSPanel86PB**. Katso [Sonoffin malliluettelo](https://sonoff.tech/en-us/pages/eu-data-act).

NSPanel Pro 86, NSPanel Pro 86P, NSPanel120P (tätä nimeä käytetään toisinaan myös 86P:n myynti-ilmoituksissa), NSPanel Pro Gen1, px30_evb, SN-RKPX30-NSP-01, nspanel-pro. [NSPanel Pro Gen2 86:lla](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) on oma sivunsa. Myös Tuya S6E- ja T6E-piirilevyt ovat eri laitteita.

|                   |                                                                                                                                                                                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri  | Rockchip **PX30**                                                                                                                                                                                                                                                                                        |
| Suoritin          | 4 × **Cortex-A35**, enintään **1,512 GHz** (lepotilassa 408 MHz)                                                                                                                                                                                                                                         |
| Grafiikkasuoritin | **Mali-G31** (varmennettu laitteesta)                                                                                                                                                                                                                                                                    |
| Näyttö            | **480×480**, neliö (1:1), noin 4 tuumaa, 160 dpi (mdpi, vastaa hyvin noin 170:n fyysistä ppi-tiheyttä), 60 Hz, **480×480 dp**:n piirtoalue                                                                                                                                                               |
| RAM               | **2 Gt** (käytettävissä noin 1960 Mt)                                                                                                                                                                                                                                                                    |
| Tallennustila     | eMMC, `/data` noin 3,5 Gt                                                                                                                                                                                                                                                                                |
| Android           | 8.1 (API 27)                                                                                                                                                                                                                                                                                             |
| ABI               | arm64-v8a                                                                                                                                                                                                                                                                                                |
| Radiot            | **Zigbee 3.0** (Silicon Labs EFR32 -koordinaattori, katso [malliston sivu](/fi/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi ja Bluetooth. Ei NFC:tä, infrapunaa, Ethernetiä eikä mobiiliverkkoa.                                                                                                      |
| Julkaistu         | Noin syyskuussa 2022 (arvio). Ennakkotilaukset avattiin elokuussa 2022, ja toimitusten oli määrä alkaa 20.9.2022 ([CNX Softwaren artikkeli ennakkomyynnistä, elokuu 2022](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)). |

Sekä `ro.product.model` että `ro.product.device` ilmoittavat yhteisen Rockchip-piirilevyn nimen `px30_evb`, josta 86P:tä ei voi luotettavasti erottaa 120P:stä. `ro.product.version` ilmoittaa 86P:lle ominaisen muodon `NSPanel86P_x.y.z` tai joillakin laiteohjelmistoversioilla `s6_android_x.y.z`. OTA-päivitys toimitetaan täytenä ROM-pakettina versioon **4.0.12** asti. Uudemmat luetteloidut julkaisut ovat muutospäivityksiä tai pelkkiä sovelluspäivityksiä. Katso [laiteohjelmistosivu](/fi/hardware/firmware/nspanel-pro/). 86P:n lähestymisanturin laiteohjelmisto **palautti useamman kuin kahden arvon asteikon versiossa 4.0.12**. 120P jäi kaksitilaiseksi 4.x-versioissa. Katso [Anturit](/fi/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) malliston sivulla.

:::note
Cortex-A35 on energiatehokas ydin, joka käsittelee samalla kellotaajuudella selvästi vähemmän tietoa kuin A55 (TPA10) tai A72 (WF1589T). NSPanel Pro -sarjassa on 2 Gt RAM-muistia ja sen **suorituskyky on täysin tuettujen paneelien alhaisinta tasoa**. Katso [suorituskykyvertailu](/fi/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

Verkko-ADB:n käyttö TCP-portissa 5555 ilman tietokonetta riippuu asennetusta laiteohjelmistosta. Kaikille versioille yhteistä kytkintä ei ole osoitettu. Noudata [NSPanel Pron ADB:n käyttöönotto-ohjeita](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access), myös laiteohjelmistoversiokohtaista USB-menettelyä, jos verkkoyhteyttä ei ole käytettävissä. Myöhemmät root-oikeuksien käyttöönoton vaiheet vaativat toimivan virheenkorjausyhteyden.
