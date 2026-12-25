---
title: Portworld YC-SM10P
description: Portworld YC-SM10P -paneelin omistajan ilmoittama yhteensopivuus ja paneelin tekniset tiedot.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; vuoden 2026 Android 14 -versiossa RK3576
android: '11'
screen: 10,1 tuumaa, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Osa myyjistä listaa paneelin Sunworld-nimellä'
support: Yhteisön testaama
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Omistajan mukaan kojelauta toimi hyvin sisäisellä renderöinnillä ja Generic-profiililla. Kosketusohjauksen toimivuutta ei varmistettu erikseen.
    limitations:
      - Kojelaudan toimivuudesta raportoitiin ennen yhteisöprofiilin testausta. Korjatut tiedot antureista ovat jälkimmäisessä raportissa.
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: Kirkkaudensäätö toimi WRITE_SETTINGS-oikeuden myöntämisen jälkeen.
      - behavior: sleep-wake
        outcome: works
        notes: Omistaja havaitsi lepotilaan siirryttäessä ja herätettäessä taustavalon virtatilan arvoiksi 4 / 0 ja kirkkauden arvoiksi 0 / 120.
      - behavior: light
        outcome: fails
        notes: 'Korjaus: anturi ei reagoinut, vaikka sen oli ensin ilmoitettu toimivan. Loki kertoi anturien käynnistyneen, mutta se ei osoittanut, että anturilta saatiin mittausarvo.'
      - behavior: proximity
        outcome: fails
        notes: 'Korjaus: ilmoitettu anturi ei reagoinut. Alkuperäinen ilmoitus toimivuudesta peruttiin.'
      - behavior: buttons
        outcome: not-fitted
        notes: Fyysisistä painikkeista ei raportoitu.
      - behavior: leds
        outcome: not-fitted
        notes: LED-valoista ei raportoitu.
      - behavior: relays
        outcome: not-fitted
        notes: Releistä ei raportoitu.
    limitations:
      - Käytössä oli yhteisöprofiilin versio 0.1.1. Tarkan revision tiivistettä ei tiedetä.
      - su-komento toimi suoraan. Apuohjelman pysyvyys jäi ratkaisematta.
      - Kojelaudan kerrottiin aiemmin toimivan Generic-profiililla. Tässä raportissa sen toimivuutta ei varmistettu uudelleen erikseen yhteisöprofiililla.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Omistajan mukaan kojelaudan perustoiminnot toimivat Generic-profiililla paneelin RK3566- ja Android 11 -versiossa. Yllä olevissa raporteissa on erilliset tulokset kullekin ohjaustoiminnolle ja anturille. Emme ole tehneet testejä itse, eivätkä tulokset kata kaikkia laiteohjelmistoversioita.

<a id="published-specifications"></a>

## Julkaistut tekniset tiedot

Samalla mallinimellä myydään kahta versiota, joten tarkista järjestelmäpiiri (RK3566 tai RK3576) ja Android-versio ennen ostoa. Myyjien mukaan paneelissa on 10,1 tuuman näyttö, jonka tarkkuus on 1280 × 800.

- **[RK3566-version ilmoitus](https://www.aliexpress.com/item/1005011952795896.html):** Android 11. Omistajaraportit koskevat tätä versiota.
- **[RK3576-version ilmoitus](https://www.aliexpress.com/item/1005012371267912.html):** vuoden 2026 versio, jossa on Android 14, 4 Gt RAM-muistia, IPS-näyttö sekä RJ45-, RS485- ja USB Type-C -liitännät.

Paneelia myydään myös nimellä [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Tiedot perustuvat marraskuussa 2026 luettuihin myyjien ilmoituksiin, eivät mittauksiin.
