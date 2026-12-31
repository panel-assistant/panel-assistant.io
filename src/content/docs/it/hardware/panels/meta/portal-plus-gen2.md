---
title: Meta Portal+ (2ª gen.)
description: Caratteristiche hardware e link per la configurazione del Meta Portal+ (2ª gen.), il Portal da 14 pollici del 2021, non testato con Panel Assistant.
vendor: Meta
model: Portal+ (2ª gen.)
soc: Non pubblicato
android: '10'
screen: 14 pollici, 2160 × 1440
support: Non testato
root: Non serve l’accesso root. Dovrebbe bastare l’interruttore ADB di Meta
webview_ships_with: 'Non accertata per questo modello'
webview_can_reach: 'Non accertata. Il firmware accetta solo la WebView di Meta, quindi solo Meta può aggiornarla a una versione superiore. Questo risulta dall’analisi del firmware e non è ancora stato verificato su un dispositivo'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2ª gen.)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Non testato con Panel Assistant.**

Segui la procedura per il [Portal da 10 pollici (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/), già testato. Dovrebbe funzionare anche su questo modello, perché entrambi usano lo stesso software Meta su Android 10.

<a id="setup-and-use"></a>

## Configurazione e uso

1. Leggi [Prima dell’acquisto](/it/hardware/panels/meta/portal-10-gen2/#before-you-buy). L’account Meta deve rimanere connesso e, per impostazione predefinita, ADB si disattiva al riavvio.
2. [Attiva ADB](/it/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Installa Panel Assistant](/it/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Facoltativo, con il profilo della famiglia Meta Portal: nella schermata **Configura**, nelle impostazioni avanzate di **Sistema**, attiva **Mantieni attivo ADB tramite USB**. Dopo un riavvio, questa opzione può riattivare il debug USB, ma non il debug di rete.
5. [Inviaci il nome in codice del dispositivo](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) riportato dal tuo Portal. Non ne abbiamo ancora visto uno proveniente da questo modello.

L’app [sceglie il profilo](/it/hardware/panels/meta/#how-to-tell-which-model-you-have) automaticamente. Se il tuo Portal+ riporta `cipher` o `omni`, usa il profilo della famiglia Meta Portal. Altrimenti usa il profilo Generico.

Le ricerche della comunità indicano `cipher` per questo modello. Prima della versione 1.1.0-rc2, Panel Assistant non disattiva il controllo delle app di Meta su `cipher`, quindi gli aggiornamenti delle app potrebbero essere rifiutati.

Come ultima risorsa, il [ripristino delle impostazioni di fabbrica](/it/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) del modello da 10 pollici dovrebbe funzionare anche su questo modello. Cancella tutto e per configurare di nuovo il dispositivo devi accedere all’account Meta.

## Hardware

|            | Portal+ (2ª gen.)                                                                     |
| ---------- | ------------------------------------------------------------------------------------- |
| Schermo    | 14 pollici, 2160×1440, orientamento orizzontale, supporto inclinabile                 |
| SoC        | Non pubblicato                                                                        |
| Fotocamera | 12 MP, campo visivo di 131°                                                           |
| Audio      | Quattro microfoni, due altoparlanti e un subwoofer                                    |
| Privacy    | Pulsante per disattivare fotocamera e microfono, copertura integrata della fotocamera |
| Rete       | Wi-Fi a doppia banda, Bluetooth 5.1                                                   |

Per un confronto, consulta le [specifiche del modello da 10 pollici](/it/hardware/panels/meta/portal-10-gen2/#specifications). Il modello con schermo girevole da 15,6 pollici è il [Portal+ (1ª gen.)](/it/hardware/panels/meta/portal-gen1/).

## Firmware

Il [catalogo dei firmware](/it/hardware/firmware/builds/meta-portal-plus-gen2/) elenca le build e i link per il download.

Le ricerche della comunità indicano che CVE-2026-43499 è stata testata sul firmware `4051355900018050` con kernel `4.9.227-perf+`. Panel Assistant non ne ha bisogno e non l’abbiamo testata. Consulta [i limiti e la fonte](/it/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fonti

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) e [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): schermo, fotocamera, controlli per la privacy e connettività radio.
- [Meta for Developers: configurazione di Portal per le app Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): versione di Android e procedura per ADB.
