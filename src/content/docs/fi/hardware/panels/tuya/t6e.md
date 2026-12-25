---
title: Tuya T6E
description: Neljän tuuman Android T6E:n laitteistotiedot, myyntiversiot ja Panel Assistant -profiilin rajoitukset.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 tuumaa, 480 × 480
support: Testaamaton
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 ja Tuya Zigbee
  - brand: Zemismart
    name: T6E
    note: Neljän tuuman paneeli EU-markkinoille
  - brand: Avatto
    name: T6E
    note: Android-versio PX30-suorittimella
  - brand: MOES
    name: T6E
    note: Neljän tuuman Android-versio
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Tarkista ennen ostoa, että myynti-ilmoituksessa mainitaan **Rockchip PX30** ja **Android 8.1**. Panel Assistantin toimintaa ei ole vielä varmennettu yhdelläkään T6E-paneelilla.

Jotkin 4 tuuman Tuya-paneelit näyttävät samanlaisilta, mutta niissä on Linux eikä niissä voi käyttää Panel Assistantia. Jälleenmyyjät myyvät molempia versioita samoissa myynti-ilmoituksissa. Linux-versioiden mallimerkintä on yleensä `TPP01-Z` tai Smatek `P6EL`, ja niissä on Rockchip RK3308 ja 256 Mt RAM-muistia.

<a id="hardware"></a>

## Laitteisto

Smatekin mukaan paneelissa on seuraavat osat. Muiden merkkien paneelit voivat poiketa näistä.

- Seinään upotettava 4 tuuman näyttö, 480 × 480
- 1 Gt RAM-muistia ja 8 Gt tallennustilaa
- 2,4 GHz:n Wi-Fi, Bluetooth Low Energy (BLE) ja Tuya Zigbee -yhdyskäytävä
- Kaksi **mikrofonia** ja 1 W:n **kaiutin**. Puhetoimintoja ei ole testattu.

Lähteet: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Muut myyntiversiot

- [Zemismart](https://www.zemismart.com/products/t6e): 4 tuuman paneeli EU-markkinoille, Tuya- tai Alexa-versio.
- Avatto: yhdessä T6E-mallissa on [PX30 ja Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Toisessa T6E-mallissa, [Smart Control Panel S:ssä](https://avattoeg.com/product/smart-control-panel-s/), on Linux ja RK3308B-S.
- MOES: [jälleenmyyjän myynti-ilmoituksen](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548) mukaan 4 tuuman Android T6E.

<a id="panel-assistant-profile"></a>

## Panel Assistant -profiili

Käytä Panel Assistantin versiota 1.1 tai uudempaa. Se tunnistaa nämä paneelit ja ottaa käyttöön jommankumman kahdesta kokeellisesta profiilista. Profiileja ei ole varmennettu oikeilla paneeleilla:

- `smatek-t6e-s6e`: Smatek T6E ja sen sukulaismalli [S6E](/fi/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M 4 tuumaa, FX 6,8 tuumaa ja F7 7 tuumaa

Profiilit eivät ohjaa releitä eivätkä Zigbee-radiota.

**Väärä profiili:** versiota 1.1 vanhemmat julkaisut voivat antaa T6E:lle tai S6E:lle Sonoff NSPanel Pron nimen ja asetukset. Näin käy edelleen versiossa 1.1, jos tuoteversio alkaa merkkijonolla `s6_android_` tai paneeliin on asennettu eWeLink-ohjelmisto. Raportit: [paneeli, jonka laiteohjelmisto on vaihdettu, mahdollisesti S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E:n omistaja](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** nykyiset Home Assistant -kojelaudat vaativat uudemman `com.android.webview`-version kuin paneeliin on esiasennettu. Uusin paneelin tukema versio on Chromium 138. [WebView’n päivitystä](/fi/hardware/guides/update-the-webview/) ei ole varmennettu tällä paneelilla.

**HTTPS:** Let's Encrypt -varmenteen varmenneketjun on päätyttävä juurivarmenteeseen `ISRG Root X1`, koska laiteohjelmistosta puuttuu `ISRG Root X2`. [Korjaa varmennevirhe](/fi/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Raportoidut kytkennät

| Osa           | S6E                                    | Sznaner 86M, FX ja F7               |
| ------------- | -------------------------------------- | ----------------------------------- |
| Zigbee-radio  | `/dev/ttyS5`                           | `/dev/ttyS3`                        |
| Releet        | `gpio114` ja `gpio115` (valinnaiset)   | `/proc/vendor/relay_{first..forth}` |
| Ilmastoanturi | CHT8305 `twi.1`-väylässä (valinnainen) | Ei kirjattu                         |

S6E:ssä `/oem/ember-host/bin/*` ja `ty_launcher` on pysäytettävä, ennen kuin muut ohjelmistot voivat käyttää Zigbee-radiota.

Tiedot perustuvat laiteohjelmiston analyysiin ja omistajien raportteihin: [Zigbee-sarjaliitäntä](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [yhdyskäytävän hakemisto](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E:n releet](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [T6E:n laiteohjelmistojen vertailu](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
