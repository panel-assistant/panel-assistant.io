---
title: Aqara Panel Hub S1 Plus
description: Dati hardware ricavati dall’analisi del firmware e limiti del sistema originale e di ADB per Aqara Panel Hub S1 Plus. Il firmware di fabbrica è bloccato e non supportato; serve Android predisposto dal proprietario.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Ricerca
root: Nessuno sul firmware di fabbrica; bootloader bloccato e build di produzione user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Richiede una WebView armeabi-v7a moderna a 32 bit su Android predisposto dal proprietario'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
---

:::note
**Solo analisi del firmware: il progetto non ha testato alcuna unità reale e non viene fornito alcun profilo integrato per questo pannello.** Il firmware Aqara di fabbrica non è supportato. I dati hardware in questa pagina sono registrati solo come riferimento, anche per i proprietari che mantengono già un proprio ambiente Android predisposto al di fuori dell’ambito di installazione di Panel Assistant.
:::

## Limiti del firmware di fabbrica

L’analisi della build originale `4.5.80_0016.0017` conferma che Aqara Panel Hub S1 Plus viene fornito con bootloader bloccato e build di produzione Android 10 `user` bloccata (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), senza Opzioni sviluppatore né interruttore ADB accessibili all’utente in `LumiSettings`. Poiché il firmware di fabbrica non espone alcuna procedura di installazione ADB senza root, il pannello non è supportato con tale firmware. Panel Assistant non sviluppa il supporto per il sistema originale e non fornisce istruzioni per sbloccare il bootloader, eseguire il flashing o ottenere accesso con privilegi elevati.

## Modelli e identità della scheda

