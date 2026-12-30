---
title: Shelly Wall Display X2
description: Dane sprzętowe Shelly Wall Display X2, panelu o przekątnej 6,9 cala z układem SC7731E i Androidem 8.1, o nazwie kodowej Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 cala, 1440 × 720
support: Nieprzetestowany
root: Nie ustalono dla tego modelu
webview_ships_with: 'Nie ustalono'
webview_can_reach: 'Nie ustalono — brak potwierdzonego sposobu aktualizacji dostawcy WebView dla tego modelu'
released: '2025-01 (szac.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Nie przetestowano żadnego egzemplarza tego modelu.** Zapytaj Shelly, jak włączyć debugowanie USB w swoim modelu z daną wersją firmware. Po włączeniu debugowania użyj [instalatora USB](/pl/install/install-over-usb/) i kabla USB do przesyłania danych.

<a id="initial-debugging-access"></a>

## Początkowy dostęp do debugowania

[Procedurę odblokowania X2i](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) potwierdzono tylko na X2i. Nie ustalono, czy na X2 można przeprowadzić instalację bez komputera przez sieciowe ADB na porcie TCP 5555.

<a id="panel-profile"></a>

## Profil panelu

Od wersji 1.0.10 aplikacji panelu model X2 ma własny profil oparty na firmware Shelly. Działania profilu nie potwierdzono na fizycznym panelu. Aplikacja wybiera go na podstawie podanej niżej nazwy kodowej lub numeru modelu. Panel zgłaszający tylko nazwę płyty głównej, `e500_7731e`, otrzymuje wspólny starszy profil Shelly.

<a id="specifications"></a>

## Dane techniczne

|                             |                                                                                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Numer modelu                | SAWD-2A1XX10EU1                                                                                                                            |
| Nazwa kodowa                | Pegasus                                                                                                                                    |
| Identyfikator urządzenia    | e500_7731e_32u_o                                                                                                                           |
| SoC                         | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                   |
| Wyświetlacz                 | **1440×720**, 6,9 cala                                                                                                                     |
| Android                     | 8.1                                                                                                                                        |
| ABI                         | armeabi-v7a                                                                                                                                |
| Dźwięk                      | Udokumentowano **mikrofon** i **głośnik** o mocy 0,8 W. Nie przetestowano funkcji głosowych                                                |
| Czujniki                    | Udokumentowano czujniki temperatury, wilgotności, światła otoczenia i zbliżenia. Nie zweryfikowano, czy aplikacje mogą odczytywać ich dane |
| Przekaźnik                  | 1 wyjście, zobacz [sterowanie przekaźnikiem](/pl/hardware/panels/shelly/#built-in-sensors-and-relay)                                       |
| Root                        | Nie ustalono                                                                                                                               |
| Kanał aktualizacji firmware | **WallDisplay** (starszy)                                                                                                                  |
| Premiera                    | Styczeń 2025 (szac.)                                                                                                                       |

Aktualizacje firmware i dostęp: [rodzina Wall Display](/pl/hardware/panels/shelly/).

<a id="source"></a>

## Źródło

- [Baza wiedzy Shelly X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Strona prasowa Shelly o CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
