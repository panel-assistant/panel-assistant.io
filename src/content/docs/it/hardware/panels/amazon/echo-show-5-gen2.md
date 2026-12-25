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
  - name: Echo Show 5 (1st generation)
    note: Nome in codice checkers, display da 5,5 pollici 960×480, MT8163, solo analisi del firmware LineageOS 18.1 (non testato su hardware reale)
  - name: Echo Show 8 (1st generation)
    note: Nome in codice crown, display da 8,0 pollici 1280×800, MT8163, solo analisi del firmware LineageOS 18.1 (non testato su hardware reale)
  - name: Echo Spot (1st generation)
    note: Nome in codice rook, display circolare da 2,5 pollici 480×480, sensore TI OPT3001 che rileva solo la luce ambientale (senza sensore di prossimità), nessun servizio per l’otturatore della fotocamera, MT8163, solo analisi del firmware LineageOS 18.1 (senza prove su hardware reale)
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
      - 'I dati diagnostici del 12 luglio del proprietario mostravano che il profilo preliminare, allora incluso nell’app, corrispondeva al dispositivo. Dalla v0.9.5 la bozza è disponibile per l’importazione manuale. Questo rapporto precede tale bozza.'
      - 'Entrambi i rapporti provengono dallo stesso proprietario, dalla stessa unità di seconda generazione del 2021 e dalla stessa immagine LineageOS.'
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Vuoi acquistare un pannello per Home Assistant? Scegline un altro dalla [guida ai pannelli](/it/install/supported-panels/).

Se il tuo Echo è [nell’elenco qui sotto](#models) e usa già LineageOS 18.1, consulta la [guida al profilo della community](/it/reference/profiles/community/echo-show-5-gen2/) per trovare il file delle impostazioni. I passaggi della guida riguardano solo Echo Show 5 (2ª generazione).

Gli altri tre modelli richiedono Panel Assistant 1.1. Scarica il [file per `checkers` e `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) o il [file per `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), poi [importalo](/it/reference/profiles/community/).

Fire OS, il software preinstallato sui dispositivi Echo, non è supportato. Non offre una modalità sviluppatore utilizzabile né una normale procedura per installare app Android di terze parti. Panel Assistant non fornisce istruzioni per sbloccare il bootloader o sostituire Fire OS con LineageOS.

<a id="what-has-been-tested"></a>

## Cosa è stato testato

[Un proprietario ha segnalato](https://github.com/panel-assistant/android/issues/28) di aver eseguito l’app del pannello (ha-paneld) su un Echo Show 5 (2ª generazione, `cronos`) con LineageOS 18.1. Il progetto non l’ha ancora confermato su un dispositivo.

Gli altri tre modelli non sono stati testati su hardware reale. Le edizioni Kids non sono coperte. Sono escluse anche le generazioni più recenti, come Echo Show 8 (2ª generazione) o Echo Show 5 (3ª generazione).

<a id="models"></a>

## Modelli

In Panel Assistant 1.1, i profili della community verificano `ro.product.system.device` e l’identità della build di LineageOS. La precedente bozza `cronos` per la versione 1.0 dell’app del pannello non verifica la presenza di LineageOS.

| Modello                      | `ro.product.system.device` | Schermo                       | Immagine LineageOS analizzata                |
| ---------------------------- | -------------------------- | ----------------------------- | -------------------------------------------- |
| Echo Show 5 (1ª generazione) | `checkers`                 | 5,5 pollici 960×480           | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2ª generazione) | `cronos`                   | 5,5 pollici 960×480           | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1ª generazione) | `crown`                    | 8,0 pollici 1280×800          | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1ª generazione)   | `rook`                     | 2,5 pollici 480×480 circolare | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Dettagli hardware

Questi dettagli provengono dall’analisi delle quattro immagini LineageOS. Non sono stati verificati su un dispositivo reale.

- **Processore:** MediaTek MT8163, Android 11. Funzionano solo le app `armeabi-v7a` a 32 bit.
- **WebView:** `com.android.webview` o `com.google.android.webview`.
- **Spegnimento dello schermo:** I profili 1.1 usano `brightness-zero` per impostazione predefinita per mantenere disponibile la riattivazione al tocco in attesa di prove al banco su hardware reale. La riattivazione al tocco non è confermata. Non è nemmeno chiaro se con `accessibility-lock` basti un tocco o serva un tasto del volume.
- **Tocco:** `goodix-ts.idc` non dichiara `touch.wake = 1` su `checkers`, `cronos` e `rook`. Il controller touch di `crown` non è stato confermato.
- **Root:** I profili 1.1 funzionano senza root, quindi l’app non ha accesso root. Attiva `AccessibilityService` di Android per il tocco da remoto, le acquisizioni dello schermo e il controllo della barra di navigazione. `/system/bin/adb_root` serve solo per il debug ADB.
- **Dimensioni della dashboard:** `community-cronos-lineageos18.yaml` imposta `dashboard_zoom: 85`. Su Echo Show 8 le dashboard standard si adattano al 100%. Echo Spot richiede una disposizione con schede di riepilogo o una scheda orologio.
- **Otturatore della fotocamera:** Panel Assistant tratta l’interruttore fisico in sola lettura su `checkers`, `cronos` e `crown`. Echo Spot non ha un servizio per l’otturatore della fotocamera.
- **Fotocamera e microfono:** Il funzionamento non è stato confermato su nessuno dei quattro modelli.
- **Sensori di Echo Show 5 e 8 (letture reali non verificate):** Le immagini rendono disponibili i sensori di luce ambientale e prossimità (`JSA1214`). Il rapporto del proprietario non indica alcun sensore di prossimità su Echo Show 5 (2ª generazione).
- **Sensori di Echo Spot (letture reali non verificate):** Un sensore di luce `OPT3001` e nessun sensore ottico di prossimità.
- **Pulsanti e audio:** Tasti del volume, pulsante di disattivazione del microfono e audio standard di Android.
- **Non presenti:** Relè, Ethernet, PoE, Zigbee e Thread.
