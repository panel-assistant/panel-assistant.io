---
title: Sonoff NSPanel Pro 86P
description: Dane sprzętowe Sonoff NSPanel Pro 86P, kwadratowego panelu 480×480 z Rockchip PX30 i wbudowanym radiem Zigbee.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 cale, 480 × 480, tylko pionowo
support: Pełne
root: userdebug, bez hasła adb; su do wyłączenia podświetlenia
webview_ships_with: 'Chromium 107 w firmware 1.5.0 i 3.5.1; 131 w 4.0.12'
webview_can_reach: 'Chromium 138 — potwierdzona ręczna instalacja na otwartym firmware userdebug; najwyższa wersja główna dla Androida 8/9'
released: '2022-09 (szac.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Włącz debugowanie

Aby podłączyć komputer, postępuj zgodnie z [instrukcją włączania debugowania w NSPanel Pro](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access) dla swojej wersji firmware. Najpierw spróbuj połączenia sieciowego, ponieważ port USB znajduje się wewnątrz obudowy. Jeśli panel nie łączy się przez sieć, skorzystaj z instrukcji dla USB.

Na [stronie NSPanel Pro](/pl/hardware/panels/sonoff/) opisano też aktualizację WebView, diodę LED, czujniki, Zigbee i nietypowe zachowania firmware.

<a id="specifications"></a>

## Specyfikacja

|          |                                                                                                                                                                                                    |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **PX30**                                                                                                                                                                                  |
| CPU      | 4× **Cortex-A35** do **1,512 GHz**                                                                                                                                                                 |
| GPU      | **Mali-G31**                                                                                                                                                                                       |
| Ekran    | **Kwadratowy 480×480** (1:1), około 4 cali, 160 dpi (mdpi, fizyczna gęstość około 170 ppi), 60 Hz, obszar **480×480 dp**                                                                           |
| RAM      | **2 GB** (dostępne około 1960 MB)                                                                                                                                                                  |
| Pamięć   | eMMC; `/data` około 3,5 GB                                                                                                                                                                         |
| Android  | 8.1 (API 27)                                                                                                                                                                                       |
| ABI      | arm64-v8a                                                                                                                                                                                          |
| Łączność | **Zigbee 3.0** ([koordynator Silicon Labs EFR32](/pl/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Bez NFC, IR, Ethernetu i łączności komórkowej.                                    |
| Dźwięk   | Wbudowany **mikrofon** i **głośnik**. Mikrofon współpracuje z [asystentem głosowym](/pl/manage/voice-assistant/)                                                                                   |
| Premiera | Rozpoczęcie wysyłki planowano na 20 września 2022 r. ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

Spośród w pełni obsługiwanych paneli modele z serii NSPanel Pro mają najniższą wydajność. Zobacz [porównanie wydajności](/pl/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Sprawdź, który model masz

**86P** to kwadratowy NSPanel Pro pierwszej generacji, nazwany od europejskiej puszki ściennej 86 mm. [120P](/pl/hardware/panels/sonoff/nspanel-pro-120p/) ma wyższą, prostokątną obudowę. [NSPanel Pro Gen2 86](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/) też jest kwadratowy, ale ma dwa przekaźniki i działa na Androidzie 11.

- **86P czy 120P — sprawdzanie w systemie:** uruchom `adb shell getprop ro.product.version`. W przypadku 86P zobaczysz `NSPanel86P_x.y.z` lub w niektórych wersjach firmware `s6_android_x.y.z`. Pomiń `ro.product.model` i `ro.product.device`, ponieważ oba panele zwracają `px30_evb`.
- **Numery modeli Sonoff:** **NSPanel86PW** jest biały, a **NSPanel86PB** ciemnoszary ([lista modeli Sonoff](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Sprzedawany również jako:** NSPanel Pro 86 i NSPanel Pro Gen1. Model 120P też jest sprzedawany jako Gen1.
- **Inne nazwy:** SN-RKPX30-NSP-01 i nspanel-pro. W ofertach 86P czasem pojawia się nazwa NSPanel120P, więc sprawdź, czy ekran jest kwadratowy.

Płyty Tuya S6E i T6E to inny sprzęt. Urządzenie, które prawdopodobnie było modelem S6E, po wymianie firmware [również zwracało `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736).

<a id="firmware"></a>

## Oprogramowanie układowe

W wykazie pełnych obrazów ROM znajdują się wersje do **3.0.0** włącznie oraz **4.0.12**. Pozostałe wydania na [stronie firmware](/pl/hardware/firmware/nspanel-pro/) to aktualizacje różnicowe lub aktualizacje samej aplikacji.

Oprogramowanie układowe **4.0.12** przywróciło w 86P [odczyty odległości z czujnika zbliżeniowego](/pl/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
