---
title: Sonoff NSPanel Pro 120P
description: Dane sprzętowe Sonoff NSPanel Pro 120P, pionowego panelu 750×1334 z układem Rockchip RK3326-S i wbudowanym radiem Zigbee.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 cala, 750 × 1334, pionowo, dostępny układ poziomy
support: Pełne
root: userdebug, bez hasła adb; su do wyłączania podświetlenia
webview_ships_with: 'Chromium 129.0.6668.70 w firmware 4.0.12; nie ustalono wersji dla innych wydań firmware'
webview_can_reach: 'Chromium 138 — potwierdzona ręczna instalacja na otwartym firmware userdebug; najwyższa główna wersja dla Androida 8/9'
released: '2024-08 (szac.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**120P** to wysoki wariant [Sonoff NSPanel Pro](/pl/hardware/panels/sonoff/), nazwany od europejskiej puszki ściennej 120 mm. Jest w pełni obsługiwany.

Na [stronie NSPanel Pro](/pl/hardware/panels/sonoff/) opisano dostęp do roota, aktualizację WebView i Zigbee. Aby wybrać rozmiar, [porównaj go z kwadratowym 86P](/pl/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Włącz debugowanie

Aby instalować aplikacje z komputera, wykonaj [kroki konfiguracji adb dla NSPanel Pro](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access). Najpierw spróbuj połączyć się przez sieć. Dostępność adb przez sieć (port TCP 5555) zależy od zainstalowanego firmware.

:::caution
Na jednym egzemplarzu 120P podłączenie zasilania przez port USB uruchomiło fabryczną aktualizację, która usunęła aplikacje i ustawienia panelu. Używaj USB tylko wtedy, gdy dostęp przez sieć jest niemożliwy i masz wszystko, czego potrzebujesz do ponownej konfiguracji panelu. Port jest ukryty wewnątrz obudowy.
:::

<a id="specification"></a>

## Specyfikacja

|                  |                                                                                                                                                                                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC              | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, drzewo urządzeń `rockchip,px30`)                                                                                                    |
| CPU              | 4× **Cortex-A35**, do **1,512 GHz** (408 MHz w bezczynności)                                                                                                                           |
| GPU              | **Mali-G31**                                                                                                                                                                           |
| Wyświetlacz      | **750×1334** pionowo, **240 dpi** (wartość wymuszona 250); dostępny układ poziomy; około 1 cm węższy i dłuższy niż w [86P](/pl/hardware/panels/sonoff/nspanel-pro-86p/)                |
| RAM              | **2 GB** (do dyspozycji około 1960 MB)                                                                                                                                                 |
| Pamięć masowa    | eMMC; `/data` około 3,5 GB                                                                                                                                                             |
| Android          | 8.1 (API 27)                                                                                                                                                                           |
| ABI              | arm64-v8a                                                                                                                                                                              |
| Łączność radiowa | **Zigbee 3.0** (koordynator Silicon Labs EFR32, zobacz [bramkę Zigbee](/pl/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Brak NFC, IR, Ethernetu i łączności komórkowej. |
| Dźwięk           | Wbudowany **mikrofon** i **głośnik**; mikrofon współpracuje z [asystentem głosowym](/pl/manage/voice-assistant/)                                                                       |
| Premiera         | Około 14 sierpnia 2024 r. (szac., [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                      |

Linia NSPanel Pro zapewnia **podstawowy poziom wydajności** wśród w pełni obsługiwanych paneli. Zobacz, [czego możesz oczekiwać od swojego pulpitu](/pl/hardware/panels/sonoff/#performance-expectations), i sprawdź [porównanie wydajności](/pl/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Sprawdź, który masz model

Uruchom `adb shell getprop ro.product.version`. W modelu 120P odpowiedź zaczyna się od `NSPanel120P_`. Pomiń `ro.product.model` i `ro.product.device`, bo 86P zwraca tę samą wartość `px30_evb`.

<a id="firmware-differences"></a>

## Różnice w firmware

- **Czujnik zbliżeniowy:** w firmware 4.x zgłasza tylko dwa stany — blisko lub daleko. Zobacz [Czujniki](/pl/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Pełny ROM:** na [stronie firmware](/pl/hardware/firmware/nspanel-pro/) wymieniono tylko wersję **4.0.12**. Pozostałe wydania to aktualizacje częściowe (różnicowe) lub aktualizacje samych aplikacji.

<a id="also-sold-as"></a>

## Sprzedawany także jako

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Model 86P jest również sprzedawany jako Gen1. [NSPanel Pro Gen2](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/) oraz płyty Tuya S6E i T6E to odrębne urządzenia.
