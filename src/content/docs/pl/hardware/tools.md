---
title: Narzędzia zewnętrzne
description: Narzędzia zewnętrzne używane na stronach o sprzęcie i miejsca, z których można je pobrać.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Narzędzia zewnętrzne
  order: 2
---

Zacznij od [strony swojego panelu w sekcji o sprzęcie](/pl/hardware/), gdzie znajdziesz znane kroki potrzebne do konfiguracji. W przypadku niektórych paneli i wersji firmware przed instalacją Panel Assistant trzeba użyć narzędzia do uzyskania dostępu, aby włączyć debugowanie.

<a id="access-and-shell"></a>

## Dostęp i powłoka

| Narzędzie                        | Zastosowanie                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Gdzie znaleźć                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **adb** (Android Debug Bridge)   | Uruchamianie poleceń, instalowanie aplikacji (plików APK) i [kopiowanie obrazów partycji](/pl/hardware/guides/firmware-backup-and-restore/) przez USB lub sieć (port 5555). Dodatki SSH do Home Assistant nie zawierają adb. Aby korzystać z adb w takim dodatku, dodaj `android-tools` w jego konfiguracji w sekcji `apks` w Terminal & SSH lub `packages` w Advanced SSH & Web Terminal.                                                                            | [Dokumentacja dla programistów Androida](https://developer.android.com/tools/adb)             |
| **SuperSU `su` 2.76**            | [Nadawanie aplikacji panelu uprawnień root na Sonoff NSPanel Pro](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access).                                                                                                                                                                                                                                                                                                                                           | Brak odnośnika. Statyczny plik wykonywalny kopiowany poleceniem `adb push`                    |
| **ultra-small-launcher**         | Dostęp do opcji programistycznych w wersjach firmware NSPanel Pro, w których aplikacja eWeLink nie oferuje trybu programisty. Pozwala też odzyskać dostęp do panelu zatrzymanego na ekranie producenta z kodem QR. **Uruchomienie panelu w trybie odzyskiwania w celu instalacji tego narzędzia usuwa aplikacje i ustawienia panelu.** Najpierw przeczytaj [Uzyskiwanie dostępu przez adb i uprawnień root](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access). | [Pobierz ze strony blakadder](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) |
| **Aplikacja diagnostyczna Tuya** | [Uzyskiwanie pierwszego dostępu do Tuya TPA10](/pl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Gdy aplikacja jest otwarta, adb przez USB działa bez hasła.                                                                                                                                                                                                                                                                                              | Na panelu, w opcjach programistycznych                                                        |

<a id="webview-builds"></a>

## Kompilacje WebView

WebView wyświetla Twój pulpit. W przewodniku [Aktualizacja systemowego WebView](/pl/hardware/guides/update-the-webview/) znajdziesz kompilacje odpowiednie dla poszczególnych paneli oraz odnośniki do plików.

| Narzędzie                                     | Zastosowanie                                                                                                                                                                                                                                                             | Gdzie znaleźć                                                                                                                                                                            |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **LineageOS System WebView**                  | Zalecany zamiennik WebView (`com.android.webview`). Wersja 138 dla Androida 8.1 (NSPanel Pro), a wersja 150 dla Androida 10 lub nowszego (TPA10). Strumienie z kamer w Home Assistant uruchamiają się automatycznie. Na Smatek S9E nie zweryfikowano żadnego zamiennika. | [Wydanie w kopii lustrzanej Panel WebView](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                       |
| **Cromite SystemWebView**                     | Alternatywny WebView (Cromite 147 na TPA10). Blokuje automatyczne odtwarzanie, więc strumień z kamery uruchamia się dopiero po dotknięciu ekranu. Wybierz kompilację SystemWebView, a nie aplikację przeglądarki Cromite.                                                | [Wydanie w kopii lustrzanej Panel WebView](https://github.com/panel-assistant/android/releases/tag/webview-mirror)                                                                       |
| **APKMirror**                                 | Alternatywne źródło pliku APK LineageOS WebView 138.                                                                                                                                                                                                                     | [APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| **Magisk OpenWebView**                        | Zgłoszony przez społeczność sposób aktualizacji WebView na Smatek S9E.                                                                                                                                                                                                   | Brak odnośnika                                                                                                                                                                           |
| **Pakiet ZIP aktualizacji WebView od Shelly** | Instalacja `com.google.android.webview` w wersji 119 na oryginalnym Wall Display (`SAWD-0A1XX10EU1`). Aby zachować certyfikat `ISRG Root X2`, zainstaluj pakiet **przed** instalacją firmware `2.8.x` lub później ponownie zainstaluj `2.8.x`.                           | [repo.shelly.cloud](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)                                                                         |

<a id="rockchip-flashing-and-recovery"></a>

## Flashowanie i odzyskiwanie na układach Rockchip

| Narzędzie                       | Zastosowanie                                                                                                                                                                                                                                               | Gdzie znaleźć                                                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **rkdeveloptool**               | Przywracanie partycji przez USB tylko na TPA10 i WF1589T. Sekcja [Konfiguracja rkdeveloptool](/pl/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool) zawiera instrukcje dla systemów macOS, Linux i Windows.                           | [rockchip-linux/rkdeveloptool](https://github.com/rockchip-linux/rkdeveloptool)                                 |
| **RKDevTool** i **AndroidTool** | Starsze narzędzia Rockchip, dostępne tylko w Windows i wymagające specjalnego sterownika. Według relacji społeczności do ponownego wgrywania surowych obrazów na NSPanel Pro przez USB służą AndroidTool w trybie Maskrom i **RKDumper** (brak odnośnika). | [Przegląd narzędzi do flashowania Rockchip od Radxa](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) |

<a id="firmware-analysis"></a>

## Analiza firmware

Do konfiguracji panelu nie potrzebujesz tych narzędzi.

| Narzędzie         | Zastosowanie                                                                                  | Gdzie znaleźć                                                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **curl** i **od** | [Sprawdzanie adresu firmware NSPanel Pro](/pl/hardware/firmware/nspanel-pro/#cdn-url-scheme). | [curl](https://curl.se/)                                                                                                         |
| **brotli**        | Dekompresja obrazów systemu `.new.dat.br`, takich jak w firmware Smatek S9E.                  | [google/brotli](https://github.com/google/brotli)                                                                                |
| **lpunpack**      | Rozpakowywanie obrazu `super` Androida.                                                       | [Narzędzia AOSP do obsługi partycji](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/partition_tools/) |
