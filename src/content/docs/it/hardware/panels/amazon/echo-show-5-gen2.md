---
title: Amazon Echo Show 5 (2ª generazione, solo segnalazione su LineageOS)
description: Una segnalazione di un proprietario su LineageOS 18.1 per l’Echo Show 5 del 2021. Panel Assistant non l’ha verificata su un dispositivo e Fire OS di fabbrica non è supportato.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 pollici 960×480
android: '11'
support: Solo segnalazione di un proprietario
root: Nessuno su Fire OS di fabbrica; LineageOS 18.1 userdebug installato dal proprietario offre il debug con root
webview_ships_with: 'AOSP System WebView su LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView attuale per Android 11 (com.android.webview o com.google.android.webview, solo armeabi-v7a a 32 bit)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2ª generazione, cronos), 5,5 pollici 960×480, una segnalazione di un proprietario su LineageOS 18.1'
covers:
  - name: Echo Show 5 (1ª generazione)
    note: Nome in codice checkers, display 5,5 pollici 960×480, MT8163, solo analisi del firmware LineageOS 18.1 (non testato su hardware reale)
  - name: Echo Show 8 (1ª generazione)
    note: Nome in codice crown, display 8,0 pollici 1280×800, MT8163, solo analisi del firmware LineageOS 18.1 (non testato su hardware reale)
  - name: Echo Spot (1ª generazione)
    note: Nome in codice rook, display circolare 2,5 pollici 480×480, nessun servizio per l’otturatore della fotocamera, MT8163, solo analisi del firmware LineageOS 18.1 (non testato su hardware reale)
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
        outcome: untested
        notes: 'Il proprietario ha riferito che l’app funzionava bene con Generic. Il rapporto non descrive prove della dashboard, del tocco o della connessione a Home Assistant.'
    limitations:
      - 'Il rapporto riguarda un’immagine LineageOS 18.1 della community. Panel Assistant non offre alcuna procedura di installazione supportata per Fire OS di fabbrica.'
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
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'Il proprietario ha indicato un intervallo da 10 a 255 per la retroilluminazione in Android. Non ha segnalato separatamente se fosse possibile attenuarla da Home Assistant.'
      - behavior: light
        outcome: untested
        notes: 'Android segnala un ingresso per la luce ambientale. Non è stato accertato che risponda a variazioni reali dell’illuminazione.'
      - behavior: proximity
        outcome: untested
        notes: 'Non è stato segnalato alcun sensore di prossimità.'
      - behavior: leds
        outcome: untested
        notes: 'Non è stato segnalato alcun LED.'
      - behavior: relays
        outcome: untested
        notes: 'Non è stato segnalato alcun relè.'
    limitations:
      - 'La diagnostica del proprietario del 12 luglio mostrava la corrispondenza del profilo preliminare mentre era incluso nell’app. Dalla v0.9.5 la bozza è disponibile per l’importazione manuale. Questo rapporto precede tale bozza.'
      - 'Entrambi i rapporti provengono dallo stesso proprietario, dalla stessa unità di seconda generazione del 2021 e dalla stessa immagine LineageOS.'
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

Un proprietario ha segnalato l’esecuzione di ha-paneld su un Echo Show 5 (2ª generazione, 2021, `cronos`) con LineageOS 18.1. Il progetto non l’ha ancora confermata su un dispositivo. Fire OS di fabbrica non è supportato. L’analisi statica delle immagini LineageOS 18.1 della community documenta anche i modelli affini MediaTek MT8163 (`checkers`, `crown` e `rook`, elencati sopra), che restano non testati su hardware reale; le edizioni Kids e le generazioni più recenti (come Echo Show 8 Gen 2 o Echo Show 5 Gen 3) non sono coperte.

Consigliamo di scegliere un altro pannello per una dashboard Home Assistant. Se possiedi già uno di questi modelli Echo MT8163 con LineageOS 18.1, consulta il [profilo della community e la guida all’acquisto](/it/reference/profiles/community/echo-show-5-gen2/) per le osservazioni del proprietario, i limiti delle bozze dei profili e le alternative meglio supportate.

