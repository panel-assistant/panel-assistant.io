---
title: Aqara Panel Hub S1 Plus
description: Fakty sprzętowe ustalone w analizie firmware oraz ograniczenia fabrycznego systemu i ADB dla Aqara Panel Hub S1 Plus. Fabryczny firmware jest zablokowany i nieobsługiwany; wymagany jest Android przygotowany przez właściciela.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Badania
root: Brak w fabrycznym firmware; zablokowany program rozruchowy i produkcyjna kompilacja user
webview_ships_with: 'AOSP System WebView na partycji product (firmware 4.5.80_0016.0017)'
webview_can_reach: 'Nie ustalono; wymaga 32-bitowego WebView armeabi-v7a na Androidzie przygotowanym przez właściciela'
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

- **Nazwy handlowe i identyfikatory modeli:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globalny EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Identyfikacja płyty:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Zbadany firmware:** `4.5.80_0016.0017`.

<a id="owner-provisioned-tier-hardware-reference"></a>

## Informacje o sprzęcie dla urządzeń przygotowanych przez właściciela

Poniższe interfejsy opisano na podstawie analizy statycznej firmware `4.5.80_0016.0017`; nie zweryfikowano ich na działającym urządzeniu.

- **SoC i ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **wyłącznie 32-bitowa przestrzeń użytkownika `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` jest puste). Każdy APK lub System WebView (`product/app/webview`) instalowany na urządzeniu przygotowanym przez właściciela wymaga plików binarnych `armeabi-v7a`; 64-bitowe APK (`arm64-v8a`) nie mogą działać.
- **Przekaźniki podstawy ściennej (`switch_ch`):** Zarządza nimi MCU odłączanej podstawy (`lichun`) przez UART `/dev/ttyS5` (`system:system`), obsługując fizyczne kanały przekaźników i pomiar mocy przez interfejs szeregowy, zamiast bezpośrednich GPIO lub węzłów sysfs `/sys/class/strelay`.
- **Radio Zigbee / Thread:** Silicon Labs EFR32 NCP na UART `/dev/ttyS3` (`0777`, `system:system`), powiązany w fabrycznym firmware z `cpcd` i `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); bezpośredni dostęp szeregowy konkuruje z tymi demonami, gdy działają.
- **Mikrofony i dźwięk:** 4-kanałowa macierz mikrofonów cyfrowych (`SUNXI-DMIC`) przez Android `AudioRecord` (karta miksera ALSA `1`, elementy sterowania `0..3` przez `tinymix`) oraz głośnik (`SUNXI-CODEC`).
- **Zbliżenie / radar mmWave:** Dostępne przez Android `SensorManager` (`TYPE_PROXIMITY`), z węzłami sysfs progów podtrzymania radaru w `/sys/class/input/event6/device/{ahold,bhold}`.
- **Ekran, dotyk i temperatura:** Podświetlenie przez `Settings.System.screen_brightness` (`0`–`255`) lub PWM sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` jest dostępne wyłącznie dla `system:system`); `ro.sf.lcd_density=240`; pojemnościowy kontroler dotyku Goodix (`/sys/class/ctp/tp_version`); temperatura SoC w `/sys/class/thermal/thermal_zone0/temp` (tysięczne stopnia C).
- **Niedostępne:** Dostępne dla użytkownika fabryczne opcje programisty lub przełącznik ADB, wykonywanie plików 64-bitowych (`arm64-v8a`), fizyczny sprzęt kamery (mimo atrap HAL kamery uruchamianych na żądanie w `/vendor/etc/init`) i bezpośrednie węzły przekaźników GPIO w sysfs.
