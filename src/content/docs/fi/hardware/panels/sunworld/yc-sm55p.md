---
title: Sunworld YC-SM55P
description: Omistajan raportoima Sunworld YC-SM55P:n kojelautayhteensopivuus ja rajatut testitulokset.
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
        notes: Omistajan mukaan laitteessa ei ollut värillisiä LEDejä.
    limitations:
      - Raportti koskee Generic-profiilia. Myöhemmin julkaistu yhteisöprofiili ei osoita sen aktivoituneen eikä vahvista laitteistotukea.
      - Myyntinimi on Sunworld YC-SM55P ja piirilevy Portworld P76S01. Androidin ilmoittama raakamalli on rk3576s_u.
      - Omistaja vahvisti, ettei laitteessa ollut kameraa. Pelkät laiteohjelmiston ilmoitukset eivät osoita, että komponentti on asennettu.
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
---

Omistaja raportoi kojelaudan perustason yhteensopivuudesta Generic-profiililla. Yksittäisten ohjainten ja anturien tulokset on eritelty alla. Kyseessä ei ole laitteiston penkkitesti eikä väite kaikkien laiteohjelmistoversioiden toiminnasta.

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden ensimmäinen käyttöönotto

Tutkitussa Android 14 -koontiversiossa (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`) paneelissa on vakio-Android 14 (`Launcher3QuickStep` ja Androidin oma Asetukset-sovellus ilman valmistajan kioskilukitusta). **Sekä USB-virheenkorjaus että verkko-ADB TCP-portissa 5555 ovat heti käytössä.** Yhdistä paneeli Wi-Fi- tai Ethernet-verkkoon, katso sen IP-osoite asetuksista ja anna Panel Assistantille osoite `<ip>:5555`. Voit myös kytkeä tiedonsiirtoa tukevan USB-kaapelin ja käyttää [USB-asennusohjelmaa](/fi/install/install-over-usb/). Käytettävissä on myös Android 14:n tavallinen valikkopolku **Asetukset → Tietoja tabletista → Koontiversion numero** (napauta seitsemän kertaa) → **Järjestelmä → Kehittäjäasetukset**.

Myynti-ilmoituksissa tarjotaan myös Android 11- ja 13-versioita, joiden laiteohjelmistoa ei ole varmennettu. Tarkista ennen tilaamista, minkä Android-version ostat. Jos paneeli jumittuu, katso [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/).

<a id="published-specifications"></a>

## Julkaistut tekniset tiedot

AliExpress-ilmoitus, jossa tuotemerkiksi on merkitty Sunworld, kuvaa laitteen 5,5 tuuman 1280 × 720 IPS-näytöllä, kahdella mikrofonilla, 1 W:n kaiuttimella ja RJ45-liitännällä varustetuksi. Kameraa ei ilmoituksen mukaan ole. Virransyöttö on 12 V DC tai Ethernetin kautta. Ilmoituksen otsikossa mainitaan myös RS485. Myyjät ilmoittavat paneelin käyttöjärjestelmäksi Android 11:n tai 13:n. Yllä oleva omistajan raportti koskee Android 14 -laitetta. Kyseessä ovat marraskuussa 2026 luetut myyjän tiedot, eivät mittaustulokset. [Myynti-ilmoitus](https://www.aliexpress.com/item/1005012430488902.html).
