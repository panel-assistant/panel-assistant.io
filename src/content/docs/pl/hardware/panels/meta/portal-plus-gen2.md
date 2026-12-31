---
title: Meta Portal+ (2. generacja)
description: Dane sprzętowe i linki do instrukcji konfiguracji Meta Portal+ (2. generacja), 14-calowego modelu z 2021 roku, którego nie przetestowano z Panel Assistant.
vendor: Meta
model: Portal+ (2. gen.)
soc: Nie opublikowano
android: '10'
screen: 14 cali, 2160 × 1440
support: Nieprzetestowany
root: Uprawnienia roota nie są wymagane. Przełącznik ADB firmy Meta powinien wystarczyć
webview_ships_with: 'Brak potwierdzonych informacji dla tego modelu'
webview_can_reach: 'Nie ustalono. Oprogramowanie układowe dopuszcza tylko WebView firmy Meta, więc tylko Meta może podnieść jego wersję. Wynika to z analizy oprogramowania układowego i nie zostało jeszcze sprawdzone na urządzeniu.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. generacja)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Nieprzetestowany z Panel Assistant.**

Wykonaj czynności opisane dla przetestowanego modelu [Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/). Powinny się sprawdzić również tutaj, ponieważ oba modele korzystają z tego samego oprogramowania firmy Meta na Androidzie 10.

<a id="setup-and-use"></a>

## Konfiguracja i użytkowanie

1. Przeczytaj sekcję [Przed zakupem](/pl/hardware/panels/meta/portal-10-gen2/#before-you-buy). Konto Meta musi pozostać zalogowane, a przy domyślnych ustawieniach po ponownym uruchomieniu tracisz dostęp do ADB.
2. [Włącz ADB](/pl/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Zainstaluj Panel Assistant](/pl/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opcjonalnie, jeśli używasz profilu rodziny Meta Portal, na ekranie **Konfiguracja** w ustawieniach zaawansowanych sekcji **System** włącz opcję **Pozostaw włączone ADB przez USB**. Po ponownym uruchomieniu może ona ponownie włączyć debugowanie przez USB, ale nie debugowanie przez sieć.
5. [Prześlij nazwę kodową urządzenia](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md), którą zgłasza Twój Portal. Nie widzieliśmy jeszcze nazwy zgłaszanej przez ten model.

Aplikacja sama [wybiera profil](/pl/hardware/panels/meta/#how-to-tell-which-model-you-have). Jeśli Twój Portal+ zgłasza `cipher` lub `omni`, aplikacja używa profilu rodziny Meta Portal. W pozostałych przypadkach używa profilu ogólnego.

Według ustaleń społeczności nazwa kodowa tego modelu to `cipher`. W wersjach wcześniejszych niż 1.1.0-rc2 Panel Assistant nie wyłącza weryfikacji aplikacji przez firmę Meta na urządzeniach `cipher`, więc aktualizacje aplikacji mogą zostać odrzucone.

W ostateczności można skorzystać z instrukcji [przywracania ustawień fabrycznych](/pl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) dla modelu 10". Powinna działać również tutaj. Przywrócenie ustawień fabrycznych usuwa wszystkie dane, a ponowna konfiguracja wymaga zalogowania się na konto Meta.

<a id="hardware"></a>

## Sprzęt

|            | Portal+ (2. generacja)                                          |
| ---------- | --------------------------------------------------------------- |
| Ekran      | 14 cali, 2160×1440, orientacja pozioma, odchylana podstawka     |
| SoC        | Nie opublikowano                                                |
| Kamera     | 12 MP, pole widzenia 131°                                       |
| Dźwięk     | Cztery mikrofony, dwa głośniki i subwoofer                      |
| Prywatność | Przycisk wyłączania kamery i mikrofonu, wbudowana osłona kamery |
| Sieć       | Dwuzakresowe Wi-Fi, Bluetooth 5.1                               |

Dla porównania zobacz [specyfikację modelu 10"](/pl/hardware/panels/meta/portal-10-gen2/#specifications). Model z obrotowym ekranem o przekątnej 15,6 cala to [Portal+ (1. generacja)](/pl/hardware/panels/meta/portal-gen1/).

<a id="firmware"></a>

## Oprogramowanie układowe

W [katalogu oprogramowania układowego](/pl/hardware/firmware/builds/meta-portal-plus-gen2/) znajdziesz listę kompilacji i linki do pobrania.

Według ustaleń społeczności wykorzystanie luki CVE-2026-43499 przetestowano na oprogramowaniu układowym `4051355900018050` z jądrem `4.9.227-perf+`. Panel Assistant nie wymaga wykorzystania tej luki i nie testowaliśmy tej metody. Zobacz [ograniczenia i źródło](/pl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Źródła

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) i [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): ekran, kamera, funkcje ochrony prywatności i moduły radiowe.
- [Meta for Developers: konfiguracja urządzenia Portal pod kątem aplikacji na Androida](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): wersja Androida i procedura włączania ADB.
