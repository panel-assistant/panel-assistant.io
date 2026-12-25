---
title: Portworld YC-SM10P
description: Compatibilità segnalata dai proprietari e specifiche del Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 nella versione del 2026 con Android 14
android: '11'
screen: 10,1 pollici, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Proposto da alcuni venditori con il nome Sunworld'
support: Testato dalla community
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
      - Questo resoconto sulla plancia precede le prove con il profilo della community. Per le correzioni relative ai sensori, consulta il resoconto successivo.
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
        notes: La regolazione della luminosità ha funzionato dopo la concessione del permesso WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Durante la sospensione e la riattivazione, il proprietario ha osservato i valori 4 / 0 per lo stato di alimentazione della retroilluminazione e 0 / 120 per la luminosità.
      - behavior: light
        outcome: fails
        notes: 'Correzione. Il sensore indicato inizialmente non ha risposto. La voce sensors-started nel log non ha confermato alcuna lettura.'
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
      - Era attiva la versione 0.1.1 del profilo della community. L'hash esatto della revisione è sconosciuto.
      - L'accesso diretto tramite su ha funzionato. La persistenza dell'helper restava da accertare.
      - La compatibilità con la plancia era stata segnalata in precedenza con il profilo Generic. Questo resoconto non ne conferma separatamente la compatibilità con il profilo della community.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Un proprietario ha segnalato una compatibilità di base con la plancia sulla versione con RK3566 e Android 11 usando il profilo Generic. I resoconti qui sopra riportano separatamente i risultati dei singoli controlli e sensori. Non abbiamo eseguito queste prove e i resoconti non coprono tutte le versioni del firmware.

<a id="published-specifications"></a>

## Specifiche pubblicate

Due versioni condividono lo stesso nome di modello, quindi prima dell'acquisto verifica il chip (RK3566 o RK3576) e la versione di Android. I venditori indicano uno schermo da 10,1 pollici con risoluzione di 1280 × 800.

- **[Inserzione del modello con RK3566](https://www.aliexpress.com/item/1005011952795896.html):** Android 11, la versione a cui si riferiscono i resoconti dei proprietari.
- **[Inserzione del modello con RK3576](https://www.aliexpress.com/item/1005012371267912.html):** versione del 2026 con Android 14, 4 GB di RAM, schermo IPS, RJ45, RS485 e USB Type-C.

Venduto anche come [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Questi dati provengono dalle dichiarazioni dei venditori consultate a novembre 2026, non da misurazioni.