## Limiti del firmware di fabbrica

Fire OS originale di Amazon sui dispositivi Echo Show ed Echo Spot non offre una modalità sviluppatore utilizzabile né una normale procedura per installare applicazioni Android di terze parti, quindi il firmware di fabbrica non è supportato. Panel Assistant non fornisce istruzioni per sbloccare il bootloader, eseguire il flashing o installare un sistema operativo personalizzato. In 1.1.0+, i profili della community disponibili solo tramite importazione richiedono build di LineageOS 18.1 installate dal proprietario (`ro.product.system.device` tra `checkers`, `cronos`, `crown` o `rook`, abbinato a un’identità di build LineageOS), quindi Fire OS di fabbrica non corrisponde mai (la precedente bozza `cronos` 1.0 su `main` precede questi controlli LineageOS).

## Modelli e identità della scheda

- **Echo Show 5 (1ª generazione):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 pollici 960×480 in orizzontale (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2ª generazione):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 pollici 960×480 in orizzontale (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1ª generazione):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 pollici 1280×800 in orizzontale (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1ª generazione):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, display circolare 2,5 pollici 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). Il nome in codice `rook` indica l’Echo Spot di 1ª generazione e non comprende l’Echo Show 8 (2ª generazione).

## Riferimento hardware per dispositivi predisposti dal proprietario

I dettagli hardware seguenti provengono dall’analisi statica delle quattro immagini LineageOS 18.1 della community e non sono stati verificati su un’unità reale al banco.

- **SoC e ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux permissivo), **solo spazio utente `armeabi-v7a` a 32 bit** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` è vuoto). I binari a 64 bit (`arm64-v8a`) non possono essere eseguiti. La configurazione del framework Android 11 ammette sia `com.android.webview` sia `com.google.android.webview` (`armeabi-v7a`).
- **Retroilluminazione e spegnimento dello schermo:** La luminosità usa il normale `Settings.System.screen_brightness` (`0`–`255`) tramite `mediatek,lcd-backlight`. Poiché `mediatek,lcd-backlight` usa la classe LED MediaTek anziché un nodo di retroilluminazione Linux `bl_power`, i profili della community 1.1.0+ usano `KEYCODE_SLEEP` tramite il metodo di spegnimento `keyevent` con tasti nominati al posto di `bl_power` (la precedente bozza `cronos` 1.0 su `main` usa ancora `brightness-zero`). Non impostare un PIN, una sequenza o una password di blocco, altrimenti il metodo keyevent rifiuta la sospensione e riduce la luminosità a un minimo ancora visibile.
- **Otturatore per la privacy della fotocamera (sola lettura):** Su `checkers`, `cronos` e `crown`, `EchoParts` gestisce l’interruttore hardware `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant tratta l’interruttore dell’otturatore fisico rigorosamente in sola lettura e non ne acquisisce mai il controllo esclusivo né vi scrive. L’Echo Spot (`rook`) non ha un servizio `EchoParts` per l’otturatore della fotocamera.
- **Sensori:** I sensori di luce ambientale e prossimità sono esposti tramite `SensorManager` di Android (`mediatek,als_ps`, I2C `0x44`); le letture reali restano da caratterizzare.
- **Pulsanti, audio e temperatura:** Tasti del volume e pulsante fisico di disattivazione del microfono tramite `gpio-keys` / `mute-gpio`; normali `AudioRecord` / `AudioTrack` di Android (`amazon_wrapper`, con amplificatore dell’altoparlante TI TAS5805M su `cronos`); normali zone termiche MediaTek in `/sys/class/thermal/thermal_zone*/temp` (milligradi Celsius); normale debug con root di LineageOS 18.1 (`/system/bin/adb_root`) se abilitato dal proprietario nelle Opzioni sviluppatore.
- **Non disponibili:** Installazione su Fire OS di fabbrica, esecuzione a 64 bit (`arm64-v8a`), relè integrati, Ethernet/PoE o hardware radio Zigbee/Thread.
