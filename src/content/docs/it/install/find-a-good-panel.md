---
title: Quale pannello acquistare
description: Cosa controllare prima di acquistare un pannello a parete e su quali pannelli Panel Assistant funziona con il firmware di serie.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Cerca un pannello a parete con Android 8.0 o versioni successive su ARM e con il debug attivabile.** Alcuni smart display di grandi marchi sono bloccati.

<a id="check-before-you-buy"></a>

## Cosa controllare prima dell’acquisto

1. **Cercalo in [Il mio pannello è supportato?](/it/install/supported-panels/)** con uno dei nomi con cui è venduto. Leggi nella scheda hardware con quale firmware è stato verificato il pannello. Un aggiornamento successivo può cambiare ciò che il pannello consente di fare.
   - Sui pannelli elencati sotto **Richiedono Android preparato dal proprietario** non puoi installare Panel Assistant con il firmware di serie.
2. **Verifica che l’annuncio indichi Android 8.0 o versioni successive su ARM.**
3. **Se il pannello non è nell’elenco, chiedi al venditore informazioni sul debug.** Con il firmware di serie si può attivare il debug USB o di rete (ADB)?
   - Vedere le Opzioni sviluppatore nelle Impostazioni non basta. I produttori possono comunque limitare il debug.
4. **Controlla la scatola da incasso.** Le misure, come 86 mm e 120 mm, cambiano da un Paese all’altro. Controlla che il retro del pannello entri nella tua scatola.
5. **Controlla l’alimentazione.** Uno stesso modello può avere versioni per la rete elettrica, per l’alimentazione via Ethernet (PoE) e per la bassa tensione.
6. **Verifica i valori nominali dei relè se devi comandare un carico.** Per l’[NSPanel Pro Gen2 86](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/) il produttore dichiara 5 A per relè e 10 A totali per i carichi resistivi.
   - Per altri tipi di carico può servire un limite inferiore. I relè funzionano solo se il pannello è alimentato dalla rete elettrica.
7. **Scegli in base alla tua plancia.** Un piccolo schermo quadrato va bene per pochi comandi. 2 GB di RAM limitano le possibilità con una plancia impegnativa.

