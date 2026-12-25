---
title: Portworld YC-SM10P
description: Ägarrapporter om kompatibilitet och specifikationer för Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 i 2026 års version med Android 14
android: '11'
screen: 10,1 tum, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Vissa säljare listar panelen under namnet Sunworld'
support: Testad av gemenskapen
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
        notes: Ägaren rapporterade att kontrollpanelen fungerade bra med den inbyggda renderaren och profilen Generic. Det fastställdes inte separat om pekstyrningen fungerade.
    limitations:
      - Uppgiften om kontrollpanelen lämnades före de senare testerna med profilen från gemenskapen. I uppföljningen rättas uppgifterna om sensorerna.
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
        notes: Det gick att ändra ljusstyrkan efter att behörigheten WRITE_SETTINGS hade beviljats.
      - behavior: sleep-wake
        outcome: works
        notes: Vid vila och väckning observerade ägaren värdena 4 / 0 för bakgrundsbelysningens strömläge och 0 / 120 för ljusstyrkan.
      - behavior: light
        outcome: fails
        notes: 'Rättelse: sensorn svarade inte trots den tidigare uppgiften om att den fungerade. Loggen visade att sensorerna startades, men bekräftade inget mätvärde.'
      - behavior: proximity
        outcome: fails
        notes: 'Rättelse: den angivna sensorn svarade inte. Uppgiften om att den fungerade togs tillbaka.'
      - behavior: buttons
        outcome: not-fitted
        notes: Inga fysiska knappar rapporterades.
      - behavior: leds
        outcome: not-fitted
        notes: Inga lysdioder rapporterades.
      - behavior: relays
        outcome: not-fitted
        notes: Inga reläer rapporterades.
    limitations:
      - Den aktiva profilen från gemenskapen var version 0.1.1. Den exakta revisionshashen är okänd.
      - Direkt användning av su fungerade. Det fastställdes inte om hjälpprocessen kunde göras beständig.
      - En tidigare rapport anger att kontrollpanelen fungerade med Generic. Det bekräftades inte separat med den här profilen i den här rapporten.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

En ägare rapporterar att kontrollpanelen i grunden fungerar med profilen Generic på versionen med RK3566 och Android 11. Rapporterna ovan redovisar separata resultat för enskilda styrfunktioner och sensorer. Vi har inte gjort testerna själva och rapporterna täcker inte alla firmwareversioner.

<a id="published-specifications"></a>

## Publicerade specifikationer

Två versioner säljs under samma modellnamn. Kontrollera därför vilket chip (RK3566 eller RK3576) och vilken Android-version panelen har innan du köper den. Säljarna anger en skärm på 10,1 tum med upplösningen 1280 × 800.

- **[Annons för RK3566](https://www.aliexpress.com/item/1005011952795896.html):** Android 11, den version som ägarrapporterna gäller.
- **[Annons för RK3576](https://www.aliexpress.com/item/1005012371267912.html):** en version från 2026 med Android 14, 4 GB RAM, IPS-skärm, RJ45, RS485 och USB Type-C.

Panelen säljs även som [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Detta är uppgifter från säljarna som vi läste i november 2026, inte mätresultat.
