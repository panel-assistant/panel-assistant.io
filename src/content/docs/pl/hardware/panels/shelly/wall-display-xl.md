---
title: Shelly Wall Display XL
description: Dane sprzętowe Shelly Wall Display XL, panelu 10,1 cala z RK3566 i Androidem 11, o nazwie kodowej Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 cala
support: Nieprzetestowany
root: Nieustalone dla tego modelu
webview_ships_with: 'Google WebView 131.0.6778.105 w wersji firmware zgłoszonej przez właściciela'
webview_can_reach: 'Nieustalone — nie zweryfikowano jeszcze, kto podpisał zainstalowany pakiet, ani sposobu aktualizacji'
released: '2025-09 (szac.)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Pozostań przy firmware 2.8.5 lub starszym]
**Na razie nie aktualizuj firmware do wersji 2.8.6 ani nowszej.** Wersje 2.8.6 i 2.8.7 zastępują wybrany przez Ciebie ekran główny ekranem Shelly. Dzieje się tak przy każdym uruchomieniu aplikacji Shelly lub zmianie aplikacji ekranu głównego.

Nie możesz cofnąć aktualizacji z menu Ustawienia Shelly, ponieważ usunięto opcję **Odinstaluj wszystkie aktualizacje**. Zobacz [ostrzeżenie dotyczące firmware](/pl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Instalacja Panel Assistant

<a id="initial-debugging-access"></a>

### Początkowy dostęp do debugowania

Instalacja wymaga debugowania USB. Nie potwierdzono jeszcze żadnego sposobu włączenia go na XL. Nie ustalono też, czy można korzystać z ADB przez sieć na porcie TCP 5555 bez komputera.

1. Zapytaj Shelly, jak włączyć debugowanie USB w Twoim modelu i wersji firmware. [Procedurę dla X2i](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), mniejszego panelu Shelly, potwierdzono tylko na tym modelu.
2. Gdy debugowanie USB zacznie działać przez połączenie USB z transmisją danych, użyj [instalatora USB](/pl/install/install-over-usb/).

<a id="what-to-expect"></a>

## Czego się spodziewać

Na modelu XL nikt jeszcze nie potwierdził, czy działają akcje przypisane do przycisków, wybudzanie po zbliżeniu i przełączanie przekaźnika.

- **Przyciski i wybudzanie po zbliżeniu:** aplikacja panelu obsługuje te funkcje od wersji 1.0.1. Wymagają one [usługi ułatwień dostępu](/pl/install/installing-ha-paneld/#on-the-panel), którą aplikacja włącza przy uruchomieniu.
- **Przekaźnik (wbudowany przełącznik):** wymaga aplikacji panelu w wersji 1.1. Aplikacja udostępnia go tylko wtedy, gdy może odczytywać i zapisywać plik przekaźnika bez uprawnień roota. Przekaźnik nie działa, gdy panel jest zasilany przez USB.
- **Ekran:** [na X2i potwierdzono](/pl/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) możliwość całkowitego wyłączenia ekranu bez uprawnień roota oraz obecność przycisków Wstecz i Ekran główny bez przycisku Ostatnie aplikacje. Nie sprawdzono tego na XL.
- **Ponowne uruchamianie:** nie ustalono, czy można ponownie uruchomić panel z Panel Assistant bez uprawnień roota lub programu pomocniczego z podwyższonymi uprawnieniami.
- **Wbudowana przeglądarka Shelly do Home Assistant:** miała [problemy z wyświetlaniem](https://github.com/home-assistant/frontend/issues/28755) interfejsu Home Assistant w wersji 2025.12 i przedpremierowej wersji 2026.1. Aplikacja korzystająca z systemowego WebView wyświetlała interfejs poprawnie.

<a id="specifications"></a>

## Dane techniczne

[Baza wiedzy Shelly](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                |                                                                                                                                              |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566**, Cortex-A55                                                                                                              |
| Ekran          | 10,1 cala, 1280×800                                                                                                                          |
| Android        | 11                                                                                                                                           |
| ABI            | arm64-v8a                                                                                                                                    |
| WebView        | Google WebView 131.0.6778.105 w zgłoszonej wersji firmware                                                                                   |
| Kanał firmware | **WallDisplayV2**, z wbudowanym AppStore                                                                                                     |
| Dźwięk         | Udokumentowano **cztery mikrofony** i dwa **głośniki** o mocy 2 W każdy. Brak zapisu testu głosowego                                         |
| Czujniki       | Czujnik światła i czujnik zbliżeniowy do wybudzania                                                                                          |
| Przekaźnik     | 1 wyjście                                                                                                                                    |
| Root           | Nieustalone                                                                                                                                  |
| Premiera       | [Premiera w Europie około 10 września 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Dane sprzętowe od właściciela

Na podstawie [danych diagnostycznych i zapisów zdarzeń wejściowych od właściciela](https://github.com/panel-assistant/android/issues/165). Panel identyfikuje się jako **Shelly Blake**.

| Urządzenie wejściowe | Zgłoszone zdarzenia | Co ustalono                                                           |
| -------------------- | ------------------- | --------------------------------------------------------------------- |
| `adc-keys`           | `KEY_F1`–`KEY_F4`   | Cztery przyciski z przodu, od góry do dołu                            |
| `rk805 pwrkey`       | `KEY_F10`           | Przycisk zasilania ekranu                                             |
| `gpio_keys`          | `KEY_F5`, `KEY_F6`  | Zdarzenia ruchu. Przypuszczalnie F5 oznacza zbliżenie, a F6 oddalenie |

- **Czujnik światła:** udostępnia odczyty bez uprawnień.
- **Czujnik zbliżeniowy:** widnieje na liście i nie wymaga uprawnień. Nie potwierdzono skalibrowanych odczytów ani sposobu wybudzania.
- **Plik surowych danych czujnika zbliżeniowego:** nie znaleziono pliku `/sys/class/st_psensor/psensor_value`.
- **Plik przekaźnika:** `/sys/class/strelay/relay1`, odwrócona logika (`0` włącza przekaźnik).
