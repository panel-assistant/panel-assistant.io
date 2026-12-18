---
title: Famiglia Meta Portal
description: Quali modelli Meta Portal funzionano con Panel Assistant e con quali limiti, come li riconosce l'app del pannello e cosa sapere prima di acquistare un Portal usato o con la confezione ancora chiusa come pannello da parete per Home Assistant.
sourceCommit: 08db8a47ec8dc9404eb3d23533cd5779916c3d63
vendor: Meta
panelIndex: true
sidebar:
  label: Panoramica
  order: 0
---

Non sono state trovate note di rilascio del produttore corrispondenti ai numeri di build Portal indicizzati. Il catalogo firmware raccoglie i metadati dei pacchetti e le copie dei file scaricabili. Gli annunci di prodotto di Meta non permettono di stabilire cosa sia cambiato in una particolare build.

:::note
**Un solo modello è stato esaminato su un dispositivo fisico, il [Portal 10" (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/).** La sua pagina riporta le misurazioni, cosa funziona, quali limiti sono emersi e i passaggi di configurazione che contano. Il supporto Portal, compresi entrambi i profili Portal, è incluso dalla versione 1.0 dell'app del pannello. Le versioni precedenti usano il profilo generico sui Portal. Panel Assistant 1.1 aggiunge profili dedicati a Portal e Portal+ di prima generazione e a Portal Go. Le informazioni sugli altri modelli in questa pagina provengono dalla documentazione di Meta per sviluppatori e dalle segnalazioni pubbliche dei proprietari, e restano da verificare su dispositivi fisici.
:::

Meta (in precedenza Facebook) ha venduto Portal come smart display per videochiamate dal 2018 fino al 2022, quando ha smesso di vendere i modelli destinati ai consumatori ([MobileSyrup, giugno 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Tutti i Portal usano Android sotto l'interfaccia di Meta. La documentazione di Meta per sviluppatori descrive per ogni modello l'interruttore **ADB Enabled** in **Impostazioni › Debug (Settings › Debug)** ([Meta, configurare Portal per le app Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Quell'interruttore consente a Panel Assistant di installare l'app del pannello e fa del Portal uno dei pochi smart display economici e facili da trovare che possono diventare un pannello per Home Assistant senza root.

È un acquisto interessante sul mercato dell'usato. Spesso costa poco e offre uno schermo da 10 pollici ben costruito, con fotocamera, microfoni, altoparlante e cursore per la privacy. Ha anche condizioni insolite per un pannello da parete dedicato. In particolare, l'account Meta deve rimanere connesso e la connessione di debug si perde al riavvio. Prima di acquistarlo, leggi la [pagina del modello da 10 pollici (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/#prima-dellacquisto).

<a id="also-sold-as"></a>

## Venduto anche come

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, modello WD50JM (10 pollici, 2ª gen.). I nomi in codice dei dispositivi includono `omni`, `aloha`, `ohana`, `cipher` e `terry`, e il prefisso dei pacchetti software di Meta è `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modelli e compatibilità

| Modello                                                         | Uscita | Schermo                              | Android | Nome in codice del dispositivo           | Compatibilità con Panel Assistant                                                                                                                                                                                                   |
| --------------------------------------------------------------- | ------ | ------------------------------------ | ------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2ª gen.)**                                            | 2019   | 10,1 pollici, 1280×800, orizzontale  | 10      | `omni` (misurato)                        | **[Preliminare](/it/hardware/panels/meta/portal-10-gen2/)**. Un esemplare provato, con un profilo hardware dedicato                                                                                                                 |
| [Portal Mini](/it/hardware/panels/meta/portal-mini/)            | 2019   | 8 pollici, 1280×800                  | 10      | `omni` (segnalazione di un proprietario) | Profilo della famiglia, da provare                                                                                                                                                                                                  |
| [Portal+ (2ª gen.)](/it/hardware/panels/meta/portal-plus-gen2/) | 2021   | 14 pollici, 2160×1440                | 10      | `cipher` (segnalazione della comunità)   | Da provare. Profilo della famiglia                                                                                                                                                                                                  |
| [Portal Go](/it/hardware/panels/meta/portal-go/)                | 2021   | 10,1 pollici, 1280×800, con batteria | 10      | `terry` (segnalazione della comunità)    | Da provare. Profilo dedicato in Panel Assistant 1.1, ancora da verificare su un esemplare                                                                                                                                           |
| [Portal (1ª gen.)](/it/hardware/panels/meta/portal-gen1/)       | 2018   | 10,1 pollici, 1280×800               | 9       | `aloha` (segnalazioni dei proprietari)   | Da provare. Profilo dedicato in Panel Assistant 1.1, ancora da verificare su un esemplare. È una piattaforma più vecchia con meno sensori. Stando alle segnalazioni, ha un sensore di luce ambientale e nessun sensore di movimento |
| [Portal+ (1ª gen.)](/it/hardware/panels/meta/portal-gen1/)      | 2018   | 15,6 pollici, 1920×1080, ruotabile   | 9       | `aloha` (segnalazioni dei proprietari)   | Da provare. Profilo dedicato in Panel Assistant 1.1, ancora da verificare su un esemplare                                                                                                                                           |
| Portal TV                                                       | 2019   | Nessuno, si collega a un televisore  | 9       | `ripley` (segnalazioni dei proprietari)  | **Non supportato**. Privo di schermo e di input tattile propri                                                                                                                                                                      |

Le versioni di Android seguono la documentazione di Meta per sviluppatori, che indica Android 10 per la famiglia di seconda generazione, Mini e Go, e Android 9 per i modelli di prima generazione. Entrambe le versioni superano il minimo richiesto da Panel Assistant, Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Come riconoscere il tuo modello

Il modello da **10 pollici (2ª gen.)** riporta il codice **WD50JM** sull'etichetta. Cerca quel codice negli annunci dell'usato. I venditori spesso indicano tutte le generazioni semplicemente come «Portal» e la prima generazione è una piattaforma diversa e più vecchia.

Con la selezione automatica del profilo, l'app del pannello riconosce il Portal dai dati che Android riporta sul dispositivo, indipendentemente dal nome stampato da Meta sulla confezione.

- Se un Portal riporta il modello **Portal** e il nome in codice **`omni`**, l'app lo riconosce come il modello da 10 pollici (2ª gen.) e gli assegna il [profilo dedicato](/it/hardware/panels/meta/portal-10-gen2/). Il profilo abilita la fotocamera, i microfoni e il sensore di luce secondo quanto osservato nelle prove.
- In Panel Assistant 1.1, un Portal che riporta **`terry`** riceve il profilo dedicato a Portal Go. Un Portal di prima generazione che riporta **`ohana`** come identificativo hardware riceve il profilo Portal (1ª gen.). Se riporta **`aloha`** come identificativo sia del dispositivo sia dell'hardware, riceve il profilo Portal+ (1ª gen.). Questi tre profili sono ancora da verificare su un esemplare.
- Qualsiasi altro Portal che riporta **`omni`** (la piattaforma Android 10, condivisa dal Mini secondo le segnalazioni), **`aloha`** o **`ohana`** (la piattaforma Android 9 di Portal e Portal+ di prima generazione), o **`cipher`** (segnalato per Portal+ di seconda generazione), riceve il **profilo della famiglia Meta Portal**. Questo profilo conserva lo spegnimento effettivo dello schermo e la gestione del launcher di Meta. Lascia all'app del pannello il compito di rilevare fotocamera e microfono e non dichiara né un sensore di luce né una densità dello schermo, perché nessuno di questi dati è stato misurato su quei modelli.
- Un Portal che riporta qualsiasi altro nome in codice, compreso `ripley` di Portal TV, usa il [profilo generico](/it/install/supported-panels/#tutti-gli-altri-pannelli-android).

La diagnostica dell'app del pannello mostra il profilo selezionato. Se hai un Portal Mini, Portal+ o Portal Go, puoi [segnalare](https://github.com/panel-assistant/android/issues) il nome in codice del dispositivo e il profilo selezionato per contribuire a verificare la voce del modello nell'[elenco dei pannelli](/it/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Cosa vale per tutta la famiglia

Questi punti provengono dalla documentazione di Meta o descrivono caratteristiche del software condiviso di Meta. Sono stati confermati sul modello da 10 pollici (2ª gen.). Si prevede che valgano anche per gli altri modelli, sui quali restano da verificare.

- **ADB è un'impostazione di Meta, separata dalle opzioni sviluppatore di Android.** Si trova in **Settings › Debug › ADB Enabled** (Impostazioni › Debug). La documentazione di Meta dice di inserire il PIN quando richiesto. Sull'unità provata era il PIN dell'account Meta impostato durante la configurazione.
- **Per accedere alle Impostazioni bisogna prima accedere a Meta durante la configurazione.** Meta offre l'accesso tramite Facebook o WhatsApp. Nella nostra prova ha funzionato solo Facebook. Mantieni l'account connesso finché usi il Portal come pannello. La [pagina del modello da 10 pollici (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/#prima-dellacquisto) spiega perché.
- **Il firmware originale è privo di root.** I Portal in commercio vengono venduti con build di produzione bloccate e senza `su`. Non si conosce un modo per sbloccare il bootloader. La ricerca della comunità segnala la possibilità di eseguire il provisioning con privilegi temporanei su build specifiche. Vedi [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant funziona senza root su un Portal. L'aggiornamento autonomo dell'app e il controllo remoto basato sulle schermate, che su questo dispositivo richiedono root, non sono disponibili. Il Portal provato usa Android 10, mentre la cattura delle schermate tramite Accessibilità senza root richiede Android 11.
- **Durante la configurazione, Panel Assistant tenta di disattivare il verificatore dei pacchetti sui Portal che riportano `omni` o `aloha`.** Con il verificatore disattivato, il programma di installazione di Android salta il controllo della firma di Meta sulle app e sugli aggiornamenti, compresi gli aggiornamenti dell'app del pannello. Durante la configurazione viene registrata l'impostazione del verificatore da ripristinare. Se il verificatore è già disattivato quando l'impostazione viene registrata per la prima volta, viene registrata l'impostazione del firmware originale, con il verificatore attivo. In Panel Assistant, **Rimuovi da questo pannello** tenta di ripristinare l'impostazione registrata tramite ADB di rete. La rimozione dell'app può proseguire se il ripristino fallisce.
- **La WebView di Meta.** Il firmware originale verificato accetta solo il provider di Meta, che è quindi l’unica a poterlo aggiornare. Il Portal da 10 pollici di 2ª generazione provato è uscito di fabbrica con Chromium **131**. A novembre 2026, lo strumento di aggiornamento di Meta ha installato WebView 16.0.1, basata su Chromium **138**. Chromium 138 non riceve più correzioni di sicurezza di Chromium, anche se non gli è stato attribuito alcun problema della plancia. La ricerca comunitaria sul provisioning descritta più avanti non ha stabilito un percorso validato per aggiornare la WebView. Le versioni e i limiti di aggiornamento sugli altri modelli Portal restano da verificare.
- **Meta sta dismettendo Portal.** Meta ha smesso di vendere i Portal nel 2022 e da allora ha ritirato alcune funzioni. Nel tempo è probabile che altri servizi di Meta, e forse alcuni metodi di accesso, smettano di funzionare. L'app del pannello funziona indipendentemente da questi servizi. Soltanto Meta controlla l'account e l'interruttore ADB a cui l'account dà accesso.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 e provisioning della comunità

**Al 29 ottobre 2026**, [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), pubblicata il 21 maggio 2026, è una vulnerabilità nel meccanismo di locking rtmutex/futex del kernel Linux che può consentire a codice già in esecuzione sul dispositivo di ottenere privilegi più elevati. Il [record CVE ufficiale](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) le attribuisce una gravità alta e un punteggio CVSS 3.1 di **7.8**. Codice locale non attendibile, come un'app malevola, potrebbe sfruttarla per prendere il controllo del dispositivo. La vulnerabilità apre anche la possibilità per i proprietari di cambiare impostazioni normalmente soggette a restrizioni.

Una ricerca della comunità descrive il provisioning con privilegi temporanei su build specifiche di Portal. Panel Assistant non ha verificato in modo indipendente i risultati riportati dall'autore. Il progetto di ricerca include anche Portal TV, che rimane privo di supporto da parte di Panel Assistant.

La [versione inglese di questa sezione](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) riporta maggiori dettagli sulla ricerca.

Panel Assistant continua a usare l'[installazione tramite USB sul firmware originale](/it/hardware/panels/meta/portal-10-gen2/#installare-panel-assistant) e non integra l'exploit. I tentativi di sfruttare la vulnerabilità possono bloccare il dispositivo o causarne il riavvio. Le modifiche persistenti al provisioning lasciano la vulnerabilità senza correzione. Restano valide le misurazioni sul firmware originale e le indicazioni di compatibilità dei modelli riportate in queste pagine.

## Firmware

Questi cataloghi elencano le build indicizzate, gli URL originali di download di Meta e le copie di Internet Archive. Gli URL originali sono collegamenti CDN firmati che possono scadere.

- [Portal (1ª gen.)](/it/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1ª gen.)](/it/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2ª gen.)](/it/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/it/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2ª gen.)](/it/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/it/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/it/hardware/firmware/builds/meta-portal-tv/), privo di supporto come pannello di Panel Assistant.

<a id="sources"></a>

## Fonti

- La [documentazione di Meta per sviluppatori sulla configurazione di Portal per le app Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) spiega come attivare **ADB Enabled** in **Settings › Debug** ed elenca i modelli supportati e la versione di Android di ciascuno.
- [MobileSyrup, giugno 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/), sulla fine della vendita dei modelli Portal destinati ai consumatori.
