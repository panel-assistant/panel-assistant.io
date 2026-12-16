---
title: JBL Link View (opal)
description: Note su hardware e configurazione del profilo della comunità, disponibile solo tramite importazione, per JBL Link View (opal) predisposto dal proprietario con Android Things 8.1.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Questo profilo della comunità, disponibile solo tramite importazione, deriva dall’analisi statica del firmware di JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) predisposto dal proprietario. Il progetto non lo include, non lo seleziona automaticamente e non lo ha verificato su hardware reale. Panel Assistant non include strumenti di sblocco del bootloader, EDL o flashing.
:::

JBL Link View (`opal`) è uno smart display da appoggio da 8,0 pollici con due altoparlanti stereo da 10 W e una fotocamera anteriore da 5 MP con otturatore fisico scorrevole. Esegue Android Things 8.1.0 (`OIMK.211005.001`) su Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) con spazio utente esclusivamente `armeabi-v7a` a 32 bit.

|                                     |                                                                                                                                                                                        |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Impronta identificativa del profilo | Modello `iot_msm8x53_som`, dispositivo `msm8x53_som` e `ro.oem.product.brand` `jbl`                                                                                                    |
| SoC                                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), otto core Cortex-A53                                                                                                                  |
| Android                             | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                       |
| ABI dello spazio utente             | Solo `armeabi-v7a` a 32 bit (`ro.product.cpu.abilist64` è vuoto)                                                                                                                       |
| Display                             | MIPI-DSI orizzontale da 800×1280 e 8,0 pollici, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                             |
| Root                                | Non richiesto (`su_form: none`, `app_can_su: false`)                                                                                                                                   |
| Sensori                             | Luce ambientale Android (`TYPE_LIGHT`) tramite `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                     |
| Fotocamera e audio                  | Fotocamera anteriore da 5 MP con otturatore nella cornice, due microfoni digitali e due altoparlanti stereo da 10 W (acquisizione non dichiarata in attesa di prove su hardware reale) |
| Relè e radio                        | Nessun relè integrato e nessuna radio Zigbee o Thread                                                                                                                                  |
| Spegnimento dello schermo           | `brightness-zero` (luminosità `0` e overlay nero a schermo intero che permette la riattivazione al tocco)                                                                              |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Distinguere il marchio con `iot_msm8x53_som`

JBL Link View condivide `ro.product.model=iot_msm8x53_som` e `ro.product.device=msm8x53_som` con Lenovo Smart Display 8 e 10 (`amber` / `blueberry`). Il profilo richiede anche `ro.oem.product.brand=JBL` per evitare corrispondenze con un Lenovo Smart Display o una scheda `iot_msm8x53_som` senza marchio.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Particolarità di Android Things `OIMK` e componenti da mantenere

- **Spegnimento dello schermo:** `OIMK.211005.001` rifiuta le chiamate Android standard `PowerManager.goToSleep()` e `lockNow()`. Il metodo `brightness-zero` imposta la retroilluminazione a `0` e mostra un overlay nero a schermo intero che permette la riattivazione al tocco.
- **Mantieni `com.google.android.things.sparrow.oem`.** Il pacchetto ospita il driver PIO di Android Things nello spazio utente per il rilevamento della luce ambientale e i pulsanti fisici. Non disattivare mai `sparrow.oem`. Se lo disattivi, il rilevamento della luce ambientale smette di funzionare.
- **Guadagno dei due microfoni digitali in `mixer_paths.xml`.** Il file di serie `/system/etc/mixer_paths.xml` omette `DEC1 Volume` e `DEC2 Volume` per `speaker-dmic-endfire-TERT_MI2S_TX`. L’acquisizione resta a 0 dB, un livello insufficiente per la parola di attivazione o il controllo vocale di Assist. Per ripristinare un guadagno utilizzabile, nelle installazioni `userdebug` predisposte dal proprietario servono `DEC1 Volume=108` e `DEC2 Volume=108`.
- **`tzdata` fermo al 2021.** Il file di serie `/system/usr/share/zoneinfo/tzdata` usa le regole del 2021. Nelle regioni che hanno cambiato le regole dell’ora legale dopo il 2021, l’orario può avere uno scarto di un’ora finché il proprietario non aggiorna il file.

<a id="webview-and-tls-trust"></a>

## WebView e attendibilità TLS

Lo spazio utente usa solo `armeabi-v7a` a 32 bit e, su API 27, `config_webview_packages.xml` accetta solo `com.android.webview`. Il pacchetto AOSP di serie `com.android.webview` è obsoleto. L’archivio delle CA di sistema include `ISRG Root X1` (`6187b673.0`) ma manca `ISRG Root X2` (`8794b4e3.0`). Aggiorna `com.android.webview` per API 27 e `armeabi-v7a`, fino a Chromium 138, oppure usa il motore di rendering integrato per `armeabi-v7a`.

<a id="first-activation"></a>

## Prima attivazione

Segui la [procedura del catalogo della comunità](/it/reference/profiles/community/) per importare `docs/profiles/unofficial/community-jbl-link-view.yaml` (in Panel Assistant 1.1), verificarlo e attivarlo con qualcuno presente che possa vedere e toccare lo schermo. Dopo il riavvio:

1. Verifica che la pagina Profili mostri `Unofficial JBL Link View (opal)` come profilo attivo e che non torni a Generic.
2. Prova la riduzione della luminosità, lo spegnimento con brightness-zero e la riattivazione al tocco dall’interfaccia del pannello e da Home Assistant.
3. Verifica che le letture di luce ambientale rispondano alle variazioni di illuminazione e che `com.google.android.things.sparrow.oem` sia ancora attivo.
4. Prova **Ripristina** prima di affidarti al profilo senza supervisione.
