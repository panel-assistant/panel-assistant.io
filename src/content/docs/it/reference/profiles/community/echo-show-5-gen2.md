---
title: Echo Show 5 Gen 2 (segnalazione di un proprietario con LineageOS)
description: Cosa ha osservato un proprietario su un Echo Show 5 del 2021 con LineageOS 18.1, cosa resta da verificare e quali pannelli valutare per Home Assistant.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Un collaboratore ha riferito che ha-paneld funzionava bene sul suo Echo Show 5 del 2021 (seconda generazione, `cronos`) con un’immagine di LineageOS 18.1 della comunità. Panel Assistant deve ancora verificarlo su un dispositivo. Il Fire OS originale non è supportato. Se stai acquistando un pannello per una plancia di Home Assistant, ti consigliamo di sceglierne un altro. [Segnalazione del collaboratore](https://github.com/panel-assistant/android/issues/28).
:::

<a id="ambito-del-profilo"></a>

<a id="if-you-already-own-one"></a>

## Se ne possiedi già uno

La segnalazione riguarda un solo esemplare su cui era già installato LineageOS 18.1 (Android 11). Le segnalazioni di luglio 2026 indicano che ha-paneld funzionava con il profilo Generic e che un successivo profilo preliminare integrato ha riconosciuto il dispositivo. Restano da verificare il collegamento a Home Assistant, il funzionamento della plancia e del tocco, la regolazione della luminosità, la sospensione e il risveglio, le letture della luce ambientale e la bozza attuale del profilo. Le segnalazioni non confermano il funzionamento degli altri modelli Echo Show né dell’edizione Kids. [Prima segnalazione](https://github.com/panel-assistant/android/issues/28), [diagnostica successiva](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [osservazioni originali](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Se il tuo pannello esegue già LineageOS 18.1, puoi provare la [bozza YAML](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) per `cronos` seguendo la [procedura di importazione manuale](/it/reference/profiles/community/). La bozza `cronos` 1.0 collegata usa già `brightness-zero` per spegnere lo schermo e precede i controlli sull’identità LineageOS e la configurazione senza root. In Panel Assistant 1.1, tre profili disponibili solo tramite importazione coprono la famiglia MT8163: `community-cronos-lineageos18.yaml` (revisione del profilo `1.2.0`, che aggiunge `setting_defaults.dashboard_zoom: 85` per lo schermo 960×480 di `cronos`), `community-amazon-echo-show-lineageos18.yaml` (revisione `1.1.0`, per i tre modelli Echo Show 5/8 `checkers`, `cronos` e `crown` con Solteam `JSA1214`) e `community-amazon-echo-spot-lineageos18.yaml` (revisione `1.0.0`, per Echo Spot di 1ª generazione `rook`, con schermo circolare da 2,5 pollici e 480×480, senza servizio per l’otturatore della fotocamera e con sensore TI `OPT3001` di sola luce ambientale e `sensors.proximity: false`). Tutti e tre richiedono `ro.product.system.device` abbinato a un’identità di build LineageOS corrispondente (`ro.build.display.id` o `ro.lineage.device`), così Fire OS di fabbrica non corrisponde mai. Funzionano senza root (`platform.su_form: none`, `platform.app_can_su: false`) e usano `AccessibilityService` di Android per il tocco da remoto, le acquisizioni dello schermo e il controllo della barra di navigazione, senza `su` a livello di app. Lo spegnimento predefinito usa `brightness-zero` finché le prove al banco non confermeranno se con `accessibility-lock` basta un tocco per riattivare lo schermo o se serve un tasto del volume. L’interruttore fisico dell’otturatore per la privacy su Show 5/8 resta rigorosamente in sola lettura. Il nome in codice `rook` indica l’Echo Spot di 1ª generazione, non l’Echo Show 8 di 2ª generazione. Dopo il riavvio, verifica il profilo attivo, la connessione a Home Assistant e tutte le funzioni dello schermo che ti servono prima di affidarti al pannello senza supervisione.

<a id="limitazioni"></a>

Il nodo della retroilluminazione e i valori segnalati non dimostrano che esista un driver della luminosità supportato né stabiliscono limiti hardware sicuri.

Con il Fire OS originale, usa il dispositivo come Echo oppure scegli un altro pannello per Home Assistant. Il progetto non offre una procedura supportata per passare dal Fire OS originale a LineageOS. La manutenzione delle ROM della comunità e il recupero del dispositivo esulano dal supporto del progetto.

<a id="amazons-platform"></a>

## La piattaforma di Amazon

<a id="verified-facts"></a>

### Dati verificati

Amazon indica che l’Echo Show 5 del 2021 riceverà aggiornamenti di sicurezza almeno fino al 31 dicembre 2029. Amazon include inoltre il modello tra quelli compatibili con il controllo dei dispositivi Matter per la casa intelligente. Se prevedi una plancia ricca di elementi, considera lo schermo da 5,5 pollici e 1 GB di RAM dell'esemplare segnalato. [Elenco degli aggiornamenti di sicurezza di Amazon](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [compatibilità Matter secondo Amazon](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [segnalazione sul dispositivo](https://github.com/panel-assistant/android/issues/28).

Amazon vende spazi pubblicitari sponsorizzati nelle schermate iniziali di Echo Show. La sua pagina di assistenza spiega che i proprietari possono disattivare la personalizzazione degli annunci e che gli annunci sponsorizzati possono comunque comparire. [Annuncio di Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [impostazioni degli annunci di Amazon](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Opinioni della comunità

Alcuni proprietari di Echo contestano la presenza di annunci a pagamento su dispositivi che hanno già acquistato e la descrivono come una forma di monetizzazione continua. Alcuni appassionati vedono nelle restrizioni al riutilizzo dell’hardware Echo un vincolo al fornitore. [Discussione tra proprietari di Echo](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [discussione tra appassionati](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### La posizione di Panel Assistant

Preferiamo i dispositivi che offrono ai proprietari una procedura documentata per installare ed eseguire il proprio software. Riteniamo eccessive le modifiche unilaterali delle condizioni dopo l’acquisto e la raccolta estesa di dati domestici. Per una plancia di Home Assistant diamo più peso a una procedura di installazione documentata e a un funzionamento confermato sul firmware effettivamente utilizzabile.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Alternative per una plancia di Home Assistant

Consulta la [guida ai pannelli](/it/install/supported-panels/) per confrontare le prove disponibili per ciascun modello. Controlla il modello esatto e il firmware prima di acquistare. Echo è uno schermo da appoggio. Per i pannelli da parete potrebbero servire una scatola di montaggio adatta, un collegamento alla rete elettrica e un installatore. Includi questi costi nel confronto.

Queste offerte nel Regno Unito sono state verificate il 22 novembre 2026. L’Echo Show 5 del 2021 usato era in buone condizioni e costava **£44.98 con consegna inclusa**. Un Echo Show 5 Gen 3 **nuovo** costava **£69.99**, con consegna standard a seconda del codice postale. L’offerta del Gen 3 è un riferimento di prezzo separato e non dice nulla sulla compatibilità del Gen 2. Nessuno dei due pannelli da parete nuovi con prezzo indicato qui sotto costava meno dell’Echo usato. [Offerta Gen 2 usato](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [offerta Gen 3 nuovo](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Pannello                                                                                                                             | Quando prenderlo in considerazione                                                                                                                                                                                                            | Prezzo verificato                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/it/hardware/panels/sonoff/nspanel-pro-86p/)                                                                | Un pannello compatto da parete per pochi comandi. Verifica se il firmware consente l’accesso di debug e considera lo schermo più piccolo. Si tratta dell’86P originale.                                                                       | **£75 nuovo**, consegna standard inclusa nell’offerta. [Negozio SONOFF](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                           |
| [Shelly Wall Display X2i](/it/hardware/panels/shelly/wall-display-x2i/)                                                              | Un pannello da parete più grande, con una procedura senza root provata su firmware specifici. Verifica l’accesso di debug iniziale per la build che riceverai. Per l’X2i sono disponibili prove specifiche all’interno della famiglia Shelly. | **£159.99 nuovo**, IVA inclusa, con possibilità di consegna standard gratuita nel Regno Unito alle condizioni del venditore. [Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/it/hardware/panels/tuya/tpa10/)                                                                                        | Un pannello da parete da 10,1 pollici per una plancia più grande. Verifica i requisiti del firmware con root e della WebView prima di ordinare.                                                                                               | Non è stato verificato un prezzo con consegna nel Regno Unito per un esemplare disponibile.                                                                                                                   |
| [Sonoff NSPanel Pro 120P](/it/hardware/panels/sonoff/nspanel-pro-120p/) ed [Electron WF1589T](/it/hardware/panels/electron/wf1589t/) | Altri due modelli provati dal progetto. Confronta il formato e la procedura di installazione per ciascun firmware nella relativa pagina hardware.                                                                                             | Nessun prezzo indicato.                                                                                                                                                                                       |
