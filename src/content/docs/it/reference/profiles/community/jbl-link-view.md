---
title: JBL Link View (opal)
description: Importa e verifica il profilo della comunità per i dispositivi JBL Link View (opal) predisposti dal proprietario con Android Things 8.1.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Usa questo profilo della comunità su un JBL Link View (`opal`) che hai già predisposto personalmente. La presenza nel catalogo non significa che l’app del pannello funzioni sul display nella configurazione di fabbrica. Panel Assistant non include strumenti di sblocco o flashing.

Il profilo deriva dall’analisi statica del firmware `OIMK.211005.001` e il progetto non lo ha testato su hardware reale.

<a id="try-the-profile"></a>

## Prova il profilo

Esegui questi passaggi mentre qualcuno può vedere e toccare lo schermo.

1. Segui la [procedura del catalogo della comunità](/it/reference/profiles/community/#trying-a-community-profile-safely) per importare, verificare e attivare `community-jbl-link-view.yaml`. Scaricalo da [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Richiede Panel Assistant 1.1.
2. L’app del pannello si riavvia. Verifica che la pagina Profili mostri `Unofficial JBL Link View (opal)` come profilo attivo e che non sia tornata al profilo Generico.
3. Prova la riduzione della luminosità, lo spegnimento dello schermo e la riattivazione al tocco sia dall’interfaccia del pannello sia da Home Assistant.
4. Verifica che le letture del sensore di luce cambino al variare dell’illuminazione. Non disattivare mai `com.google.android.things.sparrow.oem`: gestisce il sensore di luce e i pulsanti fisici.
5. Prima di lasciare il pannello incustodito, prova ad annullare la modifica. Nella pagina Profili, in **I tuoi pannelli**, scegli **Automatico**, verifica che il profilo cambi, poi seleziona di nuovo questo profilo.

<a id="update-webview"></a>

## Aggiorna WebView

Aggiorna la versione preinstallata di WebView, ormai obsoleta e usata anche dal motore di rendering integrato. Usa una build `armeabi-v7a` di `com.android.webview` per API 27. Questo firmware non accetta altri pacchetti. Chromium 138 è la versione più recente consentita dal profilo.

I certificati di sistema includono `ISRG Root X1` (`6187b673.0`) ma non `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Problemi noti

- **Volume dei microfoni troppo basso:** nella configurazione di fabbrica, il volume è insufficiente per il riconoscimento della parola di attivazione o il controllo vocale di Assist. Su un’installazione `userdebug`, aggiungi `DEC1 Volume=108` e `DEC2 Volume=108` a `speaker-dmic-endfire-TERT_MI2S_TX` in `/system/etc/mixer_paths.xml`.
- **Ora errata:** il file `/system/usr/share/zoneinfo/tzdata` risale al 2021. Se da allora sono cambiate le regole dell’ora legale nella tua zona, aggiornalo per evitare che l’orologio segni un’ora in più o in meno.

<a id="hardware-and-profile-facts"></a>

## Dati sull’hardware e sul profilo

|                                     |                                                                                                                                                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Impronta identificativa del profilo | Modello `iot_msm8x53_som`, dispositivo `msm8x53_som` e `ro.oem.product.brand` `jbl`                                                                                                                     |
| Dispositivi esclusi                 | Lenovo Smart Display 8 e 10 (`amber` / `blueberry`) o una scheda `iot_msm8x53_som` senza marchio                                                                                                        |
| SoC                                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), otto core Cortex-A53                                                                                                                                   |
| Android                             | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                        |
| ABI dello spazio utente             | Solo `armeabi-v7a` a 32 bit (`ro.product.cpu.abilist64` è vuoto)                                                                                                                                        |
| Display                             | MIPI-DSI orizzontale da 800×1280 e 8,0 pollici, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                              |
| Root                                | Non richiesto (`su_form: none`, `app_can_su: false`)                                                                                                                                                    |
| Sensori                             | Luce ambientale Android (`TYPE_LIGHT`) tramite `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                                      |
| Fotocamera e audio                  | Fotocamera anteriore da 5 MP con otturatore per la privacy, due microfoni, due altoparlanti stereo da 10 W (acquisizione da fotocamera e microfoni non dichiarata in attesa di prove su hardware reale) |
| Relè e radio                        | Nessun relè e nessuna radio Zigbee o Thread                                                                                                                                                             |
| Spegnimento dello schermo           | `brightness-zero`: luminosità della retroilluminazione a `0` e un livello sovrapposto per la riattivazione al tocco, perché il firmware rifiuta la sospensione di Android                               |
