---
title: Tuya T6E
description: 'Dati hardware, varianti commerciali e limiti del profilo Panel Assistant per il T6E da 4 pollici con Android.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 pollici, 480 × 480
support: Non testato
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1 con Zigbee Tuya'
  - brand: Zemismart
    name: T6E
    note: 'Pannello da 4 pollici per il mercato UE'
  - brand: Avatto
    name: T6E
    note: 'Versione Android con PX30'
  - brand: MOES
    name: T6E
    note: 'Versione da 4 pollici con Android'
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Prima dell’acquisto, verifica che l’inserzione indichi **Rockchip PX30** e **Android 8.1**. Il funzionamento di Panel Assistant non è ancora stato verificato su nessun T6E.

Alcuni pannelli Tuya da 4 pollici sono identici nell’aspetto, ma usano Linux e non possono eseguire Panel Assistant. I rivenditori vendono entrambe le versioni nelle stesse inserzioni. I modelli con Linux sono spesso indicati come `TPP01-Z` o Smatek `P6EL` e hanno un Rockchip RK3308 e 256 MB di RAM.

## Hardware

Smatek indica i seguenti componenti. Quelli di altre marche possono variare.

- Schermo da incasso da 4 pollici, 480 × 480
- 1 GB di RAM e 8 GB di spazio di archiviazione
- Wi-Fi a 2,4 GHz, Bluetooth Low Energy (BLE) e un gateway Zigbee Tuya
- Due **microfoni** e un **altoparlante** da 1 W. Le funzioni vocali non sono state testate

Fonti: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Venduto anche come

- [Zemismart](https://www.zemismart.com/products/t6e): pannello da 4 pollici per il mercato UE, in versione Tuya o Alexa.
- Avatto: una versione del T6E ha [PX30 e Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Un altro T6E, lo [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), usa Linux su un RK3308B-S.
- MOES: T6E da 4 pollici con Android, secondo [l’inserzione di un rivenditore](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profilo di Panel Assistant

Usa Panel Assistant 1.1 o una versione successiva. Riconosce questi pannelli e applica uno dei due profili sperimentali, ancora da verificare su pannelli reali:

- `smatek-t6e-s6e`: Smatek T6E e il modello simile [S6E](/it/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M da 4 pollici, FX da 6,8 pollici e F7 da 7 pollici

I profili non controllano i relè né la radio Zigbee.

**Profilo errato:** le versioni precedenti alla 1.1 possono assegnare a un T6E o S6E il nome e le impostazioni del Sonoff NSPanel Pro. La versione 1.1 lo fa ancora se la versione del prodotto inizia con `s6_android_` o se è installato il software eWeLink. Segnalazioni: [pannello con firmware sostituito, forse un S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [proprietario di un T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** le plance attuali di Home Assistant richiedono una versione di `com.android.webview` più recente di quella preinstallata sul pannello. La versione più recente supportata è Chromium 138. La possibilità di [aggiornare WebView](/it/hardware/guides/update-the-webview/) su questo pannello non è ancora confermata.

**HTTPS:** la catena di un certificato Let's Encrypt deve terminare con `ISRG Root X1`, perché nel firmware manca `ISRG Root X2`. [Risolvere un errore del certificato](/it/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Collegamenti segnalati

| Componente        | S6E                               | Sznaner 86M, FX e F7                |
| ----------------- | --------------------------------- | ----------------------------------- |
| Radio Zigbee      | `/dev/ttyS5`                      | `/dev/ttyS3`                        |
| Relè              | `gpio114` e `gpio115` (opzionali) | `/proc/vendor/relay_{first..forth}` |
| Sensore climatico | CHT8305 su `twi.1` (opzionale)    | Non documentato                     |

Sull’S6E, è necessario arrestare `/oem/ember-host/bin/*` e `ty_launcher` prima che altri software possano usare la radio Zigbee.

Dall’analisi del firmware e dalle segnalazioni dei proprietari: [porta seriale Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [directory del gateway](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [relè dell’S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [confronto del firmware del T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
