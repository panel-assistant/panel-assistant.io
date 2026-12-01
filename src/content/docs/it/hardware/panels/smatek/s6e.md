---
title: Smatek S6E
description: 'Dati hardware del modello Smatek S6E e delle varianti S6EPro-NZ e S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: 'Gateway Zigbee Tuya e due relè cablati'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, alimentazione in corrente alternata, Ethernet, RS485 e due relè'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 e alimentazione via Ethernet'
evidence: [documented]
sourceCommit: 1eade83613e2dddb8cd4b94f16689f0b8a18b9be
---

Smatek presenta il modello S6E come un pannello da 4 pollici con Android 8.1, 2 GB di RAM, 8 GB di spazio di archiviazione interno, un gateway Zigbee Tuya e due relè cablati. [Scheda dello Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

## Modelli correlati

Il modello S6EPro-NZ è un pannello con PX30, Android 11, alimentazione da rete, Ethernet, RS485 e due relè. [Scheda dello Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek propone il modello S6PE-NZ con Android 11 per installazioni alimentate via Ethernet. [Scheda dello Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

## Segnalazioni dei proprietari

Un proprietario sospettava che il suo pannello usasse una scheda S6E e ha segnalato gli identificatori Android `px30_evb` e `s6_android_1.0.2` dopo aver installato un'immagine del firmware. Un altro proprietario di un S6E indica che le due linee dei relè sono `gpio114` e `gpio115`. Il controllo dei relè e l'installazione con Panel Assistant restano da verificare. La [pagina della famiglia T6E](/it/hardware/panels/tuya/t6e/#profilo-di-panel-assistant) spiega come questi identificatori Android possano far selezionare il profilo Sonoff. [Segnalazione sull'immagine installata](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [segnalazione sui relè](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
