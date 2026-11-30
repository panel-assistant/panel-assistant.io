---
title: Lenovo ThinkSmart View
description: Compatibilità con la plancia segnalata da un proprietario e risultati di prove circoscritte per il Lenovo ThinkSmart View con LineageOS 8.1.
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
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
        notes: Il proprietario ha riferito che tutto funzionava tranne lo spegnimento dello schermo. L'interazione tramite tocco non è stata confermata separatamente.
      - behavior: brightness
        outcome: works
        notes: La regolazione della luminosità ha funzionato dopo aver concesso l'autorizzazione per la modifica delle impostazioni di sistema.
      - behavior: sleep-wake
        outcome: fails
        notes: Con Generic, impostando la luminosità a zero la plancia rimaneva visibilmente illuminata. Questo firmware non dispone di un controllo della retroilluminazione per spegnere lo schermo.
    limitations:
      - Il pannello usa un'immagine di LineageOS 8.1 della community con accesso root. Non si tratta del firmware di Lenovo. Panel Assistant non si occupa dello sblocco né della reinstallazione del firmware.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: Con il profilo della community, Home Assistant è riuscito ad abbassare la luminosità del pannello, a spegnere del tutto lo schermo e a riattivarlo. Il tocco non riattiva il pannello. Entrambi i pulsanti del volume possono riattivarlo.
      - behavior: light
        outcome: untested
        notes: Android indica la presenza di un sensore di luce ambientale. Non è stata segnalata una risposta a variazioni effettive della luce.
      - behavior: proximity
        outcome: untested
        notes: Android indica la presenza di un sensore di prossimità. Non è stata segnalata una risposta.
      - behavior: microphone
        outcome: untested
        notes: Il funzionamento su questo firmware non è stato accertato. Il profilo lascia il microfono disattivato.
    limitations:
      - I risultati riguardano il pannello e la build del firmware di un solo proprietario. Il profilo è disponibile solo tramite importazione e non viene selezionato automaticamente.
      - Non impostare sul pannello un PIN, una sequenza o una password. Se il pannello è protetto, la funzione di spegnimento dello schermo riduce la luminosità senza mettere il pannello in sospensione.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Il ThinkSmart View è stato venduto nelle edizioni per Microsoft Teams e per Zoom. Le due edizioni usano lo stesso hardware con software diverso per le riunioni, quindi questa pagina vale per entrambe. Un proprietario ha segnalato una compatibilità di base con la plancia su un ThinkSmart View su cui aveva reinstallato il firmware con LineageOS 8.1. Per spegnere lo schermo e riattivarlo serve il [profilo della community](/it/reference/profiles/community/lenovo-thinksmart-view/), disponibile solo tramite importazione. La pagina del profilo contiene i passaggi per l'attivazione e i riscontri completi. I resoconti dei proprietari riportano separatamente i risultati dei singoli controlli e sensori. Questi riscontri non derivano da una verifica al banco e non attestano la compatibilità del firmware di Lenovo.
