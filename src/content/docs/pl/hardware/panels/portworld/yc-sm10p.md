---
title: Portworld YC-SM10P
description: Zgodność pulpitu zgłoszona przez właściciela oraz wyniki testów o ograniczonym zakresie dla Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Niektórzy sprzedawcy oferują panel pod nazwą Sunworld'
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
        notes: Właściciel zgłosił, że pulpit dobrze działał z wbudowanym mechanizmem renderowania w profilu Generic. Nie potwierdzono osobno działania obsługi dotykowej.
    limitations:
      - Zgłoszenie dotyczące pulpitu pochodzi sprzed późniejszych testów z profilem społecznościowym. Korekty dotyczące czujników znajdują się w kolejnym raporcie.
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
        notes: Regulacja jasności działała po przyznaniu uprawnienia WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Podczas uśpienia i wybudzenia właściciel zaobserwował wartości 4 / 0 dla zasilania podświetlenia oraz 0 / 120 dla jasności.
      - behavior: light
        outcome: fails
        notes: 'Korekta. Pierwotnie zgłoszony czujnik nie reagował. Wpis w dzienniku o uruchomieniu czujników nie potwierdził żadnego odczytu.'
      - behavior: proximity
        outcome: fails
        notes: 'Korekta. Zadeklarowany czujnik nie reagował. Wcześniejsze zgłoszenie poprawnego działania wycofano.'
      - behavior: buttons
        outcome: not-fitted
        notes: Nie zgłoszono żadnych fizycznych przycisków.
      - behavior: leds
        outcome: not-fitted
        notes: Nie zgłoszono żadnych diod LED.
      - behavior: relays
        outcome: not-fitted
        notes: Nie zgłoszono żadnych przekaźników.
    limitations:
      - Aktywny profil społecznościowy miał wersję 0.1.1. Dokładny skrót jego rewizji pozostaje nieznany.
      - Bezpośrednie użycie su działało. Kwestia trwałego działania programu pomocniczego pozostała nierozstrzygnięta.
      - Zgodność pulpitu zgłoszono wcześniej dla profilu Generic. Ten raport nie potwierdza jej osobno dla profilu społecznościowego.
sourceCommit: 4818f3643b069620cac3e87e1d37a390a0e87b25
---

Właściciel zgłosił podstawową zgodność pulpitu w profilu Generic. Osobne wyniki dla poszczególnych elementów sterowania i czujników podano poniżej. Wyniki pochodzą z testów właściciela, bez niezależnych oględzin sprzętu, i dotyczą zgłoszonej wersji oprogramowania układowego.

## Opublikowane dane techniczne

Według ofert na AliExpress panel ma ekran o przekątnej 10,1 cala i rozdzielczości 1280 × 800. Pod tą samą nazwą modelu sprzedawane są dwie wersje. Jedna oferta opisuje układ Rockchip RK3566 z Androidem 11. Tej wersji dotyczą powyższe raporty właściciela. Inna opisuje wersję z 2026 roku z układem RK3576, Androidem 14, 4 GB pamięci RAM, ekranem IPS oraz złączami RJ45, RS485 i USB Type-C. W trzeciej ofercie panel jest sprzedawany jako Sunworld YC-SM10P.

Dane pochodzą z ofert sprzedawców sprawdzonych w listopadzie 2026 roku i nie zostały zmierzone. Pole marki w ofercie nie wskazuje, kto jest sprzedawcą. Zobacz [ofertę wersji RK3566](https://www.aliexpress.com/item/1005011952795896.html), [ofertę wersji RK3576](https://www.aliexpress.com/item/1005012371267912.html) i [ofertę pod nazwą Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
