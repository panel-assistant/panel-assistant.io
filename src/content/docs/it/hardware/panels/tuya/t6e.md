---
title: Tuya T6E
description: 'Dati hardware, varianti commerciali e limiti del profilo Panel Assistant per il T6E da 4 pollici con Android.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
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
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Il T6E con Android è un pannello da incasso da 4 pollici con risoluzione 480 × 480. Smatek indica un Rockchip PX30, Android 8.1, 1 GB di RAM, 8 GB di spazio di archiviazione interno, Wi-Fi a 2.4 GHz, BLE e un gateway Zigbee Tuya. Lo [Smatek S6E](/it/hardware/panels/smatek/s6e/) ha un design simile con due relè cablati. [Confronto tra i pannelli Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [scheda dello Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Attenzione ai modelli simili con Linux su RK3308 (TPP01-Z)]
Alcuni rivenditori usano le stesse inserzioni per pannelli Tuya da 4 pollici identici nell’aspetto, ma con Rockchip RK3308 (256 MB di RAM, 256 MB di NAND SPI, Linux 5.10). Sono spesso indicati come `TPP01-Z` o Smatek `P6EL` Linux. Queste unità Linux non possono eseguire app Android o Panel Assistant. Le unità compatibili sono quelle con Android 8.1 su Rockchip PX30 (`T6E`, `S6E` e Sznaner `86M`, `FX`, `F7`, con 1–2 GB di RAM e 8 GB di eMMC).
:::

## Venduto anche come

- Zemismart propone un T6E da 4 pollici per il mercato UE nelle versioni Tuya e Alexa. [Scheda dello Zemismart T6E](https://www.zemismart.com/products/t6e).
- Il manuale di una versione dell'Avatto T6E indica PX30 e Android 8.1. Avatto usa il nome T6E anche per una versione con Linux e RK3308B-S chiamata Smart Control Panel S. Verifica il sistema operativo e il processore nell'inserzione specifica che stai consultando. [Manuale del T6E con Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [scheda del T6E con Linux](https://avattoeg.com/product/smart-control-panel-s/).
- Un rivenditore propone come T6E un pannello MOES da 4 pollici con Android. [Scheda del MOES T6E presso il rivenditore](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Profilo di Panel Assistant

Nelle versioni attuali in cui la corrispondenza di un dispositivo con il profilo Sonoff NSPanel Pro si basa unicamente su identificatori Android condivisi, un nome di modello o di dispositivo che contiene `px30` o `rk3326`, oppure una versione del prodotto che inizia con `s6_android_`, può far sì che un T6E o S6E riceva il nome e le impostazioni Sonoff. Il profilo Sonoff presuppone la presenza della directory del gateway Zigbee Sonoff e che la barra di navigazione nativa sia nascosta. Riconosce il pacchetto del launcher eWeLink e non prevede una mappatura dei relè S6E. In Panel Assistant 1.1, i profili sperimentali dedicati `smatek-t6e-s6e` (Smatek T6E/S6E) e `sznaner-px30` (Sznaner 86M da 4 pollici, FX da 6,8 e F7 da 7) coprono questi pannelli e distinguono le schede `px30_evb` a runtime. Devono ancora essere verificati su hardware reale. [Segnalazione su un'immagine installata su una possibile scheda S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [discussione con un proprietario di un T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

L’analisi del firmware delle due famiglie indica Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`), solo `com.android.webview` (fino a Chromium 138) e la presenza di `ISRG Root X1` senza `ISRG Root X2`. Le plance Home Assistant attuali su API 27 richiedono una versione più recente di `com.android.webview` (fino a Chromium 138) o il motore di rendering integrato e, per HTTPS, una catena del certificato ancorata a X1. Il firmware e le segnalazioni dei proprietari di S6E descrivono una radio Zigbee su `/dev/ttyS5`, che richiede l’arresto di `/oem/ember-host/bin/*` e `ty_launcher`, un sensore climatico opzionale CHT8305 su `twi.1` e uscite opzionali dei relè su `gpio114` e `gpio115`. Le immagini Sznaner `86M`/`FX`/`F7` espongono `/proc/vendor/relay_{first..forth}` e Zigbee su `/dev/ttyS3`. L’installazione di Panel Assistant e il controllo dei relè e della radio su queste varianti restano da verificare su hardware reale. [Segnalazione sulla porta seriale Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [segnalazione sulla directory del gateway](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [segnalazione sui relè dell'S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [confronto del firmware del T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
