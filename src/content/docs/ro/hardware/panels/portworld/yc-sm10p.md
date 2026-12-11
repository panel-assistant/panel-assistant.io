---
title: Portworld YC-SM10P
description: Un proprietar descrie cum funcționează tabloul de bord și ce a testat pe Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566. Varianta din 2026 cu Android 14 este anunțată cu RK3576
android: '11'
screen: 10,1 inchi, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Unii comercianți îl listează sub marca Sunworld'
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
        notes: Proprietarul a raportat că rendererul integrat funcționa bine cu profilul Generic. Comenzile tactile nu au fost verificate separat.
    limitations:
      - Raportul despre tabloul de bord precedă testele ulterioare cu profilul comunității. Consultă raportul ulterior pentru informațiile corectate despre senzori.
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
      - Profilul comunității activ era versiunea 0.1.1. Hashul reviziei exacte nu este cunoscut.
      - Accesul direct prin su a funcționat. Persistența asistentului root a rămas neconfirmată.
      - Compatibilitatea cu tabloul de bord fusese raportată anterior cu profilul Generic. Acest raport nu a reconfirmat-o separat cu profilul comunității.
sourceCommit: 161663cc1017c4c51696b7e49bd7749771910b78
---

Un proprietar a raportat că tabloul de bord funcționa cu profilul Generic. Mai jos găsești rezultate separate pentru comenzi și senzori. Ele provin din testele proprietarului, fără testare de laborator și fără a confirma compatibilitatea cu toate versiunile de firmware.

<a id="published-specifications"></a>

## Specificații publicate

Anunțurile de pe AliExpress indică un ecran de 10,1 inchi, cu rezoluția de 1280 × 800. Două variante se vând sub același nume de model. Una dintre listări descrie varianta cu Rockchip RK3566 și Android 11, cea la care se referă rapoartele proprietarului de mai sus. Altă listare descrie o variantă din 2026, cu RK3576, Android 14, 4 GB de RAM, ecran IPS, RJ45, RS485 și USB Type-C. O a treia listare numește panoul Sunworld YC-SM10P.

Informațiile provin din anunțurile comercianților consultate în noiembrie 2026, fără măsurători proprii. Marca trecută într-un anunț nu identifică comerciantul. Vezi [listarea cu RK3566](https://www.aliexpress.com/item/1005011952795896.html), [listarea cu RK3576](https://www.aliexpress.com/item/1005012371267912.html) și [listarea sub numele Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
