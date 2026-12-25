---
title: Echo Show 5 Gen 2 (segnalazione di un proprietario che usa LineageOS)
description: Cosa ha osservato un proprietario su un Echo Show 5 del 2021 con LineageOS 18.1 e cosa resta da verificare.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Se stai acquistando un pannello per una plancia di Home Assistant, scegline un altro dalla [guida ai pannelli](/it/install/supported-panels/). Controlla il modello esatto e il firmware prima di acquistare. Per i pannelli da parete potrebbero servire anche una scatola di montaggio, un collegamento alla rete elettrica e un installatore.

Prezzi nel Regno Unito verificati il 22 novembre 2026:

- Echo Show 5 del 2021 usato: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) con consegna inclusa, in buone condizioni.
- [Sonoff NSPanel Pro 86P](/it/hardware/panels/sonoff/nspanel-pro-86p/) nuovo, un pannello compatto da parete per pochi comandi: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/), consegna standard inclusa.
- [Shelly Wall Display X2i](/it/hardware/panels/shelly/wall-display-x2i/) nuovo, un pannello da parete più grande: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), con consegna standard gratuita alle condizioni del venditore.

Se possiedi già un Echo Show 5 del 2021 (2ª generazione, `cronos`), controlla quale sistema operativo usa:

- **Fire OS (il software di Amazon):** non è supportato, quindi usa il dispositivo come Echo. Il progetto non offre assistenza per l’installazione di LineageOS, la manutenzione delle ROM della comunità o il recupero del dispositivo.
- **LineageOS 18.1 (una versione di Android 11 sviluppata dalla comunità):** puoi provare una bozza del profilo, un file di impostazioni. Un proprietario ha riferito che l’app del pannello (ha-paneld) funzionava bene. Il progetto deve ancora verificarlo su un dispositivo.

<a id="try-the-draft-profile"></a>

## Prova la bozza del profilo

1. Scarica la bozza per `cronos` adatta alla versione dell’app del pannello:
   - **1.1.0-rc1 o successiva:** questo [file](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) è la bozza per la versione 1.1. L’app del pannello 1.0 la rifiuta.
   - **1.0:** anche la precedente [bozza per la versione 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) usa `brightness-zero` per spegnere lo schermo. Non verifica la presenza di LineageOS e presuppone che le app possano ottenere i privilegi di root. Il profilo corrisponde solo se Android indica come modello `AMZN Echo Show 5 (2nd Generation)`, incluso `AMZN`.
2. Segui la [procedura di importazione manuale](/it/reference/profiles/community/#trying-a-community-profile-safely).
3. Dopo il riavvio dell’app del pannello, verifica il profilo attivo e la connessione a Home Assistant. Prova tutte le funzioni dello schermo che ti servono prima di lasciare il pannello incustodito.

<a id="what-is-unverified"></a>

## Cosa resta da verificare

Le segnalazioni di luglio 2026 riguardano un solo esemplare. L’app funzionava con il profilo Generic e un successivo profilo preliminare integrato ha riconosciuto il dispositivo. Restano da verificare:

- la connessione a Home Assistant, il funzionamento della plancia e la risposta al tocco
- la riduzione della luminosità, la sospensione e la riattivazione
- le letture della luce ambientale
- la bozza attuale del profilo
- gli altri modelli Echo Show e l’edizione Kids

I valori di retroilluminazione segnalati non dimostrano che esista un driver della luminosità supportato né stabiliscono limiti hardware sicuri. L’esemplare segnalato ha uno schermo da 5,5 pollici e 1 GB di RAM.

Leggi la [prima segnalazione](https://github.com/panel-assistant/android/issues/28), la [diagnostica successiva](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) e le [osservazioni originali](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989) del proprietario.

<a id="profiles-in-panel-assistant-11"></a>

## Profili in Panel Assistant 1.1

Tre profili disponibili solo tramite importazione coprono la famiglia MT8163. Scarica gli ultimi due dalla [cartella dei profili](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), poi segui la stessa procedura di importazione:

| Profilo                                       | Revisione | Modelli                                                                                        | Note                                                                                                                                   |
| --------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0`   | `cronos`                                                                                       | `setting_defaults.dashboard_zoom: 85` per lo schermo 960×480                                                                           |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0`   | Echo Show 5: `checkers` (1ª generazione), `cronos` (2ª); Echo Show 8: `crown` (1ª generazione) | Sensore Solteam `JSA1214`                                                                                                              |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0`   | Echo Spot di 1ª generazione `rook`, schermo circolare da 2,5 pollici con risoluzione 480×480   | Sensore TI `OPT3001` che rileva solo la luce ambientale, `sensors.proximity: false`, nessun servizio per l’otturatore della fotocamera |

`rook` non è l’Echo Show 8 di 2ª generazione. Tutti e tre i profili seguono queste regole:

- **Corrispondenza:** `ro.product.system.device` deve essere abbinato a un identificativo di build di LineageOS (`ro.build.display.id` o `ro.lineage.device`). Fire OS di fabbrica non corrisponde mai.
- **Controllo:** funzionano senza accesso root, in una configurazione detta zero-root (`platform.su_form: none`, `platform.app_can_su: false`). `AccessibilityService` di Android gestisce il tocco da remoto, le acquisizioni dello schermo e il controllo della barra di navigazione.
- **Spegnimento dello schermo:** l’impostazione predefinita è `brightness-zero`. Non è stato verificato se con `accessibility-lock` basta un tocco per riattivare lo schermo o se serve un tasto del volume.
- **Otturatore della fotocamera:** su Show 5/8 l’app può leggere lo stato dell’interruttore fisico per la privacy, ma non può mai modificarlo.
