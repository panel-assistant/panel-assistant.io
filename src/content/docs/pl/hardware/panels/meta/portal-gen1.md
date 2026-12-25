---
title: Meta Portal (1. generacja) i Portal+ (1. generacja)
description: Facebook Portal i Portal+ z 2018 roku z Androidem 9, różnice między modelami i sposób wypróbowania Panel Assistant.
vendor: Meta
model: Portal (1. generacja), Portal+ (1. generacja)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: '10,1 cala, 1280 × 800; Portal+ 15,6 cala, 1920 × 1080'
support: Nieprzetestowane
root: Nie udokumentowano roota; Meta opisuje przełącznik ADB, a instalacji jeszcze nie przetestowano
webview_ships_with: 'Brak potwierdzonych danych dla tego modelu'
webview_can_reach: 'Tylko wersja producenta: oprogramowanie układowe akceptuje wyłącznie WebView od Meta. Wynika to z analizy oprogramowania układowego. Nie sprawdzono tego jeszcze na urządzeniu. Nie ustalono, jaka jest najnowsza wersja oferowana przez Meta dla tego modelu'
released: '2018'
sold_as_note: 'Poziomy ekran 10,1 cala, 1280×800; dwa głośniki pełnopasmowe'
covers:
  - name: 'Portal+ (1st gen)'
    note: 'Ekran 15,6 cala, 1920×1080, obracany między położeniem poziomym a pionowym; dwa głośniki wysokotonowe i 4-calowy głośnik niskotonowy'
evidence: [documented]
sidebar:
  label: Portal (1. generacja)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Nieprzetestowane.** Nikt jeszcze nie uruchomił Panel Assistant na urządzeniu Portal ani Portal+ pierwszej generacji (2018). Instalacja i sterowanie sprzętem nadal wymagają testów.

<a id="if-you-want-to-try-one"></a>

## Jeśli chcesz wypróbować jeden z modeli

1. Przed zakupem sprawdź [rok premiery i ekran](/pl/hardware/panels/meta/#models-and-support). Model 10" (2. generacja) ma ekran tej samej wielkości, ale na etykiecie widnieje oznaczenie **WD50JM**, a suwak prywatności ma trzy położenia.
2. Przeczytaj [informacje przed zakupem](/pl/hardware/panels/meta/portal-10-gen2/#before-you-buy) o koncie Meta i działaniu ADB po ponownym uruchomieniu oraz [instrukcję przywracania ustawień fabrycznych](/pl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Dotyczą one modelu 10" (2. generacja), który ma inny sprzęt, więc sprawdź każdy punkt na swoim urządzeniu.
3. Aby umożliwić instalację aplikacji z komputera, włącz opcję **Ustawienia › Debugowanie › ADB włączone**, którą Meta opisuje dla obu modeli. Wykonaj [kroki włączania ADB](/pl/hardware/panels/meta/portal-10-gen2/#enabling-adb) sprawdzone na urządzeniu drugiej generacji.
4. Wypróbuj [instalację przez USB](/pl/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Na tych modelach jeszcze jej nie przetestowano.
5. [Prześlij raport o sprzęcie](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) z nazwą kodową urządzenia i wersją Androida odczytanymi z diagnostyki aplikacji panelu.

<a id="how-the-two-differ"></a>

## Różnice między modelami

|            | Portal (1. generacja)                                                   | Portal+ (1. generacja)                                               |
| ---------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Ekran      | 10,1 cala, 1280×800, poziomy                                            | 15,6 cala, 1920×1080, obracany między położeniem poziomym a pionowym |
| Głośniki   | Dwa pełnopasmowe, 10 W                                                  | Dwa wysokotonowe i 4-calowy niskotonowy                              |
| Kamera     | 12 MP, pole widzenia 140°                                               | Tak samo                                                             |
| Mikrofony  | Cztery                                                                  | Tak samo                                                             |
| Prywatność | Przycisk odłączający kamerę i mikrofony oraz nakładana osłona obiektywu | Tak samo                                                             |
| Łączność   | Wi-Fi i Bluetooth                                                       | Tak samo                                                             |
| Procesor   | Qualcomm Snapdragon 835 (MSM8998)                                       | Tak samo                                                             |

Portal+ ma nieruchomą podstawę, dlatego nadaje się na biurko lub półkę, a nie na ścianę.

<a id="what-to-expect"></a>

## Czego się spodziewać

- **Android.** Oba modele działają pod kontrolą Androida 9. Panel Assistant wymaga co najmniej wersji 8.0.
- **Czujniki.** Według właścicieli urządzenia mają czujnik światła otoczenia, ale nie mają czujnika ruchu. Nie należy więc oczekiwać wybudzania po wykryciu ruchu.
- **Profile.** W Panel Assistant 1.1 każdy model ma własny profil, którego jeszcze nie potwierdzono na urządzeniu. Według właścicieli oba modele zgłaszają identyfikator `aloha`, więc aplikacja panelu sprawdza też nazwę sprzętu:

| Dane zgłaszane przez Androida                                    | Profil                 |
| ---------------------------------------------------------------- | ---------------------- |
| Sprzęt `ohana`                                                   | Portal (1. generacja)  |
| Urządzenie i sprzęt `aloha`                                      | Portal+ (1. generacja) |
| Żaden z tych przypadków na urządzeniu Portal pierwszej generacji | Rodzina Meta Portal    |

<a id="firmware"></a>

## Oprogramowanie układowe

Wersje i pliki do pobrania dla każdego modelu:

- [Portal (1. generacja)](/pl/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1. generacja)](/pl/hardware/firmware/builds/meta-portal-plus-gen1/)

Według doniesień społeczności exploit CVE-2026-43499 przetestowano na obu modelach z oprogramowaniem układowym `1041515800015050`. Panel Assistant nie wymaga tego exploita ani z niego nie korzysta. Zespół Panel Assistant go nie testował. Zobacz [wersje, zagrożenia i źródło](/pl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Źródła

- [TechCrunch, październik 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [Recenzja GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: konfiguracja urządzenia Portal na potrzeby aplikacji na Androida](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
