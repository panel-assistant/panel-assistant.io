---
title: Smatek S6E
description: 'Dati hardware del modello Smatek S6E e delle varianti S6EPro-NZ e S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 pollici, 480 × 480
support: Non testato
sold_as_note: 'Gateway Zigbee Tuya e due relè cablati'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, alimentazione in corrente alternata, Ethernet, RS485 e due relè'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 e alimentazione via Ethernet'
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Nessuno ha confermato di aver installato Panel Assistant su questo pannello o di averlo usato per azionare i relè.

Prima dell'acquisto, [verifica se ci sono modelli simili nell'aspetto](/it/hardware/panels/tuya/t6e/). I pannelli `TPP01-Z` (RK3308) usano Linux e non possono eseguire Panel Assistant. Per i modelli S6EPro-NZ e S6PE-NZ, che usano Android 11, ignora la verifica di Android 8.1 indicata in quella pagina.

[Smatek indica per il modello S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) le seguenti caratteristiche:

- schermo da 4 pollici, Android 8.1, 2 GB di RAM e 8 GB di spazio di archiviazione
- un gateway Zigbee Tuya e due relè cablati
- due **microfoni** e un **altoparlante** da 1 W; le funzioni vocali non sono state testate

<a id="related-models"></a>

## Modelli correlati

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, alimentazione da rete, Ethernet, RS485 e due relè.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, alimentazione via Ethernet.

<a id="panel-assistant-profile"></a>

## Profilo di Panel Assistant

Panel Assistant 1.1 aggiunge il profilo `smatek-t6e-s6e` per il modello S6E. Il profilo non controlla i relè.

La versione 1.0 può [scambiare un pannello `px30_evb` per un Sonoff](/it/hardware/panels/tuya/t6e/#panel-assistant-profile). La versione 1.1 commette ancora lo stesso errore se la versione del prodotto inizia con `s6_android_`.

<a id="owner-reports"></a>

## Segnalazioni dei proprietari

- Un proprietario, che sospettava di avere una scheda S6E, [ha segnalato `px30_evb` e `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) dopo aver installato un'immagine del firmware.
- Un proprietario di un S6E [ha segnalato che le linee dei relè](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) sono `gpio114` e `gpio115`.
