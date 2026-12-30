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
webview_can_reach: 'Chromium 138:n manuaalinen asennus on vahvistettu avoimella userdebug-laiteohjelmistolla. Se on uusin Android 8:n ja 9:n tukema Chromium-pääversio.'
released: '2022-09 (arvio)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Ota virheenkorjaus käyttöön

Yhdistä tietokone paneeliin noudattamalla laiteohjelmistoversiosi mukaisia [NSPanel Pron virheenkorjausohjeita](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access). Kokeile ensin verkkoyhteyttä, sillä USB-portti on kotelon sisällä. Jos paneeliin ei saa yhteyttä verkon kautta, noudata USB-yhteyden ohjeita.

[NSPanel Pron sivulla](/fi/hardware/panels/sonoff/) käsitellään myös WebView’n päivitystä, LED-valoa, antureita, Zigbeetä ja laiteohjelmiston erityispiirteitä.

<a id="specifications"></a>

## Tekniset tiedot

|                   |                                                                                                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri  | Rockchip **PX30**                                                                                                                                                                   |
| Suoritin          | 4 × **Cortex-A35**, enintään **1,512 GHz**                                                                                                                                          |
| Grafiikkasuoritin | **Mali-G31**                                                                                                                                                                        |
| Näyttö            | **480×480, neliö** (1:1), noin 4 tuumaa, 160 dpi (mdpi, fyysinen pikselitiheys noin 170 ppi), 60 Hz, **480×480 dp**:n piirtoalue                                                    |
| RAM               | **2 Gt** (käytettävissä noin 1960 Mt)                                                                                                                                               |
| Tallennustila     | eMMC, `/data` noin 3,5 Gt                                                                                                                                                           |
| Android           | 8.1 (API 27)                                                                                                                                                                        |
| ABI               | arm64-v8a                                                                                                                                                                           |
| Radiot            | **Zigbee 3.0** ([Silicon Labs EFR32 -koordinaattori](/fi/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi ja Bluetooth. Ei NFC:tä, infrapunaa, Ethernetiä eikä mobiiliverkkoa.       |
| Ääni              | Sisäinen **mikrofoni** ja **kaiutin**. Mikrofoni toimii [ääniavustajan](/fi/manage/voice-assistant/) kanssa.                                                                        |
| Julkaistu         | Toimitusten oli määrä alkaa 20.9.2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

NSPanel Pro -sarjan suorituskyky on täysin tuettujen paneelien alhaisinta tasoa. Katso [suorituskykyvertailu](/fi/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Tarkista paneelisi malli

**86P** on ensimmäisen sukupolven neliönmuotoinen NSPanel Pro. Sen nimi viittaa EU:n 86 mm:n seinärasiaan. [120P](/fi/hardware/panels/sonoff/nspanel-pro-120p/) on korkea malli. Myös [NSPanel Pro Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) on neliönmuotoinen, mutta siinä on kaksi relettä ja Android 11.

- **86P:n ja 120P:n erottaminen ohjelmallisesti:** suorita `adb shell getprop ro.product.version`. 86P ilmoittaa arvon `NSPanel86P_x.y.z` tai joillakin laiteohjelmistoversioilla `s6_android_x.y.z`. Älä käytä tunnistamiseen arvoja `ro.product.model` ja `ro.product.device`, sillä molemmat paneelit ilmoittavat kummankin arvoksi `px30_evb`.
- **Sonoffin mallinumerot:** **NSPanel86PW** on valkoinen ja **NSPanel86PB** tummanharmaa ([Sonoffin malliluettelo](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Muita myyntinimiä:** NSPanel Pro 86 ja NSPanel Pro Gen1. Myös 120P:tä myydään nimellä Gen1.
- **Muita nimiä:** SN-RKPX30-NSP-01 ja nspanel-pro. 86P:n myynti-ilmoituksissa käytetään toisinaan nimeä NSPanel120P, joten tarkista, että näyttö on neliönmuotoinen.

Tuya S6E- ja T6E-piirilevyt ovat eri laitteita. Myös S6E:ksi epäilty laite [ilmoitti arvon `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) laiteohjelmiston vaihdon jälkeen.

<a id="firmware"></a>

## Laiteohjelmisto

Täydet ROM-paketit on luetteloitu versioon **3.0.0** asti sekä versiolle **4.0.12**. Muut [laiteohjelmistosivulla](/fi/hardware/firmware/nspanel-pro/) luetellut julkaisut ovat muutospäivityksiä tai pelkkiä sovelluspäivityksiä.

Laiteohjelmistoversio **4.0.12** palautti 86P:n [lähestymisanturin etäisyyslukemat](/fi/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
