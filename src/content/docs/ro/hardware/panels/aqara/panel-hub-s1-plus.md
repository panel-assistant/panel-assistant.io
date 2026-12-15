---
title: Aqara Panel Hub S1 Plus
description: Date hardware din analiza firmware-ului și limitele sistemului din fabrică/ADB pentru Aqara Panel Hub S1 Plus. Firmware-ul din fabrică este blocat și neacceptat; este necesar Android pregătit de proprietar.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Cercetare
root: Fără root pe firmware-ul din fabrică; bootloader blocat și versiune de producție user
webview_ships_with: 'AOSP System WebView pe partiția product (firmware 4.5.80_0016.0017)'
webview_can_reach: 'Neconfirmat; necesită WebView armeabi-v7a pe 32 de biți pe Android pregătit de proprietar'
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
**Numai analiză firmware: proiectul nu a testat un dispozitiv real și nu livrează niciun profil inclus pentru acest panou.** Firmware-ul Aqara din fabrică nu este acceptat. Datele hardware de pe această pagină sunt înregistrate doar ca referință, inclusiv pentru proprietarii care își întrețin deja propriul mediu Android pregătit în afara domeniului de instalare Panel Assistant.
:::

<a id="stock-firmware-limits"></a>

## Limitele firmware-ului din fabrică

Analiza versiunii din fabrică `4.5.80_0016.0017` confirmă că Aqara Panel Hub S1 Plus este livrat cu bootloader blocat și o versiune de producție Android 10 `user` blocată (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), fără Opțiuni pentru dezvoltatori sau comutator ADB accesibile utilizatorului în `LumiSettings`. Deoarece firmware-ul din fabrică nu expune o cale de instalare ADB fără root, panoul nu este acceptat pe firmware-ul din fabrică. Panel Assistant nu dezvoltă suport pentru sistemul din fabrică și nu oferă instrucțiuni de deblocare a bootloaderului, rescriere a firmware-ului sau acces cu privilegii sporite.

<a id="models-and-board-identity"></a>

## Modele și identitatea plăcii

- **Denumiri comerciale și ID-uri de model:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Identitatea plăcii:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Firmware examinat:** `4.5.80_0016.0017`.

<a id="owner-provisioned-tier-hardware-reference"></a>

## Referință hardware pentru dispozitive pregătite de proprietar

Interfețele de mai jos provin din analiza statică a firmware-ului `4.5.80_0016.0017` și nu au fost verificate pe un dispozitiv real.

- **SoC și ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **numai spațiu utilizator `armeabi-v7a` pe 32 de biți** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` este gol). Orice APK sau System WebView (`product/app/webview`) instalat pe o unitate pregătită de proprietar necesită binare `armeabi-v7a`; APK-urile pe 64 de biți (`arm64-v8a`) nu pot rula.
- **Releele bazei de perete (`switch_ch`):** Gestionate de MCU-ul plăcii de bază detașabile (`lichun`) prin UART `/dev/ttyS5` (`system:system`), care gestionează canalele releelor fizice și măsurarea puterii prin interfață serială, nu prin GPIO direct sau noduri sysfs `/sys/class/strelay`.
- **Radio Zigbee / Thread:** Silicon Labs EFR32 NCP pe UART `/dev/ttyS3` (`0777`, `system:system`), asociat pe firmware-ul din fabrică cu `cpcd` și `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); accesul serial direct intră în conflict cu acești demoni cât timp rulează.
- **Microfoane și audio:** Matrice de microfoane digitale cu 4 canale (`SUNXI-DMIC`) prin Android `AudioRecord` (placa mixer ALSA `1`, comenzile `0..3` prin `tinymix`) și difuzor (`SUNXI-CODEC`).
- **Proximitate / radar mmWave:** Expuse prin Android `SensorManager` (`TYPE_PROXIMITY`), cu noduri sysfs pentru pragurile de menținere ale radarului în `/sys/class/input/event6/device/{ahold,bhold}`.
- **Ecran, atingere și temperatură:** Iluminare de fundal prin `Settings.System.screen_brightness` (`0`–`255`) sau PWM sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` este accesibil numai pentru `system:system`); `ro.sf.lcd_density=240`; controler tactil capacitiv Goodix (`/sys/class/ctp/tp_version`); temperatura SoC la `/sys/class/thermal/thermal_zone0/temp` (miimi de grad C).
- **Indisponibile:** Opțiuni pentru dezvoltatori sau comutator ADB accesibile utilizatorului pe sistemul din fabrică, execuție pe 64 de biți (`arm64-v8a`), cameră fizică (în ciuda componentelor HAL camera minimale cu inițializare la cerere din `/vendor/etc/init`) și noduri sysfs directe GPIO pentru relee.
