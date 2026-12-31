---
title: Meta Portal Go
description: Cosa aspettarsi usando Panel Assistant sul Meta Portal Go, il Portal da 10,1 pollici del 2021 alimentato a batteria. Non ancora testato.
vendor: Meta
model: Portal Go
soc: Non pubblicato
android: '10'
screen: 10,1 pollici, 1280 × 800
support: Non testato
root: Non serve l’accesso root. Dovrebbe bastare l’opzione di Meta per attivare ADB
webview_ships_with: 'Non accertata per questo modello'
webview_can_reach: 'Non accertata. Il firmware accetta solo la WebView di Meta, quindi solo Meta può aggiornarla a una versione superiore. Questo risulta dall’analisi del firmware e non è ancora stato verificato su un dispositivo'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Non testato:** nessun Portal Go ha ancora eseguito Panel Assistant. I link qui sotto rimandano alle istruzioni per il [Portal da 10 pollici (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/), il modello che abbiamo testato. La maggior parte delle istruzioni dovrebbe valere anche per questo modello, perché entrambi usano lo stesso software di Meta su Android 10.

Sul Portal Go potrebbero esserci due differenze:

- **Prima della versione 1.1.0-rc2, gli aggiornamenti delle app potrebbero essere rifiutati.** Le versioni precedenti non disattivano il controllo delle app di Meta, il salvaschermo o la barra per lo scorrimento verso l’alto sui dispositivi con nome in codice `terry`. Le ricerche della comunità indicano questo nome in codice per il modello.
- **Il ripristino delle impostazioni di fabbrica potrebbe non funzionare.** La procedura inizia scollegando l’alimentazione e questo modello ha una batteria. Il ripristino cancella tutto e per configurare di nuovo il dispositivo occorre accedere all’account Meta.

<a id="setup"></a>

## Configurazione

1. Leggi [Prima dell’acquisto](/it/hardware/panels/meta/portal-10-gen2/#before-you-buy). Devi mantenere attivo l’accesso all’account Meta, altrimenti potresti non riuscire a riattivare ADB.
2. [Attiva ADB](/it/hardware/panels/meta/portal-10-gen2/#enabling-adb) per consentire al computer di installare l’app tramite un cavo dati USB-C. La porta USB-C si trova dietro una protezione in gomma.
3. [Installa Panel Assistant](/it/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Facoltativo: attiva **Mantieni attivo ADB tramite USB** nelle impostazioni avanzate di **Sistema** nella pagina **Configura** del pannello. Dopo un riavvio, questa opzione può riattivare il debug USB, ma non il debug di rete.

Vedi anche [cosa funziona](/it/hardware/panels/meta/portal-10-gen2/#what-works), [limitazioni attuali](/it/hardware/panels/meta/portal-10-gen2/#current-limitations), [aggiornamenti](/it/hardware/panels/meta/portal-10-gen2/#updates), [privacy](/it/hardware/panels/meta/portal-10-gen2/#privacy) e [ripristino delle impostazioni di fabbrica](/it/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Fotocamera, voce e batteria

Nessuna di queste funzioni è stata verificata su un Portal Go.

- **Fotocamera e assistente vocale:** entrambi sono disattivati per impostazione predefinita. Puoi attivarli in **Configura** se Android segnala la presenza di una fotocamera e di un microfono.
- **Batteria:** In Home Assistant dovrebbero essere disponibili i sensori per il livello di carica, lo stato, la temperatura e lo stato di salute della batteria e il sensore binario **Alimentazione esterna collegata**. Servono Panel Assistant 1.1 e un pannello che riporti `terry` come nome in codice.

Se hai un Portal Go, [inviaci](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) il [nome in codice che riporta](/it/hardware/panels/meta/#how-to-tell-which-model-you-have).

## Hardware

|               | Portal Go                                       |
| ------------- | ----------------------------------------------- |
| Schermo       | 10,1 pollici, 1280×800                          |
| SoC           | Non pubblicato                                  |
| Fotocamera    | 12 MP, ultra grandangolare                      |
| Audio         | Quattro microfoni, due altoparlanti e un woofer |
| Alimentazione | Batteria da 44 Wh, base di ricarica             |
| Android       | 10                                              |
| Uscita        | 2021                                            |

## Firmware

[Build e download per Portal Go](/it/hardware/firmware/builds/meta-portal-go/).

Secondo le ricerche della comunità, `terry` con firmware `5051355900018050` e kernel `4.9.227-perf+` è tra i dispositivi su cui è stata testata la vulnerabilità CVE-2026-43499. Panel Assistant non ha bisogno di questa vulnerabilità, non la sfrutta e non l’ha testata. Vedi [la nota sulla sicurezza](/it/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fonti

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) e [specifiche tecniche di Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): schermo, fotocamera, audio e batteria.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): versione di Android, ADB e porta USB-C.
