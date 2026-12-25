---
title: Sunworld YC-SM55P
description: Collega un Sunworld YC-SM55P a Panel Assistant e scopri cosa funziona secondo un proprietario.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 pollici, 1280 × 720
support: Testato dalla community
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
        notes: Il proprietario ha riferito che la plancia funzionava con il profilo Generic. Il renderer integrato ha restituito lo stato «rendered». L'interazione tramite tocco non è stata confermata separatamente.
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Accesso iniziale al debug

1. Collega il pannello al Wi-Fi o a Ethernet e leggi il suo indirizzo IP nelle Impostazioni.
2. In Panel Assistant, scegli **Aggiungi un pannello sulla tua rete** e inserisci l'indirizzo senza specificare la porta. Panel Assistant prova automaticamente la porta 5555.

In alternativa, usa un cavo USB per il trasferimento dati e il [programma di installazione USB](/it/install/install-over-usb/). La posizione della porta USB sulla scocca non è documentata qui.

La build esaminata usa Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. Il debug USB e ADB di rete sulla porta TCP 5555 sono entrambi attivi di fabbrica.

Se il debug è disattivato sul tuo pannello, tocca sette volte **Impostazioni → Informazioni sul tablet → Numero build**. Poi apri **Sistema → Opzioni sviluppatore** e [attiva il debug](/it/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Se il pannello si blocca, consulta [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Cosa funziona

Un proprietario ha riferito che la plancia funzionava su Android 14 con il profilo Generic. I controlli e i sensori sono elencati nel resoconto del proprietario qui sopra. Con altre versioni del firmware i risultati potrebbero essere diversi.

<a id="before-you-buy"></a>

## Prima dell'acquisto

Chiedi al venditore quale versione di Android riceverai. Alcune inserzioni propongono Android 11 o 13, versioni che non sono state verificate.

[Un'inserzione su AliExpress](https://www.aliexpress.com/item/1005012430488902.html), consultata a novembre 2026, dichiara:

- schermo IPS, nessuna telecamera
- due microfoni, altoparlante da 1 W
- presa di rete RJ45, con RS485 menzionato solo nel titolo
- alimentazione a 12 V DC o via Ethernet
