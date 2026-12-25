---
title: Lenovo ThinkSmart View
description: Cosa funziona su un Lenovo ThinkSmart View con LineageOS 15.1 (Android 8.1) secondo un proprietario e dettagli sull'hardware.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 pollici 1280×800
android: '8.1'
support: Testato dalla community
root: Nessuno sul firmware Lenovo di fabbrica (edizione Teams o Zoom). LineageOS 15.1 userdebug installato dal proprietario offre accesso root e ADB di rete
webview_ships_with: 'AOSP System WebView obsoleto su LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Limite Chromium 138 su Android 8.1 (com.android.webview, solo armeabi-v7a a 32 bit)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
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
        notes: È stato possibile ridurre la luminosità dopo aver concesso l'autorizzazione Modifica impostazioni di sistema.
      - behavior: sleep-wake
        outcome: fails
        notes: Con Generic, impostando la luminosità a zero la plancia rimaneva visibilmente illuminata. Questo firmware non dispone di un controllo della retroilluminazione per spegnere lo schermo.
    limitations:
      - Il pannello usa un'immagine di LineageOS 15.1 (Android 8.1) della community con accesso root. Non si tratta del firmware di Lenovo. Panel Assistant non si occupa dello sblocco né della reinstallazione del firmware.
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
        notes: Il funzionamento su questo firmware non è stato accertato. Il profilo non dichiara la presenza di un microfono, quindi dalla versione 1.0 l'app del pannello offre l'assistente vocale solo se Android segnala un microfono integrato. Prima di mettersi in ascolto, l'app verifica che il microfono capti i suoni.
    limitations:
      - I risultati riguardano il pannello e la build del firmware di un solo proprietario. Il profilo è disponibile solo tramite importazione e non viene selezionato automaticamente.
      - Non impostare sul pannello un PIN, una sequenza o una password. Se il pannello è protetto, la funzione di spegnimento dello schermo riduce la luminosità senza mettere il pannello in sospensione.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Prima di poter usare Panel Assistant, devi sostituire il software di Lenovo con LineageOS 15.1 (Android 8.1). Il firmware di fabbrica non è supportato né nell'edizione Teams né nell'edizione Zoom. Panel Assistant non fornisce istruzioni per lo sblocco o la reinstallazione del firmware.

[Un proprietario riferisce](https://github.com/panel-assistant/android/issues/130) che su LineageOS 15.1 è possibile usare le funzioni di base della plancia.

1. Non impostare un PIN, una sequenza o una password. Se attivi una di queste protezioni, il pannello si limita a ridurre la luminosità quando dovrebbe spegnersi.
2. Concedi all'app del pannello l'[autorizzazione **Modifica impostazioni di sistema**](/it/home-assistant/repairs/#panel-permissions) per consentirle di ridurre la luminosità dello schermo.
3. [Importa e attiva il profilo della community](/it/reference/profiles/community/lenovo-thinksmart-view/#first-activation) per consentire lo spegnimento completo dello schermo. Impostare la luminosità a zero non basta a spegnerlo.
4. Disattiva o attiva **Schermo** da Home Assistant. Il tocco non riattiva il pannello, ma puoi riattivarlo premendo uno dei due pulsanti del volume.

<a id="community-profile-version"></a>

## Versione del profilo della community

Il profilo della community è alla revisione `0.4.1`. Richiede la versione 1.1.0-rc1 o successiva dell'app del pannello. È compatibile solo con le build di LineageOS che riportano `ro.lineage.device=starfire`.

Per verificare la tua build, esegui `adb shell getprop ro.lineage.device`.

La revisione precedente `0.3.0` non verifica la presenza di LineageOS. Se l'hai importata, rimane attiva anche dopo un aggiornamento dell'app finché non importi e attivi il file più recente.

<a id="stock-firmware-limits"></a>

## Limiti del firmware di fabbrica

Il firmware di fabbrica è vincolato all'app per le riunioni (Microsoft Teams nell'edizione Teams o Zoom nell'edizione Zoom). Non offre una procedura standard per installare app Android.

<a id="hardware-details"></a>

## Dettagli hardware

Questi dettagli provengono dalle segnalazioni del proprietario riportate sopra e dall'analisi dell'immagine LineageOS `lenovo-thinksmart-view-lineage-15.1-20240531`. Tutto ciò che nelle segnalazioni non è indicato come funzionante resta da verificare.

- **Modello:** `CD-18781Y`. Le edizioni Teams e Zoom usano lo stesso hardware.
- **Processore:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Esegue solo app `armeabi-v7a` a 32 bit.
- **WebView:** Android 8.1 (API 27) accetta solo `com.android.webview`, fino a Chromium 138.
- **Schermo:** touchscreen capacitivo da 8,0 pollici 1280×800. Il profilo lo spegne con `KEYCODE_SLEEP`.
- **Sensori:** luce ambientale, prossimità e movimento del pannello stesso. Nessuna segnalazione dei proprietari conferma le letture in tempo reale.
- **Fotocamera:** fotocamera frontale da 5 MP con otturatore scorrevole.
- **Audio:** due microfoni con interruttore fisico per disattivarli e un altoparlante da 10 W. Nessuna segnalazione dei proprietari conferma il funzionamento della fotocamera o dei microfoni.
- **Non disponibili:** relè integrati e moduli radio Zigbee o Thread.
