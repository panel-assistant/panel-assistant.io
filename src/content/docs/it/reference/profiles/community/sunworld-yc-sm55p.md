---
title: Sunworld YC-SM55P
description: Note sulle evidenze per il profilo della comunità relativo al Sunworld YC-SM55P da 5,5 pollici di un collaboratore, basato sulla scheda Portworld P76S01.
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
Questo è un profilo della comunità disponibile solo tramite importazione, basato sul rapporto diagnostico di un collaboratore e su un'immagine firmware del produttore fornita tramite GitHub [#129](https://github.com/panel-assistant/android/issues/129). Non è incluso nella distribuzione, selezionato automaticamente o validato dal progetto.
:::

Il pannello segnalato è venduto come Sunworld YC-SM55P da 5,5 pollici e utilizza la scheda Portworld YC-P76S01. Esegue Android 14 su un Rockchip RK3576S e il proprietario vi ha ottenuto l'accesso root con Magisk. L'immagine del produttore inviata conferma l'hardware della scheda, del display, del touch e dei tasti senza basarsi soltanto sul sistema Android in esecuzione. La stessa famiglia di schede P76S01 è montata anche nello **YC-SM08P** da 8 pollici (`P76S01-…-SM08P-…`, venduto anche come «Wall panel 8 inches Portworld» di Wiren Board, «Touch Display Tablet 8 Zoll» di ALLNET e «Android Panel 8 Zoll POR-Serie» di herry-24). Condivide l’identità di build `rk3576s_u`, lo spazio utente esclusivamente `arm64-v8a` a 64 bit, l’elenco dei provider WebView limitato a `com.google.android.webview` e l’ingresso di movimento attivo a livello basso `/sys/ex_ctl/human`.

|                                       |                                                                                                                                                                                                                  |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Impronta identificativa del profilo   | Modello `rk3576s_u`, dispositivo `rk3576s_u` e versione prodotto `1.0.0` (in Panel Assistant 1.1, il profilo incluso `sunworld-p76s01` corrisponde a `P76S01-*`)                                                 |
| Varianti                              | `YC-SM55P` da 5,5 pollici (`P76S01-…-55P-…`) e `YC-SM08P` da 8 pollici (`P76S01-…-SM08P-…`)                                                                                                                      |
| SoC                                   | Rockchip RK3576S, quattro core Cortex-A72 più quattro core Cortex-A53                                                                                                                                            |
| Android                               | Android 14 (API 34), userdebug                                                                                                                                                                                   |
| Firmware segnalato                    | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                                                                |
| Immagine del produttore esaminata     | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                                                    |
| Display                               | 720×1280, 5,5 pollici; densità logica di 240 dpi sul pannello segnalato                                                                                                                                          |
| RAM / archiviazione                   | 3,8 GB / 62,5 GB sul pannello segnalato                                                                                                                                                                          |
| Root                                  | Magisk installato dal proprietario; nel rapporto risultavano attivi sia `su` in stile Android, accessibile alle app, sia l'helper root di ha-paneld                                                              |
| Touch / tasti                         | Touch capacitivo CHSC e tasti del volume standard di Android                                                                                                                                                     |
| Ingresso di rilevamento del movimento | `/sys/ex_ctl/human` (attivo a livello basso: `"0"` = movimento rilevato, `"1"` = area libera. Le letture grezze terminano con `\n\0` e richiedono la rimozione dei byte NUL e dei caratteri ASCII di spaziatura) |
| LED                                   | Nessun LED RGB del pannello. Il LED di attività eMMC del firmware non è una luce del pannello destinata all'utente e viene lasciato invariato                                                                    |
| Spegnimento dello schermo             | `brightness-zero`; la retroilluminazione PWM è confermata, ma non è stato testato un metodo per controllare effettivamente l'alimentazione del pannello                                                          |

## Perché è disponibile solo tramite importazione

