---
title: Shelly Wall Display X1i
description: Dane sprzętowe Shelly Wall Display X1i, panelu RK3326-S o przekątnej 4 cali z Androidem 11 i nazwą kodową Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 cale, 720 × 720
support: Nieprzetestowany
root: Nie ustalono dla tego modelu
webview_ships_with: 'Nie ustalono'
webview_can_reach: 'Nie ustalono — brak potwierdzonego sposobu aktualizacji dostawcy WebView dla tego modelu'
released: '2026-07 (szac.)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Pozostań przy firmware 2.8.5 lub starszym]
**Na razie nie aktualizuj firmware do wersji 2.8.6 ani nowszej.**

Wersje 2.8.6 i 2.8.7 zastępują Panel Assistant ekranem głównym Shelly. Dzieje się tak za każdym razem, gdy uruchamia się launcher Shelly lub zmienia się aplikacja ekranu głównego. Usuwają też opcję **Odinstaluj wszystkie aktualizacje**, więc nie można wrócić do poprzedniej wersji z poziomu ustawień Shelly.

Zobacz [Aktualne firmware i zgodność](/pl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Nie przetestowano żadnego egzemplarza tego modelu.**

<a id="initial-debugging-access"></a>

## Początkowy dostęp do debugowania

Nie zweryfikowano sposobu włączania debugowania USB na X1i.

1. Zapytaj Shelly, jak włączyć debugowanie USB na swoim modelu z używaną wersją firmware. [Procedurę odblokowania X2i](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) potwierdzono tylko na X2i.
2. Gdy debugowanie USB i przesyłanie danych przez USB będą działać, użyj [instalatora USB](/pl/install/install-over-usb/).

**Sieciowe ADB na porcie TCP 5555 bez komputera: nie ustalono.**

<a id="what-to-expect"></a>

## Czego się spodziewać

Od wersji 1.0.10 aplikacji panelowej model X1i ma własny profil oparty na profilu [X2i](/pl/hardware/panels/shelly/wall-display-x2i/). Na X1i nie potwierdzono żadnej z poniższych funkcji:

- Ekran można całkowicie wyłączyć bez roota.
- Działają przyciski Wstecz i Ekran główny. Nie ma przycisku Ostatnie.
- Dostępne są maksymalnie dwa przekaźniki (wyjścia przełączane), jeśli aplikacja może bez roota odczytywać i zapisywać pliki przekaźników. W przeciwnym razie użyj [integracji Shelly w Home Assistant](/pl/hardware/panels/shelly/#built-in-sensors-and-relay).

<a id="hardware"></a>

## Sprzęt

|                             |                                                                                                                                                                              |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nazwa kodowa firmware       | **Cally**                                                                                                                                                                    |
| SoC                         | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                            |
| Wyświetlacz                 | **720×720, kwadratowy**, 4 cale                                                                                                                                              |
| Android                     | 11                                                                                                                                                                           |
| ABI                         | arm64-v8a                                                                                                                                                                    |
| Kanał aktualizacji firmware | **WallDisplayV2**, z wbudowanym AppStore                                                                                                                                     |
| Dźwięk                      | Dokumentacja wymienia **mikrofon** i **głośnik** 1 W. Nie przetestowano funkcji głosowych                                                                                    |
| Czujniki                    | Dokumentacja wymienia czujnik światła otoczenia i czujnik zbliżeniowy. Nie sprawdzono, czy aplikacje mogą odczytywać ich wskazania. Brak czujników temperatury i wilgotności |
| Przekaźnik                  | Wymienna podstawa: standardowo 1 wyjście, opcjonalna podstawa z 2 wyjściami                                                                                                  |
| Root                        | Nie ustalono                                                                                                                                                                 |

<a id="source"></a>

## Źródło

[Baza wiedzy Shelly Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
