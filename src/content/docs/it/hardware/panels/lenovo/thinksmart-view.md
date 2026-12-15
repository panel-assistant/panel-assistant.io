---
title: Lenovo ThinkSmart View
description: Compatibilità con la plancia segnalata da un proprietario e risultati di prove circoscritte per il Lenovo ThinkSmart View con LineageOS 15.1 (Android 8.1).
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
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 pollici 1280×800
root: Nessuno sul firmware Lenovo di fabbrica (edizione Teams o Zoom); LineageOS 15.1 userdebug installato dal proprietario offre root e ADB di rete
webview_ships_with: 'AOSP System WebView obsoleto su LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Limite Chromium 138 su Android 8.1 (com.android.webview, solo armeabi-v7a a 32 bit)'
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
        notes: La regolazione della luminosità ha funzionato dopo aver concesso l'autorizzazione per la modifica delle impostazioni di sistema.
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
        notes: Il funzionamento su questo firmware non è stato accertato. Il profilo lascia il microfono disattivato.
    limitations:
      - I risultati riguardano il pannello e la build del firmware di un solo proprietario. Il profilo è disponibile solo tramite importazione e non viene selezionato automaticamente.
      - Non impostare sul pannello un PIN, una sequenza o una password. Se il pannello è protetto, la funzione di spegnimento dello schermo riduce la luminosità senza mettere il pannello in sospensione.
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

Il ThinkSmart View è stato venduto nelle edizioni per Microsoft Teams e per Zoom. Le due edizioni usano lo stesso hardware con software diverso per le riunioni, quindi questa pagina vale per entrambe. Un proprietario ha segnalato una compatibilità di base con la plancia su un ThinkSmart View su cui aveva reinstallato il firmware con LineageOS 15.1 (Android 8.1). Per spegnere lo schermo e riattivarlo serve il [profilo della community](/it/reference/profiles/community/lenovo-thinksmart-view/), disponibile solo tramite importazione. La pagina del profilo contiene i passaggi per l'attivazione e i riscontri completi. I resoconti dei proprietari riportano separatamente i risultati dei singoli controlli e sensori. Questi riscontri non derivano da una verifica al banco e non attestano la compatibilità del firmware di Lenovo.

## Limiti del firmware di fabbrica

Il firmware originale del Lenovo ThinkSmart View è bloccato sul client per riunioni dedicato (Microsoft Teams nell’edizione Teams o Zoom nell’edizione Zoom) e non offre una normale procedura di installazione Android. Il firmware di fabbrica non è supportato in nessuna delle due edizioni. Panel Assistant non fornisce istruzioni per sbloccare il bootloader, eseguire il flashing o installare un sistema operativo personalizzato. La revisione `0.4.0` del profilo (per l’app del pannello 1.1.0+) aggiunge il controllo `ro.lineage.device=starfire` in modo che il firmware Lenovo di fabbrica non corrisponda mai (la bozza `0.3.0` collegata su `main` confronta modello e dispositivo senza questo controllo LineageOS).

## Modelli e identità della scheda

- **Nomi commerciali e ID modello:** Lenovo ThinkSmart View (`CD-18781Y`, venduto nelle edizioni Microsoft Teams e Zoom).
- **Identità della scheda LineageOS:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Firmware della community analizzato:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Riferimento hardware per dispositivi predisposti dal proprietario

I dettagli hardware seguenti provengono dall’analisi statica dell’immagine LineageOS 15.1 della community insieme all’unica segnalazione di un proprietario riportata sopra; gli elementi non indicati come funzionanti nei rapporti non sono stati verificati su hardware reale.

- **SoC e ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux permissivo), **solo spazio utente `armeabi-v7a` a 32 bit** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` è vuoto). I binari a 64 bit (`arm64-v8a`) non possono essere eseguiti.
- **Limite della versione WebView:** La configurazione del framework Android 8.1 permette solo `com.android.webview` (`com.google.android.webview` è respinto dalla lista consentita del sistema), con un limite a Chromium 138 su API 27.
- **Display, retroilluminazione e spegnimento:** Touchscreen capacitivo Goodix (`gt9xx-i2c@14`) da 8,0 pollici 1280×800 (`ro.sf.lcd_density=260`). La luminosità usa il normale `Settings.System.screen_brightness` (`0`–`255`) con **Modifica impostazioni di sistema**. Poiché la luminosità Android a zero lascia lo schermo visibilmente acceso, lo spegnimento reale usa `KEYCODE_SLEEP` tramite il metodo `keyevent` del profilo della community; il tocco non lo risveglia localmente, mentre un pulsante fisico del volume sì. Non impostare un PIN, una sequenza o una password di blocco.
- **Sensori:** I sensori di luce ambientale, prossimità e IMU sono esposti tramite `SensorManager` di Android (`sensors.qcom` e `/sys/devices/iio:device*`), anche se le letture reali non sono state caratterizzate nei rapporti dei proprietari.
- **Pulsanti, fotocamera e audio:** I pulsanti fisici sono mappati tramite keylayout standard (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); fotocamera frontale da 5 MP con otturatore fisico scorrevole tramite `Camera2` di Android; array di due microfoni con interruttore hardware di disattivazione e altoparlante da 10 W tramite le normali API audio Android (l’acquisizione da fotocamera e microfono resta non verificata sulla build della community).
- **Temperatura e debug:** Normali zone termiche Linux in `/sys/class/thermal/thermal_zone*/temp` (milligradi Celsius); LineageOS 15.1 include ADB di rete (`service.adb.tcp.port=5555`) se abilitato dal proprietario nelle Opzioni sviluppatore.
- **Non disponibili:** Installazione sul sistema originale, esecuzione a 64 bit (`arm64-v8a`), relè integrati e hardware radio Zigbee o Thread.