- **Nomi commerciali e ID modello:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globale EU/US/AU/KR, `lumi.switch.acn034` per la Cina, codici prodotto del produttore `JYMKP01LM` con Wi-Fi e `JYMKP02LM` con Ethernet USB `eth0`).
- **Identità della scheda e del produttore:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`) insieme alle proprietà di `/vendor/etc/build.prop` `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` e `ro.sys.manufacturer=Aqara`.
- **Firmware esaminato:** `4.5.80_0016.0017`.

## Riferimento hardware per dispositivi predisposti dal proprietario

Le interfacce seguenti provengono dall’analisi statica del firmware `4.5.80_0016.0017` e non sono state verificate su un dispositivo reale.

- **SoC, ABI, WebView e TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **solo spazio utente `armeabi-v7a` a 32 bit** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`, `abilist64` è vuoto). Gli APK e le build di System WebView (`product/app/webview`) installati su un’unità predisposta dal proprietario richiedono binari `armeabi-v7a`. Gli APK a 64 bit (`arm64-v8a`) non possono essere eseguiti. La WebView di serie è Chromium `74.0.3729.186` (`armeabi-v7a`), troppo vecchia per le plance Home Assistant attuali. Serve una WebView `armeabi-v7a` più recente o il motore di rendering integrato. In `/system/etc/security/cacerts/` (138 CA radice) è presente `ISRG Root X1` (`6187b673.0`) di Let’s Encrypt, mentre manca `ISRG Root X2` (`8794b4e3.0`). Le catene HTTPS di Let’s Encrypt devono quindi risalire a `ISRG Root X1` direttamente o tramite firma incrociata X1.
- **Relè della base a parete e misura della potenza:** Li gestisce il microcontrollore della base rimovibile (Huada HC32 / `UniverBase`) tramite UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`), senza GPIO diretti o nodi sysfs `/sys/class/strelay`. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` accede ai canali dei relè `4.1.85`–`4.3.85` (CH1–CH3), alla potenza attiva del carico `0.12.85` (W), all’energia cumulata `0.13.85`, allo stato di protezione `8.0.2014` (`0` normale, `1` surriscaldamento a `85 °C`, `2` sovraccarico a `2200 W`) e alla versione del firmware del microcontrollore `8.0.2022`. Prima di accedere direttamente a `/dev/ttyS3`, arresta i demoni del produttore `ha_*` (`sys.svc.gateway=100`) per evitare conflitti sulla porta con `ha_master`.
- **Radio Zigbee / Thread:** RCP Silicon Labs EFR32MG Zigbee/Thread Multi-PAN su SPI `/dev/spidev2.0` (`4 MHz` durante l’uso, `2 MHz` durante l’aggiornamento OTA, IRQ `PH19` / `gpio243`, risveglio `PB8` / `gpio40`, reset `PB7` / `gpio39`). Il firmware originale lo abbina a `cpcd` e a `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Arresta i demoni `zigbee_*` del produttore (`sys.zigbee.ota=21`) prima di assumere il controllo diretto del bus SPI.
- **Sensori di prossimità e luce ambientale:** Il sensore di prossimità a tempo di volo (ToF) VisionICs `VI5300` (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) è esposto da `SensorManager` (`TYPE_PROXIMITY`) con polarità **binaria invertita** (`1.0` = vicino, `0.0` = lontano). `/dev/vi5300` dà accesso alla distanza grezza e alla soglia in millimetri (l’`ioctl` `0x8010700c` legge la struttura di 16 byte e `0x4004700f` imposta la soglia). Per la luce ambientale viene usato il sensore `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). Dopo il riavvio `VI5300` rimane inattivo finché non viene eseguito `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Software del produttore e inizializzazione all’avvio:** Sulle unità predisposte dal proprietario su cui sostituisci l’interfaccia Aqara, all’avvio `com.lumi.systemmanager` (`SystemManager.apk`) esegue `setprop sys.gateway.config 3` per avviare le misure di distanza di `VI5300`. Non disabilitare `com.lumi.systemmanager` senza salvaguardare questo passaggio all’avvio, altrimenti `TYPE_PROXIMITY` rimane permanentemente inattivo. Mantieni `com.lumi.settings` (`LumiSettings.apk`), dato che `Settings.apk` di AOSP è assente. L’analisi del firmware indica i seguenti pacchetti del produttore come candidati alla disattivazione quando sostituisci l’interfaccia Aqara. La disattivazione, compresa quella dell’app OTA `com.lumi.ota`, non è stata verificata su un’unità reale: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` e `com.android.gallery3d`.
- **Microfoni e audio:** Array di microfoni digitali a 4 canali (`SUNXI-DMIC`) tramite `AudioRecord` di Android (scheda mixer ALSA `1`, controlli `0..3` tramite `tinymix`) più altoparlante (`SUNXI-CODEC`, abilitazione dell’amplificatore `PF2`).
- **Display, tocco, RTC e temperatura:** MIPI DSI `gc9702_lcd` a quattro corsie (`720x1440` in verticale, `1440x720` in orizzontale, `ro.sf.lcd_density=240`). La retroilluminazione usa `Settings.System.screen_brightness` (`0`–`255`) o `/sys/class/leds/lcd-backlight/brightness` (riservato a `system:system`, `pwm3` hardware a `50 kHz`). Controller touch capacitivo Goodix (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), RTC hardware `sd2059` (`twi1` `0x32`) e temperatura del SoC in `/sys/class/thermal/thermal_zone0/temp` (milligradi Celsius).
- **Non disponibili:** Opzioni sviluppatore e interruttore ADB sul sistema originale, esecuzione a 64 bit (`arm64-v8a`), `ISRG Root X2` (`8794b4e3.0`) di Let’s Encrypt nell’archivio CA originale (che include `ISRG Root X1`), fotocamera fisica (gli stub HAL in `/vendor/etc/init` sono inattivi), accelerometro, giroscopio, magnetometro, sensori di temperatura e umidità, nodi sysfs GPIO diretti per i relè e `/dev/ttyS2`, `/dev/ttyS4` e `/dev/ttyS5` (disabilitati nel DTS).
