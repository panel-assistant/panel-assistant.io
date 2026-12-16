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
webview_ships_with: '131.0.6778.200 na dwóch egzemplarzach właściciela; nie ustalono, czy jest to wersja fabryczna'
webview_can_reach: 'Nie ustalono dla tego modelu'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dwa przekaźniki)
    firmware:
      build: ns_relay_4.6.0 i ns_relay_4.7.0 (dwa egzemplarze), produkt PX30_Android11, userdebug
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
        notes: Czujnik działał jako binarny czujnik Androida pod profilem NSPanel Pro pierwszej generacji. Po przeniesieniu obu egzemplarzy do profilu Gen2 w wersji 1.0.6 zapisana kalibracja przestała obowiązywać i nie można było ukończyć konfiguracji z przewodnikiem. Surowa wartość w /sys/class/st_psensor/psensor_value reaguje na zmianę odległości.
    limitations:
      - Aplikacja panelu Sonoff po uruchomieniu usuwała usługę ułatwień dostępu Panel Assistant, więc właściciel pozostawia aplikację Sonoff wyłączoną.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Nowy produkt na tej samej platformie.** Gen2 86 to model z dwoma przekaźnikami z [rodziny NSPanel Pro](/pl/hardware/panels/sonoff/). Korzysta z tej samej linii wersji oprogramowania układowego co [86P](/pl/hardware/panels/sonoff/nspanel-pro-86p/), ale działa pod Androidem 11 zamiast 8.1. Od wersji 1.0.5 aplikacji panelu ma własny profil NSPanel Pro Gen2, który rozpoznaje identyfikator produktu `PX30_Android11` i steruje oboma przekaźnikami. Właściciel fxsml zainstalował Panel Assistant 1.0.6 na dwóch egzemplarzach Gen2 i przekazał poniższe informacje. Dziękujemy, fxsml. Jeśli twój Gen2 zachowuje się inaczej, przyda się [zgłoszenie błędu lub raport diagnostyczny](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff sprzedaje NSPanel Pro Gen2 86 jako nowy panel do europejskiej puszki ściennej 86 mm, w kolorze czarnym (NSPanel86PB-Relay) lub białym (NSPanel86PW-Relay). W porównaniu z 86P zmieniono osprzęt przy zachowaniu tej samej platformy. Model ma dwa przekaźniki, nowsze radio Zigbee i wariant układu Rockchip RK3326-S. Zacznij od [strony rodziny](/pl/hardware/panels/sonoff/), gdzie wspólnie opisano między innymi dostęp do roota, aktualizacje WebView i bramkę Zigbee. Jeśli stwierdzisz różnicę w modelu Gen2, warto ją zgłosić.

## Początkowy dostęp do debugowania

Sprawdzone międzynarodowe wersje firmware (od `4.8.0` do `4.9.6`) korzystają z tej samej procedury włączania trybu programisty eWeLink co [oryginalne modele 86P i 120P z firmware 4.x](/pl/hardware/panels/sonoff/#uzyskiwanie-dostępu-adb-i-root). Włączenie trybu programisty aktywuje **sieciowe ADB na porcie TCP 5555** i debugowanie USB, zapisuje to ustawienie w `vendor_storage` Rockchip i stosuje je ponownie po każdym restarcie.

Informacje z działającego sprzętu nadal pochodzą z relacji właściciela dla `4.6.0` i `4.7.0`. Zachowanie wersji od `4.8.0` do `4.9.6` zweryfikowano na podstawie analizy firmware, bez testów na sprzęcie. Jeśli panel się zawiesi, zobacz [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Sprzedawany również jako

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type (panel sterowania inteligentnym domem z dwoma przekaźnikami, typ 86).

|             |                                                                                                                                                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | Rockchip **RK3326-S**: 4× Cortex-A35 do 1,5 GHz, Mali-G31 (według producenta)                                                                                  |
| Ekran       | **Kwadratowy 480×480**, 3,95 cala (według producenta)                                                                                                          |
| RAM         | 2 GB (według producenta)                                                                                                                                       |
| Pamięć      | 32 GB eMMC (według producenta)                                                                                                                                 |
| Android     | **11** (API 30), kompilacja `userdebug` z `su`, SELinux w trybie permissive (według właściciela)                                                               |
| Przekaźniki | **Dwa**, 5 A na kanał, maksymalnie 10 A łącznie przy obciążeniu rezystancyjnym (według producenta). Profil Gen2 steruje nimi od wersji 1.0.5 aplikacji panelu. |
| Łączność    | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, w 86P jest MG21), dwuzakresowe Wi-Fi, Bluetooth LE                                                                 |
| Czujniki    | Czujniki światła i zbliżenia, głośnik i mikrofon (według producenta)                                                                                           |
| Źródło      | [Strona produktu Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                             |

<a id="reported-by-an-owner"></a>

## Dane zgłoszone przez właściciela

W [zgłoszeniu android #227](https://github.com/panel-assistant/android/issues/227) fxsml opisał dwa egzemplarze Gen2 86 z przekaźnikami, jeden z oprogramowaniem układowym `ns_relay_4.6.0`, a drugi z `ns_relay_4.7.0`. Poniższe dane są zgodne dla obu egzemplarzy i w kilku miejscach różnią się od danych [pierwszej generacji NSPanel Pro](/pl/hardware/panels/sonoff/).

|                         | Gen2 86 (oba egzemplarze)                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Oprogramowanie układowe | `ns_relay_4.6.0` i `ns_relay_4.7.0`                                                                                      |
| Android                 | 11 (API 30), `userdebug`, dostępne `su`, SELinux w trybie permissive                                                     |
| Produkt                 | `PX30_Android11`                                                                                                         |
| Światło i zbliżenie     | `2-0048`: `ls_stk3acx` i `ps_stk3acx` (Sensortek). Pierwsza generacja używa `2-0046` `stk3a5x`.                          |
| Dotyk                   | `1-002e`: `chsc_cap_touch`                                                                                               |
| Sygnał zbliżenia        | Binarna wartość 0 lub 1 z czujnika Androida. Surowa wartość o szerszym zakresie w `/sys/class/st_psensor/psensor_value`. |
| Systemowy WebView       | Zainstalowano 131.0.6778.200. Nie ustalono, czy to wersja fabryczna, czy wynik aktualizacji.                             |

Wartość spoczynkowa czujnika zbliżenia różni się między egzemplarzami, tak jak w panelach pierwszej generacji, więc liczy się tylko zmiana względem spoczynku. Na egzemplarzu z wersją 4.7.0 surowa wartość wynosiła około 5780 bez nikogo przed panelem, około 7950 przy osobie stojącej w odległości pozwalającej obsługiwać panel oraz od 28 000 do 36 000 przy dłoni oddalonej o około 10 cm.

W wersji 1.0.6 na żadnym z dwóch egzemplarzy nie można było ukończyć konfiguracji czujnika zbliżenia z przewodnikiem po zmianie profilu z NSPanel Pro pierwszej generacji na Gen2. Aplikacja panelu w wersji 1.0.7 zawiera profil Gen2 w rewizji 1.0.2, który deklaruje mikrofon oraz czujniki światła i zbliżenia. Aplikacja może też ponownie użyć zgodnej kalibracji zbliżenia zapisanej dla tego samego czujnika w poprzednim profilu. Zgłoszenie dotyczące obu egzemplarzy pochodzi sprzed tych zmian.

<a id="what-carries-over-from-the-86p"></a>

## Co Gen2 ma wspólnego z 86P

Sonoff wydaje oprogramowanie układowe dla Gen2 i paneli pierwszej generacji w ramach jednej linii wersji. Wydanie 4.7.0 obejmuje obie generacje. <span lang="en">Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so installation, the dashboard, screen control and the shared NSPanel Pro behaviour work as on the 86P, and an owner has confirmed this on a Gen2.</span> Od wersji 1.0.5 Gen2 ma własny profil, który dodaje obsługę przekaźników. Wersja Androida, układ czujników i kontroler dotyku różnią się od 86P, zgodnie z danymi powyżej.
