---
title: Trovare un buon pannello
description: Una guida all’acquisto per chi non ha ancora un pannello a parete. Perché un pannello di un produttore poco conosciuto è spesso un acquisto migliore di uno smart display di un grande marchio, quali timori sono fondati e cosa controllare prima di pagare.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Il pannello che dà meno pensieri nell’uso quotidiano è spesso di un produttore di cui non hai mai sentito parlare.** L’annuncio dice poco, il pannello è venduto con più marchi e di solito arriva senza documentazione. È però fatto per stare a parete e spesso usa una versione standard di Android con il debug accessibile. È proprio ciò che serve per installare Panel Assistant.

Con uno smart display di un grande marchio il discorso si inverte. L’hardware è ben fatto, ma il software è progettato perché il produttore mantenga il controllo sul dispositivo. Alcuni modelli consentono l’accesso a determinate condizioni. Su altri, Panel Assistant non può funzionare con il firmware di serie.

<a id="two-kinds-of-panel"></a>

## Due tipi di pannelli

|                     | Un pannello di un produttore poco conosciuto                                                                                                                                                                                                        | Uno smart display di un grande marchio                                                                                                                                                                                                                                                               |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prima dell’acquisto | Ci sono poche informazioni. Le nostre [schede hardware](/it/hardware/) indicano cosa contiene ogni pannello che conosciamo e con quali [altri nomi](/it/install/supported-panels/#supporto-dei-pannelli-e-resoconti-dei-proprietari) viene venduto. | Ci sono molte informazioni del produttore e nelle recensioni.                                                                                                                                                                                                                                        |
| Installazione       | Sulla maggior parte dei pannelli in [Scegli un pannello](/it/install/supported-panels/) puoi installare Panel Assistant con il firmware di serie.                                                                                                   | L’[Aqara Panel Hub S1 Plus](/it/hardware/panels/aqara/panel-hub-s1-plus/), l’[Echo Show](/it/hardware/panels/amazon/echo-show-5-gen2/) con Fire OS e il [Lenovo ThinkSmart View](/it/hardware/panels/lenovo/thinksmart-view/) sono venduti bloccati e richiedono Android preparato dal proprietario. |
| Condizioni          | Dopo l’installazione, il produttore non impone condizioni.                                                                                                                                                                                          | Puoi installare Panel Assistant su un [Meta Portal](/it/hardware/panels/meta/), ma devi restare connesso con un account Meta e la connessione di debug si interrompe a ogni riavvio.                                                                                                                 |
| Progettato per      | Il montaggio a parete in una scatola da incasso. Alcuni modelli offrono relè, LED, pulsanti e sensori climatici.                                                                                                                                    | L’uso su un tavolo, con l’assistente del produttore e le videochiamate.                                                                                                                                                                                                                              |
| Motore del browser  | Spesso è già vecchio all’acquisto. Su molti modelli [si può aggiornare](/it/hardware/guides/update-the-webview/).                                                                                                                                   | Quello consentito dal produttore. Sul Portal 10" (2ª gen.) è Chromium 138, che non riceve più correzioni di sicurezza.                                                                                                                                                                               |
| Dove si compra      | Nuovo, da rivenditori sulle piattaforme di vendita online.                                                                                                                                                                                          | Spesso solo di seconda mano. Meta ha smesso di vendere il Portal nel 2022.                                                                                                                                                                                                                           |

<a id="panels-that-run-on-their-own-firmware"></a>

## Pannelli che funzionano con il firmware di serie

Panel Assistant ha funzionato su tutti questi pannelli con il firmware del produttore. Sono suddivisi in base al fatto che la scheda hardware documenti o meno il primo passaggio, cioè l’attivazione del debug. Il livello di supporto è quello delle [schede hardware](/it/hardware/#pannelli).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configurazione con il firmware di serie e passaggi documentati

| Pannello                                                                                                                     | Supporto          | Cosa controllare prima                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/it/hardware/panels/sonoff/nspanel-pro-86p/) e [120P](/it/hardware/panels/sonoff/nspanel-pro-120p/) | full              | Dalla versione 1.4 del firmware, la modalità sviluppatore è stata rimossa dalle impostazioni. La [tabella delle versioni](/it/hardware/panels/sonoff/#particolarità-del-firmware-per-versione) indica cosa consente ciascuna versione.                      |
| [Tuya TPA10](/it/hardware/panels/tuya/tpa10/)                                                                                | full              | L’accesso al debug e il motore del browser dipendono dalla versione del firmware. La scheda elenca le versioni segnalate dai proprietari.                                                                                                                   |
| [Shelly Wall Display X2i](/it/hardware/panels/shelly/wall-display-x2i/)                                                      | full              | La possibilità di sbloccare la modalità sviluppatore [dipende dal firmware](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                                         |
| [Meta Portal 10" (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/)                                                        | preliminary       | Devi restare connesso con un account Meta e riattivare il debug dopo ogni riavvio. Leggi [Prima dell’acquisto](/it/hardware/panels/meta/portal-10-gen2/#prima-dellacquisto).                                                                                |
| [Smatek S9E](/it/hardware/panels/smatek/s9e/)                                                                                | community-tested  | Il debug di rete sulla porta 5555 è attivo all’avvio in entrambe le build esaminate. Controlla se stai acquistando la versione per la rete elettrica o quella PoE/CC.                                                                                       |
| [Electron WF2489T](/it/hardware/panels/electron/wf2489t/), venduto anche come Apolosign WF2489T e ZHICAI SMT1019             | community-tested  | Usa le normali Opzioni sviluppatore di Android 14 sul firmware di serie V1.0A. Sul firmware V2.0 del fornitore, il debug USB e di rete sulla porta 5555 sono attivi all’avvio. L’accesso root varia tra le due build.                                       |
| [Sunworld YC-SM55P](/it/hardware/panels/sunworld/yc-sm55p/)                                                                  | community-tested  | Il debug USB e di rete sulla porta 5555 sono attivi all’avvio sulla build Android 14 esaminata. Gli annunci offrono anche Android 11 o 13. Controlla quale versione stai acquistando.                                                                       |
| [Sonoff NSPanel Pro Gen2 86](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                | owner report only | Nei firmware esaminati dalla versione 4.8.0 alla 4.9.6, usa la stessa procedura per attivare la modalità sviluppatore in eWeLink. Le segnalazioni su dispositivi in funzione riguardano ancora due esemplari di un proprietario con firmware 4.6.0 e 4.7.0. |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Panel Assistant funziona, ma il primo passaggio non è ancora documentato

Chiedi al venditore come attivare il debug USB con il firmware di serie e verifica che la porta USB del pannello trasmetta dati.

| Pannello                                                                                            | Supporto          | Cosa controllare prima                                                                              |
| --------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/it/hardware/panels/electron/wf1589t/)                                           | full              | Come attivare il debug. Tutti i passaggi successivi sono documentati.                               |
| [Electron SMT156](/it/hardware/panels/electron/smt156/)                                             | community-tested  | Come attivare il debug.                                                                             |
| [Portworld YC-SM10P](/it/hardware/panels/portworld/yc-sm10p/), venduto anche come Sunworld YC-SM10P | community-tested  | Con questo nome si vendono due versioni. Le segnalazioni riguardano quella con RK3566 e Android 11. |
| [Electron SMT97T](/it/hardware/panels/electron/smt97t/)                                             | owner report only | La segnalazione di un solo proprietario.                                                            |

<a id="where-you-live"></a>

## Cosa dipende da dove vivi

Ci sono tre aspetti che dipendono da dove vivi.

- **La scatola da incasso.** Le misure cambiano da un Paese all’altro. Il [Sonoff NSPanel Pro](/it/hardware/panels/sonoff/) è venduto come 86P e 120P, nomi che richiamano le scatole da 86 mm e 120 mm. L’[NSPanel Pro Gen2 86](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/) è pensato per la scatola da 86 mm usata nell’UE. Controlla che il retro del pannello entri nella tua scatola.
- **Alimentazione e relè.** Uno stesso modello può avere versioni per la rete elettrica, per l’alimentazione via Ethernet e per la bassa tensione. Lo [Smatek S9E](/it/hardware/panels/smatek/s9e/) è venduto per 100–240 V CA e, con il nome S9PE-NZ, per PoE o 9–24 V CC. Verifica i valori nominali dei relè in base al carico che vuoi comandare. L’NSPanel Pro Gen2 86 dichiara 5 A per relè e 10 A totali per i carichi resistivi. Per altri tipi di carico può servire un limite inferiore. I relè funzionano solo se il pannello è alimentato dalla rete elettrica. Sullo [Shelly Wall Display X2i](/it/hardware/panels/shelly/wall-display-x2i/) sono inattivi quando il pannello è alimentato via USB.
- **Il nome nell’annuncio.** L’[Aqara Panel Hub S1 Plus](/it/hardware/panels/aqara/panel-hub-s1-plus/) ha un identificativo di modello per Europa, Stati Uniti, Australia e Corea e un altro per la Cina. Il [Tuya T6E](/it/hardware/panels/tuya/t6e/) è venduto anche da Smatek, Zemismart, Avatto e MOES. In [Scegli un pannello](/it/install/supported-panels/) trovi tutti i nomi che conosciamo. Ciascuno rimanda alla stessa scheda per quell’hardware.

<a id="what-about-a-tablet"></a>

## E un tablet?

Continuiamo a sconsigliare di montare un tablet a parete. Devi far arrivare il cavo di alimentazione al tablet, ed è difficile nasconderlo. La batteria rimane collegata per anni e una batteria al litio può comportare un rischio di incendio. Un vecchio tablet sembra economico, ma spesso non riceve più aggiornamenti di sicurezza e fatica a visualizzare una plancia moderna. Un pannello a parete entra in una scatola da incasso, si alimenta dalla parete senza una batteria da caricare e si integra bene.

<a id="the-fears-honestly"></a>

## Quali timori sono fondati?

La maggior parte delle storie allarmanti si riconduce a pochi problemi. Alcuni sono reali. La maggior parte è già stata risolta.

<a id="real-so-check-before-you-buy"></a>

### Problemi reali da verificare prima dell’acquisto

- **I terminali per punti vendita sembrano adatti, ma sono la scelta peggiore.** Un terminale per la cassa o per gli ordini (EPOS) può avere l’aspetto di un elegante pannello a parete. Questi sono però quasi certamente i dispositivi Android più limitati che puoi comprare e quelli su cui è meno probabile che Panel Assistant funzioni.
- **Alcuni pannelli Tuya da 4 pollici sono modelli Linux di aspetto identico.** Le inserzioni «4-inch Tuya Smart Control Panel» mescolano pannelli Rockchip PX30 con Android 8.1 (come [Tuya T6E](/it/hardware/panels/tuya/t6e/), [Smatek S6E](/it/hardware/panels/smatek/s6e/) e Sznaner 86M, FX e F7, con 1–2 GB di RAM e 8 GB di eMMC) e lotti Linux `TPP01-Z` e Smatek `P6EL` di aspetto identico, basati su Rockchip RK3308 (256 MB di RAM, 256 MB di NAND SPI, Linux 5.10). Panel Assistant funziona solo sui pannelli PX30 con Android 8.1. Le unità `TPP01-Z` con RK3308 e Linux non possono eseguire app Android. Prima di ordinare, verifica che quella precisa inserzione riporti Android 8.1, PX30, almeno 1 GB di RAM e 8 GB di spazio di archiviazione.
- **Alcuni pannelli sono bloccati.** Alcuni sono venduti con il debug disattivato e senza un’opzione per attivarlo. Sono raggruppati sotto [Richiedono Android preparato dal proprietario](/it/install/supported-panels/) in «Scegli un pannello». Con il firmware di serie, Panel Assistant non può essere installato su questi pannelli. I dispositivi progettati per altri scopi, come il [Lenovo ThinkSmart View](/it/hardware/panels/lenovo/thinksmart-view/) per le sale riunioni, sono quelli che più probabilmente sono bloccati.
- **L’accesso dipende dal firmware.** [Alcune versioni del firmware del Sonoff NSPanel Pro](/it/hardware/panels/sonoff/) nascondono l’opzione di debug. Sullo Shelly Wall Display X2i, lo [sblocco dipende dal firmware](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Ogni scheda hardware indica con quale firmware è stato verificato il pannello.
- **Il produttore può cambiare le cose in seguito.** Un aggiornamento può cambiare ciò che il pannello consente di fare. La scheda dell’NSPanel Pro documenta [ogni versione del firmware](/it/hardware/panels/sonoff/#particolarità-del-firmware-per-versione). Meta non pubblica un modo per tornare a una versione precedente dopo un aggiornamento del Portal, quindi [la sua scheda](/it/hardware/panels/meta/portal-10-gen2/#prima-dellacquisto) suggerisce di rifiutare il download durante la configurazione.
- **Alcuni motori del browser non si possono aggiornare.** Solo Meta può aggiornare il motore del Portal 10" (2ª gen.), che a novembre 2026 è passato a Chromium 138. I pannelli con Android 8 e 9 si fermano a Chromium 138, che non riceve più correzioni di sicurezza. Una versione più recente di Android lascia più margine.
- **Sui pannelli piccoli il limite è la memoria.** 2 GB di RAM limitano le possibilità con una plancia impegnativa. Il [confronto delle prestazioni](/it/hardware/#performance-comparison) affianca un pannello di fascia base, uno di fascia media e uno di fascia alta.

<a id="mostly-solved"></a>

### Problemi in gran parte risolti

- **«La plancia è vuota» o «Il browser non è supportato».** Di solito dipende da una WebView di sistema obsoleta. Durante la configurazione, Panel Assistant può installare una WebView verificata sui pannelli supportati. La guida [Aggiornare la WebView di sistema](/it/hardware/guides/update-the-webview/) copre gli altri casi.
- **«Il mio modello non compare in nessun elenco».** Panel Assistant funziona anche su un pannello non elencato se soddisfa [i requisiti](/it/install/supported-panels/#cosa-serve-a-un-pannello). Servono Android 8.0 o versioni successive su ARM e l’accesso al debug. Il profilo Generic offre la plancia, la luminosità e lo spegnimento dello schermo, l’audio e i sensori standard.
- **«Nessuno documenta questi pannelli».** Le [schede hardware](/it/hardware/) riportano cosa c’è in ogni pannello, da dove vengono le informazioni e tutti i nomi con cui è venduto.
- **«Dovrò ottenere l’accesso root».** Per l’installazione basta l’accesso al debug di Android via USB o tramite la rete. L’accesso root serve solo per qualche funzione aggiuntiva su alcuni modelli. Ogni scheda hardware specifica quali.
- **«Serve un indirizzo fisso sulla mia rete».** Panel Assistant ritrova il pannello anche quando cambia indirizzo.

<a id="check-before-you-buy"></a>

## Cosa controllare prima dell’acquisto

1. **Android 8.0 o versioni successive su ARM.** L’annuncio di solito indica la versione di Android. Per i pannelli Tuya da 4 pollici (`T6E`, `S6E`, `86M`), verifica anche il PX30, 1–2 GB di RAM e 8 GB di spazio di archiviazione, così eviti di ricevere un `TPP01-Z` di aspetto identico con RK3308 e Linux senza Android.
2. **Cercalo in [Scegli un pannello](/it/install/supported-panels/)** con uno dei nomi con cui è venduto. Se c’è, leggi la sua scheda hardware e verifica con quale firmware è stato controllato. Se rientra nel gruppo dei dispositivi che richiedono Android preparato dal proprietario, Panel Assistant non si installa con il firmware di serie.
3. **Se non è nell’elenco,** chiedi al venditore se con il firmware di serie si può attivare il debug USB o via rete (ADB). Vedere le Opzioni sviluppatore nelle Impostazioni non basta, perché i produttori possono limitare la connessione di debug usata dal programma di installazione.
4. **Controlla il montaggio e l’alimentazione.** Verifica le dimensioni della scatola da incasso, se serve la rete elettrica, il PoE o la corrente continua e il valore nominale del relè se devi comandare un carico.
5. **Scegli in base alla tua plancia.** Un piccolo schermo quadrato va bene per pochi comandi. Uno schermo da 10 pollici con più RAM si presta a una plancia completa.
6. **Stai comprando uno smart display di un grande marchio di seconda mano?** Leggi prima la scheda hardware per conoscere le condizioni del produttore. Con un Meta Portal, per esempio, devi restare connesso con un account Meta.

Quando arriva il pannello, [Prepara il pannello](/it/install/prepare-a-panel/) ti guida nei due controlli da fare prima di aggiungerlo.
