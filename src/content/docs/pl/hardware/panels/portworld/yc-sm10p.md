---
title: Portworld YC-SM10P
description: Zgodność zgłoszona przez właściciela i dane techniczne panelu Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 w wersji z 2026 roku z Androidem 14
android: '11'
screen: 10,1 cala, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Niektórzy sprzedawcy oferują panel pod nazwą Sunworld'
support: Przetestowany przez społeczność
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
        notes: Właściciel zgłosił, że pulpit dobrze działał z wbudowanym mechanizmem renderowania w profilu Generic. Nie potwierdzono osobno obsługi dotykowej.
    limitations:
      - Zgłoszenie dotyczące pulpitu pochodzi sprzed testów z profilem społecznościowym. Korekty dotyczące czujników znajdują się w kolejnym raporcie.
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
        notes: 'Korekta: pierwotnie zgłoszony czujnik nie reagował. Wpis w dzienniku o uruchomieniu czujników nie potwierdził żadnego odczytu.'
      - behavior: proximity
        outcome: fails
        notes: 'Korekta: zadeklarowany czujnik nie reagował. Wcześniejsze zgłoszenie poprawnego działania wycofano.'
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Właściciel zgłosił podstawową zgodność pulpitu w profilu Generic na panelu z układem RK3566 i Androidem 11. Powyższe raporty zawierają osobne wyniki dla poszczególnych elementów sterowania i czujników. Nie są to wyniki naszych własnych testów i nie obejmują wszystkich wersji oprogramowania układowego.

<a id="published-specifications"></a>

## Opublikowane dane techniczne

Pod tą samą nazwą modelu sprzedawane są dwie wersje, więc przed zakupem sprawdź układ (RK3566 lub RK3576) i wersję Androida. Według sprzedawców panel ma ekran o przekątnej 10,1 cala i rozdzielczości 1280 × 800.

- **[Oferta wersji RK3566](https://www.aliexpress.com/item/1005011952795896.html):** Android 11. Tej wersji dotyczą raporty właściciela.
- **[Oferta wersji RK3576](https://www.aliexpress.com/item/1005012371267912.html):** wersja z 2026 roku z Androidem 14, 4 GB pamięci RAM, ekranem IPS oraz złączami RJ45, RS485 i USB Type-C.

Panel jest też sprzedawany jako [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Są to deklaracje sprzedawców z ofert przeczytanych w listopadzie 2026 roku, a nie wyniki pomiarów.
