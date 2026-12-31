---
title: Famiglia Meta Portal
description: Quali modelli Meta Portal funzionano con Panel Assistant, come distinguerli e cosa sapere prima di acquistarne uno usato.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
panelIndex: true
sidebar:
  label: Panoramica
  order: 0
---

Se vuoi acquistare un Portal, cerca il **Portal 10" (2ª gen.)**, modello **WD50JM**, l'unico che abbiamo provato. Devi mantenere connesso un account Meta. Leggi la sezione [Prima dell'acquisto](/it/hardware/panels/meta/portal-10-gen2/#before-you-buy). Per impostazione predefinita, la connessione di debug usata per la configurazione (ADB) si perde al riavvio.

<a id="models-and-support"></a>

## Modelli e compatibilità

| Modello                                                              | Uscita | Schermo                              | Android | Nome in codice del dispositivo           | Compatibilità con Panel Assistant                                                                     |
| -------------------------------------------------------------------- | ------ | ------------------------------------ | ------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **[Portal 10" (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/)** | 2019   | 10,1 pollici, 1280×800               | 10      | `omni` (rilevato sul dispositivo)        | **Preliminare**. Un esemplare provato                                                                 |
| [Portal Mini](/it/hardware/panels/meta/portal-mini/)                 | 2019   | 8 pollici, 1280×800                  | 10      | `omni` (segnalazione di un proprietario) | Non testato. Profilo della famiglia                                                                   |
| [Portal+ (2ª gen.)](/it/hardware/panels/meta/portal-plus-gen2/)      | 2021   | 14 pollici, 2160×1440                | 10      | `cipher` (segnalazione della comunità)   | Non testato. Profilo della famiglia                                                                   |
| [Portal Go](/it/hardware/panels/meta/portal-go/)                     | 2021   | 10,1 pollici, 1280×800, con batteria | 10      | `terry` (segnalazione della comunità)    | Non testato                                                                                           |
| [Portal (1ª gen.)](/it/hardware/panels/meta/portal-gen1/)            | 2018   | 10,1 pollici, 1280×800               | 9       | `aloha` (segnalazioni dei proprietari)   | Non testato. Stando alle segnalazioni, ha un sensore di luce ambientale e nessun sensore di movimento |
| [Portal+ (1ª gen.)](/it/hardware/panels/meta/portal-gen1/)           | 2018   | 15,6 pollici, 1920×1080, ruotabile   | 9       | `aloha` (segnalazioni dei proprietari)   | Non testato                                                                                           |
| Portal TV                                                            | 2019   | Nessuno, si collega a un televisore  | 9       | `ripley` (segnalazioni dei proprietari)  | **Non supportato**. Privo di schermo e di input tattile propri                                        |

I profili Portal richiedono la versione 1.0 o successiva dell'app del pannello. I profili della versione 1.1 restano da verificare su un dispositivo fisico. Le informazioni sui modelli non provati provengono da Meta e da segnalazioni pubbliche.

<a id="set-up-a-portal"></a>

## Configurare un Portal

:::caution
**Mantieni connesso l'account Meta e non disattivare l'app di configurazione di Meta.** Dopo la rimozione dell'account e la disattivazione dell'app, l'interruttore ADB è scomparso dal Portal provato. È stato possibile recuperarlo solo con un [ripristino hardware](/it/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), che cancella tutto.
:::

Questi passaggi hanno funzionato sul modello da 10 pollici (2ª gen.) e restano da verificare sugli altri modelli. [Meta documenta l'interruttore ADB](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) per ogni modello.

Al passaggio 3, Panel Assistant tenta di disattivare il verificatore dei pacchetti di Android sui Portal che riportano `omni` o `aloha`. Dalla versione 1.1.0-rc2 lo fa anche su `cipher` e `terry`. Con le versioni precedenti, questi modelli potrebbero rifiutare gli aggiornamenti delle app. Android salta quindi il controllo della firma di Meta sulle app e sugli aggiornamenti.

**Rimuovi da questo pannello** tenta di ripristinare l'impostazione tramite ADB di rete, ma la rimozione può proseguire se il ripristino fallisce.

1. Durante la configurazione, accedi a Meta tramite Facebook, perché nella nostra prova WhatsApp non ha funzionato. Se puoi, rifiuta il download del firmware, perché Meta non pubblica alcuna procedura per tornare alla versione precedente.
2. Apri **Impostazioni › Debug** e tocca [**ADB abilitato**](/it/hardware/panels/meta/portal-10-gen2/#enabling-adb). Se richiesto, inserisci il PIN che hai impostato per l'account Meta durante la configurazione.
3. Installa l'app del pannello da Home Assistant con il [programma di installazione USB](/it/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Come riconoscere il tuo modello

Cerca il codice **WD50JM** sull'etichetta del modello da 10 pollici (2ª gen.). I venditori spesso indicano tutte le generazioni semplicemente come «Portal». Il vecchio Portal (1ª gen.) ha uno schermo delle stesse dimensioni, ma non ha il cursore per la privacy a tre posizioni.

Per qualsiasi altro modello, confronta lo schermo con i dati della [tabella qui sopra](#models-and-support).

Dopo l'installazione, la [diagnostica](/it/manage/troubleshooting/) dell'app del pannello mostra il profilo selezionato. Il nome in codice è tra parentesi alla fine della riga `Device=`. Secondo i proprietari, entrambi i modelli di prima generazione usano il nome in codice `aloha`, quindi l'app controlla anche il nome dell'hardware.

| Dati riportati da Android                                  | Profilo                                                             |
| ---------------------------------------------------------- | ------------------------------------------------------------------- |
| Modello **Portal** e dispositivo `omni`                    | [Portal 10" (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/)    |
| `terry`                                                    | Portal Go, dalla versione 1.1                                       |
| Hardware `ohana`                                           | Portal (1ª gen.), dalla versione 1.1                                |
| Dispositivo e hardware `aloha`                             | Portal+ (1ª gen.), dalla versione 1.1                               |
| Qualsiasi altro `omni`, `aloha` o `ohana`, oppure `cipher` | Famiglia Meta Portal                                                |
| Qualsiasi altro valore, compreso `ripley`                  | [Generico](/it/install/supported-panels/#every-other-android-panel) |

Il profilo della famiglia consente di spegnere completamente lo schermo. L'app del pannello verifica autonomamente la presenza di fotocamera, microfono e sensore di luce.

Se hai un modello che non abbiamo provato, [segnalaci](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) il nome in codice e il profilo.

<a id="limits-to-expect"></a>

## Limiti da tenere presenti

- **Non serve il root.** I Portal con firmware originale ne sono privi. Durante un [aggiornamento](/it/hardware/panels/meta/portal-10-gen2/#updates) dell'app del pannello, se la richiesta di installazione di Android rimane sullo schermo, tocca **Installa**.
- **Visualizzazione remota:** dalla versione 1.1, quando la plancia integrata è visibile sul pannello, puoi visualizzarla e toccarne i comandi da Home Assistant. Le altre schermate richiedono il root o Android 11 e il Portal provato non ha né l'uno né l'altro.
- **Solo Meta può aggiornare la WebView** sul firmware originale verificato. Il Portal provato è uscito di fabbrica con Chromium **131** e a novembre 2026 Meta lo ha aggiornato alla versione **138**.
- **Chromium 138 non riceve più le correzioni di sicurezza di Chromium.** Non siamo a conoscenza di malfunzionamenti della plancia dovuti a questa versione. Le versioni della WebView sugli altri modelli restano da verificare.
- [Meta ha smesso di vendere i Portal nel 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). È probabile che altri servizi di Meta, e forse anche l'accesso all'account, smettano di funzionare. L'app del pannello non dipende da questi servizi.
- **Solo Meta controlla l'account**, da cui dipendono sia l'interruttore ADB sia la configurazione dopo un ripristino delle impostazioni di fabbrica.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 e provisioning della comunità

Panel Assistant non richiede né usa questa procedura. I tentativi possono bloccare il dispositivo o causarne il riavvio.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) è una vulnerabilità del kernel Linux che può consentire a un'app malevola di prendere il controllo del dispositivo. La sua [gravità è classificata come alta](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), con un punteggio CVSS 3.1 di **7.8**.

Una [ricerca della comunità](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) sfrutta la vulnerabilità per ottenere temporaneamente un accesso privilegiato sui Portal. Al 29 ottobre 2026, l'autore [riferisce di aver provato queste build](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Modello                           | Build del firmware |
| --------------------------------- | ------------------ |
| Portal e Portal+ (1ª gen.)        | `1041515800015050` |
| Portal 10" (2ª gen.), Portal Mini | `3051355900018050` |
| Portal+ (2ª gen.)                 | `4051355900018050` |
| Portal Go                         | `5051355900018050` |

Non abbiamo provato queste build. La procedura potrebbe non funzionare su altre build.

- **La configurazione `kiosk` consigliata dall'autore sostituisce Panel Assistant.** Installa un'altra app come schermata iniziale e proprietario del dispositivo (Device Owner), rimuove gli account Meta e disattiva alcuni servizi.
- **La procedura non corregge la vulnerabilità.** La ricerca non ha individuato un modo per aggiornare la WebView.

## Firmware

Build, download di Meta e copie di Internet Archive. I link di Meta possono scadere.

- [Portal (1ª gen.)](/it/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1ª gen.)](/it/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2ª gen.)](/it/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/it/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2ª gen.)](/it/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/it/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/it/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Venduto anche come

Facebook Portal, Portal Plus.