Il firmware si identifica come `rk3576s_u` con versione del prodotto `1.0.0`. Si tratta di valori generici della build Rockchip, anziché di un'impronta identificativa univoca del prodotto in vendita, quindi includere questo profilo nella distribuzione comporterebbe il rischio di selezionarlo su un pannello P76S01 diverso. L'importazione manuale lascia questa scelta al proprietario, che può verificare il prodotto che ha davanti. In Panel Assistant 1.1, il profilo incluso `sunworld-p76s01` verifica il prefisso `P76S01-` nell’identificatore di build, specifico della scheda e comune a `YC-SM55P` e `YC-SM08P`.

Il profilo omette deliberatamente di dichiarare una densità fisica del display. La scheda di vendita indica una diagonale di 5,5 pollici, ma le dimensioni del pannello riportate nel firmware sembrano essere dati generici della scheda anziché una misura affidabile del prodotto finito.

## Hardware ancora da confermare

L’immagine del produttore contiene voci nel device tree per temperatura e umidità AHT20, luce e prossimità EM3071x e una fotocamera GC2145. Voci corrispondenti compaiono anche sui bus I2C del sistema in esecuzione, ma un nodo del device tree non dimostra che un componente sia installato, esposto ad Android o utilizzabile da ha-paneld. L’autore della segnalazione afferma che il prodotto finito non ha né fotocamera né sensore di prossimità, quindi questa bozza non dichiara nessuno di questi dispositivi opzionali.

Il firmware include anche l’utilità Portworld `com.portworld.humansensor` (`BodyInductionService`), che legge `/sys/ex_ctl/human` ogni 2 secondi e sospende lo schermo 30 secondi dopo che non rileva più movimento, se `persist.sys.humansensor.switch=true`. Le prove su uno `YC-SM08P` reale confermano che `/sys/ex_ctl/human` è attivo a livello basso e restituisce `"0\n\0"` (movimento rilevato) o `"1\n\0"` (area libera), con un byte NUL finale (`0x00`). In Panel Assistant 1.1, l’app del pannello rimuove quel byte insieme ai caratteri ASCII di spaziatura. Mantieni `persist.sys.humansensor.switch=false` oppure disattiva `com.portworld.humansensor` se Panel Assistant gestisce la riattivazione e la sospensione dello schermo.

## Prima attivazione

Segui la [procedura del catalogo della comunità](/it/reference/profiles/community/) per la tua versione installata per verificare e provare [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Deve essere presente qualcuno al pannello che possa vederlo e toccarlo. Quando l’app del pannello ritorna:

1. Conferma che il profilo in esecuzione sia `Unofficial Sunworld YC-SM55P (P76S01)` alla revisione che hai provato. Verifica che l’app non abbia ripristinato il profilo precedente.
2. Verifica la luminosità, lo spegnimento dello schermo e la riattivazione al tocco sia dall'interfaccia del pannello sia da Home Assistant.
3. Verifica i tasti del volume, la riproduzione audio e il microfono, se l'unità in vendita ne include uno.
4. Annota se i dati di luce ambientale, prossimità, temperatura, umidità o fotocamera sono fisicamente disponibili. La presenza di un dispositivo nell’elenco del bus I2C non dimostra che sia installato.
5. Mentre qualcuno è ancora al pannello, verifica e prova il recupero prima di affidarti al profilo senza supervisione. Nell’app del pannello 1.0 rilasciata, usa **<span lang="en">Rollback</span>** nella scheda **<span lang="en">Profile</span>**, quando disponibile. Nelle build in sviluppo di Panel Assistant 1.1 con un’app del pannello compatibile, scegli il pannello di prova in **<span lang="en">Panel tools</span>** e controlla **<span lang="en">Recovery</span>**. Un’assegnazione centrale o una regola per il profilo predefinito può prevalere sul recupero o impedirlo.

Aggiungi una build firmware a `tested_firmware` solo dopo aver provato la revisione esatta su quella build e registrato l’esito. Dichiara un dispositivo opzionale solo quando una prova dal vivo conferma che è installato e utilizzabile.
