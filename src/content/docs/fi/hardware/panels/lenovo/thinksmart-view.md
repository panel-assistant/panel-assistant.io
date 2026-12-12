---
title: Lenovo ThinkSmart View
description: Omistajan ilmoittama kojelautayhteensopivuus ja rajatut testitulokset Lenovo ThinkSmart View -paneelista, jossa on LineageOS 8.1.
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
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
        notes: Omistajan mukaan kaikki toimi näytön sammuttamista lukuun ottamatta. Kosketusohjauksen toimivuutta ei varmistettu erikseen.
      - behavior: brightness
        outcome: works
        notes: Himmennys toimi, kun järjestelmäasetusten muokkausoikeus oli myönnetty.
      - behavior: sleep-wake
        outcome: fails
        notes: Generic-profiililla kojelauta näkyi valaistuna vielä kirkkauden nolla-arvolla. Tässä laiteohjelmistossa ei ole taustavalon ohjausta, jolla näytön voisi sammuttaa.
    limitations:
      - Paneelissa on Lenovon oman laiteohjelmiston tilalla yhteisön LineageOS 8.1 -laiteohjelmisto ja root-oikeudet. Lukituksen avaaminen ja toisen laiteohjelmiston asentaminen eivät kuulu Panel Assistantin tukeen.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: Yhteisöprofiililla paneelia pystyi himmentämään, sen näytön pystyi sammuttamaan kokonaan ja paneelin pystyi herättämään Home Assistantista. Kosketus ei herätä paneelia. Kumpikin äänenvoimakkuuspainike herättää sen.
      - behavior: light
        outcome: untested
        notes: Android ilmoittaa ympäristön valoanturista. Reaktiota todellisiin valaistuksen muutoksiin ei raportoitu.
      - behavior: proximity
        outcome: untested
        notes: Android ilmoittaa lähestymisanturista. Anturin reagoinnista ei raportoitu.
      - behavior: microphone
        outcome: untested
        notes: Mikrofonin toimivuutta tällä laiteohjelmistolla ei ole osoitettu. Profiilissa mikrofoni on poissa käytöstä.
    limitations:
      - Raportti koskee yhden omistajan paneelia ja laiteohjelmiston koontiversiota. Profiili on tuotava itse, eikä sitä valita automaattisesti.
      - Älä aseta paneelille PIN-koodia, kuviota tai salasanaa. Jos jokin näistä on käytössä, näytön sammutustoiminto himmentää näytön ja jättää paneelin hereille.
---

ThinkSmart View -laitteesta myytiin Microsoft Teams- ja Zoom-versioina. Niissä on sama laitteisto ja eri kokousohjelmisto, joten tämä sivu kattaa molemmat. Yksi omistaja ilmoitti, että kojelauta toimi perustasolla ThinkSmart View -laitteessa, johon Lenovon oman laiteohjelmiston tilalle oli asennettu LineageOS 8.1. Näytön sammuttamiseen ja paneelin herättämiseen tarvitaan [yhteisöprofiili](/fi/reference/profiles/community/lenovo-thinksmart-view/), joka on tuotava itse. Profiilin sivulla ovat käyttöönoton vaiheet ja kaikki tulosten taustatiedot. Omistajaraporteissa eritellään ohjaustoimintojen ja anturien tulokset. Tulokset perustuvat omistajan testeihin. Paneelia ei tutkittu testipenkissä, eivätkä tulokset osoita, miten Lenovon oma laiteohjelmisto toimii.
