---
title: Portworld YC-SM10P
description: Compatibilitatea raportată de proprietar și specificațiile panoului Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 pe varianta din 2026 cu Android 14
android: '11'
screen: 10,1 inchi, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Unii comercianți îl listează sub marca Sunworld'
support: Testat de comunitate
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
        notes: Proprietarul a raportat că tabloul de bord funcționa bine cu motorul de redare integrat și profilul Generic. Funcționarea comenzilor tactile nu a fost confirmată separat.
    limitations:
      - Raportul despre tabloul de bord este anterior testelor cu profilul comunității. Consultă raportul ulterior pentru informațiile corectate despre senzori.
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
        notes: Luminozitatea a putut fi reglată după acordarea permisiunii WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Proprietarul a observat valorile 4 / 0 pentru alimentarea iluminării de fundal și 0 / 120 pentru luminozitate, în repaus și la trezire.
      - behavior: light
        outcome: fails
        notes: 'Corecție: senzorul despre care se raportase inițial că funcționa nu a răspuns. Mesajul din jurnal indica pornirea senzorilor, fără să confirme vreo citire.'
      - behavior: proximity
        outcome: fails
        notes: 'Corecție: senzorul declarat nu a răspuns. Proprietarul a retras afirmația inițială că funcționa.'
      - behavior: buttons
        outcome: not-fitted
        notes: Proprietarul nu a raportat butoane fizice.
      - behavior: leds
        outcome: not-fitted
        notes: Proprietarul nu a raportat LED-uri.
      - behavior: relays
        outcome: not-fitted
        notes: Proprietarul nu a raportat relee.
    limitations:
      - Era activă versiunea 0.1.1 a profilului comunității. Hashul exact al reviziei nu este cunoscut.
      - Accesul direct prin su a funcționat. Problema persistenței utilitarului auxiliar a rămas nerezolvată.
      - Compatibilitatea cu tabloul de bord fusese raportată anterior cu profilul Generic. Acest raport nu a reconfirmat-o separat cu profilul comunității.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Un proprietar raportează că funcțiile de bază ale tabloului de bord merg pe varianta cu RK3566 și Android 11, cu profilul Generic. Rapoartele de mai sus prezintă rezultate separate pentru fiecare comandă și senzor. Nu am efectuat noi aceste teste și ele nu acoperă toate versiunile de firmware.

<a id="published-specifications"></a>

## Specificații publicate

Două variante se vând sub același nume de model, așa că verifică procesorul (RK3566 sau RK3576) și versiunea de Android înainte de a cumpăra. Comercianții indică un ecran de 10,1 inchi, cu rezoluția de 1280 × 800.

- **[Listarea cu RK3566](https://www.aliexpress.com/item/1005011952795896.html):** Android 11, varianta din rapoartele proprietarului.
- **[Listarea cu RK3576](https://www.aliexpress.com/item/1005012371267912.html):** o variantă din 2026 cu Android 14, 4 GB de RAM, ecran IPS, RJ45, RS485 și USB Type-C.

Se vinde și sub numele [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Aceste informații provin din anunțurile comercianților consultate în noiembrie 2026, nu din măsurători.
