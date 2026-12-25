---
title: Sunworld YC-SM55P
description: Yhdistä Sunworld YC-SM55P Panel Assistantiin ja katso, mikä omistajan mukaan toimi.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 tuumaa, 1280 × 720
support: Yhteisön testaama
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Omistajan mukaan paneeli toimi Generic-laitteena. Sisäinen renderöijä ilmoitti, että kojelauta oli renderöity. Kosketuskäyttöä ei varmennettu erikseen.
      - behavior: proximity
        outcome: not-fitted
        notes: Omistaja vahvisti, ettei laitteessa ollut läheisyysanturia.
      - behavior: leds
        outcome: not-fitted
        notes: Omistajan mukaan laitteessa ei ollut värillisiä ledejä.
    limitations:
      - Raportti koskee Generic-profiilia. Myöhemmin julkaistu yhteisöprofiili ei osoita sen aktivoituneen eikä vahvista laitteistotukea.
      - Myyntinimi on Sunworld YC-SM55P ja piirilevy Portworld P76S01. Androidin ilmoittama alkuperäinen mallitunnus on rk3576s_u.
      - Omistaja vahvisti, ettei laitteessa ollut kameraa. Pelkät laiteohjelmiston ilmoitukset eivät osoita, että komponentti on asennettu.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

1. Yhdistä paneeli Wi-Fi- tai Ethernet-verkkoon ja katso sen IP-osoite asetuksista.
2. Valitse Panel Assistantissa **Lisää verkossasi oleva paneeli** ja anna IP-osoite ilman porttinumeroa. Panel Assistant kokeilee automaattisesti porttia 5555.

Voit myös käyttää tiedonsiirtoa tukevaa USB-kaapelia ja [USB-asennusohjelmaa](/fi/install/install-over-usb/). USB-portin sijaintia kotelossa ei ole kirjattu tähän.

Tutkitussa koontiversiossa `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02` on Android 14. USB-virheenkorjaus ja verkko-ADB TCP-portissa 5555 ovat oletuksena käytössä.

Jos virheenkorjaus ei ole paneelissasi käytössä, napauta kohtaa **Asetukset → Tietoja tabletista → Koontiversion numero** seitsemän kertaa. Avaa sitten **Järjestelmä → Kehittäjäasetukset** ja [ota virheenkorjaus käyttöön](/fi/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Jos paneeli jumittuu, katso [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Mikä toimii

Yhden omistajan mukaan kojelauta toimi Android 14:ssä Generic-profiililla. Ohjaimet ja anturit on lueteltu yllä olevassa omistajan raportissa. Toiminta voi vaihdella laiteohjelmistoversion mukaan.

<a id="before-you-buy"></a>

## Ennen ostoa

Kysy myyjältä, minkä Android-version saat. Joissakin myynti-ilmoituksissa tarjotaan Android 11:tä tai 13:a. Kummankaan toimivuutta ei ole varmennettu.

[Marraskuussa 2026 luetun AliExpress-ilmoituksen](https://www.aliexpress.com/item/1005012430488902.html) mukaan paneelissa on seuraavat ominaisuudet:

- IPS-näyttö, ei kameraa
- kaksi mikrofonia, 1 W:n kaiutin
- RJ45-verkkoliitäntä, RS485 mainitaan vain otsikossa
- virransyöttö 12 V:n tasavirralla tai Ethernetin kautta
