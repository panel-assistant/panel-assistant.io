---
title: Formato dei profili e compatibilità
description: Panoramica dei campi, dei valori e dei limiti dei profili pannello con schema 2 e delle regole di corrispondenza e compatibilità applicate dall’app del pannello.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Parti dall’[esempio minimo della comunità](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) e modifica i campi descritti di seguito. Poi verifica il file sul pannello che lo userà:

- **Panel Assistant 1.1 con l’app del pannello 1.1:** apri **Tutti i pannelli** → **Profili**. Scegli il pannello in **Verifica su**, poi seleziona **Verifica**.
- **App del pannello 1.0:** apri la pagina **Profilo** del pannello e seleziona **Convalida YAML**.

Esegui la verifica con la versione dell’app che attiverà il profilo. Questa pagina offre una panoramica. Lo schema e il catalogo dei driver di quella versione definiscono tutti i campi e i valori ammessi. Per la procedura completa, vedi [Profili pannello a runtime](/it/reference/profiles/).

Se la verifica non riesce, vai al percorso del campo e alla riga indicati nell’errore. Vedi [Impossibile importare lo YAML](/it/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Regole di scrittura

- I nomi dei campi sono in `snake_case` minuscolo. I valori distinguono maiuscole e minuscole salvo diversa indicazione per il campo.
- I campi sconosciuti all’app del pannello, le chiavi duplicate, gli alias e le chiavi ricorsive sono errori.
- I tag YAML non possono creare oggetti. Le espressioni regolari non sono supportate.
- I campi obbligatori non possono essere null. Ometti i campi opzionali di cui non conosci il valore.
- Stringhe, liste o mappe vuote, zero e `false` possono avere un effetto diverso dall’omissione del campo.

<a id="syntax-and-storage-quotas"></a>

### Limiti di sintassi e archiviazione

| Ambito                                            | Limite                                                    |
| ------------------------------------------------- | --------------------------------------------------------- |
| Una revisione YAML grezza                         | 128 KiB di byte UTF-8.                                    |
| Numero di documenti YAML                          | Esattamente uno. L’input vuoto non è valido.              |
| Alias YAML                                        | Zero.                                                     |
| Annidamento                                       | Massimo 20 livelli di raccolte.                           |
| Lavoro del parser                                 | Massimo 20.000 eventi del parser.                         |
| Una singola mappa o lista                         | Massimo 512 elementi. Alcuni campi ne ammettono meno.     |
| Una singola stringa                               | Massimo 16.384 caratteri. Alcuni campi ne ammettono meno. |
| Profili importati su un pannello                  | Massimo 128 revisioni.                                    |
| Un singolo ID profilo importato su un pannello    | Massimo 16 revisioni.                                     |
| Archiviazione dello YAML importato su un pannello | Massimo 4 MiB totali.                                     |

Gli ultimi tre limiti non si applicano alla libreria di Home Assistant. Per liberare spazio su un pannello, vedi [Il catalogo locale dei profili è pieno](/it/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Identità e versioni

Scegli un `id` che rimanga invariato. Se il nome del modello rischia di creare conflitti, aggiungi un prefisso, per esempio `org.example.wallpanel-x1`.

Incrementa `version` quando modifichi il profilo. Lascia `schema` a `2`. Se condividi il profilo, usa il versionamento semantico:

- patch: nessuna modifica alla corrispondenza o al comportamento;
- minor: funzionalità aggiuntive, una nuova variante firmware compatibile o una raccomandazione più sicura;
- major: modifiche all’identità usata per la corrispondenza, ai driver o ai privilegi necessari, oppure altre modifiche che richiedono una migrazione.

<a id="fields"></a>

## Campi

Le chiavi indicate come «Obbligatorio» devono essere presenti. Nei campi `[]` devono comparire in ogni elemento. «Opzionale» da solo indica che non esiste un valore predefinito. Per la maggior parte dei campi opzionali, null equivale a omettere la chiave.

«Testo semplice» indica una stringa non vuota né di soli spazi, senza caratteri di controllo C0 o DEL.

Questi campi opzionali non possono essere null:

- `metadata.maturity`;
- `field` e `op` di un predicato;
- `desired_state` e `importance` di un pacchetto.

Gli interi devono rientrare nell’intervallo di un intero con segno a 32 bit. Gli altri numeri devono essere valori finiti a virgola mobile a 32 bit nei campi che usano questo tipo.

<a id="root-fields"></a>

### Campi radice

| Campo          | Presenza                    | Tipo e validazione                                                                                                                                                                                                                                     |
| -------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `schema`       | Obbligatorio                | Intero, esattamente `2`.                                                                                                                                                                                                                               |
| `id`           | Obbligatorio                | Stringa di 1–128 caratteri composta da lettere ASCII minuscole o cifre, con `.` o `-` solo all’interno. `..` è vietato.                                                                                                                                |
| `version`      | Obbligatorio                | Esattamente tre componenti separati da punti, ciascuno costituito da `0` o da 1–9 cifre senza zero iniziale. Identificatori prerelease opzionali separati da punti e composti da lettere ASCII, cifre e `-`. Nessun suffisso con metadati della build. |
| `display_name` | Obbligatorio                | Stringa non vuota né di soli spazi, 1–100 caratteri.                                                                                                                                                                                                   |
| `soc_class`    | Obbligatorio                | Etichetta generale della famiglia di chip. Stringa non vuota né di soli spazi, 1–100 caratteri.                                                                                                                                                        |
| `soc`          | Opzionale                   | Mappa.                                                                                                                                                                                                                                                 |
| `metadata`     | Obbligatorio                | Mappa.                                                                                                                                                                                                                                                 |
| `requires`     | Obbligatorio                | Mappa.                                                                                                                                                                                                                                                 |
| `match`        | Obbligatorio                | Mappa.                                                                                                                                                                                                                                                 |
| `platform`     | Obbligatorio                | Mappa.                                                                                                                                                                                                                                                 |
| `hardware`     | Obbligatorio                | Mappa.                                                                                                                                                                                                                                                 |
| `sensors`      | Opzionale, predefinito `{}` | Mappa.                                                                                                                                                                                                                                                 |
| `identity`     | Opzionale, predefinito `{}` | Mappa.                                                                                                                                                                                                                                                 |
| `input`        | Opzionale, predefinito `{}` | Mappa.                                                                                                                                                                                                                                                 |
| `cpu`          | Opzionale, predefinito `{}` | Mappa.                                                                                                                                                                                                                                                 |
| `display`      | Opzionale, predefinito `{}` | Mappa.                                                                                                                                                                                                                                                 |
| `provisioning` | Obbligatorio                | Mappa.                                                                                                                                                                                                                                                 |

<a id="metadata-and-requires"></a>

### `metadata` e `requires`

| Campo                       | Presenza                       | Tipo e validazione                                                                                                                                                                                                                                                                                                                                       |
| --------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obbligatorio                   | Stringa non vuota né di soli spazi, 1–100 caratteri.                                                                                                                                                                                                                                                                                                     |
| `metadata.source`           | Opzionale                      | URL HTTPS assoluto di massimo 500 caratteri, con host non vuoto e senza componente relativa alle informazioni utente.                                                                                                                                                                                                                                    |
| `metadata.links`            | Opzionale, predefinito `[]`    | Lista di massimo otto link destinati alla sola visualizzazione. URL ed etichette devono essere unici e nessun link può ripetere `metadata.source`.                                                                                                                                                                                                       |
| `metadata.links[].label`    | Obbligatorio                   | Stringa non vuota né di soli spazi, 1–48 caratteri, senza caratteri di controllo o di formattazione Unicode.                                                                                                                                                                                                                                             |
| `metadata.links[].url`      | Obbligatorio                   | Stesse regole di `metadata.source`.                                                                                                                                                                                                                                                                                                                      |
| `metadata.license`          | Obbligatorio                   | Uno o più identificatori in stile SPDX di 1–64 caratteri conformi a `[A-Za-z0-9][A-Za-z0-9.+-]*`, separati solo da `AND` o `OR`. Non sono ammessi parentesi, `WITH` o testo libero.                                                                                                                                                                      |
| `metadata.maturity`         | Opzionale, predefinito `draft` | `draft`, `experimental` o `verified`.                                                                                                                                                                                                                                                                                                                    |
| `metadata.tested_firmware`  | Opzionale, predefinito `[]`    | Lista di massimo 32 stringhe non vuote né di soli spazi, ciascuna di massimo 120 caratteri.                                                                                                                                                                                                                                                              |
| `metadata.limitations`      | Opzionale, predefinito `[]`    | Lista di massimo 32 stringhe non vuote né di soli spazi, ciascuna di massimo 500 caratteri.                                                                                                                                                                                                                                                              |
| `requires.min_core_version` | Opzionale                      | Versione di rilascio di massimo 64 caratteri, con 1–4 componenti numerici di 1–6 cifre ciascuno separati da punti. Suffisso prerelease opzionale con componenti separati da punti e composti da caratteri alfanumerici ASCII o `-`. La versione dell’app del pannello deve essere uguale o successiva, tenendo conto anche dell’ordine delle prerelease. |
| `requires.drivers`          | Obbligatorio                   | Lista di ID dei driver del core. Gli ID sconosciuti sono errori. Un driver inutilizzato genera un avviso. Vedi [la tabella dei driver](#conditional-driver-requirements).                                                                                                                                                                                |

I metadati non possono influire sulla corrispondenza, sui driver, sull’accesso o sul comportamento.

### `soc`

Aggiungi solo dati confermati da una fonte pubblica o da prove sull’hardware.

| Campo                          | Presenza                             | Tipo e validazione                                                                                                            |
| ------------------------------ | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obbligatorio quando `soc` è presente | Testo semplice, 1–100 caratteri.                                                                                              |
| `soc.introduced_year`          | Opzionale                            | Intero da 1970 a 2100. Indica l’anno del SoC, non quello del pannello.                                                        |
| `soc.cpu_cores`                | Opzionale, predefinito `[]`          | Massimo otto cluster di architetture e 256 core totali. Una lista vuota indica che la configurazione della CPU è sconosciuta. |
| `soc.cpu_cores[].architecture` | Obbligatorio                         | Testo semplice, 1–64 caratteri. Deve essere unico anche ignorando la distinzione tra maiuscole e minuscole.                   |
| `soc.cpu_cores[].count`        | Obbligatorio                         | Intero da 1 a 128.                                                                                                            |

### `match`

Un profilo corrisponde se almeno un gruppo in `match.any` corrisponde. Tutti i predicati (ciascuno verifica un campo) nella lista `all` di un gruppo devono essere soddisfatti. Per ogni predicato basta uno dei valori in `values`.

Scrivi i valori in minuscolo, perché l’app del pannello converte prima in minuscolo i dati della build del pannello.

Su un pannello con la versione 1.0 che usa Generic, [Genera bozza del dispositivo](/it/reference/profiles/#starting-from-generic) registra i valori del pannello stesso. In Panel Assistant 1.1, apri **Tutti i pannelli** → **Profili** e scegli il pannello in **Strumenti del pannello**. Qui trovi la versione del prodotto, il modello e il dispositivo.

| Campo                      | Presenza                        | Tipo e validazione                                                                                                                                                                                                                                                                                                              |
| -------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obbligatorio                    | Intero da 0 a 1000. Risolve le parità dopo il confronto della priorità dei gruppi.                                                                                                                                                                                                                                              |
| `match.fallback`           | Obbligatorio                    | Booleano. `true` è valido solo per il profilo `generic` integrato.                                                                                                                                                                                                                                                              |
| `match.any`                | Obbligatorio                    | Lista di massimo 64 oggetti gruppo. Solo il profilo Generic integrato può usare una lista vuota.                                                                                                                                                                                                                                |
| `match.any[].priority`     | Obbligatorio                    | Intero da 0 a 1000. Viene confrontato prima della priorità del profilo.                                                                                                                                                                                                                                                         |
| `match.any[].all`          | Obbligatorio                    | Lista di 1–8 oggetti predicato.                                                                                                                                                                                                                                                                                                 |
| `match.any[].all[].field`  | Opzionale, predefinito `model`  | `model`, `device`, `product_version` o `build_display`. Dalla versione 1.0.10 l’app del pannello accetta anche `smatek_show_navigationbar`. L’app del pannello 1.1 accetta anche `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` e `product`. |
| `match.any[].all[].op`     | Opzionale, predefinito `equals` | `equals`, `starts_with` o `contains`. L’app del pannello 1.1 accetta anche `not_equals`. Nella versione 1.1 ogni gruppo richiede almeno un predicato che non usi `not_equals`.                                                                                                                                                  |
| `match.any[].all[].values` | Obbligatorio                    | Lista di 1–32 valori di testo semplice in minuscolo, ciascuno di massimo 100 caratteri.                                                                                                                                                                                                                                         |

Assegna al gruppo con una corrispondenza esatta del prodotto una priorità superiore a quella del gruppo di ripiego più generico. Un nome condiviso come `px30`, `rk3326`, `rk3566` o `rk3576` da solo non è una prova sufficiente per i controlli specifici dell’hardware.

<a id="platform-and-hardware"></a>

### `platform` e `hardware`

Molte opzioni di questa sezione, tra cui lo spegnimento dello schermo e i relè, richiedono anche una voce in `requires.drivers`. Vedi [la tabella dei driver](#conditional-driver-requirements).

| Campo                                    | Presenza                          | Tipo e validazione                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obbligatorio                      | `none`, `android` o `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `platform.app_can_su`                    | Obbligatorio                      | Booleano. Deve essere `false` quando `su_form` è `none`. Può essere `false` con `android` o `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `platform.has_recents`                   | Opzionale, predefinito `true`     | Booleano.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.has_native_navbar`             | Opzionale                         | Booleano. Sostituisce la verifica eseguita dall’app del pannello. Omettilo per mantenere la verifica.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `platform.launcher.vendor_home_packages` | Opzionale, predefinito vuoto      | Lista di massimo 8 nomi di pacchetti Android, senza duplicati. Elenca le app Home del produttore che non fungono da menu delle app. Il pulsante Launcher della barra di navigazione le ignora e, se non ci sono altre app idonee, apre il launcher del pannello.                                                                                                                                                                                                                                                                               |
| `hardware.led`                           | Obbligatorio                      | Mappa.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `hardware.led.mechanism`                 | Obbligatorio                      | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` o `sysfs-daemon`. Dalla versione 1.1.0-rc2, anche `sysfs`, con i percorsi dei LED in `hardware.led.sysfs`. I meccanismi riservati al demone vengono rifiutati quando `platform.app_can_su` è `true`.                                                                                                                                                                                                                                                                               |
| `hardware.led.transfer`                  | Opzionale, predefinito `identity` | Curva di trasferimento, per esempio `identity`, `rk3576-four-bit`, `perceptual`, `gamma` o `points` misurati. Lo schema fornito elenca i parametri.                                                                                                                                                                                                                                                                                                                                                                                            |
| `hardware.screen_off`                    | Obbligatorio                      | Driver di spegnimento dello schermo, per esempio `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` o `accessibility-lock` (dalla versione 1.0.9). `vendor-rpc` richiede anche `platform.launcher.vendor_service`, una mappa con l’`activity` dell’app del produttore (per esempio `com.example.app/.MainActivity`) e la porta TCP locale (`port`). I requisiti di accesso e riattivazione variano in base al driver. Consulta lo schema fornito ed esegui una prova sull’hardware. |
| `hardware.has_button_backlight`          | Opzionale, predefinito `false`    | Booleano. `true` abilita la retroilluminazione dei pulsanti tramite l’helper.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.local_wake`                    | Opzionale                         | Valori unici tra `touch`, `proximity` (un gesto della mano, dopo la calibrazione) e `button` (pulsante fisico). Indicano come riattivare un pannello completamente buio. Ometti il campo se non conosci i valori. Una lista vuota o null indica che solo Home Assistant può riattivarlo.                                                                                                                                                                                                                                                       |
| `hardware.zigbee_gateway_dir`            | Opzionale                         | Solo `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.relay_base`                    | Opzionale                         | Uno tra `/sys/class/relay`, `/sys/class/st_relay` e `/sys/class/strelay`. Dalla versione 1.0.7 l’app del pannello accetta anche `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.relay_base_fallbacks`          | Opzionale, predefinito `[]`       | Lista di massimo tre percorsi unici dello stesso insieme, senza ripetere `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `hardware.relay_polarity`                | Opzionale, predefinito `normal`   | App del pannello 1.1 e successive. `normal` (1 indica acceso) o `inverted` (0 indica acceso). Un valore errato inverte il funzionamento di tutti i relè.                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.button_led_gpio_base`          | Opzionale                         | Intero da 0 a 4092, il primo di quattro GPIO.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.camera`                        | Opzionale                         | Booleano. Omettilo per usare le fotocamere elencate da Android. `true` propone una fotocamera anche se Android non ne elenca nessuna. `false` la nasconde. L’acquisizione richiede sempre un indicatore sullo schermo. A schermo spento richiede anche un LED attivo, altrimenti si interrompe.                                                                                                                                                                                                                                                |
| `hardware.microphone`                    | Opzionale                         | `true` dichiara un microfono di cui è stato verificato il funzionamento. `false` lo nasconde. Ometti il campo per usare il microfono elencato da Android dopo aver verificato che acquisisca l’audio.                                                                                                                                                                                                                                                                                                                                          |
| `hardware.camera_lens_offset_px`         | Opzionale                         | Intero. Distanza in pixel dello schermo dal bordo superiore dell’area attiva al centro dell’obiettivo, verso l’alto. Determina la posizione dell’indicatore di fotocamera in uso. Ometti il campo se non hai effettuato la misurazione. L’indicatore userà un valore predefinito.                                                                                                                                                                                                                                                              |
| `hardware.touch_click_gain`              | Opzionale, predefinito `0.2`      | Numero da 0.05 a 1.0. Regola il volume del clic al tocco.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

<a id="sensors-and-identity"></a>

### `sensors` e `identity`

| Campo                           | Presenza                              | Tipo e validazione                                                                                                 |
| ------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `sensors.proximity_technology`  | Opzionale                             | Testo semplice, 1–100 caratteri. Dichiara un sensore di prossimità Android.                                        |
| `sensors.proximity_gpio`        | Opzionale                             | Intero da 0 a 4095. Richiede l’accesso root.                                                                       |
| `sensors.light_technology`      | Opzionale                             | Testo semplice, 1–100 caratteri. Dichiara un sensore di luminosità Android.                                        |
| `sensors.vi530x`                | Opzionale, predefinito `false`        | Booleano. Sensore di distanza VI530x a tempo di volo. Richiede l’helper autenticato.                               |
| `sensors.cht8305`               | Opzionale, predefinito `false`        | Booleano. Sensore delle condizioni ambientali della stanza compatibile con CHT8305. Richiede l’helper autenticato. |
| `sensors.room_temp_offset_c`    | Opzionale, predefinito `0.0`          | Numero finito da -30 a 30 °C.                                                                                      |
| `identity.manufacturer`         | Opzionale                             | Testo semplice, 1–100 caratteri. Se omesso, viene rilevato automaticamente.                                        |
| `identity.model`                | Opzionale                             | Testo semplice, 1–100 caratteri. Se omesso, viene rilevato automaticamente.                                        |
| `identity.model_label_strategy` | Opzionale, predefinito `display-name` | `display-name` o `nspanel-product-version`.                                                                        |

`nspanel-product-version` ricava la variante NSPanel e l’etichetta del firmware dalla versione del prodotto del pannello.

`sensors.proximity_calibration` può fornire valori di calibrazione misurati da usare come predefiniti per le sorgenti attive idonee.

Quattro chiavi ritirate sono ancora accettate ma vengono ignorate: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` e `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` e `display`

| Campo                               | Presenza                                      | Tipo e validazione                                                                                                                                                                                                            |
| ----------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Opzionale, predefinito `[]`                   | Lista di massimo 32 oggetti di mappatura evdev. Non sono ammesse coppie `(sw, code)` duplicate, anche tra nodi diversi. Valori `device_name` diversi possono condividere una coppia.                                          |
| `input.evdev_buttons[].node`        | Obbligatorio se `device_name` non è impostato | Stringa conforme a `/dev/input/eventN`, dove `N` è composto da 1–3 cifre.                                                                                                                                                     |
| `input.evdev_buttons[].device_name` | Obbligatorio se `node` non è impostato        | Nome esatto del dispositivo di input Android, massimo 128 caratteri. Gli eventi dei tasti arrivano tramite l’`AccessibilityService` di Android, senza helper. Non può essere combinato con `node`, `grab: true` o `sw: true`. |
| `input.evdev_buttons[].code`        | Obbligatorio                                  | Codice Linux di input o di interruttore, intero da 1 a 767.                                                                                                                                                                   |
| `input.evdev_buttons[].grab`        | Obbligatorio                                  | Booleano. true richiede `EVIOCGRAB` esclusivo.                                                                                                                                                                                |
| `input.evdev_buttons[].event_type`  | Obbligatorio                                  | Stringa di massimo 64 caratteri conforme a `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                              |
| `input.evdev_buttons[].sw`          | Opzionale, predefinito `false`                | Booleano. false seleziona `EV_KEY`, true seleziona `EV_SW`.                                                                                                                                                                   |
| `input.evdev_buttons[].release`     | Opzionale, predefinito `false`                | Booleano. true segnala anche il rilascio del tasto con il valore di `event_type` seguito da `_RELEASED`.                                                                                                                      |
| `cpu.governors`                     | Opzionale                                     | Mappa le cui sole chiavi consentite sono `Performance`, `Efficiency` e `Auto`. Ogni valore è il nome di un governor di 1–32 caratteri conforme a `[a-z][a-z0-9_-]*`.                                                          |
| `display.physical_ppi`              | Opzionale                                     | Intero da 50 a 1000.                                                                                                                                                                                                          |

### `provisioning`

| Campo                                         | Presenza                                                         | Tipo e validazione                                                                                                                                                                          |
| --------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Ritirato                                                         | Accettato e ignorato.                                                                                                                                                                       |
| `provisioning.software`                       | Opzionale, predefinito `{}`                                      | Mappa.                                                                                                                                                                                      |
| `provisioning.software.webview.artifact`      | Obbligatorio quando `provisioning.software.webview` è presente   | Un ID della tabella seguente.                                                                                                                                                               |
| `provisioning.software.companion.max_version` | Obbligatorio quando `provisioning.software.companion` è presente | Stessa sintassi e lunghezza di `requires.min_core_version`.                                                                                                                                 |
| `provisioning.display.density`                | Opzionale                                                        | Intero da 80 a 640 dpi oppure `nspanel-variant`.                                                                                                                                            |
| `provisioning.display.font_scale`             | Opzionale                                                        | Numero finito da 0.5 a 1.5.                                                                                                                                                                 |
| `provisioning.packages`                       | Opzionale, predefinito `[]`                                      | Lista di massimo 128 oggetti pacchetto.                                                                                                                                                     |
| `provisioning.packages[].package`             | Obbligatorio                                                     | Nome di pacchetto Android unico conforme a `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                       |
| `provisioning.packages[].desired_state`       | Opzionale, predefinito `disabled`                                | `disabled`. Indica lo stato desiderato, senza autorizzarne l’applicazione.                                                                                                                  |
| `provisioning.packages[].importance`          | Opzionale, predefinito `optional`                                | `recommended` o `optional`. Cambia solo la presentazione. Lo stato desiderato non viene mai applicato per impostazione predefinita.                                                         |
| `provisioning.packages[].tags`                | Opzionale, predefinito `[]`                                      | Lista di massimo otto tag. Ciascuno ha 1–24 caratteri, inizia con una lettera e contiene solo lettere ASCII minuscole, cifre o `-`.                                                         |
| `provisioning.packages[].note`                | Opzionale, predefinito stringa vuota                             | Stringa di massimo 500 caratteri.                                                                                                                                                           |
| `provisioning.recipes`                        | Opzionale, predefinito `[]`                                      | Lista di massimo 32 ricette.                                                                                                                                                                |
| `provisioning.recipes[].id`                   | Obbligatorio                                                     | ID registrato unico. Lo schema 2 riconosce `nspanel-pro.watchdog-e2big-repair` e `tpa10.vendor-stack-minimize`. Non sono ammessi argomenti, comandi, URL o definizioni di flussi di lavoro. |

`nspanel-variant` seleziona la densità documentata per 86P o 120P in base alla versione del prodotto del pannello.

`provisioning.software.webview.artifact` accetta questi ID:

| ID artefatto          | Build                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ABI ARM `armeabi-v7a` e `arm64-v8a`, Android 8–9.             |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a`, Android 10 o successivo.               |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a` e `arm64-v8a`, Android 10 o successivo. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ABI ARM `armeabi-v7a`, Android 10 o successivo.               |

Importare o attivare un profilo non avvia un aggiornamento. Vedi [Aggiornare WebView](/it/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Requisiti condizionali dei driver

I driver sono integrati nell’app del pannello. Elenca in `requires.drivers` tutti i driver selezionati dai campi del profilo. Diversi funzionano senza accesso root.

| Condizione del profilo                                                 | Driver richiesto            |
| ---------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` e `platform.app_can_su: true`              | `access.android-su`         |
| `platform.su_form: toolbox` e `platform.app_can_su: true`              | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                   | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                 | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                          | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                 | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 e versioni successive)      | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                 | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                      | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                  | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                        | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                  | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                    | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                      | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (dalla versione 1.0.9)       | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` presente                                 | `radio.siliconlabs-host`    |
| `hardware.relay_base` presente oppure `relay_base_fallbacks` non vuoto | `relay.sysfs`               |
| `hardware.button_led_gpio_base` presente                               | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                  | `input.button-backlight`    |
| `sensors.proximity_technology` o `sensors.light_technology` presente   | `sensor.android`            |
| `sensors.proximity_gpio` presente                                      | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                 | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` presente                                  | `input.evdev`               |
| `input.evdev_buttons[].device_name` presente                           | `input.android-keys`        |
| `provisioning.software.webview` presente                               | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Funzionalità e driver compilati

Un profilo non può fornire:

- comandi shell o array di argomenti;
- nomi di comandi del demone helper;
- operazioni arbitrarie di lettura o scrittura sul filesystem;
- librerie native, numeri ioctl o contenuti in byte;
- URL di APK, hash dei firmatari o nuovi artefatti di aggiornamento;
- espressioni eseguibili con accesso a rete, filesystem, processi, reflection o orologio;
- credenziali, token di Home Assistant o configurazione MQTT.

Dichiarare una funzionalità non dimostra che funzioni.

<a id="match-rules"></a>

## Regole di corrispondenza

Il pannello sceglie la prima opzione applicabile:

1. un profilo valido scelto da te e fissato a una revisione precisa;
2. un profilo integrato nell’app che corrisponde esattamente al prodotto;
3. un profilo integrato di ripiego per la compatibilità;
4. Generic.

Tra i profili integrati che corrispondono al pannello, prevale quello con il gruppo corrispondente di priorità più alta. `match.priority` risolve le eventuali parità residue. Se la parità persiste, viene scelto Generic.

Il pannello non sceglie mai automaticamente un profilo importato, qualunque sia la sua priorità. Devi sceglierlo tu e le sue regole devono corrispondere al pannello.

Nell’app del pannello 1.0, salva il profilo, poi seleziona **Attiva** nella pagina **Profilo**. Qualcuno deve trovarsi davanti al pannello. Vedi [App del pannello 1.0](/it/reference/profiles/#panel-app-10).

In Panel Assistant 1.1, apri **Tutti i pannelli** → **Profili** per scegliere un profilo per un singolo pannello o per un tipo di pannello. Quando salvi una modifica a un profilo condiviso in questa pagina, i pannelli che lo usano si aggiornano automaticamente.

<a id="compatibility-behaviour"></a>

## Comportamento in caso di incompatibilità

Un profilo incompatibile non impedisce l’avvio dell’app del pannello.

- Le revisioni con schema 1 possono essere elencate, esportate ed eliminate, ma non attivate.
- Un driver o una trasformazione richiesti ma sconosciuti impediscono l’attivazione.
- Dopo un aggiornamento dell’app, il pannello verifica di nuovo le revisioni locali.
- Se la revisione selezionata è incompatibile, il pannello usa l’ultima revisione funzionante, un profilo integrato corrispondente o Generic.
- Se l’attivazione non riesce, il pannello torna all’ultima revisione funzionante.
- Se nessun profilo specifico per il pannello può funzionare, il pannello usa il file `generic.yaml` integrato.
- Se il file manca o è danneggiato, le pagine di gestione locale restano disponibili senza alcuna funzionalità hardware.

<a id="compatibility-checklist-for-authors"></a>

## Lista di controllo della compatibilità per gli autori

Prima di condividere una nuova revisione, verifica che:

- ogni campo e ogni driver richiesto funzionino sulla versione più vecchia dell’app del pannello dichiarata compatibile nel file;
- ogni modello e famiglia di firmware dichiarati abbiano un test di corrispondenza esatta;
- il file non corrisponda a un prodotto diverso con lo stesso SoC;
- ogni strategia indicata per nome, come `nspanel-variant`, sia stata provata subito sotto la soglia di transizione, alla soglia e subito sopra;
- ogni gruppo di corrispondenza esatta abbia una priorità superiore al rispettivo gruppo di ripiego più generico e siano stati verificati i possibili conflitti con altri profili;
- l’assenza di hardware opzionale o dei permessi di accesso non blocchi l’avvio;
- sia ancora possibile tornare alla revisione precedente.
