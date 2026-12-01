---
title: 'Amazon Echo Show 5 (2ª generazione)'
description: 'Compatibilità della dashboard segnalata da un proprietario e risultati di prove circoscritte per l’Echo Show 5 del 2021 con LineageOS 18.1 installato al posto del firmware originale.'
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Community-tested
sold_as:
  - brand: Amazon
    name: 'Echo Show 5 Kids (2nd generation)'
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: 'Il proprietario ha riferito che l’app funzionava bene con il profilo Generic. L’interazione tramite tocco non è stata verificata separatamente.'
    limitations:
      - 'Il dispositivo usa un’immagine di LineageOS 18.1 della community al posto di Fire OS di Amazon. L’app del pannello non funziona con Fire OS di fabbrica. Lo sblocco e la reinstallazione del firmware non rientrano nell’ambito di Panel Assistant.'
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.cronos-lineageos18
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'Il proprietario ha indicato un intervallo da 10 a 255 per la retroilluminazione in Android. Non ha segnalato separatamente se fosse possibile attenuarla da Home Assistant.'
      - behavior: light
        outcome: untested
        notes: 'Android segnala un ingresso per la luce ambientale. Non è stato accertato che risponda a variazioni reali dell’illuminazione.'
      - behavior: proximity
        outcome: not-fitted
        notes: 'Non è stato segnalato alcun sensore di prossimità.'
      - behavior: leds
        outcome: not-fitted
        notes: 'Non è stato segnalato alcun LED.'
      - behavior: relays
        outcome: not-fitted
        notes: 'Non è stato segnalato alcun relè.'
    limitations:
      - 'Il profilo è risultato corrispondente a questo pannello quando era ancora integrato. Poi è passato al catalogo della community, da cui è disponibile solo tramite importazione manuale. Non viene selezionato automaticamente.'
      - 'Riguarda solo la seconda generazione del 2021, con nome in codice cronos. Non fornisce indicazioni sulla prima o sulla terza generazione di Echo Show 5 né su alcun Echo Show 8.'
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

L’Echo Show 5 Kids (2ª generazione) è lo stesso dispositivo del 2021, venduto con una custodia per bambini e un abbonamento. Questa pagina vale quindi anche per quel modello. Un proprietario ha segnalato la compatibilità di base della dashboard su un Echo Show 5 del 2021 su cui era stato installato LineageOS 18.1 al posto del firmware originale. Questo non vale per altri modelli Echo Show né per Fire OS di Amazon. La pagina del [profilo della community](/it/reference/profiles/community/echo-show-5-gen2/), disponibile solo tramite importazione manuale, raccoglie tutti i riscontri. Per i singoli comandi e sensori, i resoconti dei proprietari riportano risultati separati. Non si tratta di una verifica al banco.
