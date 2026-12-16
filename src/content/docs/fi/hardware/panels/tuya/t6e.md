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
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Android-pohjainen T6E on seinään upotettava 4 tuuman paneeli, jonka tarkkuus on 480 × 480. Smatekin mukaan siinä on Rockchip PX30, Android 8.1, 1 Gt RAM-muistia, 8 Gt tallennustilaa, 2,4 GHz:n Wi-Fi, BLE ja Tuya Zigbee -yhdyskäytävä. Rakenteeltaan samankaltaisessa [Smatek S6E:ssä](/fi/hardware/panels/smatek/s6e/) on kaksi langallista relettä. [Tuyan paneelivertailu](https://pages.tuya.com/iot/Touch-Control-Panel), [Smatek T6E:n tuotesivu](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Varo RK3308-pohjaisia Linux-paneeleja (TPP01-Z)]
Samoissa myynti-ilmoituksissa myydään ulkoisesti samanlaisia 4 tuuman Tuya-paneeleja, joissa on Rockchip RK3308 (256 Mt RAM-muistia, 256 Mt SPI NAND -tallennustilaa, Linux 5.10). Niitä myydään usein nimillä `TPP01-Z` tai Smatek `P6EL` Linux. Näissä Linux-paneeleissa ei voi ajaa Android-sovelluksia eikä Panel Assistantia. Yhteensopivia ovat vain Rockchip PX30 -mallit, joissa on Android 8.1 (`T6E`, `S6E` sekä Sznanerin `86M`, `FX` ja `F7`, joissa on 1–2 Gt RAM-muistia ja 8 Gt eMMC-tallennustilaa).
:::

<a id="also-sold-as"></a>

## Muut myyntiversiot

- Zemismart listaa 4 tuuman T6E:n EU-markkinoille Tuya- ja Alexa-versioina. [Zemismart T6E:n myyntisivu](https://www.zemismart.com/products/t6e).
- Erään Avatto T6E:n käyttöohje ilmoittaa suorittimeksi PX30:n ja käyttöjärjestelmäksi Android 8.1:n. Avatto käyttää T6E-nimeä myös Linux/RK3308B-S-versiosta nimeltä Smart Control Panel S. Tarkista käyttöjärjestelmä ja suoritin juuri kyseisen version myynti-ilmoituksesta. [Android T6E:n käyttöohje (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [Linux T6E:n tuotesivu](https://avattoeg.com/product/smart-control-panel-s/).
- Eräs jälleenmyyjä tarjoaa 4 tuuman MOES Android -paneelia nimellä T6E. [MOES T6E:n myynti-ilmoitus](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Panel Assistant -profiili

Nykyisissä julkaisuissa, joissa Sonoff NSPanel Pro -profiili tunnistetaan pelkillä yhteisillä Android-tunnisteilla, T6E tai S6E voi saada Sonoffin nimen ja asetukset. Näin voi käydä, jos mallin tai laitteen nimi sisältää tunnisteen `px30` tai `rk3326` tai tuoteversio alkaa merkkijonolla `s6_android_`. Sonoff-profiili odottaa Sonoffin Zigbee-yhdyskäytävän hakemistoa ja piilotettua Androidin omaa navigointipalkkia. Se tunnistaa eWeLink-käynnistyssovelluksen paketin. Siinä ei ole S6E:n releiden määritystä. Panel Assistant 1.1:ssä erilliset kokeelliset profiilit `smatek-t6e-s6e` (Smatek T6E/S6E) ja `sznaner-px30` (Sznaner 86M 4 tuumaa, FX 6,8 tuumaa ja F7 7 tuumaa) kattavat nämä paneelit. Ne erottelevat laitteet ajonaikaisesti, kun niiden yhteinen tunniste on `px30_evb`. Profiileja ei ole vielä varmennettu laitteilla. [Raportti laiteohjelmiston asentamisesta mahdolliseen S6E-piirilevyyn](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E:n omistajien keskustelu](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Molempien tuoteperheiden laiteohjelmistoista löytyi Android 8.1 (API 27, `arm64-v8a` ja `armeabi-v7a`), ainoana palveluntarjoajana `com.android.webview` (korkeintaan Chromium 138) ja `ISRG Root X1` -varmenne ilman `ISRG Root X2` -varmennetta. Nykyisten Home Assistant -kojelautojen käyttö API 27 -paneelilla vaatii päivitetyn `com.android.webview`-version (enintään Chromium 138) tai sisäänrakennetun renderöijän. HTTPS-ketjun täytyy päätyä X1-juureen. S6E:n laiteohjelmistossa ja omistajien raporteissa Zigbee-radio käyttää liitäntää `/dev/ttyS5` (ensin on pysäytettävä `/oem/ember-host/bin/*` ja `ty_launcher`). Valinnaisia ovat `twi.1`-väylän CHT8305-ilmastoanturi ja relelinjat `gpio114` ja `gpio115`. Sznanerin `86M`-, `FX`- ja `F7`-levykuvissa releet näkyvät polussa `/proc/vendor/relay_{first..forth}` ja Zigbee liitännässä `/dev/ttyS3`. Panel Assistantin asennusta tai rele- ja radio-ohjausta näissä malleissa ei ole vielä varmennettu laitteilla. [Zigbee-sarjaliitännän raportti](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [yhdyskäytävähakemiston raportti](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E:n releraportti](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [T6E:n laiteohjelmistojen vertailu](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
