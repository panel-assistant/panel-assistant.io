---
title: Portworld YC-SM10P
description: Compatibilità con la plancia segnalata da un proprietario e risultati di prove circoscritte per il Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Proposto da alcuni venditori con il nome Sunworld'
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
        notes: Il proprietario ha riferito che la plancia funzionava bene con il renderer integrato e il profilo Generic. L'interazione tramite tocco non è stata confermata separatamente.
    limitations:
      - Il resoconto sulla plancia precede le prove successive con il profilo della community. Il resoconto successivo corregge le indicazioni relative ai sensori.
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
        notes: La regolazione della luminosità ha funzionato dopo aver concesso WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Durante la sospensione e la riattivazione, il proprietario ha osservato i valori 4 / 0 per lo stato di alimentazione della retroilluminazione e 0 / 120 per la luminosità.
      - behavior: light
        outcome: fails
        notes: "Correzione. Il sensore indicato inizialmente non ha risposto. Un messaggio nel log sull'avvio dei sensori non ha confermato alcuna lettura."
      - behavior: proximity
        outcome: fails
        notes: 'Correzione. Il sensore dichiarato non ha risposto. La segnalazione iniziale di funzionamento è stata ritirata.'
      - behavior: buttons
        outcome: not-fitted
        notes: Non è stata segnalata la presenza di pulsanti fisici.
      - behavior: leds
        outcome: not-fitted
        notes: Non è stata segnalata la presenza di LED.
      - behavior: relays
        outcome: not-fitted
        notes: Non è stata segnalata la presenza di relè.
    limitations:
      - Il profilo della community attivo era alla versione 0.1.1. L'hash esatto della revisione è sconosciuto.
      - L'accesso diretto tramite su ha funzionato. La persistenza dell'helper restava da accertare.
      - La compatibilità con la plancia era stata segnalata in precedenza con il profilo Generic. In questo resoconto non è stata confermata di nuovo separatamente con il profilo della community.
sourceCommit: 4818f3643b069620cac3e87e1d37a390a0e87b25
---

Un proprietario ha segnalato una compatibilità di base con la plancia usando il profilo Generic. Di seguito sono riportati separatamente i risultati dei singoli controlli e sensori. Questi riscontri non derivano da una verifica al banco e non attestano la compatibilità per tutte le versioni del firmware.

## Specifiche pubblicate

Le inserzioni su AliExpress indicano uno schermo da 10.1 pollici con risoluzione di 1280 × 800. Due versioni sono in vendita con lo stesso nome di modello. Una descrive un Rockchip RK3566 con Android 11. I resoconti dei proprietari qui sopra riguardano questa versione. Un'altra descrive una versione del 2026 con RK3576, Android 14, 4 GB di RAM, uno schermo IPS e RJ45, RS485 e USB Type-C. Una terza propone il pannello come Sunworld YC-SM10P.

Questi dati si limitano a quanto dichiarato dai venditori nelle inserzioni consultate a novembre 2026. Per queste specifiche non sono riportate misurazioni. Il campo della marca in un'inserzione non identifica il venditore. [Inserzione del modello con RK3566](https://www.aliexpress.com/item/1005011952795896.html), [inserzione del modello con RK3576](https://www.aliexpress.com/item/1005012371267912.html), [inserzione con il nome Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
