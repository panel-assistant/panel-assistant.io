---
title: Meta Portal Go
description: Czego można się spodziewać po uruchomieniu Panel Assistant na Meta Portal Go, 10,1-calowym modelu z 2021 roku zasilanym z akumulatora. Model nie został jeszcze przetestowany.
vendor: Meta
model: Portal Go
soc: Nie opublikowano
android: '10'
screen: 10,1 cala, 1280 × 800
support: Nieprzetestowany
root: Uprawnienia roota nie są wymagane. Powinien wystarczyć przełącznik ADB firmy Meta
webview_ships_with: 'Brak potwierdzonych informacji dla tego modelu'
webview_can_reach: 'Nie ustalono — oprogramowanie układowe akceptuje tylko WebView firmy Meta, więc tylko Meta może podnieść jego wersję. Wynika to z analizy oprogramowania układowego. Nie sprawdzono tego jeszcze na urządzeniu'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Nieprzetestowany:** na żadnym urządzeniu Portal Go nie uruchomiono jeszcze Panel Assistant. Poniższe linki prowadzą do instrukcji dla przetestowanego przez nas modelu [Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/). Większość wskazówek powinna mieć zastosowanie również tutaj, ponieważ oba modele korzystają z tego samego oprogramowania firmy Meta na Androidzie 10.

W przypadku Portal Go dwie rzeczy mogą działać inaczej:

- **W wersjach wcześniejszych niż 1.1.0-rc2 urządzenie może odrzucać aktualizacje aplikacji.** Wcześniejsze wersje nie wyłączają sprawdzania aplikacji przez firmę Meta, wygaszacza ekranu ani paska gestu przesunięcia w górę na urządzeniach o nazwie kodowej `terry`. Według ustaleń społeczności taką nazwę kodową ma ten model.
- **Przywracanie ustawień fabrycznych może nie działać.** Pierwszym krokiem jest odłączenie zasilania, a ten model ma akumulator. Przywrócenie ustawień fabrycznych usuwa wszystkie dane, a ponowna konfiguracja wymaga zalogowania się na konto Meta.

<a id="setup"></a>

## Konfiguracja

1. Przeczytaj [Przed zakupem](/pl/hardware/panels/meta/portal-10-gen2/#before-you-buy). Nie wylogowuj się z konta Meta, bo ponowne włączenie ADB może okazać się niemożliwe.
2. [Włącz ADB](/pl/hardware/panels/meta/portal-10-gen2/#enabling-adb), aby zainstalować aplikację z komputera przez kabel USB-C do transmisji danych. Port USB-C znajduje się pod gumową osłoną.
3. [Zainstaluj Panel Assistant](/pl/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opcjonalnie: na stronie **Konfiguruj** panelu w zaawansowanych ustawieniach sekcji **System** włącz opcję **Utrzymuj włączone ADB przez USB**. Po restarcie może ona ponownie włączyć debugowanie przez USB, ale nie debugowanie przez sieć.

Zobacz też, [co działa](/pl/hardware/panels/meta/portal-10-gen2/#what-works), oraz informacje o [obecnych ograniczeniach](/pl/hardware/panels/meta/portal-10-gen2/#current-limitations), [aktualizacjach](/pl/hardware/panels/meta/portal-10-gen2/#updates), [prywatności](/pl/hardware/panels/meta/portal-10-gen2/#privacy) i [przywracaniu ustawień fabrycznych](/pl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Kamera, sterowanie głosowe i akumulator

Żadnej z tych funkcji nie sprawdzono jeszcze na Portal Go.

- **Kamera i asystent głosowy:** obie funkcje są początkowo wyłączone. Możesz je włączyć na stronie **Konfiguruj**, jeśli Android zgłasza obecność kamery i mikrofonu.
- **Akumulator:** w Home Assistant powinny pojawić się czujniki poziomu naładowania, stanu, temperatury i kondycji akumulatora oraz czujnik binarny **Podłączono zasilanie zewnętrzne**. Wymaga to Panel Assistant 1.1 i panelu, który zgłasza nazwę kodową `terry`.

Jeśli masz Portal Go, [prześlij nam](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) [nazwę kodową zgłaszaną przez urządzenie](/pl/hardware/panels/meta/#how-to-tell-which-model-you-have).

<a id="hardware"></a>

## Sprzęt

|                       | Portal Go                                            |
| --------------------- | ---------------------------------------------------- |
| Ekran                 | 10,1 cala, 1280×800                                  |
| SoC                   | Nie opublikowano                                     |
| Kamera                | 12 MP, ultraszerokokątna                             |
| Dźwięk                | Cztery mikrofony, dwa głośniki i głośnik niskotonowy |
| Zasilanie             | Akumulator 44 Wh, stacja ładująca                    |
| Android               | 10                                                   |
| Wprowadzenie na rynek | 2021                                                 |

<a id="firmware"></a>

## Oprogramowanie układowe

[Wersje oprogramowania Portal Go i pliki do pobrania](/pl/hardware/firmware/builds/meta-portal-go/).

Według ustaleń społeczności podatność CVE-2026-43499 przetestowano na urządzeniu `terry` z oprogramowaniem układowym `5051355900018050` i jądrem `4.9.227-perf+`. Panel Assistant nie potrzebuje tej podatności ani jej nie wykorzystuje. Zespół Panel Assistant jej nie testował. Zobacz [uwagę dotyczącą bezpieczeństwa](/pl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Źródła

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) i [specyfikacja techniczna firmy Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): ekran, kamera, dźwięk i akumulator.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): wersja Androida, ADB i port USB-C.
