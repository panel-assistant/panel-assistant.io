---
title: Smatek S9E
description: Dati hardware dello Smatek S9E, pannello da incasso Rockchip RK3566 da 10,1 pollici con due relè di rete, quattro pulsanti retroilluminati a LED, prossimità radar, Zigbee, Ethernet e RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10.1 in, 1920 × 1200
support: Provato dalla comunità
root: Relè, LED dei pulsanti, prossimità (su dall'app segnalato funzionante)
webview: Chromium 83 su 2024-07; 131 su 2025-12
released: 'non prima del 2021 (stima, SoC RK3566)'
sold_as_note: 'Versione Zigbee (Tuya) con due relè di rete, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Versione Android senza gateway Zigbee: RS485, quattro pulsanti, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Come S9E-NZ, alimentato tramite Ethernet (PoE) o DC 9-24 V anziché dalla rete elettrica'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
webview_ships_with: 'Chromium 83 sul firmware 2024-07; 131 sul firmware 2025-12'
webview_can_reach: 'Non accertato: root e userdebug da soli non verificano un sostituto'
---

Non sono state trovate note di rilascio del firmware del produttore per le due versioni documentate qui. Il loro confronto si basa su quelle immagini.

:::note
Le specifiche provengono dall’inserzione Smatek. I percorsi di controllo provengono da [seaky/nspanel_pro_tools_apk issue 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), dalla discussione della comunità Home Assistant e dalle segnalazioni dei proprietari. Un proprietario ha azionato relè e LED dei pulsanti da Home Assistant sul firmware 1.1.0 ([issue 93](https://github.com/panel-assistant/android/issues/93)). Il profilo S9E incluso è sperimentale. Le immagini firmware e le segnalazioni dei proprietari confermano singoli percorsi sul firmware indicato sotto; non dimostrano il supporto completo di tutte le unità S9E.
:::

Un pannello da incasso RK3566 **1920×1200** da 10,1 pollici, della stessa famiglia SoC del TPA10, con **due relè di rete integrati**, quattro pulsanti retroilluminati a LED, sensore di prossimità radar e **Zigbee, Ethernet e RS485**.

## Accesso iniziale al debug

Le due versioni esaminate del firmware di serie (`S9_Android_1.0.2` / `20240712` e `S9_Android_1.1.0` / `20251202`) includono Android 11 di serie (`Launcher3QuickStep` e Impostazioni standard, senza vincoli di modalità kiosk imposti dal produttore) e attivano automaticamente **ADB di rete sulla porta TCP 5555 a ogni avvio**. Collega il pannello al Wi-Fi o a Ethernet, leggi il suo indirizzo IP nelle Impostazioni Android e indica `<ip>:5555` a Panel Assistant.

Se preferisci usare USB, apri **Impostazioni → Informazioni sul tablet → Numero build**, tocca sette volte il numero di build e apri **Sistema → Opzioni sviluppatore → Debug USB**. Questa procedura standard di Android 11 funziona anche con un cavo dati e il [programma di installazione USB](/it/install/install-over-usb/). L’accesso root e l’attivazione iniziale del debug sono due aspetti distinti. Se il pannello si blocca, consulta [Recuperare un pannello bloccato](/it/hardware/guides/rescue-a-stuck-panel/).

## Venduto anche come

Smatek S9E, Smatek S9, S9E-NZ (senza gateway Zigbee), S9PE, S9PE-NZ (variante PoE), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 e S9_Android_1.1.0.

:::tip
I **relè commutano carichi di rete** (sysfs root, segnalati funzionanti da un proprietario sul firmware 1.1.0). Il [profilo S9E](#buttons-f1-to-f4-keyevents-app-direct) incluso acquisisce i quattro pulsanti **da F1 a F4** tramite l’helper root. Controlla prima la WebView: il firmware 2024-07 include **Chromium 83**.
:::

|               |                                                                                                                                                                                                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **RK3566** (quattro Cortex-A55), la stessa famiglia SoC del TPA10                                                                                                                                                                                                                                                      |
| RAM e memoria | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                                                    |
| Schermo       | **10,1 pollici**, **1920×1200** multi-touch                                                                                                                                                                                                                                                                                     |
| Android       | 11                                                                                                                                                                                                                                                                                                                              |
| Connettività  | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (esiste anche una variante PoE, **S9PE**)                                                                                                                                                                                                                            |
| Sensori       | **radar** di prossimità, **luce** ambientale, **temperatura e umidità**                                                                                                                                                                                                                                                         |
| Ingressi      | **4 pulsanti fisici** con LED individuali                                                                                                                                                                                                                                                                                       |
| Relè          | **2 relè di rete integrati**                                                                                                                                                                                                                                                                                                    |
| Root          | L’app del produttore contiene un percorso per comandi root (`execRootCmd`). Un proprietario riferisce che `su` funzionava dalla sandbox dell’app sul firmware 1.1.0. L’accesso root lato app e il percorso helper non sono verificati su altri firmware.                                                                        |
| Uscita        | Data non certa; la famiglia SoC RK3566 è arrivata sul mercato soltanto intorno al 2021, il miglior limite inferiore trovato per questo pannello ([copertura delle schede tecniche RK3566, CNX Software, dicembre 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
I comandi qui sotto scrivono in **sysfs come root** e i relè commutano **carichi di rete elettrica**. Un proprietario segnala che i relè e i LED dei pulsanti funzionano su 1.1.0. L’analisi delle immagini di fabbrica conferma che le versioni 1.0.2 e 1.1.0 condividono lo stesso driver Linux 4.19.232 `st_relay`/`st-relay-timer` in `boot.img` e lo stesso ripristino all’accensione U-Boot dello stato `ralaysave` di `vendor_storage` in `uboot.img`. Il funzionamento su hardware reale con 1.0.2 resta da verificare, quindi controllalo sul tuo S9E prima di farvi affidamento.
:::

:::tip
Il firmware più vecchio include **Chromium 83**. Il firmware 2025-12 include Chromium 131. Non è stata verificata alcuna sostituzione della WebView su questo modello. Root e una build userdebug da soli non dimostrano la compatibilità della sostituzione. Vedi [Aggiornare la WebView di sistema](/it/hardware/guides/update-the-webview/).
:::

:::tip
L’S9E ha quattro pulsanti funzione frontali e nessuna combinazione documentata di accensione e volume per il recupero. ADB di rete sulla porta TCP 5555 è attivo all’avvio sia in 1.0.2 sia in 1.1.0. **U-Boot 1.1.0 rimuove il meccanismo di recupero `smatekrepair`/`user_reboot_count` dopo 5 avvii interrotti** (presente in U-Boot 1.0.2). Inoltre, 1.1.0 aggiunge `storage_detection.sh`, che fa cancellare `/data` dalla recovery se lo spazio libero su `/data` scende sotto 100 MB e l’avvio non si conclude entro 180 s. Vedi [Backup e ripristino del firmware](/it/hardware/guides/firmware-backup-and-restore/#per-panel-notes) prima di intervenire sulle partizioni.
:::

## Versioni firmware

Sono state analizzate due immagini originali. Sono file OTA `.zip` basati su blocchi nel formato AOSP a partizioni dinamiche: decomprimi `.new.dat.br` con `brotli -d`, estrai l'immagine super con `lpunpack`, poi cerca in `build.prop` e nei file init `.rc` con `strings`. Entrambe riportano `Build.MODEL` **`S9`** e `Build.DEVICE` **`rk3566_r`**, Android 11; il codice della build del produttore è in **`ro.product.version`**:

| Immagine                           | `ro.product.version` | Build                        | Classe dei relè       |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**La classe sysfs dei relè è cambiata tra le due immagini firmware documentate.** L’immagine 1.0.2 usa `/sys/class/st_relay` e la 1.1.0 usa `/sys/class/strelay`. Quest’ultima compare anche nella [segnalazione di un proprietario](https://github.com/panel-assistant/android/issues/3). L’app verifica entrambi i nomi e usa quello esposto dal pannello. Vedi [Relè](#relè-classe-strelay-o-st_relay-root).
:::

Entrambe le immagini sono state condivise dal segnalante da Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) e `S9_1920x1200_20251202_Android_US` (**1.1.0**). I collegamenti originali Smatek su `docs.smatek.store:10001` non sono più raggiungibili; contatta l'assistenza Smatek o il segnalante per una copia.

Entrambe le immagini hanno una versione prodotto con prefisso S9. Il profilo incluso usa quel prefisso come una delle sue regole di corrispondenza. Un profilo corrispondente non verifica i percorsi hardware su un altro firmware.

## Relè: classe `strelay` o `st_relay` (root)

L'app espone i due relè di rete come `switch.<panel>_relay1` e `switch.<panel>_relay2`, soltanto su un pannello che possiede la classe sysfs dei relè.

:::note
**Il nome della classe dipende dal firmware** (vedi [Versioni firmware](#versioni-firmware)): `st_relay` nell’immagine 1.0.2 documentata e `strelay` nell’immagine 1.1.0 documentata. L’analisi delle immagini di fabbrica conferma che entrambe le versioni condividono lo stesso driver Linux 4.19.232 `st_relay`/`st-relay-timer` in `boot.img` e lo stesso ripristino all’accensione U-Boot dello stato `ralaysave` di `vendor_storage` in `uboot.img`. L’app verifica **entrambi** i nomi. Il funzionamento su hardware reale con 1.0.2 rimane non verificato.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<span id="pulsanti-keyevent-da-f1-a-f4-diretti-allapp"></span>

## Pulsanti: da `F1` a `F4` tramite l’helper root

Con il profilo S9E sperimentale incluso nell’app del pannello 1.0.8 e nell’app 1.1 in sviluppo, l’helper root legge i quattro tasti tramite evdev. Home Assistant riceve da `KEYCODE_F1` a `KEYCODE_F4` su `event.<panel>_button`, con un evento `_RELEASED` corrispondente al rilascio di ogni tasto. Il profilo acquisisce i tasti in esclusiva per evitare di segnalare ogni pressione due volte tramite l’accessibilità Android.

## LED: retroilluminazione GPIO per pulsante

Ogni pulsante ha un LED in `/sys/class/gpio/gpio<16+keycode>/value`, cioè GPIO **da 147 a 150** per i pulsanti da F1 a F4. Ognuno è acceso o spento, monocromatico. L'app li espone da `light.<panel>_button_led1` a `light.<panel>_button_led4` (commutati tramite `su`), contati dal valore `hardware.button_led_gpio_base` del profilo. I LED **non** sono sotto `/sys/class/leds`, che sull'S9E contiene soltanto il LED della scheda SD `mmc2::`; sono GPIO grezzi.

:::note
**Analisi del firmware:** gli script init esportano **soltanto `gpio113`**. I pin LED dei pulsanti **da gpio147 a gpio150 non vengono esportati all'avvio**, quindi i nodi `/sys/class/gpio/gpioNNN/value` non esistono fino all'esportazione. L'app esporta ogni pin su richiesta e lo imposta come uscita prima della prima scrittura: ecco perché i LED funzionano pur non essendo esportati all'avvio.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Il firmware include anche un **LED di stato RGB** (`led_r`, `led_g`, `led_b`), un **motore di vibrazione** e **LED di attività Ethernet**. L'app non espone nessuno di essi.
:::

## Sensori: la prossimità proviene da GPIO 18, non da `SensorManager`

:::caution
Un sensore di prossimità è registrato in `SensorManager` con `Proximity=yes · Binary · 0/1 cm`. Sull’S9E del segnalante non generava eventi, mentre il sensore di luce funzionava (circa 46 lx). Il segnalante ha confermato la prossimità tramite `gpio18`. [Segnalazione successiva](https://github.com/panel-assistant/android/issues/5).
:::

Il profilo S9E dell’app legge la prossimità da GPIO 18 tramite l’helper root.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

Il profilo S9E dichiara `sensors.proximity_gpio: 18`. L’helper root mantiene aperto il descrittore del valore e trasmette subito le variazioni dove il kernel supporta i fronti GPIO. Altrimenti ricontrolla lo stesso descrittore due volte al secondo. La perdita del descrittore viene segnalata esplicitamente, così Home Assistant mostra il sensore non disponibile finché il flusso dell’helper recuperato non fornisce il valore attuale. Il segnale usa la stessa configurazione guidata e calibrazione salvata dei sensori Android. Presenza calibrata e gesti diventano disponibili dopo che la configurazione riesce. Un segnalante ha confermato che GPIO 18 legge **0 lontano, 1 vicino** e la configurazione guidata misura gli estremi. La luce ambientale usa `SensorManager`. Nel profilo incluso, temperatura e umidità ambiente usano il percorso I²C diretto dell’helper root.

## Riepilogo del modello di accesso

- **Relè:** `switch.<panel>_relay1` e `switch.<panel>_relay2` tramite la classe sysfs dei relè (root); vengono verificati sia `strelay` sia `st_relay`.
- **Pulsanti:** `event.<panel>_button` con da `KEYCODE_F1` a `KEYCODE_F4` e gli eventi `_RELEASED` corrispondenti tramite l’helper root.
- **LED dei pulsanti:** da `light.<panel>_button_led1` a `light.<panel>_button_led4` tramite `su` (GPIO da 147 a 150, esportati su richiesta).
- **Prossimità:** `binary_sensor.<panel>_proximity` calibrato e `sensor.<panel>_proximity_level` normalizzato dal flusso di eventi `gpio18` mantenuto dall’helper root.
- **Luce:** `sensor.<panel>_illuminance` tramite `SensorManager`, segnalato funzionante.
- **Temperatura e umidità ambiente:** lette dall’helper root tramite il percorso I²C diretto definito nel profilo.
- **Spegnimento dello schermo:** il profilo incluso seleziona `su-blpower` per spegnere la retroilluminazione lasciando Android interattivo. L’app prova prima l’helper root e può usare `su` lato app se l’helper non risponde.

## Fonti

- [La segnalazione Smatek S9E su GitHub](https://github.com/panel-assistant/android/issues/3): `/diag` del segnalante (stringhe di rilevamento, prossimità `SensorManager`), rinomina della classe dei relè da `st_relay` a `strelay` e le due immagini firmware.
- Firmware originale Smatek S9E condiviso dal segnalante: 1.0.2 (20240712) e 1.1.0 (20251202), le due immagini analizzate. I collegamenti originali Smatek (`docs.smatek.store:10001`) non sono più raggiungibili.
- [seaky/nspanel_pro_tools_apk issue 98, «Add Smatek S9E Support»](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): percorsi di controllo di relè (`st_relay`), pulsanti (codici da 131 a 134), LED dei pulsanti (GPIO da 147 a 150) e prossimità (GPIO 18).
- [Comunità Home Assistant: «Smatek S9E Touch Panel»](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): aggiornamento WebView, script di prossimità GPIO 18, note sull'integrazione.
- [Pagina prodotto Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/) e [variante PoE S9PE-NZ](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/): SoC, RAM e memoria, schermo, sensori, connettività.
- [Scheda tecnica Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): scansione solo immagine da cui non è possibile estrarre testo, ma è la scheda tecnica originale.
