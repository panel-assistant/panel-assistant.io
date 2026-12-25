---
title: Meta Portal Mini
description: Skonfiguruj Panel Assistant na nieprzetestowanym 8-calowym modelu Meta Portal Mini i poznaj jego dane techniczne.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 cali, 1280 × 800
support: Nieprzetestowany
root: Root nie jest wymagany. Przełącznik ADB firmy Meta powinien wystarczyć
webview_ships_with: 'Brak potwierdzonych informacji dla tego modelu'
webview_can_reach: 'Nie ustalono. Oprogramowanie układowe dopuszcza tylko WebView firmy Meta, więc tylko Meta może podnieść jego wersję. Wynika to z analizy oprogramowania układowego i nie zostało jeszcze sprawdzone na urządzeniu'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Model nieprzetestowany.** Panel Assistant nie był jeszcze uruchamiany na żadnym urządzeniu Portal Mini.

Wykonaj kroki opisane dla modelu [Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/). Powinny zadziałać również tutaj.

<a id="set-it-up"></a>

## Konfiguracja

1. Przeczytaj sekcję [Przed zakupem](/pl/hardware/panels/meta/portal-10-gen2/#before-you-buy). Musisz pozostać zalogowany na swoim koncie na Facebooku, bo w przeciwnym razie ponowne włączenie ADB może być niemożliwe.
2. [Włącz ADB](/pl/hardware/panels/meta/portal-10-gen2/#enabling-adb) (debugowanie USB). Domyślnie wyłącza się po ponownym uruchomieniu.
3. [Zainstaluj Panel Assistant](/pl/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Domyślna wartość ustawienia **Powiększenie (%)** w modelu Portal Mini to 100, a nie 85. Zmień ją tylko wtedy, gdy pulpit wyświetla się nieprawidłowo.
4. Opcjonalnie włącz w aplikacji panelu ustawienie **Nie wyłączaj ADB przez USB**. Po ponownym uruchomieniu może ono przywrócić debugowanie USB, ale nie debugowanie przez sieć.

Zwykłe [aktualizacje](/pl/hardware/panels/meta/portal-10-gen2/#updates) nie wymagają debugowania ani przez USB, ani przez sieć.

Następnie sprawdź, [co działa](/pl/hardware/panels/meta/portal-10-gen2/#what-works), i zapoznaj się z [obecnymi ograniczeniami](/pl/hardware/panels/meta/portal-10-gen2/#current-limitations) oraz [informacjami o prywatności](/pl/hardware/panels/meta/portal-10-gen2/#privacy).

[Przywracanie ustawień fabrycznych](/pl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) stosuj tylko w ostateczności. Usuwa ono wszystko, w tym aplikację panelu i jej ustawienia. Ponowna konfiguracja wymaga zalogowania się w serwisie Meta.

Według jednego z właścicieli Portal Mini identyfikuje się jako `omni`, więc otrzymuje [profil rodziny Meta Portal](/pl/hardware/panels/meta/#how-to-tell-which-model-you-have). Jeśli masz ten model, [zgłoś nazwę kodową urządzenia](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

<a id="hardware"></a>

## Sprzęt

|                       | Portal Mini                                          |
| --------------------- | ---------------------------------------------------- |
| Ekran                 | 8 cali, 1280×800                                     |
| SoC                   | Qualcomm QCS605                                      |
| RAM                   | 3 GB LPDDR4X                                         |
| Pamięć masowa         | 8 GB                                                 |
| Android               | 10                                                   |
| Dźwięk                | Głośnik, obecność mikrofonów niepotwierdzona         |
| Łączność              | Wi-Fi 5, Bluetooth 5.0, USB-C za maskownicą głośnika |
| Wprowadzenie na rynek | 2019                                                 |

<a id="firmware"></a>

## Oprogramowanie układowe

Kompilacje znajdziesz w [katalogu oprogramowania układowego modelu Portal Mini](/pl/hardware/firmware/builds/meta-portal-mini-8/).

Według informacji od społeczności wykorzystanie luki przetestowano na oprogramowaniu układowym `3051355900018050`. Chodzi o lukę [CVE-2026-43499](/pl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant nie wymaga tego exploita, a zespół Panel Assistant go nie testował.

<a id="sources"></a>

## Źródła

- [TechInsights, demontaż i analiza urządzenia Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): procesor QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): ekran, pamięć, pamięć masowa, wersja Androida, łączność i rok wprowadzenia na rynek.
