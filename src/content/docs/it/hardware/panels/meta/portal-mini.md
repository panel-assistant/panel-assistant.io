---
title: Meta Portal Mini
description: Caratteristiche hardware del Meta Portal Mini, un Portal da 8 pollici di 2ª generazione con la stessa piattaforma Qualcomm QCS605 del Portal da 10 pollici (2ª gen.) misurato, e cosa aspettarsi usando Panel Assistant su questo dispositivo.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 pollici, 1280 × 800
support: Non testato
root: Non serve l’accesso root, l’interruttore ADB di Meta dovrebbe bastare
webview_ships_with: 'Non accertata per questo modello'
webview_can_reach: 'Non accertata. La limitazione di fabbrica alla sola WebView di Meta è stata verificata sul Portal da 10 pollici (2ª gen.), ma non su questo modello'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**Non testato.** Panel Assistant non è ancora stato eseguito su alcun Portal Mini. Un proprietario riferisce che il dispositivo si identifica come `omni`, la stessa piattaforma Android del [Portal da 10 pollici (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/), e riceve quindi il profilo della famiglia Meta Portal.
:::

Il Portal Mini è il Portal di 2ª generazione più piccolo, con uno schermo da 8 pollici. Un’analisi pubblicata dopo lo smontaggio indica lo stesso processore Qualcomm **QCS605** rilevato nel modello da 10 pollici (2ª gen.) e la stessa quantità di memoria. A parte lo schermo, dovrebbe quindi comportarsi come quel modello.

|               | Portal Mini                                                       | Portal da 10 pollici (2ª gen.), misurato |
| ------------- | ----------------------------------------------------------------- | ---------------------------------------- |
| Schermo       | 8 pollici, 1280×800                                               | 10,1 pollici, 1280×800                   |
| SoC           | Qualcomm QCS605 (smontaggio di TechInsights)                      | Qualcomm QCS605                          |
| RAM           | 3 GB LPDDR4X                                                      | Circa 3 GB                               |
| Archiviazione | 8 GB                                                              | 6,7 GB per app e dati                    |
| Android       | 10                                                                | 10                                       |
| Connettività  | Wi-Fi 5, Bluetooth 5.0, USB-C dietro la griglia dell’altoparlante | Wi-Fi, Bluetooth LE, USB-C               |
| Uscita        | 2019                                                              | 2019                                     |

## Configurazione e utilizzo

Tutto quanto riportato di seguito è stato rilevato sul [Portal da 10 pollici (2ª gen.)](/it/hardware/panels/meta/portal-10-gen2/) e dovrebbe valere anche qui, perché questo modello usa lo stesso software Meta sulla stessa piattaforma Android 10. Non è stato verificato su questo modello. Consulta le singole sezioni di quella pagina:

- [Prima dell’acquisto](/it/hardware/panels/meta/portal-10-gen2/#prima-dellacquisto): l’account Meta deve restare connesso e ADB non resta attivo dopo un riavvio.
- [Attivare ADB](/it/hardware/panels/meta/portal-10-gen2/#attivare-adb) e [installare Panel Assistant](/it/hardware/panels/meta/portal-10-gen2/#installare-panel-assistant).
- [Cosa funziona](/it/hardware/panels/meta/portal-10-gen2/#cosa-funziona) e [limitazioni attuali](/it/hardware/panels/meta/portal-10-gen2/#limitazioni-attuali).
- [Aggiornamenti](/it/hardware/panels/meta/portal-10-gen2/#aggiornamenti), [privacy](/it/hardware/panels/meta/portal-10-gen2/#privacy) e [ripristino delle impostazioni di fabbrica](/it/hardware/panels/meta/portal-10-gen2/#recupero-ripristino-di-fabbrica).

Al primo avvio l’app del pannello sceglie il profilo in base alle informazioni che il Portal comunica su di sé. Consulta [come l’app del pannello riconosce un Portal](/it/hardware/panels/meta/#how-to-tell-which-model-you-have). Il nome in codice del dispositivo comunicato da questo modello è l’informazione più utile che un proprietario può [inviare](https://github.com/panel-assistant/android/issues).

## Firmware

<div lang="en">

Community research reports Portal Mini on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

</div>

Consulta il [catalogo firmware del Portal Mini](/it/hardware/firmware/builds/meta-portal-mini-8/) per le build indicizzate, gli URL di download originali di Meta e le copie su Internet Archive.

## Fonti

- [TechInsights, smontaggio del Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): il processore QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): schermo, memoria, archiviazione, versione di Android, connettività e anno di uscita.
