---
title: Meta Portal (1ª gen.) e Portal+ (1ª gen.)
description: Dati hardware dei Facebook Portal e Portal+ del 2018, i Portal di prima generazione sulla piattaforma Meta con Android 9, differenze tra i due modelli e informazioni disponibili sull'uso di Panel Assistant.
vendor: Meta
model: Portal (1ª gen.), Portal+ (1ª gen.)
soc: Non pubblicato
android: '9'
screen: '10,1 pollici, 1280 × 800; Portal+ 15,6 pollici, 1920 × 1080'
support: Non testato
root: Nessun root documentato; Meta documenta un interruttore ADB e l’installazione non è stata testata
webview_ships_with: 'Dato non accertato per questo modello'
webview_can_reach: 'Dato non accertato. La limitazione del firmware originale ai soli WebView di Meta è stata verificata sul Portal da 10 pollici (2ª gen.)'
released: '2018'
sold_as_note: 'Schermo orizzontale da 10,1 pollici, 1280×800, e due altoparlanti a gamma intera'
covers:
  - name: 'Portal+ (1ª gen.)'
    note: 'Schermo da 15,6 pollici, 1920×1080, orientabile in orizzontale o verticale, due tweeter e un woofer da 4 pollici'
evidence: [documented]
sidebar:
  label: Portal (1ª gen.)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Non testato.** Nessun Portal di prima generazione è stato provato con Panel Assistant. Secondo le segnalazioni dei proprietari, entrambi i modelli si identificano come `aloha`, la piattaforma Meta con Android 9. In Panel Assistant 1.1 ogni modello ha il suo profilo, ancora da verificare su un esemplare. L’app del pannello sceglie il profilo Portal (1ª gen.) se Android riporta `ohana` come identificativo hardware e il profilo Portal+ (1ª gen.) se riporta `aloha` come identificativo sia del dispositivo sia dell’hardware. Un Portal di prima generazione che non corrisponde a nessuno dei due profili riceve il profilo della famiglia Meta Portal. L’installazione e i controlli hardware richiedono ancora prove su questi modelli. Il [Portal da 10 pollici (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/) usa una piattaforma diversa.
:::

Facebook ha annunciato Portal e Portal+ insieme nell’ottobre 2018 come suoi primi smart display per le videochiamate. Sono stati messi in vendita negli Stati Uniti a novembre a 199 e 349 dollari. Condividono fotocamera, microfoni, comandi per la privacy e software Meta basato su Android. Le differenze riguardano schermo e audio. I venditori spesso indicano tutte le generazioni semplicemente come «Portal», quindi controlla l’anno di uscita e lo schermo prima dell’acquisto.

<a id="how-the-two-differ"></a>

## Differenze tra i due modelli

|                       | Portal (1ª gen.)                                                     | Portal+ (1ª gen.)                                                       |
| --------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Schermo               | 10,1 pollici, 1280×800, orizzontale                                  | 15,6 pollici, 1920×1080 (1080p), orientabile in orizzontale o verticale |
| Altoparlanti          | Due altoparlanti a gamma intera, 10 W                                | Due tweeter e un woofer da 4 pollici                                    |
| Fotocamera            | 12 MP, campo visivo di 140°, inquadratura e zoom automatici          | Uguale                                                                  |
| Microfoni             | Quattro                                                              | Uguale                                                                  |
| Privacy               | Pulsante che scollega fotocamera e microfoni e copriobiettivo a clip | Uguale                                                                  |
| Connettività wireless | Wi-Fi e Bluetooth                                                    | Uguale                                                                  |
| Android               | 9                                                                    | 9                                                                       |
| Processore            | Non pubblicato                                                       | Non pubblicato                                                          |
| Prezzo al lancio      | $199                                                                 | $349                                                                    |

<a id="what-this-means-for-a-panel"></a>

## Implicazioni per l'uso come pannello

- **ADB.** La documentazione per sviluppatori di Meta elenca i modelli di prima generazione insieme a quelli successivi per l’interruttore **<span lang="en">Settings › Debug › ADB Enabled</span>**. L’interruttore è documentato per questi modelli, mentre l’installazione dell’app del pannello rimane non testata. I passaggi misurati su un’unità di seconda generazione sono in [Attivare ADB](/it/hardware/panels/meta/portal-10-gen2/#attivare-adb).
- **Android 9** supera il requisito minimo di Panel Assistant, Android 8.0.
- **Sensori.** I proprietari segnalano un sensore di luce ambientale e l'assenza di un sensore di movimento. Il risveglio al rilevamento del movimento, offerto dal software Meta sulla seconda generazione, è quindi improbabile.
- **Supporto di Portal+.** Lo schermo ruota su una base fissa, pensata per appoggiare il dispositivo su una scrivania o uno scaffale anziché fissarlo alla parete.
- **Account Meta, ADB dopo un riavvio e ripristino delle impostazioni di fabbrica.** Le osservazioni in [Prima dell’acquisto](/it/hardware/panels/meta/portal-10-gen2/#prima-dellacquisto) provengono dal modello da 10 pollici (2ª gen.). Verifica separatamente questi comportamenti su un’unità di prima generazione.

Se ne possiedi uno, i dati più utili da [segnalare](https://github.com/panel-assistant/android/issues) sono il nome in codice del dispositivo e la versione di Android riportati dalla diagnostica dell'app del pannello.

<a id="firmware"></a>

## Firmware dei due modelli

Secondo la ricerca della comunità, entrambi i modelli di prima generazione con piattaforma `aloha`, firmware `1041515800015050` e kernel `4.4.153+` sono stati oggetto di test per CVE-2026-43499. Per possibili benefici, limiti e fonte, consulta la [nota sulla sicurezza e il provisioning della famiglia](/it/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant non ha verificato in modo indipendente questo exploit.

Ogni modello ha un catalogo del firmware con le build indicizzate, gli URL di download originali di Meta e le copie su Internet Archive.

- [Firmware di Portal (1ª gen.)](/it/hardware/firmware/builds/meta-portal-10-gen1/).
- [Firmware di Portal+ (1ª gen.)](/it/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Fonti

- [TechCrunch, ottobre 2018](https://techcrunch.com/2018/10/08/facebook-portal/). Lancio, prezzi, fotocamera, microfoni, schermo orientabile e woofer di Portal+, pulsante e copriobiettivo per la privacy e piattaforma Android.
- [Recensione di GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html). Dimensioni e risoluzioni degli schermi, fotocamera, altoparlanti e Bluetooth.
- [Meta for Developers, configurazione di Portal per le app Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/). Procedura per ADB e versione di Android dei singoli modelli.
