---
title: Aqara Panel Hub S1 Plus
description: Dati hardware ricavati dall’analisi del firmware e limiti del sistema originale e di ADB per Aqara Panel Hub S1 Plus. Il firmware di fabbrica è bloccato e non supportato; serve Android predisposto dal proprietario.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Ricerca
root: Nessuno sul firmware di fabbrica; bootloader bloccato e build di produzione user
webview_ships_with: 'AOSP System WebView sulla partizione product (firmware 4.5.80_0016.0017)'
webview_can_reach: 'Non accertato; richiede WebView armeabi-v7a a 32 bit su Android predisposto dal proprietario'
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

- **Nomi commerciali e ID modello:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globale EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Identità della scheda:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Firmware esaminato:** `4.5.80_0016.0017`.

## Riferimento hardware per dispositivi predisposti dal proprietario

Le interfacce seguenti provengono dall’analisi statica del firmware `4.5.80_0016.0017` e non sono state verificate su un dispositivo reale.

- **SoC e ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **solo spazio utente `armeabi-v7a` a 32 bit** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` è vuoto). Qualsiasi APK o System WebView (`product/app/webview`) installato su un’unità predisposta dal proprietario richiede binari `armeabi-v7a`; gli APK a 64 bit (`arm64-v8a`) non possono essere eseguiti.
- **Relè della base a parete (`switch_ch`):** Gestiti dal microcontrollore della base rimovibile (`lichun`) tramite UART `/dev/ttyS5` (`system:system`), che controlla i canali fisici dei relè e la misurazione della potenza tramite seriale anziché GPIO diretti o nodi sysfs `/sys/class/strelay`.
- **Radio Zigbee / Thread:** NCP Silicon Labs EFR32 su UART `/dev/ttyS3` (`0777`, `system:system`), abbinato nel firmware originale a `cpcd` e `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); l’accesso seriale diretto contende la risorsa con questi demoni mentre sono in esecuzione.
- **Microfoni e audio:** Array di microfoni digitali a 4 canali (`SUNXI-DMIC`) tramite `AudioRecord` di Android (scheda mixer ALSA `1`, controlli `0..3` tramite `tinymix`) più altoparlante (`SUNXI-CODEC`).
- **Prossimità / radar mmWave:** Esposti tramite `SensorManager` di Android (`TYPE_PROXIMITY`), con nodi sysfs delle soglie di mantenimento del radar in `/sys/class/input/event6/device/{ahold,bhold}`.
- **Display, tocco e temperatura:** Retroilluminazione tramite `Settings.System.screen_brightness` (`0`–`255`) o sysfs PWM `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` è riservato a `system:system`); `ro.sf.lcd_density=240`; controller touch capacitivo Goodix (`/sys/class/ctp/tp_version`); temperatura del SoC in `/sys/class/thermal/thermal_zone0/temp` (milligradi Celsius).
- **Non disponibili:** Opzioni sviluppatore o interruttore ADB accessibili all’utente sul sistema originale, esecuzione a 64 bit (`arm64-v8a`), hardware fisico della fotocamera (nonostante gli stub HAL della fotocamera ad avvio differito in `/vendor/etc/init`) e nodi sysfs GPIO diretti per i relè.
