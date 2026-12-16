---
title: Aqara Panel Hub S1 Plus
description: Fakty sprzętowe ustalone w analizie firmware oraz ograniczenia fabrycznego systemu i ADB dla Aqara Panel Hub S1 Plus. Fabryczny firmware jest zablokowany i nieobsługiwany; wymagany jest Android przygotowany przez właściciela.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Badania
root: Brak w fabrycznym firmware; zablokowany program rozruchowy i produkcyjna kompilacja user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Wymaga aktualnego 32-bitowego WebView armeabi-v7a na Androidzie przygotowanym przez właściciela'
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
**Wyłącznie analiza firmware: projekt nie przetestował działającego egzemplarza i nie dołącza profilu dla tego panelu.** Fabryczny firmware Aqara nie jest obsługiwany. Fakty sprzętowe na tej stronie służą wyłącznie jako odniesienie, także dla właścicieli, którzy już utrzymują własne przygotowane środowisko Android poza zakresem instalacji Panel Assistant.
:::

<a id="stock-firmware-limits"></a>

## Ograniczenia fabrycznego oprogramowania

Analiza fabrycznej kompilacji `4.5.80_0016.0017` potwierdza, że Aqara Panel Hub S1 Plus ma zablokowany program rozruchowy i zablokowaną produkcyjną kompilację Android 10 `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`) bez dostępnych dla użytkownika opcji programisty ani przełącznika ADB w `LumiSettings`. Ponieważ fabryczny firmware nie udostępnia metody instalacji przez ADB bez roota, panel nie jest na nim obsługiwany. Panel Assistant nie tworzy obsługi fabrycznego systemu i nie udostępnia instrukcji odblokowania programu rozruchowego, flashowania ani uzyskiwania podwyższonych uprawnień.

<a id="models-and-board-identity"></a>

## Modele i identyfikacja płyty

