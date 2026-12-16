---
title: Sunworld YC-SM55P
description: Compatibilità con la plancia segnalata da un proprietario e risultati di prove circoscritte per il Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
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
        notes: Il proprietario ha riferito che la plancia funzionava come dispositivo Generic. Il renderer integrato ha segnalato che il rendering era riuscito. L'interazione tramite tocco non è stata confermata separatamente.
      - behavior: proximity
        outcome: not-fitted
        notes: Il proprietario ha confermato l'assenza dell'hardware per il rilevamento di prossimità.
      - behavior: leds
        outcome: not-fitted
        notes: Il proprietario ha riferito che non erano presenti LED colorati.
    limitations:
      - Il resoconto riguarda Generic. La successiva pubblicazione di un profilo della community non ne dimostra l'attivazione né il supporto dell'hardware.
      - Venduto come Sunworld YC-SM55P con scheda Portworld P76S01. Il valore grezzo del modello Android è rk3576s_u.
      - Il proprietario ha confermato che non era installata alcuna telecamera. Le sole dichiarazioni del firmware non provano la presenza fisica dell'hardware.
sourceCommit: d4bc441d28602654b5d4238abf58e5892392d3e6
---

Un proprietario ha segnalato una compatibilità di base con la plancia usando il profilo Generic. Di seguito sono riportati separatamente i risultati dei singoli controlli e sensori. Questi riscontri non derivano da una verifica al banco e non attestano la compatibilità per tutte le versioni del firmware.

## Accesso iniziale al debug

Nella build esaminata (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`), il pannello viene fornito con Android 14 di serie (`Launcher3QuickStep` e Impostazioni standard, senza vincoli di modalità kiosk imposti dal produttore). **Il debug USB e ADB di rete sulla porta TCP 5555 sono entrambi attivi di fabbrica.** Collega il pannello al Wi-Fi o a Ethernet, leggi il suo indirizzo IP nelle Impostazioni e indica `<ip>:5555` a Panel Assistant, oppure collega un cavo USB dati e usa il [programma di installazione USB](/it/install/install-over-usb/). È disponibile anche la procedura standard di Android 14. Apri **Impostazioni → Informazioni sul tablet → Numero build**, tocca sette volte il numero di build e apri **Sistema → Opzioni sviluppatore**.

I venditori offrono anche varianti con Android 11 o 13 che non sono state verificate tramite analisi del firmware. Prima di ordinare, verifica quale versione di Android stai acquistando. Se il pannello si blocca, consulta [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

## Specifiche pubblicate

Un'inserzione su AliExpress che indica Sunworld come marca descrive uno schermo IPS da 5.5 pollici con risoluzione di 1280 × 720, due microfoni, un altoparlante da 1 W e nessuna telecamera. Indica inoltre una connessione RJ45 e un'alimentazione a 12 V DC o via Ethernet. Il titolo cita anche RS485. I venditori propongono il pannello con Android 11 o 13. Il resoconto del proprietario qui sopra riguarda un'unità con Android 14. Questi dati si limitano a quanto dichiarato dal venditore nell'[inserzione](https://www.aliexpress.com/item/1005012430488902.html), consultata a novembre 2026. Per queste specifiche non sono riportate misurazioni.
