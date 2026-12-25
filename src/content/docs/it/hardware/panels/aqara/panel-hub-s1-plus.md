---
title: Aqara Panel Hub S1 Plus
description: Con il firmware di fabbrica, Aqara Panel Hub S1 Plus è bloccato e non supportato. Dati hardware per chi usa già una propria versione di Android sul pannello.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Ricerca
root: Nessun accesso root con il firmware di fabbrica; bootloader bloccato e build di produzione di tipo user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Richiede l’aggiornamento a una WebView armeabi-v7a moderna a 32 bit su Android predisposto dal proprietario'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant non supporta questo pannello con il firmware Aqara di fabbrica. Se devi ancora acquistarlo, [scegli un pannello supportato](/it/install/supported-panels/).

Questi dati sono destinati a chi usa già una propria versione di Android sul pannello. Provengono dal firmware `4.5.80_0016.0017`. Non abbiamo testato un pannello reale. Non è incluso alcun profilo dedicato, quindi l’app del pannello userebbe il profilo Generic, senza controllo dei relè o della radio Zigbee.

<a id="stock-firmware"></a>

## Firmware di fabbrica

Il pannello ha il bootloader bloccato e una build di produzione bloccata di Android 10. L’app delle impostazioni, `LumiSettings`, non offre all’utente né le Opzioni sviluppatore né un interruttore per ADB. Non esiste una procedura di installazione tramite ADB senza root. Non forniamo istruzioni per lo sblocco, il flashing o l’accesso con privilegi elevati.

<a id="models"></a>

## Modelli

| Dettaglio                              | Valore                                                  |
| -------------------------------------- | ------------------------------------------------------- |
| ID modello globale (EU, US, AU, KR)    | `lumi.switch.agl003`                                    |
| ID modello per la Cina                 | `lumi.switch.acn034`                                    |
| Codice prodotto, Wi-Fi                 | `JYMKP01LM`                                             |
| Codice prodotto, Ethernet USB (`eth0`) | `JYMKP02LM`                                             |
| Scheda                                 | `Allwinner/peony_evb2/peony-perf1`, piattaforma `peony` |

<a id="apps-webview-and-https"></a>

## App, WebView e HTTPS

- **App:** funzionano solo le build `armeabi-v7a` a 32 bit, non quelle `arm64-v8a`.
- **WebView:** la versione di fabbrica di Chromium `74.0.3729.186` è troppo vecchia per le plance attuali di Home Assistant. Sostituiscila con la build `armeabi-v7a` moderna indicata nella [riga di questo pannello](/it/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements), che non abbiamo verificato su questo modello. Serve anche al motore di rendering integrato di Panel Assistant.
- **HTTPS:** l’archivio dei certificati di fabbrica include `ISRG Root X1` ma non `ISRG Root X2`. Se usi Let's Encrypt, la catena dei certificati deve risalire a `ISRG Root X1`, direttamente o tramite firma incrociata. [Risolvi un errore di certificato](/it/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Sostituzione delle app Aqara

A ogni avvio, `com.lumi.systemmanager` esegue `setprop sys.gateway.config 3` per attivare il sensore di prossimità. Disattiva l’app solo se un altro componente esegue quel comando all’avvio, altrimenti il sensore non si attiverà mai.

Mantieni `com.lumi.settings` perché manca l’app Impostazioni standard di Android.

L’analisi statica del firmware suggerisce che le seguenti app si potrebbero disattivare. Non abbiamo provato a disattivarle su un pannello reale. `com.lumi.ota` è l’app per gli aggiornamenti.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Altre:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relè e misura della potenza

Per prima cosa arresta i demoni `ha_*` del produttore (`sys.svc.gateway=100`), che si contendono la porta seriale. La base a parete rimovibile controlla i relè tramite `/dev/ttyS3` a `115200 8N1`, senza GPIO diretti né nodi sysfs.

Comando: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| ID risorsa                   | Funzione                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| `4.1.85`, `4.2.85`, `4.3.85` | Relè da 1 a 3                                                                        |
| `0.12.85`                    | Potenza del carico (W)                                                               |
| `0.13.85`                    | Energia totale                                                                       |
| `8.0.2014`                   | Protezione: `0` normale, `1` surriscaldamento (`85 °C`), `2` sovraccarico (`2200 W`) |
| `8.0.2022`                   | Versione del firmware della base a parete                                            |

<a id="zigbee-and-thread-radio"></a>

## Radio Zigbee e Thread

Arresta i demoni `zigbee_*` del produttore (`sys.zigbee.ota=21`) prima di usare direttamente la radio. Si tratta di un coprocessore radio (RCP) Silicon Labs EFR32MG Multi-PAN.

| Connessione | Valore                                                                 |
| ----------- | ---------------------------------------------------------------------- |
| SPI         | `/dev/spidev2.0`, `4 MHz` durante l’uso, `2 MHz` per gli aggiornamenti |
| Interrupt   | `PH19` / `gpio243`                                                     |
| Risveglio   | `PB8` / `gpio40`                                                       |
| Reset       | `PB7` / `gpio39`                                                       |

<a id="sensors-sound-and-screen"></a>

## Sensori, audio e schermo

- **Prossimità:** `VI5300`, `TYPE_PROXIMITY` di Android, **polarità binaria invertita** (`1.0` = vicino, `0.0` = lontano). Dopo un riavvio rimane inattivo finché non viene eseguito `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Distanza in millimetri:** `/dev/vi5300`. L’`ioctl` `0x8010700c` legge la struttura di 16 byte con i dati sulla distanza. `0x4004700f` imposta la soglia di attivazione.
- **Luce ambientale:** `MK6212`, `TYPE_LIGHT`.
- **Audio:** altoparlante e array di microfoni digitali a 4 canali (`AudioRecord`, controlli dei microfoni da `0` a `3` sulla scheda ALSA `1`).
- **Schermo:** `720x1440` in verticale o `1440x720` in orizzontale, densità `240`.
- **Retroilluminazione:** `Settings.System.screen_brightness`, da `0` a `255`. Solo `system` può accedere a `/sys/class/leds/lcd-backlight/brightness`.
- **Temperatura del processore:** `/sys/class/thermal/thermal_zone0/temp`, in millesimi di °C.
- **Componenti assenti:** fotocamera, accelerometro, giroscopio, magnetometro, sensori di temperatura o umidità.
