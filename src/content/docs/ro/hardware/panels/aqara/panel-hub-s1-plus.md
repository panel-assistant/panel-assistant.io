---
title: Aqara Panel Hub S1 Plus
description: Date hardware din analiza firmware-ului și limitele sistemului din fabrică/ADB pentru Aqara Panel Hub S1 Plus. Firmware-ul din fabrică este blocat și neacceptat; este necesar Android pregătit de proprietar.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Cercetare
root: Fără root pe firmware-ul din fabrică; bootloader blocat și versiune de producție user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Necesită un WebView armeabi-v7a modern pe 32 de biți pe Android pregătit de proprietar'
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

- **Denumiri comerciale și ID-uri de model:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR, `lumi.switch.acn034` CN; coduri de produs `JYMKP01LM` pentru Wi-Fi și `JYMKP02LM` pentru USB Ethernet `eth0`).
- **Identitatea plăcii și a producătorului:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`), împreună cu proprietățile `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` și `ro.sys.manufacturer=Aqara` din `/vendor/etc/build.prop`.
- **Firmware examinat:** `4.5.80_0016.0017`.

<a id="owner-provisioned-tier-hardware-reference"></a>

## Referință hardware pentru dispozitive pregătite de proprietar

Interfețele de mai jos provin din analiza statică a firmware-ului `4.5.80_0016.0017` și nu au fost verificate pe un dispozitiv real.

- **SoC, ABI, WebView și TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **numai spațiu utilizator `armeabi-v7a` pe 32 de biți** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` este gol). Orice APK sau System WebView (`product/app/webview`) instalat pe un dispozitiv pregătit de proprietar necesită binare `armeabi-v7a`. APK-urile pe 64 de biți (`arm64-v8a`) nu pot rula. WebView din fabrică, Chromium `74.0.3729.186` (`armeabi-v7a`), este prea vechi pentru tablourile de bord Home Assistant actuale. Actualizează la un WebView `armeabi-v7a` modern sau folosește motorul de randare integrat. `/system/etc/security/cacerts/` conține 138 de certificate rădăcină, inclusiv Let's Encrypt `ISRG Root X1` (`6187b673.0`), dar nu `ISRG Root X2` (`8794b4e3.0`). Lanțurile HTTPS Let's Encrypt trebuie să ajungă la `ISRG Root X1`, direct sau printr-un certificat cu semnătură încrucișată X1.
- **Releele bazei de perete și măsurarea consumului:** Microcontrolerul bazei de perete detașabile (Huada HC32 / `UniverBase`) le gestionează prin UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`). Nu există GPIO direct sau noduri sysfs `/sys/class/strelay`. Comanda `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` permite accesul la trei canale de releu, `4.1.85`–`4.3.85` (CH1–CH3), puterea activă `0.12.85` (W), energia cumulată `0.13.85`, starea protecției `8.0.2014` (`0` normal, `1` supraîncălzire la `85 °C`, `2` suprasarcină la `2200 W`) și versiunea firmware-ului microcontrolerului bazei `8.0.2022`. Oprește serviciile producătorului `ha_*` (`sys.svc.gateway=100`) înainte de accesul direct la `/dev/ttyS3`, ca să eviți accesul concurent al `ha_master` la portul serial.
- **Radio Zigbee / Thread:** Coprocesor radio Silicon Labs EFR32MG multiprotocol Zigbee/Thread, pentru mai multe PAN, prin SPI `/dev/spidev2.0` (`4 MHz` în funcționare, `2 MHz` în timpul actualizării OTA; IRQ `PH19` / `gpio243`, trezire `PB8` / `gpio40`, resetare `PB7` / `gpio39`). În firmware-ul din fabrică este folosit de `cpcd` și `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Oprește serviciile producătorului `zigbee_*` (`sys.zigbee.ota=21`) înainte de accesul direct prin SPI.
- **Senzor de proximitate și lumină ambientală:** Senzorul de proximitate VisionICs `VI5300` cu măsurarea timpului de zbor (ToF) (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) este expus prin Android `SensorManager` (`TYPE_PROXIMITY`), cu polaritate binară inversată (`1.0` = aproape, `0.0` = departe). Prin `/dev/vi5300` se poate citi distanța brută în milimetri și se poate seta pragul de declanșare (`ioctl` `0x8010700c` citește structura de 16 octeți pentru distanță, iar `0x4004700f` setează pragul în mm). Lumina ambientală este măsurată de `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). După repornire, `VI5300` rămâne inactiv până la lansarea `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Programele producătorului și inițializarea:** Pe un dispozitiv pregătit de proprietar, care înlocuiește interfața Aqara, `com.lumi.systemmanager` (`SystemManager.apk`) execută `setprop sys.gateway.config 3` la pornirea sistemului pentru a declanșa măsurarea cu `VI5300`. Păstrează `com.lumi.systemmanager` activ dacă nu ai asigurat declanșarea la pornire prin altă metodă. Altfel, `TYPE_PROXIMITY` va rămâne permanent inactiv. Păstrează și `com.lumi.settings` (`LumiSettings.apk`), deoarece `Settings.apk` din AOSP lipsește. Dacă înlocuiești interfața Aqara, analiza statică indică următoarele pachete din fabrică drept candidate la dezactivare. Lista, inclusiv aplicația OTA a producătorului, `com.lumi.ota`, nu este validată pe hardware real: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` și `com.android.gallery3d`.
- **Microfoane și audio:** Rețea de microfoane digitale cu patru canale (`SUNXI-DMIC`), accesibilă prin Android `AudioRecord` (placa mixer ALSA `1`, comenzi `0..3` prin `tinymix`), și difuzor (`SUNXI-CODEC`, activarea amplificatorului `PF2`).
- **Ecran, atingere, RTC și temperatură:** MIPI DSI cu patru linii `gc9702_lcd` (`720x1440` portret / `1440x720` peisaj, `ro.sf.lcd_density=240`). Iluminarea de fundal este controlată prin `Settings.System.screen_brightness` (`0`–`255`) sau `/sys/class/leds/lcd-backlight/brightness` (numai `system:system`, PWM hardware `pwm3` la `50 kHz`). Controler tactil capacitiv Goodix (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), ceas RTC hardware `sd2059` (`twi1` `0x32`) și temperatura SoC în `/sys/class/thermal/thermal_zone0/temp` (miimi de grad Celsius).
- **Indisponibile:** Opțiuni pentru dezvoltatori sau comutator ADB accesibile utilizatorului pe sistemul din fabrică, execuție pe 64 de biți (`arm64-v8a`), Let's Encrypt `ISRG Root X2` (`8794b4e3.0`) în depozitul de certificate din fabrică (`ISRG Root X1` este prezent), cameră fizică (deși există componente minimale HAL în `/vendor/etc/init`), accelerometru, giroscop, magnetometru, senzori de temperatură și umiditate, noduri sysfs GPIO directe pentru relee și `/dev/ttyS2`, `/dev/ttyS4` și `/dev/ttyS5` (dezactivate în DTS).
