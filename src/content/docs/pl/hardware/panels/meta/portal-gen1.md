---
title: Meta Portal (1. generacja) i Portal+ (1. generacja)
description: Dane sprzętowe Facebook Portal i Portal+ z 2018 roku, czyli pierwszej generacji urządzeń Portal na platformie Meta z Androidem 9, różnice między modelami i informacje o uruchamianiu na nich Panel Assistant.
vendor: Meta
model: Portal (1. generacja), Portal+ (1. generacja)
soc: Brak danych producenta
android: '9'
screen: '10,1 cala, 1280 × 800; Portal+ 15,6 cala, 1920 × 1080'
support: Nieprzetestowane
root: Nie udokumentowano roota; Meta dokumentuje przełącznik ADB, a instalacja nie jest przetestowana
webview_ships_with: 'Brak potwierdzonych danych dla tego modelu'
webview_can_reach: 'Brak potwierdzonych danych dla tego modelu. Ograniczenie fabrycznego WebView do wersji Meta potwierdzono na Portal 10 cali (2. generacja).'
released: '2018'
sold_as_note: 'Poziomy ekran 10,1 cala, 1280×800; dwa głośniki pełnopasmowe'
covers:
  - name: 'Portal+ (1. generacja)'
    note: 'Ekran 15,6 cala, 1920×1080, obracany z położenia poziomego do pionowego; dwa głośniki wysokotonowe i 4-calowy głośnik niskotonowy'
evidence: [documented]
sidebar:
  label: Portal (1. generacja)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Nieprzetestowane.** Dotąd nie uruchomiono Panel Assistant na żadnym urządzeniu Portal pierwszej generacji. Według właścicieli oba modele zgłaszają identyfikator `aloha`, platformy Meta z Androidem 9. W Panel Assistant 1.1 każdy model ma własny profil, którego jeszcze nie potwierdzono na urządzeniu. Aplikacja panelu wybiera profil Portal (1. generacja), gdy Android zgłasza sprzęt `ohana`, a profil Portal+ (1. generacja), gdy Android zgłasza `aloha` zarówno jako urządzenie, jak i sprzęt. Portal pierwszej generacji, który nie pasuje do żadnego z tych profili, otrzymuje profil rodziny Meta Portal. Instalacja i sterowanie sprzętem nadal wymagają testów na tych modelach. [Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/) korzysta z innej platformy.
:::

Facebook zapowiedział Portal i Portal+ razem w październiku 2018 roku jako swoje pierwsze inteligentne wyświetlacze do rozmów wideo. Trafiły do sprzedaży w Stanach Zjednoczonych w listopadzie za 199 i 349 USD. Mają tę samą kamerę, mikrofony, funkcje ochrony prywatności i oprogramowanie Meta oparte na Androidzie. Różnią się ekranem i dźwiękiem. Sprzedawcy często opisują wszystkie generacje po prostu jako „Portal”, więc przed zakupem sprawdź rok premiery i ekran.

<a id="how-the-two-differ"></a>

## Różnice między modelami

|                      | Portal (1. generacja)                                                   | Portal+ (1. generacja)                                        |
| -------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------- |
| Ekran                | 10,1 cala, 1280×800, poziomy                                            | 15,6 cala, 1920×1080 (1080p), obracany do położenia pionowego |
| Głośniki             | Dwa pełnopasmowe, 10 W                                                  | Dwa wysokotonowe i 4-calowy niskotonowy                       |
| Kamera               | 12 MP, pole widzenia 140°, automatyczne kadrowanie i przybliżanie       | Tak samo                                                      |
| Mikrofony            | Cztery                                                                  | Tak samo                                                      |
| Prywatność           | Przycisk odłączający kamerę i mikrofony oraz nakładana osłona obiektywu | Tak samo                                                      |
| Łączność             | Wi-Fi i Bluetooth                                                       | Tak samo                                                      |
| Android              | 9                                                                       | 9                                                             |
| Procesor             | Brak danych producenta                                                  | Brak danych producenta                                        |
| Cena w dniu premiery | 199 USD                                                                 | 349 USD                                                       |

<a id="what-this-means-for-a-panel"></a>

## Korzystanie z urządzenia jako panelu

- **ADB.** Dokumentacja dla deweloperów Meta wymienia modele pierwszej generacji obok nowszych w opisie przełącznika **<span lang="en">Settings › Debug › ADB Enabled</span>**. Przełącznik jest udokumentowany dla tych modeli, a instalacja aplikacji panelu pozostaje nieprzetestowana. Zobacz [włączanie ADB](/pl/hardware/panels/meta/portal-10-gen2/#włączanie-adb), aby poznać kroki zmierzone na egzemplarzu drugiej generacji.
- **Android 9** jest nowszy niż Android 8.0, którego wymaga Panel Assistant.
- **Czujniki.** Według właścicieli urządzenia mają czujnik światła otoczenia, ale nie mają czujnika ruchu. Nie należy więc oczekiwać wybudzania po wykryciu ruchu, które oprogramowanie Meta zapewnia w drugiej generacji.
- **Podstawa Portal+.** Ekran Portal+ obraca się na nieruchomej podstawie, dlatego urządzenie nadaje się na biurko lub półkę, a nie na ścianę.
- **Konto Meta, działanie ADB po restarcie i przywracanie ustawień fabrycznych.** Obserwacje w [informacjach przed zakupem](/pl/hardware/panels/meta/portal-10-gen2/#przed-zakupem) pochodzą z modelu 10" (2. generacja). Sprawdź te zachowania osobno na egzemplarzu pierwszej generacji.

Jeśli masz jeden z tych modeli, najbardziej przydatne będą nazwa kodowa urządzenia i wersja Androida odczytane z diagnostyki aplikacji panelu. Możesz je [przesłać w zgłoszeniu](https://github.com/panel-assistant/android/issues).

<a id="firmware"></a>

## Oprogramowanie układowe

Według badań społeczności oba modele pierwszej generacji na platformie `aloha`, z oprogramowaniem układowym `1041515800015050` i jądrem `4.4.153+`, przetestowano pod kątem CVE-2026-43499. [Informacje o bezpieczeństwie i konfiguracji rodziny Portal](/pl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) opisują możliwe korzyści, ograniczenia i źródło. Zespół Panel Assistant nie testował niezależnie tego exploita.

Każdy model ma katalog oprogramowania układowego z wykazem wersji, oryginalnymi adresami pobierania od Meta i kopiami w Internet Archive:

- [Oprogramowanie układowe Portal (1. generacja)](/pl/hardware/firmware/builds/meta-portal-10-gen1/).
- [Oprogramowanie układowe Portal+ (1. generacja)](/pl/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Źródła

- [TechCrunch, październik 2018](https://techcrunch.com/2018/10/08/facebook-portal/) opisuje premierę, ceny, kamerę, mikrofony, obracany ekran i głośnik niskotonowy Portal+, przycisk i osłonę prywatności oraz platformę Android.
- [Recenzja GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html) podaje rozmiary i rozdzielczości ekranów oraz informacje o kamerze, głośnikach i Bluetooth.
- [Meta for Developers, konfiguracja Portal dla aplikacji Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) podaje procedurę ADB i wersję Androida dla każdego modelu.
