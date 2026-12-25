---
title: Meta Portal (1ª gen.) e Portal+ (1ª gen.)
description: I Facebook Portal e Portal+ del 2018 con Android 9, le differenze tra i due modelli e come provare Panel Assistant.
vendor: Meta
model: Portal (1ª gen.), Portal+ (1ª gen.)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: '10,1 pollici, 1280 × 800; Portal+ 15,6 pollici, 1920 × 1080'
support: Non testato
root: Nessun root documentato; Meta documenta un interruttore ADB e l’installazione non è stata testata
webview_ships_with: 'Dato non accertato per questo modello'
webview_can_reach: 'Solo il WebView del produttore: il firmware accetta esclusivamente il WebView di Meta. Questa limitazione emerge dall’analisi del firmware e non è ancora stata verificata su un esemplare. Non è stata accertata la versione più recente offerta da Meta per questo modello'
released: '2018'
sold_as_note: 'Schermo orizzontale da 10,1 pollici, 1280×800, e due altoparlanti a gamma intera'
covers:
  - name: 'Portal+ (1st gen)'
    note: 'Schermo da 15,6 pollici, 1920×1080, orientabile in orizzontale o verticale, due tweeter e un woofer da 4 pollici'
evidence: [documented]
sidebar:
  label: Portal (1ª gen.)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Non testato.** Nessuno ha ancora eseguito Panel Assistant su un Portal o Portal+ di prima generazione (2018). L’installazione e i controlli hardware sono ancora da testare.

<a id="if-you-want-to-try-one"></a>

## Se vuoi provare uno dei due modelli

1. Prima dell’acquisto, controlla [l’anno di uscita e lo schermo](/it/hardware/panels/meta/#models-and-support). Il modello da 10 pollici (2ª gen.) ha uno schermo delle stesse dimensioni, ma riporta la sigla **WD50JM** sull’etichetta e ha un cursore per la privacy a tre posizioni.
2. Leggi [Prima dell’acquisto](/it/hardware/panels/meta/portal-10-gen2/#before-you-buy) per informazioni sull’account Meta e su ADB dopo un riavvio, poi consulta la procedura di [ripristino delle impostazioni di fabbrica](/it/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Queste indicazioni riguardano il modello da 10 pollici (2ª gen.), che ha un hardware diverso, quindi verifica ogni punto sul tuo dispositivo.
3. Per consentire al computer di installare l’app, attiva **Impostazioni › Debug › ADB abilitato**, un’opzione documentata da Meta per entrambi i modelli. Segui la [procedura per attivare ADB](/it/hardware/panels/meta/portal-10-gen2/#enabling-adb), verificata su un esemplare di seconda generazione.
4. Prova l’[installazione tramite USB](/it/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), non ancora testata su questi modelli.
5. [Invia una segnalazione sull’hardware](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) con il nome in codice del dispositivo e la versione di Android riportati dalla diagnostica dell’app del pannello.

<a id="how-the-two-differ"></a>

## Differenze tra i due modelli

|                       | Portal (1ª gen.)                                                    | Portal+ (1ª gen.)                                               |
| --------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------- |
| Schermo               | 10,1 pollici, 1280×800, orizzontale                                 | 15,6 pollici, 1920×1080, orientabile in orizzontale o verticale |
| Altoparlanti          | Due altoparlanti a gamma intera, 10 W                               | Due tweeter e un woofer da 4 pollici                            |
| Fotocamera            | 12 MP, campo visivo di 140°                                         | Uguale                                                          |
| Microfoni             | Quattro                                                             | Uguale                                                          |
| Privacy               | Pulsante che scollega fotocamera e microfoni; copriobiettivo a clip | Uguale                                                          |
| Connettività wireless | Wi-Fi e Bluetooth                                                   | Uguale                                                          |
| Processore            | Qualcomm Snapdragon 835 (MSM8998)                                   | Uguale                                                          |

Il Portal+ ha una base fissa, quindi è adatto a una scrivania o a uno scaffale, non al montaggio a parete.

<a id="what-to-expect"></a>

## Cosa aspettarsi

- **Android.** Entrambi i modelli usano Android 9, una versione superiore alla 8.0 richiesta come minimo da Panel Assistant.
- **Sensori.** I proprietari segnalano un sensore di luce ambientale ma nessun sensore di movimento, quindi non aspettarti che il pannello si riattivi al rilevamento di un movimento.
- **Profili.** Panel Assistant 1.1 ha un profilo per ciascun modello, ancora da verificare su un esemplare. I proprietari segnalano che entrambi i modelli si identificano come `aloha`, quindi l’app del pannello controlla anche il nome dell’hardware:

| Dati riportati da Android                            | Profilo              |
| ---------------------------------------------------- | -------------------- |
| Hardware `ohana`                                     | Portal (1ª gen.)     |
| Dispositivo e hardware `aloha`                       | Portal+ (1ª gen.)    |
| Nessuno dei due casi, su un Portal di 1ª generazione | Famiglia Meta Portal |

## Firmware

Build e download per ciascun modello:

- [Portal (1ª gen.)](/it/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1ª gen.)](/it/hardware/firmware/builds/meta-portal-plus-gen1/)

Le ricerche della comunità segnalano un exploit, CVE-2026-43499, testato su entrambi i modelli con il firmware `1041515800015050`. Panel Assistant non ne ha bisogno, non lo usa e non lo ha testato. Consulta [le build, i rischi e la fonte](/it/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fonti

- [TechCrunch, ottobre 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [Recensione di GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: configurazione di Portal per le app Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
