---
title: Sunworld YC-SM55P
description: Note sulle evidenze per il profilo della comunità relativo al Sunworld YC-SM55P da 5,5 pollici di un collaboratore, basato sulla scheda Portworld P76S01.
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
Questo è un profilo della comunità disponibile solo tramite importazione, basato sul rapporto diagnostico di un collaboratore e su un'immagine firmware del produttore fornita tramite GitHub [#129](https://github.com/panel-assistant/android/issues/129). Non è incluso nella distribuzione, selezionato automaticamente o validato dal progetto.
:::

Il pannello segnalato è venduto come Sunworld YC-SM55P da 5,5 pollici e utilizza la scheda Portworld YC-P76S01. Esegue Android 14 su un Rockchip RK3576S e il proprietario vi ha ottenuto l'accesso root con Magisk. L'immagine del produttore inviata conferma l'hardware della scheda, del display, del touch e dei tasti senza basarsi soltanto sul sistema Android in esecuzione.

|                                     |                                                                                                                                                         |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Impronta identificativa del profilo | modello `rk3576s_u`, dispositivo `rk3576s_u` e versione del prodotto `1.0.0`                                                                            |
| SoC                                 | Rockchip RK3576S, quattro core Cortex-A72 più quattro core Cortex-A53                                                                                   |
| Android                             | Android 14 (API 34), userdebug                                                                                                                          |
| Firmware segnalato                  | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                       |
| Immagine del produttore esaminata   | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                           |
| Display                             | 720×1280, 5,5 pollici; densità logica di 240 dpi sul pannello segnalato                                                                                 |
| RAM / archiviazione                 | 3,8 GB / 62,5 GB sul pannello segnalato                                                                                                                 |
| Root                                | Magisk installato dal proprietario; nel rapporto risultavano attivi sia `su` in stile Android, accessibile alle app, sia l'helper root di ha-paneld     |
| Touch / tasti                       | Touch capacitivo CHSC e tasti del volume standard di Android                                                                                            |
| LED                                 | Nessun LED RGB del pannello. Il LED di attività eMMC del firmware non è una luce del pannello destinata all'utente e viene lasciato invariato           |
| Spegnimento dello schermo           | `brightness-zero`; la retroilluminazione PWM è confermata, ma non è stato testato un metodo per controllare effettivamente l'alimentazione del pannello |

## Perché è disponibile solo tramite importazione

Il firmware si identifica come `rk3576s_u` con versione del prodotto `1.0.0`. Si tratta di valori generici della build Rockchip, anziché di un'impronta identificativa univoca del prodotto in vendita, quindi includere questo profilo nella distribuzione comporterebbe il rischio di selezionarlo su un pannello P76S01 diverso. L'importazione manuale lascia questa scelta al proprietario, che può verificare il prodotto che ha davanti.

Il profilo omette deliberatamente di dichiarare una densità fisica del display. La scheda di vendita indica una diagonale di 5,5 pollici, ma le dimensioni del pannello riportate nel firmware sembrano essere dati generici della scheda anziché una misura affidabile del prodotto finito.

## Hardware ancora da confermare

L'immagine del produttore contiene voci nel device tree per temperatura e umidità AHT20, luce e prossimità EM3071x e una fotocamera GC2145. Voci corrispondenti compaiono anche sui bus I2C del sistema in esecuzione, ma un nodo del device tree non dimostra che un componente sia installato, esposto ad Android o utilizzabile da ha-paneld. L'autore della segnalazione afferma che il prodotto finito non ha né fotocamera né sensore di prossimità, quindi il primo profilo lascia disabilitati tutti questi dispositivi opzionali.

Il firmware include anche utilità Portworld per l'avvio all'accensione e per il sensore di presenza umana. Questa revisione non le disabilita perché il loro scopo e il loro effetto su questo specifico prodotto non sono ancora stati verificati.

## Prima attivazione

Segui la [procedura del catalogo della comunità](/it/reference/profiles/community/) per importare [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml), validarlo e attivarlo mentre qualcuno può vedere e toccare il pannello. Dopo il riavvio:

1. Conferma che la pagina Profilo mostri `Unofficial Sunworld YC-SM55P (P76S01)` come attivo e non ripristini il profilo Generic.
2. Verifica la luminosità, lo spegnimento dello schermo e la riattivazione al tocco sia dall'interfaccia del pannello sia da Home Assistant.
3. Verifica i tasti del volume, la riproduzione audio e il microfono, se l'unità in vendita ne include uno.
4. Annota se i dati di luce ambientale, prossimità, temperatura, umidità o fotocamera sono fisicamente disponibili; non dedurlo soltanto dall'elenco I2C.
5. Prova **Ripristina** prima di affidarti al profilo senza supervisione.

L'esito della prima attivazione può consentire di spostare il firmware confermato in `tested_firmware` e di sostituire queste omissioni prudenziali con dichiarazioni hardware supportate da una prova sul dispositivo reale.
