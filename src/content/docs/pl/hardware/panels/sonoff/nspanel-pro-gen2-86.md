---
title: Sonoff NSPanel Pro Gen2 86
description: Dane sprzętowe Sonoff NSPanel Pro Gen2 86, modelu NSPanel Pro z dwoma przekaźnikami, działającego na tej samej platformie Rockchip i tej samej linii oprogramowania układowego co 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 cala, 480 × 480
support: Tylko zgłoszenie właściciela
root: Tak, kompilacja userdebug z su (zgłoszenie właściciela)
webview_ships_with: '131.0.6778.200 w wersji oprogramowania 4.10.0 (według relacji jednego właściciela)'
webview_can_reach: '155.0.8059.39 po instalacji przez adb install (według relacji jednego właściciela)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: Zgłoszenie dotyczy sprzętu i zbliżenia. Nie opisuje pulpitu.
      - behavior: proximity
        outcome: fails
        notes: W profilu NSPanel Pro pierwszej generacji czujnik zbliżenia działał jako czujnik binarny Androida. Po przeniesieniu obu egzemplarzy do profilu Gen2 w wersji 1.0.6 zapisana kalibracja przestała działać i nie można było ukończyć konfiguracji z przewodnikiem. Surowa wartość w /sys/class/st_psensor/psensor_value reaguje na zmianę odległości.
    limitations:
      - Aplikacja panelu Sonoff po uruchomieniu usuwała usługę ułatwień dostępu Panel Assistant, więc właściciel pozostawia aplikację Sonoff wyłączoną.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Początkowy dostęp do debugowania

1. Włącz **tryb programisty eWeLink** w aplikacji eWeLink na telefonie, a nie na panelu. Skorzystaj z [instrukcji dla oprogramowania układowego w wersji 1.3.2 i nowszych](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access), ponieważ nie udokumentowano położenia portu USB w Gen2.
2. W ten sposób włączysz **sieciowe ADB na porcie TCP 5555** i debugowanie USB. Obie funkcje włączają się ponownie po każdym restarcie.
3. [Zainstaluj przez sieć](/pl/install/installing-ha-paneld/#over-the-network).

Tę procedurę potwierdzono na podstawie analizy międzynarodowych wersji oprogramowania układowego od `4.8.0` do `4.9.6`, bez testów na panelu. Informacje o testach na rzeczywistych panelach pochodzą wyłącznie ze zgłoszeń właścicieli korzystających z wersji `4.6.0` i `4.7.0`. Jeśli panel się zawiesi, zobacz [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Co działa

- **Instalacja:** jeden z właścicieli zgłosił, że jeszcze przed wydaniem wersji 1.0.5 aplikacji panelu instalacja przebiegła bez problemów i aplikacja działała poprawnie. Jeden z właścicieli ma też wersję 1.0.6 zainstalowaną na dwóch panelach.
- **Przekaźniki:** aplikacja panelu Panel Assistant w wersji 1.0.5 lub nowszej rozpoznaje Gen2 i steruje oboma przekaźnikami. Są widoczne jako `switch.<panel>_relay_1` i `_relay_2`.
- **Zigbee:** aplikacja panelu nie umożliwia sterowania Zigbee w Gen2. Brakuje dostępnego w 86P [przełącznika routera Zigbee](/pl/hardware/panels/sonoff/#zigbee-gateway), który pozwala rozszerzyć zasięg sieci Zigbee.
- **Zbliżenie (wybudzanie, gdy się zbliżasz):** użyj aplikacji panelu w wersji 1.0.7 lub nowszej, a następnie uruchom [konfigurację z przewodnikiem](/pl/manage/adaptive-proximity/#guided-setup). Wersja 1.0.7 dodaje do profilu Gen2 czujniki światła i zbliżenia oraz pozwala ponownie wykorzystać zapisaną kalibrację, jeśli jest zgodna.
- **Zbliżenie w wersji 1.0.6:** po przejściu z profilu pierwszej generacji właściciel nie mógł ukończyć konfiguracji na dwóch panelach. Żadne z przytoczonych tu zgłoszeń właścicieli nie dotyczy wersji 1.0.7.

Jeśli Twój Gen2 zachowuje się inaczej, wyślij [zgłoszenie błędu lub raport dla pomocy technicznej](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Dane techniczne

Panel do europejskiej puszki ściennej 86 mm jest sprzedawany jako NSPanel Pro Gen2 w kolorze czarnym (NSPanel86PB-Relay) lub białym (NSPanel86PW-Relay). Starszy model 86P działa pod kontrolą Androida 8.1.

|             |                                                                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | Rockchip **RK3326-S**: 4× Cortex-A35 do 1,5 GHz, Mali-G31 (według producenta)                                                                 |
| Ekran       | **Kwadratowy 480×480**, 3,95 cala (według producenta)                                                                                         |
| RAM         | 2 GB (według producenta)                                                                                                                      |
| Pamięć      | 32 GB eMMC (według producenta)                                                                                                                |
| Android     | **11** (API 30), kompilacja `userdebug` z `su`, SELinux w trybie permissive (według właściciela)                                              |
| Przekaźniki | **Dwa**, 5 A na kanał, maksymalnie 10 A łącznie przy obciążeniu rezystancyjnym (według producenta)                                            |
| Łączność    | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, w [86P](/pl/hardware/panels/sonoff/nspanel-pro-86p/) jest MG21), dwuzakresowe Wi-Fi, Bluetooth LE |
| Dźwięk      | **Mikrofon** i **głośnik** (według producenta). Mikrofon przeszedł test głosowy na obu egzemplarzach właściciela                              |
| Czujniki    | Światła i zbliżenia (według producenta)                                                                                                       |
| Źródło      | [Strona produktu Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)            |

<a id="reported-by-an-owner"></a>

## Dane zgłoszone przez właściciela

W [zgłoszeniu android #227](https://github.com/panel-assistant/android/issues/227) fxsml podał poniższe dane z dwóch egzemplarzy.

|                                                           | Gen2 86 (oba egzemplarze)                                                                                               |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Oprogramowanie układowe                                   | `ns_relay_4.6.0` na jednym, `ns_relay_4.7.0` na drugim                                                                  |
| Produkt                                                   | `PX30_Android11`                                                                                                        |
| Światło i zbliżenie                                       | `2-0048`: `ls_stk3acx` i `ps_stk3acx` (Sensortek)                                                                       |
| Dotyk                                                     | `1-002e`: `chsc_cap_touch`                                                                                              |
| Sygnał zbliżenia                                          | Binarna wartość 0 lub 1 z czujnika Androida. Surowa wartość o szerszym zakresie w `/sys/class/st_psensor/psensor_value` |
| [System WebView](/pl/hardware/guides/update-the-webview/) | Zainstalowana wersja 131.0.6778.200                                                                                     |

Wartość spoczynkowa czujnika zbliżenia różni się między egzemplarzami, więc liczy się tylko zmiana względem wartości spoczynkowej.

Inny właściciel, pete1, [podaje na forum eWeLink](https://forum.ewelink.cc/t/209666), że oprogramowanie `4.10.0` zawiera WebView 131.0.6778.200. Po zastąpieniu go wersją 155.0.8059.39 za pomocą `adb install` aplikacja Home Assistant przestała się nieoczekiwanie zamykać.
