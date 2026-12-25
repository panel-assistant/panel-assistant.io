---
title: SMT97T
description: Dane techniczne panelu ściennego Electron SMT97T z ekranem 9,7 cala, układem Rockchip rk3566, dwoma przekaźnikami i diodą LED RGB sterowaną bezpośrednio przez aplikację. Panel można rozpoznać po identyfikatorze kompilacji ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 cala
support: Tylko zgłoszenie właściciela
root: Nieustalony
webview_ships_with: 'Nieustalone'
webview_can_reach: 'Nieustalone'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Zapytaj dostawcę, jak włączyć debugowanie przez USB w Twojej wersji firmware. Poproś o potwierdzenie, że panel ma port USB do przesyłania danych. Port ładowania może nie obsługiwać przesyłania danych.

Jeśli debugowanie przez USB jest dostępne, użyj [instalatora USB](/pl/install/install-over-usb/) z komputerem i kablem USB do przesyłania danych.

Panel wymaga aplikacji w wersji 1.0.5 lub nowszej, ponieważ od tej wersji obsługuje ona profil `zx-smt97`.

Te informacje o panelu **Electron** (ELC) z ekranem 9,7 cala pochodzą ze [zgłoszenia właściciela dotyczącego sprzętu](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Początkowy dostęp do debugowania

- **Sieciowe ADB na porcie TCP 5555 bez komputera:** nie ustalono, czy jest dostępne. Nie znamy jeszcze sposobu na jego włączenie.
- **Procedura pierwszego włączenia debugowania przez USB:** nieustalona. Zapytaj dostawcę.
- **Dostęp root:** nieustalony. Sprawdzenie dostępu root wymaga już działającego połączenia ADB.

<a id="what-the-owner-reported"></a>

## Co zgłosił właściciel

|                       |                                                                                                     |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| Identyfikacja profilu | Model i urządzenie `rk3566_t`. Firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`.                 |
| SoC                   | Rockchip rk3566                                                                                     |
| Android               | 13 (API 33), kompilacja `userdebug`, SELinux w trybie permissive                                    |
| Pulpit                | Działa w orientacji pionowej, także z kartą pokazującą obraz na żywo z kamery.                      |
| Jasność i uśpienie    | Można nimi sterować z Home Assistant. Naciśnięcia przycisku zasilania nie są tam jeszcze zgłaszane. |
| Dioda LED RGB         | Działa, można zmieniać kolory i efekty.                                                             |
| Czujnik światła       | Podaje wartości tylko z dużym skokiem.                                                              |
| Czujnik zbliżeniowy   | Brak odczytów. Machnięcie ręką nie wybudza panelu.                                                  |
| Głośnik i mikrofon    | Działają. Urządzenie rozpoznaje też lokalnie słowo wybudzające.                                     |
| Przekaźniki           | **Dwa**, GPIO 4 (przekaźnik 1) i GPIO 5 (przekaźnik 2) na `/dev/gpio_control`.                      |

[SMT156](/pl/hardware/panels/electron/smt156/) podaje te same identyfikatory modelu i urządzenia. W SMT97T nazwa firmware (`ro.build.display.id`) zaczyna się od `ZX-SMT97`.

<a id="relays"></a>

## Przekaźniki

Od wersji 1.0.5 aplikacja panelu przełącza oba przekaźniki bez uprawnień roota i bez programu pomocniczego. Nikt jeszcze nie potwierdził tego na SMT97T z uruchomionym Panel Assistant. Przekaźniki pojawiają się w Home Assistant tylko wtedy, gdy dostępny jest interfejs przekaźników producenta `/dev/gpio_control`.

[Daj nam znać](https://github.com/panel-assistant/android/issues/new/choose), czy oba przekaźniki przełączają się i zgłaszają swój stan.
