---
title: Smatek S9E
description: Dane Smatek S9E, podtynkowego panelu 10,1 cala z Rockchip RK3566, dwoma przekaźnikami sieciowymi, czterema przyciskami podświetlanymi LED, radarem zbliżenia, Zigbee, Ethernet i RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 cala, 1920 × 1200
support: Przetestowany przez społeczność
root: Przekaźniki, LED przycisków, zbliżenie (zgłoszono działające su aplikacji)
webview: Chromium 83 w 2024-07; 131 w 2025-12
released: 'nie wcześniej niż 2021 (szac., SoC RK3566)'
sold_as_note: 'Wersja Zigbee (Tuya) z dwoma przekaźnikami sieciowymi, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Wersja Android bez bramki Zigbee: RS485, cztery przyciski, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Jak S9E-NZ, zasilany przez Ethernet (PoE) lub DC 9-24 V zamiast napięcia sieciowego'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
webview_ships_with: 'Chromium 83 w oprogramowaniu 2024-07; 131 w oprogramowaniu 2025-12'
webview_can_reach: 'Nie ustalono — sam root i userdebug nie potwierdzają działającego zamiennika'
---

Nie znaleziono informacji producenta o zmianach firmware dla dwóch opisanych tutaj wersji. Ich porównanie opiera się na tych obrazach.