- **Nazwy handlowe i identyfikatory modeli:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globalny EU/US/AU/KR; `lumi.switch.acn034` CN; kody produktów `JYMKP01LM` z Wi-Fi i `JYMKP02LM` z USB Ethernet `eth0`).
- **Identyfikacja płyty i producenta:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`), z właściwościami `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` i `ro.sys.manufacturer=Aqara` w `/vendor/etc/build.prop`.
- **Zbadany firmware:** `4.5.80_0016.0017`.

<a id="owner-provisioned-tier-hardware-reference"></a>

## Informacje o sprzęcie dla urządzeń przygotowanych przez właściciela

Poniższe interfejsy opisano na podstawie analizy statycznej firmware `4.5.80_0016.0017`; nie zweryfikowano ich na działającym urządzeniu.

- **SoC, ABI, WebView i TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **wyłącznie 32-bitowa przestrzeń użytkownika `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` jest puste). Każdy APK lub System WebView (`product/app/webview`) instalowany na urządzeniu przygotowanym przez właściciela wymaga plików binarnych `armeabi-v7a`; 64-bitowe APK (`arm64-v8a`) nie mogą działać. Fabryczny Chromium WebView `74.0.3729.186` (`armeabi-v7a`) jest zbyt stary dla współczesnych pulpitów Home Assistant. Zaktualizuj WebView `armeabi-v7a` lub użyj wbudowanego renderera. `/system/etc/security/cacerts/` zawiera 138 głównych certyfikatów CA, w tym Let's Encrypt `ISRG Root X1` (`6187b673.0`), ale bez `ISRG Root X2` (`8794b4e3.0`). Łańcuch certyfikatów Let's Encrypt dla HTTPS musi więc prowadzić do `ISRG Root X1` bezpośrednio lub przez podpis krzyżowy.
- **Przekaźniki i pomiar mocy w podstawie ściennej:** Steruje nimi mikrokontroler odłączanej podstawy (Huada HC32 / `UniverBase`) przez UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`), bez bezpośrednich węzłów GPIO lub sysfs takich jak `/sys/class/strelay`. Polecenie `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` udostępnia kanały przekaźników `4.1.85`–`4.3.85` (CH1–CH3), moc czynną obciążenia `0.12.85` (W), energię skumulowaną `0.13.85`, stan zabezpieczenia `8.0.2014` (`0` prawidłowy, `1` przegrzanie przy `85 °C`, `2` przeciążenie przy `2200 W`) i wersję firmware mikrokontrolera podstawy `8.0.2022`. Przed bezpośrednim dostępem do `/dev/ttyS3` zatrzymaj demony producenta `ha_*` (`sys.svc.gateway=100`), aby wyeliminować rywalizację z `ha_master` o port szeregowy.
- **Radio Zigbee / Thread:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP przez SPI `/dev/spidev2.0` (`4 MHz` w trakcie pracy, `2 MHz` podczas OTA, IRQ `PH19` / `gpio243`, wybudzanie `PB8` / `gpio40`, reset `PB7` / `gpio39`). W fabrycznym firmware powiązany z `cpcd` i `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Przed bezpośrednim przejęciem interfejsu SPI zatrzymaj demony producenta `zigbee_*` (`sys.zigbee.ota=21`).
- **Czujniki zbliżeniowy i oświetlenia otoczenia:** Czujnik zbliżeniowy VisionICs `VI5300` mierzy czas przelotu światła (ToF) (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`). Android `SensorManager` (`TYPE_PROXIMITY`) udostępnia go jako wartość **binarną i odwróconą** (`1.0` = blisko, `0.0` = daleko). Surową odległość w milimetrach można odczytać, a próg zadziałania ustawić przez `/dev/vi5300` (wywołanie `ioctl` `0x8010700c` odczytuje 16-bajtową strukturę odległości, a `0x4004700f` ustawia próg w mm). Oświetlenie otoczenia mierzy `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). Po ponownym uruchomieniu `VI5300` pozostaje nieaktywny, dopóki nie zostanie wywołane `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Oprogramowanie producenta i inicjalizacja przy rozruchu:** Na urządzeniu przygotowanym przez właściciela z zastąpionym interfejsem Aqara `com.lumi.systemmanager` (`SystemManager.apk`) uruchamia `setprop sys.gateway.config 3`, aby rozpocząć pomiar odległości przez `VI5300`. Wyłączaj `com.lumi.systemmanager` tylko wtedy, gdy to polecenie nadal uruchamia się przy rozruchu. W przeciwnym razie `TYPE_PROXIMITY` pozostanie nieaktywny. Pozostaw włączony `com.lumi.settings` (`LumiSettings.apk`), ponieważ brakuje standardowego `Settings.apk` AOSP. Analiza statyczna firmware wskazuje poniższych kandydatów do wyłączenia przy zastępowaniu interfejsu Aqara. Nie zweryfikowano ich na żadnym działającym urządzeniu, w tym aplikacji OTA `com.lumi.ota`: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` i `com.android.gallery3d`.
- **Mikrofony i dźwięk:** 4-kanałowa macierz mikrofonów cyfrowych (`SUNXI-DMIC`) przez Android `AudioRecord` (karta miksera ALSA `1`, elementy sterowania `0..3` przez `tinymix`) oraz głośnik (`SUNXI-CODEC`, włączenie wzmacniacza mocy przez `PF2`).
- **Ekran, dotyk, RTC i temperatura:** Czteroliniowy MIPI DSI `gc9702_lcd` (`720x1440` pionowo / `1440x720` poziomo, `ro.sf.lcd_density=240`). Podświetlenie przez `Settings.System.screen_brightness` (`0`–`255`) lub `/sys/class/leds/lcd-backlight/brightness` (tylko `system:system`, sprzętowe `pwm3` przy `50 kHz`). Pojemnościowy kontroler dotyku Goodix (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), zegar czasu rzeczywistego `sd2059` (`twi1` `0x32`) i temperatura SoC w `/sys/class/thermal/thermal_zone0/temp` (tysięczne części stopnia Celsjusza).
- **Niedostępne:** Opcje programisty lub przełącznik ADB dostępne dla użytkownika w fabrycznym firmware, wykonywanie plików 64-bitowych (`arm64-v8a`), Let's Encrypt `ISRG Root X2` (`8794b4e3.0`) w fabrycznym systemowym magazynie CA (zawiera on `ISRG Root X1`), fizyczna kamera (mimo nieaktywnych atrap HAL kamery w `/vendor/etc/init`), akcelerometr, żyroskop, magnetometr, czujniki temperatury i wilgotności, bezpośrednie węzły GPIO przekaźników w sysfs oraz `/dev/ttyS2`, `/dev/ttyS4` i `/dev/ttyS5` (wyłączone w DTS).
