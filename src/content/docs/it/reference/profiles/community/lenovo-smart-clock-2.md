---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Come provare il profilo della comunità per Lenovo Smart Clock 2 (CD-24502F, Helios) con Android 10 Go di fabbrica.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Usa questo profilo della comunità su un Lenovo Smart Clock 2 (`LenovoCD-24502F`, scheda `Helios`) che hai già preparato personalmente. Il profilo si basa sul firmware di fabbrica `1.2.2`. Il progetto non lo ha testato su un orologio reale.

Panel Assistant non include strumenti per sbloccare l’orologio o installarvi il firmware. I dati USB passano dai contatti della base magnetica. Non c’è una porta USB. L’orologio non dispone di accesso root, fotocamera anteriore, relè o radio Zigbee o Thread.

<a id="first-activation"></a>

## Prima attivazione

1. Tieni l’orologio a portata di mano e segui la [procedura del catalogo della comunità](/it/reference/profiles/community/#trying-a-community-profile-safely) per importare, verificare e attivare `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Il profilo richiede Panel Assistant 1.1. Nel [catalogo](/it/reference/profiles/community/#catalogue) trovi il link alla cartella del file.
2. Dopo il riavvio, verifica che la pagina Profili mostri `Unofficial Lenovo Smart Clock 2 (CD-24502F)` come profilo attivo e non Generico.
3. Prova la riduzione della luminosità, lo spegnimento dello schermo e la riattivazione sia dall’interfaccia del pannello sia da Home Assistant.
4. Verifica che le letture di luce ambientale e prossimità cambino, poi prova i tasti del volume e il cursore posteriore per disattivare il microfono.
5. Prima di lasciare l’orologio incustodito, prova a tornare indietro. Nella pagina Profili, sotto **I tuoi pannelli**, scegli **Automatico**, verifica che il profilo cambi, poi seleziona di nuovo questo profilo.

L’opzione **Ripristina l’ultimo profilo funzionante**, nella sezione **Ripristino**, non è disponibile finché è selezionato un profilo per l’orologio. Scegli invece **Automatico**.

<a id="webview-and-memory"></a>

## WebView e memoria

Aggiorna il WebView di sistema, `com.android.webview`, con una build `armeabi-v7a` a 32 bit. La versione di fabbrica è obsoleta. Evita le vecchie build di Bromite perché presentano regressioni nell’uso dei proxy inversi.

Il motore di rendering integrato usa lo stesso WebView, quindi anche per usarlo serve l’aggiornamento. Il progetto non ha confermato alcuna build né alcun metodo di installazione su questo orologio.

Usa plance leggere, ad esempio un orologio da comodino o schede a riquadri compatte, adatte allo schermo da 480×800. Con 1 GB di RAM, una plancia pesante o l’uso simultaneo di una plancia e dello streaming di una fotocamera possono indurre Android a chiudere le app.

<a id="vendor-packages"></a>

## Pacchetti del produttore

Se usi Panel Assistant come launcher, puoi disattivare in sicurezza questi pacchetti di fabbrica:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (ricevitore Cast)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) e `com.tonly.helios.ota` (`AsseccoryOTA`, aggiornamenti OTA della base)

Mantieni attivo `com.google.oem` a meno che tu non abbia verificato che l’orologio non lo usa.

<a id="hardware-and-software"></a>

## Hardware e software

|                                     |                                                                                                                                                                         |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Impronta identificativa del profilo | Modello `lenovocd-24502f`                                                                                                                                               |
| SoC                                 | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                        |
| Android                             | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                                |
| ABI dello spazio utente             | Solo `armeabi-v7a` a 32 bit (`ro.product.cpu.abilist64` è vuoto). Le app `arm64-v8a` non possono essere eseguite                                                        |
| Display                             | 480×800 WVGA, 4,0 pollici, `ro.sf.lcd_density=240`                                                                                                                      |
| RAM                                 | 1 GB (`low_ram`)                                                                                                                                                        |
| Root                                | Nessuno (`su_form: none`, `app_can_su: false`)                                                                                                                          |
| Sensori                             | Sensori Android di luce ambientale e prossimità con doppia sorgente (`stk3x1x` / `ltr559`), con accelerometro per rinviare la sveglia con un tocco (`mc3416` / `da213`) |
| Comandi fisici                      | Tasti per alzare e abbassare il volume e cursore posteriore, attivo a livello basso, per disattivare il microfono (`KEY_MICMUTE`, codice tasto 248)                     |
| Fotocamera, relè e radio            | Nessuna fotocamera anteriore (`camera: false`), nessun relè integrato e nessuna radio Zigbee o Thread                                                                   |
| Spegnimento dello schermo           | `brightness-zero` per impostazione predefinita (Android 10 Go di fabbrica supporta anche la sospensione standard)                                                       |

L’archivio dei certificati di sistema include `ISRG Root X1` (`6187b673.0`) ma non `ISRG Root X2` (`8794b4e3.0`).
