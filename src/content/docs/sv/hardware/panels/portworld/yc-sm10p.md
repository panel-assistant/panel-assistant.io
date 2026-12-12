---
title: Portworld YC-SM10P
description: Ägarrapporter om kompatibilitet med kontrollpanelen och avgränsade testresultat för Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Vissa säljare listar panelen under namnet Sunworld'
support: Community-tested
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
      - En tidigare rapport anger att kontrollpanelen fungerade med Generic. Det kontrollerades inte på nytt med profilen från gemenskapen i den här rapporten.
---

En ägare rapporterade att kontrollpanelen i grunden fungerade med profilen Generic. Ägarrapporterna redovisar resultat för enskilda styrfunktioner och sensorer. Uppgifterna kommer från ägarens tester, utan laboratorieundersökning eller belägg för att andra firmwareversioner fungerar på samma sätt.

<a id="published-specifications"></a>

## Publicerade specifikationer

I annonser på AliExpress anges en skärm på 10,1 tum med upplösningen 1280 × 800. Två versioner säljs under samma modellnamn. En annons beskriver Rockchip RK3566 med Android 11. Det är den version ägarrapporterna gäller. En annan annons beskriver en version från 2026 med RK3576, Android 14, 4 GB RAM, IPS-skärm samt RJ45, RS485 och USB Type-C. I en tredje annons säljs panelen som Sunworld YC-SM10P.

Specifikationerna kommer från säljarannonser som lästes i november 2026. De bygger på säljarnas uppgifter, utan egna mätningar. Fältet för varumärke i en annons anger inte vem säljaren är. Se [annonsen för RK3566](https://www.aliexpress.com/item/1005011952795896.html), [annonsen för RK3576](https://www.aliexpress.com/item/1005012371267912.html) och [annonsen med namnet Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
