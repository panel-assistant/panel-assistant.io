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
    note: Android 11, verkkovirta, Ethernet, RS485 ja kaksi relettä
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 ja virransyöttö Ethernetin kautta
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Smatekin mukaan S6E on 4 tuuman Android 8.1 -paneeli, jossa on 2 Gt RAM-muistia, 8 Gt tallennustilaa, Tuya Zigbee -yhdyskäytävä ja kaksi langallista relettä. [Smatek S6E:n tuotesivu](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

<a id="related-models"></a>

## Saman tuoteperheen mallit

S6EPro-NZ on PX30-paneeli, jossa on Android 11, verkkovirta, Ethernet, RS485 ja kaksi relettä. [Smatek S6EPro-NZ:n tuotesivu](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek ilmoittaa Android 11 -pohjaisen S6PE-NZ:n soveltuvan asennuksiin, joissa virta syötetään Ethernetin kautta. [Smatek S6PE-NZ:n tuotesivu](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

<a id="owner-reports"></a>

## Omistajien raportit

Yksi omistaja arveli paneelinsa käyttävän S6E-piirilevyä ja raportoi Android-tunnisteet `px30_evb` ja `s6_android_1.0.2` laiteohjelmiston levykuvan asentamisen jälkeen. Toinen S6E:n omistaja raportoi kaksi relelinjaa, `gpio114` ja `gpio115`. Releiden ohjausta ja asennusta Panel Assistantilla ei ole varmennettu. Katso [T6E-tuoteperheen sivulta](/fi/hardware/panels/tuya/t6e/#panel-assistant-profile), miten yhteinen Android-tunniste, kuten `px30_evb`, voi johtaa Sonoff-profiilin valintaan nykyisissä julkaisuissa. Sivulla kuvataan myös Panel Assistant 1.1:een suunniteltu `smatek-t6e-s6e`-profiili ja varoitetaan RK3308-pohjaisista `TPP01-Z`-paneeleista, jotka muistuttavat Android-malleja mutta käyttävät Linuxia. [Raportti laiteohjelmiston levykuvan asennuksesta](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [releraportti](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
