---
title: Smatek S9E
description: Podłącz Smatek S9E, podtynkowy panel 10,1 cala z układem Rockchip RK3566, dwoma przekaźnikami sieciowymi, czterema podświetlanymi przyciskami, Zigbee, Ethernetem i RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 cala, 1920 × 1200
support: Przetestowany przez społeczność
root: Przekaźniki, diody LED przycisków, wykrywanie zbliżenia (według właściciela su działa w aplikacji)
webview_ships_with: 'Chromium 83 w oprogramowaniu 2024-07; 131 w oprogramowaniu 2025-12'
webview_can_reach: 'Nie ustalono — sam root i userdebug nie potwierdzają działania zamiennika'
released: 'nie wcześniej niż 2021 (szac., SoC RK3566)'
sold_as_note: 'Wersja Zigbee (Tuya) z dwoma przekaźnikami sieciowymi, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Wersja z Androidem bez bramki Zigbee: RS485, cztery przyciski, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Jak S9E-NZ, zasilany przez Ethernet (PoE) lub DC 9-24 V zamiast z sieci elektrycznej'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Początkowy dostęp do debugowania

1. Podłącz panel do Wi-Fi lub Ethernetu.
2. Odczytaj jego adres IP w ustawieniach Androida.
3. W [Panel Assistant](/pl/install/installing-ha-paneld/#over-the-network) wybierz **Dodaj panel w swojej sieci** i wpisz ten adres bez numeru portu.

Firmware 1.0.2 i 1.1.0 automatycznie uruchamiają sieciowe ADB na porcie TCP 5555 przy każdym rozruchu. Panel Assistant sam próbuje połączyć się przez ten port.

Jeśli połączenie przez sieć się nie uda, spróbuj przez USB. Nie potwierdzono działania tej metody na rzeczywistym S9E ani nie udokumentowano położenia portu USB.

1. Otwórz **Ustawienia → Informacje o tablecie** i dotknij siedem razy pozycji **Numer kompilacji**.
2. Włącz **System → Opcje programisty → Debugowanie USB**.
3. Przed podłączeniem komputera odłącz zasilanie sieciowe. Nie wiadomo, czy samo USB wystarcza do zasilania panelu.
4. Podłącz przewód obsługujący przesyłanie danych i postępuj zgodnie z instrukcjami [instalatora USB](/pl/install/install-over-usb/).

Jeśli panel przestanie odpowiadać, zobacz [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Co działa w Home Assistant

Jeden z właścicieli sterował przekaźnikami i diodami LED przycisków z Home Assistant na firmware 1.1.0. Według relacji właściciela działają też czujnik światła i surowy sygnał zbliżenia.

Profil S9E w aplikacji jest eksperymentalny. Nie potwierdzono obsługi wszystkich egzemplarzy S9E ani wszystkich wersji firmware.

Przekaźniki przełączają **obciążenia zasilane z sieci**. Sprawdź ich działanie na swoim S9E, zanim zaczniesz na nich polegać. Nie zweryfikowano ich działania na rzeczywistym panelu z firmware 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Funkcja                                  | W Home Assistant                                                                                               |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Przekaźniki                              | `switch.<panel>_relay_1` i `_relay_2`                                                                          |
| Przyciski od F1 do F4                    | `event.<panel>_button`: od `KEYCODE_F1` do `KEYCODE_F4`, każdy ze zdarzeniem `_RELEASED`                       |
| Diody LED przycisków                     | od `light.<panel>_button_led_1` do `_button_led_4`, włączone lub wyłączone                                     |
| Zbliżenie                                | `binary_sensor.<panel>_proximity` i `sensor.<panel>_proximity_level`                                           |
| Światło                                  | `sensor.<panel>_illuminance`                                                                                   |
| Temperatura i wilgotność w pomieszczeniu | `sensor.<panel>_room_temperature` i `_room_humidity`, odczytywane przez proces pomocniczy z uprawnieniami root |
| Wyłączenie ekranu                        | Podświetlenie się wyłącza, Android pozostaje włączony                                                          |

- Wszystkie wymienione funkcje poza czujnikiem światła wymagają dostępu root.
- Przyciski wymagają aplikacji panelu w wersji 1.0.0 lub nowszej.
- Wykrywanie zbliżenia wymaga najpierw [konfiguracji z przewodnikiem](/pl/manage/adaptive-proximity/#guided-setup).
- Aplikacja nie udostępnia diody stanu RGB, silnika wibracyjnego ani diod LED aktywności Ethernetu.

<a id="hardware"></a>

## Sprzęt

|              |                                                                                                                |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| SoC          | Rockchip **RK3566** (cztery rdzenie Cortex-A55)                                                                |
| RAM i pamięć | **2 GB** RAM, **16 GB** eMMC                                                                                   |
| Ekran        | **10,1 cala**, **1920×1200**, wielodotykowy                                                                    |
| Android      | 11                                                                                                             |
| Łączność     | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485**                                                     |
| Czujniki     | **Radar** zbliżeniowy, czujniki **światła** otoczenia oraz **temperatury i wilgotności**                       |
| Dźwięk       | **Cztery mikrofony** i dwa **głośniki** po 2 W. Brak udokumentowanego testu głosowego                          |
| Root         | Według właściciela `su` działa z poziomu aplikacji na firmware 1.1.0. Nie zweryfikowano innych wersji firmware |

Specyfikacja pochodzi z oferty Smatek.

<a id="dashboard-looks-broken"></a>

## Pulpit wyświetla się nieprawidłowo

Sprawdź WebView, który odpowiada za wyświetlanie pulpitu. Firmware 1.0.2 zawiera Chromium 83, a 1.1.0 zawiera Chromium 131. Na tym modelu nie zweryfikowano żadnego zamiennika. Zobacz [Aktualizację systemowego WebView](/pl/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Sprzedawany również jako

Smatek S9, S9E-NZ (bez bramki Zigbee), S9PE i S9PE-NZ (PoE). Android zgłasza `Build.MODEL` `S9` i `Build.DEVICE` `rk3566_r`.

<a id="firmware-versions"></a>

## Wersje firmware

Nie znaleziono informacji producenta o zmianach w tych dwóch wersjach firmware. Aby sprawdzić swoją wersję, uruchom `adb shell getprop ro.product.version`.

| Obraz                              | `ro.product.version` | Kompilacja                   | Klasa przekaźnika     |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Oba obrazy zawierają ten sam sterownik przekaźników i mechanizm przywracania ich stanu po włączeniu zasilania. Ani sterownika, ani mechanizmu przywracania nie przetestowano na rzeczywistym panelu z firmware 1.0.2. Aplikacja sprawdza obie nazwy klas przekaźników.

Oryginalne linki Smatek do pobrania obrazów już nie działają. O kopię poproś dział wsparcia Smatek lub [właściciela, który udostępnił obrazy](https://github.com/panel-assistant/android/issues/3).

:::caution
Firmware 1.1.0 może usunąć dane z panelu. Czyści `/data`, jeśli ilość wolnego miejsca na tej partycji spadnie poniżej 100 MB, a rozruch nie zakończy się w ciągu 180 sekund.
:::

Firmware 1.0.2 uruchamia tryb odzyskiwania po pięciu przerwanych rozruchach. W wersji 1.1.0 usunięto ten mechanizm. Dla żadnej z tych wersji nie udokumentowano kombinacji przycisków zasilania i głośności uruchamiającej tryb odzyskiwania. Przed jakimikolwiek operacjami na partycjach przeczytaj poradnik [Kopia zapasowa i przywracanie firmware](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

<a id="sources"></a>

## Źródła

- [Zgłoszenie dotyczące Smatek S9E na GitHubie](https://github.com/panel-assistant/android/issues/3): dwa obrazy firmware.
- [Działające przekaźniki i diody LED przycisków na firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) i [wykrywanie zbliżenia przez GPIO 18](https://github.com/panel-assistant/android/issues/5): relacje właścicieli.
- [seaky/nspanel_pro_tools_apk, zgłoszenie 98 „Dodanie obsługi Smatek S9E”](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): ścieżki sterowania.
- [Społeczność Home Assistant: „Panel dotykowy Smatek S9E”](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Strona produktu Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ z zasilaniem sieciowym](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ z zasilaniem PoE](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Specyfikacja Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
