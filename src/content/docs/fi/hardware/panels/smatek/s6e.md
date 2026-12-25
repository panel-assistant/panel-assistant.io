---
title: Smatek S6E
description: Smatek S6E:n sekä S6EPro-NZ- ja S6PE-NZ-malliversioiden laitteistotiedot.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 tuumaa, 480 × 480
support: Testaamaton
sold_as_note: Tuya Zigbee -yhdyskäytävä ja kaksi langallista relettä
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, vaihtovirta, Ethernet, RS485 ja kaksi relettä
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 ja virransyöttö Ethernetin kautta
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Kukaan ei ole vahvistanut asentaneensa Panel Assistantia tähän paneeliin tai ohjanneensa sillä paneelin releitä.

Ennen ostoa [tarkista, miten tunnistat samannäköiset mallit](/fi/hardware/panels/tuya/t6e/). `TPP01-Z`-paneelit (RK3308) käyttävät Linuxia, eikä niissä voi käyttää Panel Assistantia. Ohita sivun Android 8.1 -tarkistus S6EPro-NZ- ja S6PE-NZ-mallien kohdalla, sillä ne käyttävät Android 11:tä.

[Smatek ilmoittaa S6E:n](https://smatek.com/product/4-inch-smart-control-panel-s6e/) ominaisuuksiksi seuraavat:

- 4 tuuman näyttö, Android 8.1, 2 Gt RAM-muistia ja 8 Gt tallennustilaa
- Tuya Zigbee -yhdyskäytävä ja kaksi langallista relettä
- kaksi **mikrofonia** ja 1 W:n **kaiutin**. Puhetoimintoja ei ole testattu.

<a id="related-models"></a>

## Saman tuoteperheen mallit

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, verkkovirta, Ethernet, RS485 ja kaksi relettä.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, virransyöttö Ethernetin kautta.

<a id="panel-assistant-profile"></a>

## Panel Assistantin profiili

Panel Assistant 1.1 lisää S6E:lle `smatek-t6e-s6e`-profiilin. Profiili ei ohjaa releitä.

Versio 1.0 voi [tunnistaa `px30_evb`-paneelin virheellisesti Sonoffiksi](/fi/hardware/panels/tuya/t6e/#panel-assistant-profile). Versio 1.1 tekee edelleen saman virheen, jos paneelin tuoteversio alkaa merkkijonolla `s6_android_`.

<a id="owner-reports"></a>

## Omistajien raportit

- Yksi omistaja arveli paneelinsa käyttävän S6E-piirilevyä ja [raportoi tunnisteet `px30_evb` ja `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) laiteohjelmiston levykuvan asentamisen jälkeen.
- S6E:n omistaja [raportoi relelinjoiksi](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) `gpio114` ja `gpio115`.
