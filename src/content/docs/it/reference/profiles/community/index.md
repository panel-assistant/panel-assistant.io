---
title: Profili della comunità per i pannelli
description: Importa un profilo della comunità, soprattutto per i pannelli senza un profilo integrato, o abilita una fotocamera non dichiarata dal profilo.
sidebar:
  label: Panoramica
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Cerca il tuo pannello nel [catalogo](#catalogue), scarica il file YAML e segui i passaggi per la tua versione. Se il pannello non è in elenco, puoi [scrivere un profilo](/it/reference/profiles/).

L’app del pannello non seleziona mai automaticamente questi profili. Un profilo può descrivere un pannello modificato o una singola installazione segnalata. La presenza di un pannello in elenco non significa che l’app del pannello, ha-paneld, funzioni sul dispositivo così come viene venduto.

<a id="trying-a-community-profile-safely"></a>

## Provare un profilo della comunità in sicurezza

Procedi solo mentre qualcuno può vedere e toccare il pannello. Segui la [lista di controllo dei test dei profili](/it/reference/profiles/testing/).

Leggi il file YAML prima di importarlo. Il firmware, le modifiche e tutte le regole di un intero [gruppo di corrispondenza](/it/reference/profiles/format/#match) devono corrispondere al tuo pannello.

Per vedere i valori del pannello, apri `http://<panel-ip>:8888/diag`. Alla fine di `Device` trovi il modello seguito dal dispositivo tra parentesi. `Firmware` indica `build_display` e `ha-paneld` indica la versione dell’app. Per leggere un valore indicato nel catalogo con un nome del tipo `ro.…`, esegui `adb shell getprop` seguito da quel nome.

<a id="released-panel-app-10"></a>

### Versione 1.0 pubblicata dell’app del pannello

1. In Home Assistant, apri la pagina del dispositivo del pannello, seleziona **Visita**, poi apri **Profilo**. Oppure apri `http://<panel-ip>:8888/profiles` (porta predefinita).
2. Esporta la revisione attiva e [crea un backup completo del pannello](/it/manage/updates-and-recovery/#make-a-backup).
3. Seleziona **Importa**, poi **Convalida YAML**. Non proseguire se la corrispondenza dell’identità è incompleta, manca un driver necessario o viene segnalata una mappatura degli input non sicura.
4. Seleziona **Salva revisione**.
5. Seleziona **Attiva**. L’app del pannello si riavvia.
6. Controlla la revisione attiva, poi prova i comandi e le entità di Home Assistant. Un’attivazione riuscita non dimostra che funzionino tutti.
7. Prova **Ripristina** prima di lasciare il pannello incustodito. Se l’app non si avvia correttamente, può tornare da sola all’ultimo profilo funzionante.

**Usa selezione automatica** ripristina il profilo integrato del pannello o il profilo Generic se nessun profilo integrato corrisponde.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 con l’app del pannello 1.1

1. [Crea un backup completo del pannello](/it/manage/updates-and-recovery/#make-a-backup).

   In Home Assistant, apri **Tutti i pannelli** → **Profili**, poi il profilo attivo. Copia tutto il testo e conservalo insieme al nuovo file YAML.

2. Seleziona **Nuovo profilo** e sostituisci il testo nell’editor con il nuovo YAML.
3. Scegli il pannello in **Verifica su** e seleziona **Verifica**. Non proseguire se manca un driver necessario o viene segnalata una mappatura degli input non sicura.

   **Verifica** non ti avvisa se il profilo è destinato a un hardware diverso, quindi confronta tu le regole di corrispondenza.

4. Seleziona **Salva profilo**. Se invece modifichi un profilo condiviso, puoi aggiornare tutti i pannelli a cui è assegnato.
5. Usa il pulsante **Prova su** che riporta il nome del tuo pannello. L’app del pannello si riavvia.
6. Controlla la revisione in esecuzione, poi prova i comandi e le entità di Home Assistant. Un’attivazione riuscita non dimostra che funzionino tutti.
7. Prova a tornare alla configurazione precedente prima di lasciare il pannello incustodito. In **I tuoi pannelli**, scegli **Automatico** o il profilo precedente del pannello.

In entrambe le versioni, se lo schermo diventa nero o smette di rispondere, segui [questi passaggi di ripristino](/it/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Abilitare la fotocamera su un pannello il cui profilo non la dichiara

Per la maggior parte dei pannelli con una fotocamera funzionante non serve modificare il profilo. Se la fotocamera non viene proposta, apri la pagina del dispositivo del pannello in Home Assistant, seleziona **Visita**, poi **Configura**. La scheda Fotocamera indica uno dei seguenti motivi:

- **Il profilo la esclude.** `hardware.camera: false` indica un dispositivo che non si può usare come fotocamera per la stanza, ad esempio un ingresso di acquisizione HDMI. Per rendere disponibile la fotocamera, rimuovi la riga o imposta il valore su `true`.
- **Android non ha trovato alcuna fotocamera.** Se il pannello ne ha una, imposta `hardware.camera: true` nel profilo.
- **Android non ha ancora risposto.** Attendi qualche secondo e ricarica **Configura**.

Per modificare il profilo, creane una copia, modificala e usala sul pannello seguendo i [passaggi per la versione 1.1](/it/reference/profiles/#panel-assistant-11) o i [passaggi per la versione 1.0](/it/reference/profiles/#panel-app-10). La [guida al formato](/it/reference/profiles/format/#platform-and-hardware) descrive `hardware.camera`.

Se dichiari una fotocamera che il pannello non ha, il tentativo di aprirla restituisce l’errore `no_camera_id`. A schermo spento, la fotocamera funziona solo se il pannello ha un indicatore LED funzionante.

La fotocamera rimane spenta finché non la abiliti. Se la accendi tramite la relativa entità di Home Assistant, sullo schermo del pannello compare una richiesta di approvazione.

<a id="catalogue"></a>

## Catalogo

Tutti questi profili sono bozze. I file senza un link dedicato si trovano in [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) e richiedono Panel Assistant 1.1 con l’app del pannello 1.1.

Lo sblocco, il flashing e la manutenzione della ROM esulano dall’ambito di questa guida.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 ed Echo Spot

Per i dispositivi con MT8163 e LineageOS 18.1 installato dal proprietario. Fire OS di fabbrica non è supportato. Cerca il nome in codice del tuo dispositivo nella [tabella dei modelli](/it/hardware/panels/amazon/echo-show-5-gen2/#models), poi leggi le [note sulle verifiche](/it/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` e `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

La bozza `cronos` disponibile al link richiede l’app del pannello 1.1. Con la versione 1.0, usa la [versione 1.0 della bozza `cronos`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), che spegne lo schermo con `brightness-zero`.

La versione 1.0 non verifica la presenza di LineageOS e presuppone che le app possano usare l’accesso root. Corrisponde solo al nome esatto del modello Android `AMZN Echo Show 5 (2nd Generation)`.

In Panel Assistant 1.1, tutte e tre le bozze:

- richiedono `ro.product.system.device` e un identificativo di build LineageOS;
- funzionano senza root usando `AccessibilityService` di Android senza `su` a livello di app;
- per impostazione predefinita spengono lo schermo con `brightness-zero`;
- presuppongono che `rook` non abbia un sensore di prossimità. Il suo `OPT3001` rileva solo la luce ambientale;
- mantengono in sola lettura l’interruttore dell’otturatore per la privacy della fotocamera di Show 5/8.

La bozza `cronos` disponibile al link imposta anche `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 e S1 Pro

Per i dispositivi predisposti dal proprietario. Sui dispositivi con la configurazione di fabbrica il proprietario non può accedere ad alcuna impostazione ADB. Per predisporli occorre usare FEL (S1) o MediaTek BROM/fastboot (S1 Pro).

|                       | MagicPad S1                             | MagicPad S1 Pro                                    |
| --------------------- | --------------------------------------- | -------------------------------------------------- |
| File                  | `community-aqara-magicpad-s1.yaml`      | `community-aqara-magicpad-s1-pro.yaml`             |
| Modello               | `lumi.controller.a4acn1`                | `lumi.controller.acn002` / `AIP10A`                |
| Processore            | Allwinner R311                          | MediaTek MT8788                                    |
| Android               | 8.1                                     | 9                                                  |
| ABI                   | Solo `armeabi-v7a`                      | `arm64-v8a` + `armeabi-v7a`                        |
| Sensore di prossimità | `Si1151` con `TYPE_PROXIMITY` invertito | `STK3x1x`/`EPL2219` con `TYPE_PROXIMITY` invertito |
| Radio                 | UART `EFR32MG21` su `/dev/ttyS2`        | Nessuna radio Zigbee                               |
| Relè                  | Nessuno                                 | Nessuno                                            |

### JBL Link View

- `community-jbl-link-view.yaml`: dispositivi `opal` predisposti dal proprietario con Android Things 8.1 (`OIMK.211005.001`).
- Richiede che `ro.oem.product.brand` sia `jbl`, senza distinzione tra maiuscole e minuscole, quindi non corrisponde mai a un Lenovo Smart Display 8/10.
- Spegne lo schermo con `brightness-zero`.
- Mantieni abilitato `com.google.android.things.sparrow.oem`. Consulta le [note sulle verifiche](/it/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: dispositivi `CD-24502F` (`Helios`) predisposti dal proprietario con Android 10 Go di fabbrica.
- È destinato a una configurazione senza root con launcher o modalità kiosk a 32 bit `armeabi-v7a`. Consulta le [note sulle verifiche](/it/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 e 10

- `community-lenovo-smart-display-8-10.yaml`: dispositivi 8 (`amber`) e 10 (`blueberry`) predisposti dal proprietario con Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: solo dispositivi 7 (`ivy`) predisposti dal proprietario con `OIMC`. Non corrisponde al sistema `ivy-aosp81` della comunità.
- Confronta il numero di modello e il firmware con le [note sulle verifiche](/it/reference/profiles/community/lenovo-smart-display/).
- Entrambi i profili supportano solo `armeabi-v7a` a 32 bit e spengono lo schermo con `brightness-zero`.
- Mantieni abilitato `com.google.android.things.sparrow.oem`.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) è destinato ai dispositivi con LineageOS 15.1 (Android 8.1) installato dal proprietario. Corrisponde a `lenovo starview` / `starfire`.

- Spegne lo schermo con `KEYCODE_SLEEP`.
- Il tocco non riattiva il pannello, ma un tasto del volume sì.
- Il collaboratore ha confermato che da Home Assistant è possibile ridurre la luminosità, spegnere lo schermo e riattivarlo. Consulta i [passaggi di configurazione](/it/reference/profiles/community/lenovo-thinksmart-view/).

La bozza disponibile al link (`0.4.1`) richiede l’app del pannello 1.1 e `ro.lineage.device=starfire`. Con la versione 1.0, usa la [bozza `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) è destinato alla versione del [Portworld YC-SM10P](/it/hardware/panels/portworld/yc-sm10p/) con RK3566 e Android 11. Richiede che le app possano usare l’accesso root. Usa lo stesso file per le versioni 1.0 e 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) è destinato a KonstaKANG LineageOS (Android 16) con un touchscreen acquistato separatamente. Il tocco riattiva lo schermo solo dopo che hai aggiunto un file di configurazione degli input di Android per il touchscreen. Usa lo stesso file per le versioni 1.0 e 1.1.

### Sunworld YC-SM55P

Prova prima il profilo integrato `sunworld-p76s01`. A partire dalla versione 1.0.10 dell’app del pannello, riconosce il prefisso `P76S01-` dell’identificativo di build visualizzato sia su YC-SM55P sia su YC-SM08P. Nella versione 1.1 legge anche il sensore di movimento, se presente.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) si basa sullo YC-SM55P da 5,5 pollici con RK3576S di un collaboratore.

- Usa la scheda Portworld P76S01, presente anche nello YC-SM08P da 8 pollici e nelle sue varianti vendute con i marchi Wiren Board, ALLNET e herry-24.
- I sensori opzionali e la fotocamera rimangono disabilitati finché non vengono provati su un pannello reale. Consulta le [note sulle verifiche](/it/reference/profiles/community/sunworld-yc-sm55p/).
- La bozza disponibile al link richiede l’app del pannello 1.1. Con la versione 1.0, usa la [revisione `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
