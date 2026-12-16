---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Note su hardware e configurazione del profilo della comunità, disponibile solo tramite importazione, per Lenovo Smart Clock 2 (CD-24502F, Helios) con Android 10 Go di fabbrica.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Questo profilo della comunità, disponibile solo tramite importazione, deriva dall’analisi statica del firmware di fabbrica di Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Il progetto non lo include, non lo seleziona automaticamente e non lo ha verificato su hardware reale. Panel Assistant non include strumenti di sblocco del bootloader, BROM/EDL o flashing.
:::

Lenovo Smart Clock 2 (`LenovoCD-24502F`, scheda `Helios`) è un orologio smart da appoggio da 4,0 pollici con Android 10 Go di fabbrica (`QP1A.190711.020`, `ro.config.low_ram=true`), 1 GB di RAM e spazio utente esclusivamente `armeabi-v7a` a 32 bit. Il modello in vendita non ha una porta USB accessibile e i dati USB passano dai contatti a molla della base magnetica posteriore. Il firmware di fabbrica `user/release-keys` non fornisce `su`. Il profilo è quindi destinato a un launcher e a una modalità kiosk predisposti dal proprietario senza root.

|                                     |                                                                                                                                                       |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Impronta identificativa del profilo | Modello `lenovocd-24502f`                                                                                                                             |
| SoC                                 | MediaTek MT8167S (`mt8167s-som`)                                                                                                                      |
| Android                             | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                              |
| ABI dello spazio utente             | Solo `armeabi-v7a` a 32 bit (`ro.product.cpu.abilist64` è vuoto)                                                                                      |
| Display                             | 480×800 WVGA, 4,0 pollici, `ro.sf.lcd_density=240`                                                                                                    |
| RAM                                 | 1 GB (`low_ram`)                                                                                                                                      |
| Root                                | Nessuno (`su_form: none`, `app_can_su: false`)                                                                                                        |
| Sensori                             | Luce ambientale e prossimità Android da due fonti (`stk3x1x` / `ltr559`), con accelerometro per rinviare la sveglia con un tocco (`mc3416` / `da213`) |
| Comandi fisici                      | Tasti per alzare e abbassare il volume e cursore posteriore, attivo a livello basso, per disattivare il microfono (`KEY_MICMUTE`, codice tasto 248)   |
| Fotocamera, relè e radio            | Nessuna fotocamera anteriore (`camera: false`), nessun relè integrato e nessuna radio Zigbee o Thread                                                 |
| Spegnimento dello schermo           | `brightness-zero` come impostazione predefinita prudente. Android 10 Go di fabbrica supporta anche la sospensione standard di Android                 |

<a id="memory-webview-and-tls-trust"></a>

## Memoria, WebView e attendibilità TLS

Con 1 GB di RAM e i limiti di memoria di Android 10 Go, le plance Home Assistant più pesanti o l’uso simultaneo di WebView e streaming dalla fotocamera possono causare la chiusura di processi per memoria insufficiente. Usa plance leggere, ad esempio un orologio da comodino o schede a riquadri compatte, adatte al display 480×800.

Gli APK, i pacchetti del motore di rendering integrato e gli helper nativi devono includere binari `armeabi-v7a`, perché i binari `arm64-v8a` a 64 bit non possono essere eseguiti. Il pacchetto AOSP di serie `com.android.webview` su API 29 è obsoleto. L’archivio delle CA di sistema include `ISRG Root X1` (`6187b673.0`) ma manca `ISRG Root X2` (`8794b4e3.0`). Aggiorna `com.android.webview` per `armeabi-v7a`, evitando le vecchie build di Bromite con regressioni nell’uso dei proxy inversi, oppure usa il motore di rendering integrato per `armeabi-v7a`.

<a id="vendor-packages"></a>

## Pacchetti del produttore

Quando il proprietario sceglie Panel Assistant come launcher, può disattivare o limitare questi pacchetti di fabbrica:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (ricevitore Cast)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` e `AsseccoryOTA` (aggiornamenti OTA della base)

Mantieni attivo `com.google.oem` finché non hai verificato che l’unità non lo usa.

<a id="first-activation"></a>

## Prima attivazione

Segui la [procedura del catalogo della comunità](/it/reference/profiles/community/) per importare `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (in Panel Assistant 1.1), verificarlo e attivarlo con qualcuno presente che possa vedere e toccare l’orologio. Dopo il riavvio:

1. Verifica che la pagina Profili mostri `Unofficial Lenovo Smart Clock 2 (CD-24502F)` come profilo attivo e che non torni a Generic.
2. Prova la riduzione della luminosità, lo spegnimento dello schermo e la riattivazione dall’interfaccia del pannello e da Home Assistant.
3. Verifica che le letture di luce ambientale e prossimità rispondano a cambiamenti reali. Controlla i tasti del volume e il cursore posteriore per disattivare il microfono.
4. Prova **Ripristina** prima di affidarti al profilo senza supervisione.
