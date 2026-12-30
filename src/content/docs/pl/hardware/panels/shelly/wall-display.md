---
title: Shelly Wall Display (oryginalny)
description: Dane sprzętowe oryginalnego Shelly Wall Display, panelu MT6580 o przekątnej 4 cali z Androidem 7 i nazwą kodową Stargate.
vendor: Shelly
model: Wall Display (oryginalny)
soc: MT6580
android: '7.0'
screen: 4 cale, 480 × 480
support: Badania
root: Nie ustalono. Bazowa kompilacja userdebug, dostęp niepotwierdzony
webview_ships_with: 'Nie ustalono wersji fabrycznej'
webview_can_reach: 'Chromium 119.0.6045.194 z oficjalnego pliku ZIP WebView od Shelly; najwyższa wersja główna dla Androida 7'
released: '2023-09 (szac.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (oryginalny)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Na tym modelu nie można zainstalować Panel Assistant.** Ma Androida 7.0, a minimalna wymagana wersja to Android 8.0. Jeśli masz firmware w wersji 2.3.0 lub nowszej, nadal możesz korzystać z [wbudowanej przeglądarki Home Assistant od Shelly](/pl/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Nie przetestowano żadnego egzemplarza tego modelu. Informacje o firmware i aktualizacjach znajdziesz na [stronie rodziny Wall Display](/pl/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Początkowy dostęp do debugowania

Nie potwierdzono żadnego sposobu włączenia debugowania USB na tym modelu. Nie ustalono też, czy bez komputera można korzystać z ADB przez sieć na porcie TCP 5555.

[Procedurę dla X2i](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) potwierdzono tylko na X2i. Wspólny firmware nie dowodzi, że działa ona również na tym modelu. Poproś Shelly o procedurę dla swojego modelu i wersji firmware.

<a id="specification"></a>

## Specyfikacja

|                               |                                                                                                                                                                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Model                         | SAWD-0A1XX10EU1                                                                                                                                                                                                                            |
| Firmware                      | Nazwa kodowa **Stargate**, identyfikator urządzenia `k400_mt6580_32_n`, starsza ścieżka OTA **WallDisplay**, wspólna z [X2](/pl/hardware/panels/shelly/wall-display-x2/)                                                                   |
| SoC                           | MediaTek **MT6580**                                                                                                                                                                                                                        |
| Wyświetlacz                   | **480×480, kwadratowy**, 4 cale                                                                                                                                                                                                            |
| Android                       | 7.0                                                                                                                                                                                                                                        |
| ABI                           | armeabi-v7a                                                                                                                                                                                                                                |
| Dźwięk                        | Nie ustalono, czy panel ma **mikrofon** lub **głośnik**                                                                                                                                                                                    |
| Czujniki                      | Udokumentowano czujniki temperatury, wilgotności i światła otoczenia. Nie sprawdzono, czy są dostępne przez API Androida                                                                                                                   |
| Przekaźnik                    | 1 wyjście                                                                                                                                                                                                                                  |
| WebView (silnik przeglądarki) | Brak w standardowej aktualizacji OTA. [Osobny plik ZIP od Shelly](/pl/hardware/panels/shelly/#webview) instaluje `com.google.android.webview` **119.0.6045.194**, najnowszą wersję dla Androida 7                                          |
| Root (pełna kontrola)         | Nie ustalono. OTA deklaruje bazową kompilację `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), więc `adb root` może działać, **jeśli** uda się nawiązać połączenie adb. Nie potwierdzono tego na urządzeniu.    |
| Premiera                      | Wrzesień 2023 (szac.). Model po raz pierwszy pokazano w tym samym miesiącu na targach IFA Berlin ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)) |

<a id="source"></a>

## Źródło

[Baza wiedzy Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