Quando arriva, [prepara il pannello](/it/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Pannelli che funzionano con il firmware di serie

Panel Assistant ha funzionato su tutti questi pannelli. La pagina dell’hardware spiega i [livelli di supporto](/it/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configurazione con il firmware di serie e passaggi documentati

| Pannello                                                                                                                     | Supporto                         | Cosa controllare prima                                                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/it/hardware/panels/sonoff/nspanel-pro-86p/) e [120P](/it/hardware/panels/sonoff/nspanel-pro-120p/) | Completo                         | Prova ad attivare la modalità sviluppatore nell’app eWeLink sul telefono. Se manca, per la [procedura alternativa](/it/hardware/panels/sonoff/#gaining-adb-and-root-access) servono un computer e un cavo USB.                                    |
| [Tuya TPA10](/it/hardware/panels/tuya/tpa10/)                                                                                | Completo                         | L’accesso al debug e il motore del browser dipendono dalla versione del firmware. La scheda elenca le versioni segnalate.                                                                                                                         |
| [Shelly Wall Display X2i](/it/hardware/panels/shelly/wall-display-x2i/)                                                      | Completo                         | La possibilità di sbloccare la modalità sviluppatore [dipende dal firmware](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). I relè non funzionano quando il pannello è alimentato via USB.                                |
| [Meta Portal 10" (2nd gen)](/it/hardware/panels/meta/portal-10-gen2/)                                                        | Preliminare                      | Leggi l’avvertenza sul Meta Portal qui sotto.                                                                                                                                                                                                     |
| [Smatek S9E](/it/hardware/panels/smatek/s9e/)                                                                                | Testato dalla comunità           | Il debug di rete sulla porta 5555 è attivo all’avvio in entrambe le build esaminate. Controlla se stai acquistando la versione per la rete elettrica o quella PoE/CC.                                                                             |
| [Electron WF2489T](/it/hardware/panels/electron/wf2489t/), venduto anche come Apolosign WF2489T e ZHICAI SMT1019             | Testato dalla comunità           | Sul firmware di serie V1.0A usa le Opzioni sviluppatore di Android 14. Sul firmware V2.0 del fornitore, il debug USB e quello di rete sulla porta 5555 sono attivi all’avvio. L’accesso root varia tra le due build.                              |
| [Sunworld YC-SM55P](/it/hardware/panels/sunworld/yc-sm55p/)                                                                  | Testato dalla comunità           | Il debug USB e quello di rete sulla porta 5555 sono attivi all’avvio sulla build Android 14 esaminata. Controlla quale versione stai acquistando. Gli annunci offrono anche Android 11 o 13.                                                      |
| [Sonoff NSPanel Pro Gen2 86](/it/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                | Solo segnalazioni di proprietari | Nei firmware esaminati dalla versione 4.8.0 alla 4.9.6, la procedura per attivare la modalità sviluppatore in eWeLink è la stessa. Le segnalazioni sul funzionamento effettivo riguardano due pannelli di proprietari con firmware 4.6.0 e 4.7.0. |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Panel Assistant funziona, ma il primo passaggio non è ancora documentato

Chiedi al venditore come attivare il debug USB con il firmware di serie e se la porta USB trasmette dati.

| Pannello                                                                                            | Supporto                         | Cosa controllare prima                                                                              |
| --------------------------------------------------------------------------------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/it/hardware/panels/electron/wf1589t/)                                           | Completo                         | Come attivare il debug. Tutti i passaggi successivi sono documentati.                               |
| [Electron SMT156](/it/hardware/panels/electron/smt156/)                                             | Testato dalla comunità           | Come attivare il debug.                                                                             |
| [Portworld YC-SM10P](/it/hardware/panels/portworld/yc-sm10p/), venduto anche come Sunworld YC-SM10P | Testato dalla comunità           | Con questo nome si vendono due versioni. Le segnalazioni riguardano quella con RK3566 e Android 11. |
| [Electron SMT97T](/it/hardware/panels/electron/smt97t/)                                             | Solo segnalazioni di proprietari | La segnalazione di un solo proprietario.                                                            |

<a id="think-twice-about-these"></a>

## Pensaci bene prima di acquistare questi dispositivi

- **Pannelli Tuya da 4 pollici.** I modelli Linux di aspetto identico non possono eseguire app Android. Verifica che l’annuncio specifico riporti Android 8.1 o versioni successive, PX30, almeno 1 GB di RAM e almeno 8 GB di spazio di archiviazione.
  - Tra i modelli Android ci sono il [Tuya T6E](/it/hardware/panels/tuya/t6e/), lo [Smatek S6E](/it/hardware/panels/smatek/s6e/) e lo Sznaner 86M. Il funzionamento di Panel Assistant non è ancora confermato su nessuno di questi modelli.
  - Evita i modelli Linux `TPP01-Z` e Smatek `P6EL` (RK3308, 256 MB di RAM, 256 MB di spazio di archiviazione).
- **Smart display bloccati.** L’[Aqara Panel Hub S1 Plus](/it/hardware/panels/aqara/panel-hub-s1-plus/), l’[Echo Show](/it/hardware/panels/amazon/echo-show-5-gen2/) con Fire OS e il [Lenovo ThinkSmart View](/it/hardware/panels/lenovo/thinksmart-view/) richiedono Android preparato dal proprietario.
- **Su un [Meta Portal](/it/hardware/panels/meta/) devi restare connesso con un account Meta.** Il debug si disattiva a ogni riavvio. L’impostazione **Mantieni attivo ADB via USB** dell’app del pannello può riattivare il debug USB, ma non quello di rete.
  - Meta non pubblica alcuna procedura per tornare alla versione precedente dopo un aggiornamento, quindi [rifiuta il download durante la configurazione](/it/hardware/panels/meta/portal-10-gen2/#enabling-adb) se possibile.
- **Terminali di cassa (EPOS).** Possono sembrare pannelli a parete, ma sono quasi certamente bloccati e sono i dispositivi su cui è meno probabile che Panel Assistant funzioni.
- **Pannelli con Android 8 e 9.** Il loro motore del browser si ferma a Chromium 138, che non riceve più correzioni di sicurezza. Anche il Portal 10" (2nd gen) usa Chromium 138 e solo Meta può aggiornarlo.
- **Tablet.** Sconsigliamo di montare un tablet a parete. Una batteria al litio collegata all’alimentazione per anni può comportare un rischio di incendio.

<a id="common-worries"></a>

## Dubbi frequenti

- **Plancia vuota o «Browser non supportato»:** di solito dipende da una WebView di sistema obsoleta. Durante la configurazione, Panel Assistant può installare una WebView verificata sui pannelli supportati. Su molti altri modelli puoi [aggiornarla tu](/it/hardware/guides/update-the-webview/).
- **Modello non in elenco.** Panel Assistant funziona comunque se il pannello soddisfa [i requisiti](/it/install/supported-panels/#what-a-panel-needs).
- **Accesso root.** Non serve per l’installazione. Su alcuni modelli è necessario per [qualche funzione aggiuntiva](/it/hardware/guides/root-access/).
