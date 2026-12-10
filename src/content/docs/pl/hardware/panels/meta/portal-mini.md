---
title: Meta Portal Mini
description: Dane sprzętowe Meta Portal Mini, 8-calowego modelu drugiej generacji na tej samej platformie Qualcomm QCS605 co model Portal 10 cali (2. generacja), na którym wykonano pomiary, oraz informacje o tym, czego się spodziewać po uruchomieniu na nim Panel Assistant.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 cali, 1280 × 800
support: Nieprzetestowany
root: Dostęp root nie jest wymagany; przełącznik ADB firmy Meta powinien wystarczyć
webview_ships_with: 'Brak potwierdzonych informacji dla tego modelu'
webview_can_reach: 'Brak potwierdzonych informacji dla tego modelu. W modelu Portal 10 cali (2. generacja) potwierdzono, że fabryczne oprogramowanie dopuszcza tylko WebView firmy Meta.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**Model nieprzetestowany.** Panel Assistant nie był jeszcze uruchamiany na żadnym Portal Mini. Według relacji jednego właściciela urządzenie zgłasza nazwę `omni`, oznaczającą tę samą platformę Android co w modelu [Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/), więc otrzymuje profil rodziny Meta Portal.
:::

Portal Mini to najmniejszy model drugiej generacji, z ekranem o przekątnej 8 cali. Według opublikowanej analizy rozebranego urządzenia ma ten sam procesor Qualcomm **QCS605** co zmierzony model 10-calowy (2. generacja) i tyle samo pamięci. Poza ekranem powinien więc zachowywać się podobnie.

|                       | Portal Mini                                                | Portal 10" (2. generacja), wyniki pomiarów |
| --------------------- | ---------------------------------------------------------- | ------------------------------------------ |
| Ekran                 | 8 cali, 1280×800                                           | 10,1 cala, 1280×800                        |
| SoC                   | Qualcomm QCS605 (analiza po rozebraniu przez TechInsights) | Qualcomm QCS605                            |
| RAM                   | 3 GB LPDDR4X                                               | Około 3 GB                                 |
| Pamięć masowa         | 8 GB                                                       | 6,7 GB na aplikacje i dane                 |
| Android               | 10                                                         | 10                                         |
| Łączność              | Wi-Fi 5, Bluetooth 5.0, USB-C za maskownicą głośnika       | Wi-Fi, Bluetooth LE, USB-C                 |
| Wprowadzenie na rynek | 2019                                                       | 2019                                       |

## Konfiguracja i użytkowanie

Wszystkie poniższe ustalenia pochodzą z pomiarów na modelu [Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/). Powinny dotyczyć również modelu Mini, ponieważ działa on na tej samej platformie Android 10 i korzysta z tego samego oprogramowania Meta. Nie sprawdzono tego na modelu Mini. Przeczytaj poniższe sekcje tej strony:

- [Przed zakupem](/pl/hardware/panels/meta/portal-10-gen2/#przed-zakupem): trzeba pozostać zalogowanym na koncie Meta i ponownie włączać ADB po ponownym uruchomieniu.
- [Włączanie ADB](/pl/hardware/panels/meta/portal-10-gen2/#włączanie-adb) i [instalowanie Panel Assistant](/pl/hardware/panels/meta/portal-10-gen2/#instalacja-panel-assistant).
- [Co działa](/pl/hardware/panels/meta/portal-10-gen2/#co-działa) i [obecne ograniczenia](/pl/hardware/panels/meta/portal-10-gen2/#bieżące-ograniczenia).
- [Aktualizacje](/pl/hardware/panels/meta/portal-10-gen2/#aktualizacje), [prywatność](/pl/hardware/panels/meta/portal-10-gen2/#prywatność) i [przywracanie ustawień fabrycznych](/pl/hardware/panels/meta/portal-10-gen2/#odzyskiwanie-reset-fabryczny).

Przy pierwszym uruchomieniu aplikacja panelu wybiera profil na podstawie informacji zgłaszanych przez urządzenie. Zobacz, [jak aplikacja panelu rozpoznaje urządzenie Portal](/pl/hardware/panels/meta/#how-to-tell-which-model-you-have). Najbardziej przydatną informacją, jaką właściciel może [przesłać](https://github.com/panel-assistant/android/issues), jest nazwa kodowa zgłaszana przez urządzenie.

## Oprogramowanie układowe

<div lang="en">

Community research reports Portal Mini on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

</div>

[Katalog oprogramowania układowego Portal Mini](/pl/hardware/firmware/builds/meta-portal-mini-8/) zawiera indeks kompilacji, oryginalne adresy pobierania Meta oraz kopie w Internet Archive.

## Źródła

- [TechInsights, analiza rozebranego urządzenia Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): procesor QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): ekran, pamięć, pamięć masowa, wersja Androida, łączność i rok wprowadzenia na rynek.
