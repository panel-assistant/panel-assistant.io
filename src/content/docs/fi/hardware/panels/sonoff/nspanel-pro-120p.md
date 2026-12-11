---
title: Sonoff NSPanel Pro 120P
description: Sonoff NSPanel Pro 120P:n laitetiedot. Pystysuuntainen 750×1334-paneeli, jossa on Rockchip RK3326-S ja sisäinen Zigbee-radio.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 tuumaa, 750 × 1334, pystysuunta, myös vaakasuunta käytettävissä
support: Täysi tuki
root: userdebug, ei adb-salasanaa. Taustavalon sammuttamiseen tarvitaan su.
webview_ships_with: 'Chromium 129.0.6668.70 laiteohjelmistoversiolla 4.0.12. Muita versioita ei ole selvitetty.'
webview_can_reach: 'Chromium 138 on varmennettu käsin asennettuna avoimella userdebug-laiteohjelmistolla. Android 8:n ja 9:n ylin pääversio.'
released: '2024-08 (arvio)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

**120P** on [Sonoff NSPanel Pro -sarjan](/fi/hardware/panels/sonoff/) pitkänomainen malli. Sen nimi viittaa EU:n 120 mm:n seinärasiaan. Tällä sivulla ovat mallin tekniset tiedot ja erot [86P:hen](/fi/hardware/panels/sonoff/nspanel-pro-86p/). Root-oikeuksien käyttöönotto, WebView’n päivitys, LED, anturit, Zigbee-yhdyskäytävä ja laiteohjelmistoversioiden erityispiirteet kuvataan [malliston sivulla](/fi/hardware/panels/sonoff/).

<a id="also-sold-as"></a>

## Muita myyntinimiä

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. NSPanel Pro Gen2 sekä Tuya S6E- ja T6E-piirilevyt ovat eri laitteita.

|                   |                                                                                                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri  | Rockchip **RK3326-S** (samaa PX30/RK3326-sarjaa kuin 86P, `ro.board.platform=rk3326`, laitepuu `rockchip,px30`)                                                                                                  |
| Suoritin          | 4 × **Cortex-A35**, enintään **1,512 GHz** (lepotilassa 408 MHz)                                                                                                                                                 |
| Grafiikkasuoritin | **Mali-G31** (varmennettu laitteesta)                                                                                                                                                                            |
| Näyttö            | **750×1334** pystysuunnassa, **240 dpi** (mukautettu arvo 250), myös vaakasuunta käytettävissä. Noin 1 cm kapeampi ja pitempi kuin 86P.                                                                          |
| RAM               | **2 Gt** (käytettävissä noin 1960 Mt)                                                                                                                                                                            |
| Tallennustila     | eMMC, `/data` noin 3,5 Gt                                                                                                                                                                                        |
| Android           | 8.1 (API 27)                                                                                                                                                                                                     |
| ABI               | arm64-v8a                                                                                                                                                                                                        |
| Radiot            | **Zigbee 3.0** (Silicon Labs EFR32 -koordinaattori, katso [malliston sivu](/fi/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi ja Bluetooth. Ei NFC:tä, infrapunaa, Ethernetiä eikä mobiiliverkkoa.              |
| Julkaistu         | Noin elokuussa 2024 (arvio). Tuli myyntiin Sonoffin sivustolla noin 14.8.2024 ([haade.fr:n julkaisuartikkeli, elokuu 2024](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)). |

Sekä `ro.product.model` että `ro.product.device` ilmoittavat yhteisen Rockchip-piirilevyn nimen `px30_evb`, josta 120P:tä ei voi luotettavasti erottaa 86P:stä. `ro.product.version` ilmoittaa 120P:lle ominaisen muodon `NSPanel120P_x.y.z` (OTA-kanava `nspanel-pro-ver120`, täysi ROM `SN_3326S_750X1334_…`). Muuten OTA-pakettien muoto noudattaa 86P:n käytäntöä. Katso [laiteohjelmistosivu](/fi/hardware/firmware/nspanel-pro/). 120P:n lähestymisanturi **pysyi kaksitilaisena 4.x-versioissa**. 86P sai useamman kuin kahden arvon asteikon takaisin versiossa 4.0.12, sillä mallien ytimet eroavat toisistaan. Katso [Anturit](/fi/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) malliston sivulla. Toimivalla 120P-laitteella varmennettiin laiteohjelmistossa `NSPanel120P_3.7.1` seuraavat arvot: `wm size` 750×1334, tiheys 240 ja `ro.board.platform=rk3326`.

:::note
Cortex-A35 on energiatehokas ydin, joka käsittelee samalla kellotaajuudella selvästi vähemmän tietoa kuin A55 (TPA10) tai A72 (WF1589T). NSPanel Pro -sarjassa on 2 Gt RAM-muistia ja sen **suorituskyky on täysin tuettujen paneelien alhaisinta tasoa**. Katso [suorituskykyvertailu](/fi/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

Verkko-ADB:n käyttö TCP-portissa 5555 ilman tietokonetta riippuu asennetusta laiteohjelmistosta. Kaikille versioille yhteistä kytkintä ei ole osoitettu. Noudata [NSPanel Pron ADB:n käyttöönotto-ohjeita](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access), myös laiteohjelmistoversiokohtaista USB-menettelyä, jos verkkoyhteyttä ei ole käytettävissä. Myöhemmät root-oikeuksien käyttöönoton vaiheet vaativat toimivan virheenkorjausyhteyden.
