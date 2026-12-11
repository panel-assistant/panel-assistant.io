---
title: SMT97T
description: Dane sprzętowe Electron SMT97T, panelu ściennego z ekranem 9,7 cala, układem Rockchip rk3566, dwoma przekaźnikami i diodą RGB LED sterowaną bezpośrednio przez aplikację. Panel można rozpoznać po identyfikatorze kompilacji ZX-SMT97.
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
sourceCommit: 53c8966159b3e9eee8eec90c6d78d71c64701e29
---

:::note
Ta strona i profil `zx-smt97` w aplikacji panelu powstały na podstawie [zgłoszenia właściciela dotyczącego sprzętu](https://github.com/panel-assistant/ha-integration/issues/37). Profil jest dostępny od wersji 1.0.5 aplikacji panelu. Obsługa przekaźników opiera się na opisie interfejsu producenta przekazanym przez właściciela. Nie potwierdzono jej jeszcze na egzemplarzu z uruchomionym Panel Assistant.
:::

SMT97T to panel ścienny firmy **Electron** (ELC) z Androidem 13 i ekranem 9,7 cala. Podaje ten sam identyfikator modelu i urządzenia `rk3566_t` co [SMT156](/pl/hardware/panels/electron/smt156/). Aplikacja panelu rozróżnia je więc na podstawie identyfikatora kompilacji firmware `ro.build.display.id`, który w SMT97T zaczyna się od `ZX-SMT97`.

## Początkowy dostęp do debugowania

**Nie ustalono, czy sieciowe ADB jest dostępne bez komputera na porcie TCP 5555.** Zgłoszenie właściciela nie pokazuje, jak po raz pierwszy włączyć debugowanie na nowym panelu.

**Nie ustalono też procedury pierwszego włączenia debugowania przez USB.** Poproś dostawcę o instrukcję debugowania dla konkretnej wersji firmware i o potwierdzenie, że panel ma port USB do przesyłania danych. Jeśli panel obsługuje debugowanie przez USB, użyj [instalatora USB](/pl/install/install-over-usb/).

Sprawdzenie dostępu root wymaga działającego połączenia ADB. Dostęp root i początkowy dostęp do debugowania to osobne kwestie.

## Co zgłosił właściciel

|                       |                                                                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identyfikacja profilu | Model i urządzenie `rk3566_t`. Firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`.                                                                |
| SoC                   | Rockchip rk3566                                                                                                                                    |
| Android               | 13 (API 33), kompilacja `userdebug`, SELinux w trybie permissive                                                                                   |
| Pulpit                | Działa w orientacji pionowej, również z kartą z podglądem na żywo z kamery.                                                                        |
| Jasność i uśpienie    | Można nimi sterować z Home Assistant. Naciśnięcia fizycznego przycisku zasilania nie są jeszcze zgłaszane do Home Assistant.                       |
| RGB LED               | Działa, również z kolorami i efektami.                                                                                                             |
| Czujnik światła       | Zgłasza odczyty tylko w dużych krokach.                                                                                                            |
| Zbliżenie             | Brak odczytów. Machnięcie ręką nie wybudza panelu.                                                                                                 |
| Głośnik i mikrofon    | Działają, w tym słowo wybudzające rozpoznawane na urządzeniu.                                                                                      |
| Przekaźniki           | **Dwa**, na GPIO 4 i 5 urządzenia `/dev/gpio_control` producenta, dostępnego dla zwykłej aplikacji. Aplikacja panelu steruje nimi od wersji 1.0.5. |

## Przekaźniki

[NSPanel Pro Gen2](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/) udostępnia przekaźniki przez klasę sysfs. W SMT97T aplikacja przekaźników producenta przełącza je przez wywołanie ioctl na urządzeniu `/dev/gpio_control`, podając numer GPIO jako argument. Przekaźnik 1 to GPIO 4, a przekaźnik 2 to GPIO 5. Każdy użytkownik ma prawo odczytu i zapisu do tego węzła urządzenia. Dzięki temu aplikacja panelu steruje przekaźnikami własnym kodem natywnym, bez dostępu root ani programu pomocniczego. Przekaźniki pojawiają się w Home Assistant tylko wtedy, gdy ten węzeł istnieje. Profil SMT97 można wybrać tylko na sprzęcie, dla którego został przeznaczony.

Jeśli masz SMT97T, przyda się [zgłoszenie błędu lub raport dla pomocy technicznej](https://github.com/panel-assistant/android/issues/new/choose), zwłaszcza jeśli możesz potwierdzić, że oba przekaźniki przełączają się i zgłaszają swój stan.