:::note
Specyfikacja pochodzi z oferty Smatek. Ścieżki sterowania pochodzą ze [zgłoszenia seaky/nspanel_pro_tools_apk 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), wątku społeczności Home Assistant i relacji właścicieli. Właściciel przełączał przekaźniki i LED przycisków z Home Assistant na firmware 1.1.0 ([zgłoszenie 93](https://github.com/panel-assistant/android/issues/93)). Dołączony profil S9E jest eksperymentalny. Obrazy firmware i relacje właścicieli potwierdzają poszczególne ścieżki na wskazanym niżej firmware; nie potwierdzają pełnej obsługi wszystkich egzemplarzy S9E.
:::

Podtynkowy panel 10,1 cala **1920×1200** z RK3566, tej samej rodziny SoC co TPA10, z **dwoma wbudowanymi przekaźnikami sieciowymi**, czterema przyciskami z LED, radarowym czujnikiem zbliżenia oraz **Zigbee, Ethernet i RS485**.

## Początkowy dostęp do debugowania

Obie sprawdzone fabryczne kompilacje firmware (`S9_Android_1.0.2` / `20240712` i `S9_Android_1.1.0` / `20251202`) zawierają standardowego Androida 11 (`Launcher3QuickStep` i standardowe ustawienia, bez trybu kiosku narzuconego przez producenta) i **automatycznie uruchamiają sieciowe ADB na porcie TCP 5555 przy każdym rozruchu**. Podłącz panel do Wi-Fi lub Ethernetu, odczytaj jego adres IP w ustawieniach Androida i podaj `<ip>:5555` w Panel Assistant.

Jeśli wolisz połączenie USB, w standardowych ustawieniach Androida 11 przejdź do **Ustawienia → Informacje o tablecie → Numer kompilacji** (dotknij siedem razy), a następnie **System → Opcje programisty → Debugowanie USB**. Użyj przewodu obsługującego przesyłanie danych i [instalatora USB](/pl/install/install-over-usb/). Dostęp root i początkowy dostęp do debugowania to osobne kwestie. Jeśli panel się zawiesi, zobacz [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

## Sprzedawany również jako

Smatek S9E, Smatek S9, S9E-NZ (bez bramki Zigbee), S9PE, S9PE-NZ (wariant PoE), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 i S9_Android_1.1.0.

:::tip
**Przekaźniki przełączają obciążenia sieciowe** (sysfs z root, właściciel zgłosił działanie na firmware 1.1.0). Dołączony [profil S9E](#buttons-f1-to-f4-keyevents-app-direct) przechwytuje cztery przyciski **F1 do F4** przez pomocnika root. Najpierw sprawdź WebView: firmware 2024-07 zawiera **Chromium 83**.
:::

|              |                                                                                                                                                                                                                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC          | Rockchip **RK3566** (cztery Cortex-A55), ta sama rodzina SoC co TPA10                                                                                                                                                                                                                             |
| RAM i pamięć | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                      |
| Ekran        | **10,1 cala**, **1920×1200**, wielodotykowy                                                                                                                                                                                                                                                       |
| Android      | 11                                                                                                                                                                                                                                                                                                |
| Łączność     | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (istnieje też wariant PoE **S9PE**)                                                                                                                                                                                                    |
| Czujniki     | **radar** zbliżenia, **światło** otoczenia, **temperatura i wilgotność**                                                                                                                                                                                                                          |
| Wejścia      | **4 fizyczne przyciski** z osobnymi LED                                                                                                                                                                                                                                                           |
| Przekaźniki  | **2 wbudowane przekaźniki sieciowe**                                                                                                                                                                                                                                                              |
| Root         | Aplikacja producenta zawiera ścieżkę poleceń root (`execRootCmd`). Właściciel zgłasza, że `su` działało z piaskownicy aplikacji na firmware 1.1.0. Dostęp root z aplikacji i ścieżka pomocnika są niezweryfikowane na innym firmware.                                                             |
| Premiera     | Brak pewnej daty; rodzina SoC RK3566 trafiła na rynek dopiero około 2021, co jest najlepszą znalezioną dolną granicą dla panelu ([opis dokumentacji RK3566, CNX Software, grudzień 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Poniższe operacje sterowania to zapisy do **sysfs z uprawnieniami root**, a przekaźniki przełączają **obciążenia zasilane z sieci**. Właściciel zgłosił działanie przekaźników i diod przycisków na 1.1.0. Analiza fabrycznych obrazów potwierdza, że w 1.0.2 i 1.1.0 plik `boot.img` zawiera ten sam sterownik Linux 4.19.232 `st_relay`/`st-relay-timer`, a U-Boot przy włączeniu przywraca stan przekaźników `ralaysave` z `vendor_storage` (`uboot.img`). Działanie na sprzęcie z 1.0.2 pozostaje niezweryfikowane. Sprawdź działanie na swoim S9E, zanim zaczniesz na nim polegać.
:::

:::tip
Starszy firmware zawiera **Chromium 83**. Firmware 2025-12 zawiera Chromium 131. Na tym modelu nie zweryfikowano żadnego zamiennika WebView. Sam root i kompilacja userdebug nie dowodzą zgodności zamiennika. Zobacz [Aktualizację systemowego WebView](/pl/hardware/guides/update-the-webview/).
:::

:::tip
S9E ma cztery przednie przyciski funkcyjne i nie ma udokumentowanej kombinacji zasilania i głośności do przywracania. Zarówno 1.0.2, jak i 1.1.0 włączają sieciowe ADB na porcie TCP 5555 podczas rozruchu. **U-Boot w 1.1.0 usuwa mechanizm odzyskiwania `smatekrepair`/`user_reboot_count` po pięciu przerwanych rozruchach**, obecny w U-Boot w 1.0.2. W 1.1.0 dodano `storage_detection.sh`, który czyści `/data` w trybie odzyskiwania, jeżeli wolne miejsce w `/data` spadnie poniżej 100 MB, a rozruch nie zakończy się w ciągu 180 s. Przed bezpośrednią zmianą partycji przeczytaj [Kopia zapasowa i przywracanie firmware](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
:::

## Wersje firmware

Przeanalizowano dwa fabryczne obrazy. To blokowe pliki OTA `.zip` w formacie dynamicznych partycji AOSP: rozpakuj `.new.dat.br` przez `brotli -d`, obraz super przez `lpunpack`, a następnie przeszukaj `build.prop` i pliki init `.rc` przez `strings`. Oba zgłaszają `Build.MODEL` **`S9`**, `Build.DEVICE` **`rk3566_r`** i Android 11; kod kompilacji producenta jest w **`ro.product.version`**:

| Obraz                              | `ro.product.version` | Kompilacja                   | Klasa przekaźnika     |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**Klasa sysfs przekaźników zmieniła się między dwoma udokumentowanymi obrazami firmware.** Obraz 1.0.2 używa `/sys/class/st_relay`, a obraz 1.1.0 używa `/sys/class/strelay`. Ten drugi pojawia się też w [relacji właściciela](https://github.com/panel-assistant/android/issues/3). Aplikacja panelu sprawdza obie nazwy klas i używa tej, którą udostępnia panel. Zobacz [Przekaźniki](#przekaźniki-klasa-strelay-lub-st_relay-root).
:::

Oba obrazy zgłaszający otrzymał od Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) i `S9_1920x1200_20251202_Android_US` (**1.1.0**). Oryginalne odnośniki Smatek w `docs.smatek.store:10001` nie są już dostępne; poproś wsparcie Smatek lub zgłaszającego o kopię.

Oba obrazy mają wersję produktu z prefiksem S9. Dołączony profil używa tego prefiksu jako jednej z reguł dopasowania. Dopasowanie profilu nie potwierdza ścieżek sprzętowych na innym firmware.

## Przekaźniki: klasa `strelay` lub `st_relay` (root)

Aplikacja udostępnia dwa przekaźniki sieciowe jako `switch.<panel>_relay1` i `switch.<panel>_relay2`, tylko na panelu z klasą sysfs przekaźników.

:::note
**Nazwa klasy zależy od firmware** (zobacz [Wersje firmware](#wersje-firmware)): `st_relay` w udokumentowanym obrazie 1.0.2 i `strelay` w udokumentowanym obrazie 1.1.0. Analiza fabrycznych obrazów potwierdza, że obie wersje mają ten sam sterownik Linux 4.19.232 `st_relay`/`st-relay-timer` w `boot.img` i że U-Boot przy włączeniu przywraca `ralaysave` z `vendor_storage` (`uboot.img`). Aplikacja panelu sprawdza **obie** nazwy. Działanie ścieżki 1.0.2 na żywym sprzęcie pozostaje niezweryfikowane.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<span id="przyciski-keyevents-f1-do-f4-bezpośrednio-do-aplikacji"></span>

## Przyciski: od `F1` do `F4` przez pomocnika root

Z dołączonym eksperymentalnym profilem S9E w aplikacji panelu 1.0.8 i aplikacji rozwojowej 1.1 pomocnik root odczytuje cztery klawisze przez evdev. Home Assistant otrzymuje `KEYCODE_F1` do `KEYCODE_F4` w `event.<panel>_button`, wraz z odpowiednim zdarzeniem `_RELEASED` przy zwolnieniu każdego klawisza. Profil przechwytuje klawisze na wyłączność, aby uniknąć dwukrotnego zgłaszania każdego naciśnięcia przez ułatwienia dostępu Androida.

## LED: podświetlenie GPIO każdego przycisku

Każdy przycisk ma LED pod `/sys/class/gpio/gpio<16+keycode>/value`, czyli GPIO **147 do 150** dla F1–F4. Każda jest monochromatyczna, włączona lub wyłączona. Aplikacja udostępnia je jako `light.<panel>_button_led1` do `light.<panel>_button_led4` (przełączane przez `su`), licząc od `hardware.button_led_gpio_base` profilu. LED **nie** znajdują się pod `/sys/class/leds`, gdzie S9E ma tylko LED karty SD `mmc2::`; to surowe GPIO.

:::note
**Analiza firmware:** skrypty init eksportują **tylko `gpio113`**. Piny LED przycisków **gpio147 do gpio150 nie są eksportowane przy starcie**, więc ich węzły `/sys/class/gpio/gpioNNN/value` nie istnieją do eksportu. Aplikacja eksportuje każdy pin na żądanie i ustawia wyjście przed pierwszym zapisem, dlatego LED działają mimo braku eksportu przy starcie.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Firmware zawiera też **RGB LED stanu** (`led_r`, `led_g`, `led_b`), **silnik wibracyjny** i **LED aktywności Ethernet**. Aplikacja panelu nie udostępnia żadnych z nich.
:::

## Czujniki: zbliżenie pochodzi z GPIO 18, nie `SensorManager`

:::caution
Czujnik zbliżenia jest zarejestrowany w `SensorManager` z `Proximity=yes · Binary · 0/1 cm`. Na S9E zgłaszającego nie dostarczał zdarzeń, podczas gdy czujnik światła działał (około 46 lx). Zgłaszający potwierdził zbliżenie przez `gpio18`. [Kolejne zgłoszenie](https://github.com/panel-assistant/android/issues/5).
:::

Profil S9E aplikacji odczytuje zbliżenie z GPIO 18 przez pomocnika root.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

Profil S9E deklaruje `sensors.proximity_gpio: 18`. Pomocnik root utrzymuje otwarty deskryptor wartości i natychmiast przesyła zmiany, gdy jądro obsługuje zbocza GPIO. W przeciwnym razie sprawdza ten sam deskryptor dwa razy na sekundę. Utrata deskryptora jest jawnie zgłaszana, więc Home Assistant pokazuje niedostępny czujnik, dopóki odzyskany strumień pomocnika nie dostarczy bieżącej wartości. Sygnał używa tej samej konfiguracji z przewodnikiem i zapisanej kalibracji co czujniki Androida. Skalibrowana obecność i gesty stają się dostępne po udanej konfiguracji. Zgłaszający potwierdził **0 daleko, 1 blisko** dla GPIO 18, a konfiguracja mierzy końce zakresu. Światło otoczenia używa `SensorManager`. W dołączonym profilu temperatura i wilgotność pomieszczenia korzystają z bezpośredniej ścieżki czujnika I²C pomocnika root.

## Podsumowanie modelu dostępu

- **Przekaźniki:** `switch.<panel>_relay1` i `switch.<panel>_relay2` przez klasę sysfs przekaźników (root); sprawdzane są `strelay` i `st_relay`.
- **Przyciski:** `event.<panel>_button` z `KEYCODE_F1` do `KEYCODE_F4` i odpowiednimi zdarzeniami `_RELEASED` przez pomocnika root.
- **LED przycisków:** `light.<panel>_button_led1` do `light.<panel>_button_led4` przez `su` (GPIO 147 do 150, eksportowane na żądanie).
- **Zbliżenie:** skalibrowany `binary_sensor.<panel>_proximity` i znormalizowany `sensor.<panel>_proximity_level` ze strumienia utrzymywanego `gpio18` pomocnika root.
- **Światło:** `sensor.<panel>_illuminance` przez `SensorManager`, według relacji działający.
- **Temperatura i wilgotność pomieszczenia:** odczytywane przez pomocnika root bezpośrednią ścieżką I²C zdefiniowaną w profilu.
- **Wyłączenie ekranu:** dołączony profil wybiera `su-blpower`, aby wyłączyć podświetlenie, pozostawiając Androida interaktywnym. Aplikacja najpierw próbuje pomocnika root i może użyć `su` z aplikacji, jeśli pomocnik nie odpowiada.

## Źródła

- [Zgłoszenie Smatek S9E na GitHubie](https://github.com/panel-assistant/android/issues/3): `/diag` zgłaszającego (ciągi wykrywania, zbliżenie `SensorManager`), zmiana klasy `st_relay` na `strelay` i dwa obrazy firmware.
- Fabryczny firmware Smatek S9E udostępniony przez zgłaszającego: 1.0.2 (20240712) i 1.1.0 (20251202), dwa przeanalizowane obrazy. Oryginalne odnośniki Smatek (`docs.smatek.store:10001`) nie są już dostępne.
- [seaky/nspanel_pro_tools_apk, zgłoszenie 98 „Add Smatek S9E Support”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): ścieżki sterowania przekaźnikiem (`st_relay`), przyciskami (kody 131–134), LED przycisków (GPIO 147–150) i zbliżeniem (GPIO 18).
- [Społeczność Home Assistant: „Smatek S9E Touch Panel”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): aktualizacja WebView, skrypty zbliżenia GPIO 18, uwagi o integracji.
- [Strona produktu Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/) i [wariant PoE S9PE-NZ](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/): SoC, RAM i pamięć, ekran, czujniki i łączność.
- [Specyfikacja Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): skan graficzny bez możliwości wyodrębnienia tekstu, ale źródłowy arkusz danych.
