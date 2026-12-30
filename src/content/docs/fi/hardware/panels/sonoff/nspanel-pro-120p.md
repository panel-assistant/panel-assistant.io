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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**120P** on [Sonoff NSPanel Pro -sarjan](/fi/hardware/panels/sonoff/) pitkänomainen malli. Sen nimi viittaa EU:n 120 mm:n seinärasiaan. Mallilla on täysi tuki.

[NSPanel Pron sivulla](/fi/hardware/panels/sonoff/) käsitellään root-oikeuksia, WebView’n päivitystä ja Zigbeetä. Jos mietit, kumman koon valitsisit, [vertaa mallia neliönmuotoiseen 86P:hen](/fi/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Ota virheenkorjaus käyttöön

Jos haluat asentaa sovelluksia tietokoneeltasi, noudata [NSPanel Pron adb-ohjeita](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access). Kokeile ensin yhteyttä verkon kautta. Asennetusta laiteohjelmistosta riippuu, voiko adb:tä käyttää verkon kautta (TCP-portti 5555).

:::caution
Yhdessä 120P-paneelissa virran syöttäminen USB-portin kautta käynnisti tehdaspäivityksen, joka poisti sovellukset ja asetukset. Käytä USB:tä vain, jos verkkoyhteyttä ei ole käytettävissä ja olet valmis ottamaan paneelin uudelleen käyttöön. Portti on piilossa kotelon sisällä.
:::

<a id="specification"></a>

## Tekniset tiedot

|                   |                                                                                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri  | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, laitepuu `rockchip,px30`)                                                                                                                             |
| Suoritin          | 4 × **Cortex-A35**, enintään **1,512 GHz** (tyhjäkäynnillä 408 MHz)                                                                                                                                      |
| Grafiikkasuoritin | **Mali-G31**                                                                                                                                                                                             |
| Näyttö            | **750×1334** pystysuunnassa, **240 dpi** (mukautettu arvo 250), myös vaakasuunta käytettävissä. Noin 1 cm kapeampi ja pitempi kuin [86P](/fi/hardware/panels/sonoff/nspanel-pro-86p/).                   |
| RAM               | **2 Gt** (käytettävissä noin 1960 Mt)                                                                                                                                                                    |
| Tallennustila     | eMMC, `/data` noin 3,5 Gt                                                                                                                                                                                |
| Android           | 8.1 (API 27)                                                                                                                                                                                             |
| ABI               | arm64-v8a                                                                                                                                                                                                |
| Radiot            | **Zigbee 3.0** (Silicon Labs EFR32 -koordinaattori, katso [Zigbee-yhdyskäytävä](/fi/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi ja Bluetooth. Ei NFC:tä, infrapunaa, Ethernetiä eikä mobiiliverkkoa. |
| Ääni              | Sisäinen **mikrofoni** ja **kaiutin**. Mikrofoni toimii [puheavustajan](/fi/manage/voice-assistant/) kanssa.                                                                                             |
| Julkaistu         | Noin 14.8.2024 (arvio, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                                                   |

Suorituskyvyltään NSPanel Pro -sarja edustaa täysin tuettujen paneelien **perustasoa**. Katso, [mitä voit odottaa hallintapaneeliltasi](/fi/hardware/panels/sonoff/#performance-expectations), ja tutustu [suorituskykyvertailuun](/fi/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Tarkista paneelisi malli

Suorita `adb shell getprop ro.product.version`. 120P:ssä vastauksen alussa on `NSPanel120P_`. Jätä `ro.product.model` ja `ro.product.device` huomiotta, sillä 86P ilmoittaa saman arvon `px30_evb`.

<a id="firmware-differences"></a>

## Laiteohjelmistojen erot

- **Lähestymisanturi:** Laiteohjelmistoversioissa 4.x anturi ilmoittaa vain, onko kohde lähellä vai kaukana. Katso [Anturit](/fi/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Täysi ROM:** [Laiteohjelmistosivulla](/fi/hardware/firmware/nspanel-pro/) ainoa täysi ROM on **4.0.12**. Muut sivulla luetellut julkaisut ovat osittaisia päivityksiä (diff) tai pelkkiä sovelluspäivityksiä.

<a id="also-sold-as"></a>

## Muita myyntinimiä

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Myös 86P:tä myydään nimellä Gen1. [NSPanel Pro Gen2](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) sekä Tuya S6E- ja T6E-piirilevyt ovat eri laitteita.
