---
title: Aktualizacja systemowego WebView
description: Zaktualizuj przestarzały Android System WebView, aby panel ścienny mógł wyświetlać pulpit Home Assistant.
sidebar:
  label: Zaktualizuj WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Jeśli pulpit jest pusty, wyświetla się nieprawidłowo, brakuje na nim kart lub pojawia się komunikat „Przeglądarka nie jest obsługiwana”, zaktualizuj **Android System WebView** na panelu. To on odpowiada za wyświetlanie pulpitu.

<a id="update-from-home-assistant"></a>

## Aktualizacja z Home Assistant

1. Otwórz **Ustawienia → System → Aktualizacje** i wybierz aktualizację panelu. Jeśli po numerze wersji widnieje **+ WebView**, zmieni się tylko WebView.
2. Zainstaluj aktualizację. Na NSPanel Pro 86P lub 120P może ona obejmować WebView. Na TPA10 z wersją `2.6.8-beta.33` najpierw trzeba wymienić WebView z uprawnieniami roota.
3. Jeśli aktualizacja się nie zakończy, otwórz **Ustawienia → System → Naprawy**. W [naprawie](/pl/home-assistant/repairs/) dotyczącej aktualizacji panelu wybierz **Spróbuj ponownie**.

Jeśli panel ma **Google Play**, zaktualizuj _Android System WebView_ ze Sklepu Play.

Aby sprawdzić wersję, na stronie panelu w sekcji urządzeń Home Assistant wybierz **Odwiedź**. Otwórz **Pulpit** i znajdź pozycję _Systemowy WebView_.

Staraj się używać wersji WebView nowszej niż [minimum wymagane przez nowoczesny interfejs Home Assistant](/pl/hardware/guides/home-assistant-frontend-floor/). W starszych wersjach WebView pulpit działa w starszej, wolniejszej wersji lub może się nie wyświetlać.

<a id="if-the-webview-cannot-be-updated"></a>

## Jeśli nie można zaktualizować WebView

Od wersji 1.1.0-rc2 Panel Assistant może na niektórych panelach zainstalować aplikację z własnym silnikiem przeglądarki GeckoView. Robi to automatycznie na Fire HD 10 lub gdy WebView na NSPanel Pro lub TPA10 jest zbyt stary i odrzuca aktualizację. Panel potrzebuje około 1.5 GB wolnego miejsca. Aby wybrać ten silnik, w sekcji **Wszystkie panele** na karcie panelu ustaw opcję **Silnik na następną aktualizację** na **GeckoView**, jeśli jest dostępna.

W przypadku GeckoView powiadomienia na panelu nie działają, połączenia z karty Komunikat głosowy nie wywołują dzwonka, a podczas połączeń wideo panel wysyła tylko dźwięk.

<a id="stock-versions-and-known-working-replacements"></a>

## Wersje fabryczne i działające zamienniki

Jeśli Home Assistant nie oferuje WebView, skorzystaj z metody podanej w tabeli. Pozycji oznaczonych jako „niepotwierdzone” nie zweryfikowaliśmy na panelu.

| Panel                                           | ABI                     | Fabryczny WebView                                                                                                      | Jak zaktualizować                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                          | arm64-v8a               | Chromium **107.0.5304.105** na firmware 1.5.0 i 3.5.1 oraz **131.0.6778.200** na 4.0.12                                | **Zainstaluj ręcznie** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), zweryfikowano                                                              |
| NSPanel Pro 120P (RK3326-S)                     | arm64-v8a               | Chromium **129.0.6668.70** na firmware 4.0.12, dla innych wersji firmware nie ustalono                                 | **Zainstaluj ręcznie** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), zweryfikowano                                                                                                                                                                                                                                                         |
| Smatek T6E / S6E i Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` na Androidzie 8.1                                                                                | **Zainstaluj ręcznie** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (niepotwierdzone)                                                                                                                                                                                                                                                      |
| Lenovo ThinkSmart View (LineageOS 15.1)         | **tylko armeabi-v7a**   | `com.android.webview` na Androidzie 8.1                                                                                | **Zainstaluj ręcznie** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (niepotwierdzone)                                                                                                                                                                                                                                                      |
| Aqara Panel Hub S1 Plus (R818)                  | **tylko armeabi-v7a**   | Chromium **74.0.3729.186** (za stary)                                                                                  | **Zainstaluj ręcznie** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) tylko wtedy, gdy na panelu działa już Twoja własna wersja Androida (niepotwierdzone)                                                                                                                                                                               |
| Amazon Echo Show 5/8 Gen 1 i 2 (LineageOS 18.1) | **tylko armeabi-v7a**   | `com.android.webview` na Androidzie 11                                                                                 | **Zainstaluj ręcznie** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Pamiętaj o ograniczeniu do 1 GB RAM (niepotwierdzone)                                                                                                                                                                                                             |
| Tuya TPA10 (rk3566)                             | armeabi-v7a             | **Chrome 83** (za stary) w wersji 2.6.8-beta.33, **141.0.7390.111** w wersji 3.6.023 (według relacji właściciela)      | W wersji 2.6.8-beta.33 wykonaj [jednorazową wymianę z uprawnieniami roota](/pl/hardware/panels/tuya/tpa10/#webview-update-this-first) na [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). System odrzuca zwykłą instalację z pliku APK. Następnie udało się zainstalować aktualizację do wersji 156.0.8078.47 podpisaną tym samym kluczem |
| Electron WF1589T (rk3576)                       | arm64-v8a               | Google Play WebView                                                                                                    | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ZHICAI SMT1019 / WF2489T (rk3576)               | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** na Androidzie 14                                                       | **Google Play**. Nie instaluj ręcznie `com.android.webview`, bo panel może go nie wybrać                                                                                                                                                                                                                                                                                                                                                 |
| ZX-SMT156 (RK3566_T)                            | arm64-v8a               | Google WebView **149.0.7827.164** (według właściciela)                                                                 | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Sunworld YC-SM55P (P76S01)                      | **tylko arm64-v8a**     | `com.google.android.webview` na Androidzie 14                                                                          | **Google Play**. Nigdy nie instaluj ręcznie `com.android.webview`, bo Android go ignoruje                                                                                                                                                                                                                                                                                                                                                |
| Shelly Wall Display, oryginalny (MT6580)        | armeabi-v7a             | **Nieznany** (Android 7)                                                                                               | [Oficjalny plik ZIP Shelly](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (niepotwierdzone). Zainstaluj go **przed** `2.8.x` lub ponownie zainstaluj `2.8.x` po wgraniu pliku ZIP, aby zachować certyfikat `ISRG Root X2`. Zobacz [WebView na panelach Shelly](/pl/hardware/panels/shelly/#webview)                                      |
| Shelly Wall Display X2 (SC7731E)                | armeabi-v7a             | **Nieznany** (Android 8.1)                                                                                             | Nie ustalono                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Shelly Wall Display X2i (RK3326-S)              | arm64-v8a               | Chromium **131.0.6778.200** na fabrycznym firmware 2.5.4                                                               | W wersjach firmware starszych niż 2.8.5 dostępny jest tylko WebView **131** od producenta. Firmware 2.8.5 pozwala właścicielowi wybrać WebView w ustawieniach, ale dostępnych dostawców nie zweryfikowano                                                                                                                                                                                                                                |
| Shelly Wall Display X1i                         | arm64-v8a               | **Nieznany** (Android 11)                                                                                              | Nie ustalono                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Shelly Wall Display XL                          | arm64-v8a               | Google WebView **131.0.6778.105** (według właściciela)                                                                 | Nie ustalono                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Smatek S9E (rk3566)                             | **arm64-v8a**           | Chromium **83.0.4103.120** na firmware 2024-07 oraz **131.0.6778.200** na firmware 2025-12                             | Nie ustalono                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2        | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** w 10-calowym modelu 2. generacji z firmware 3051355900018050 | **Tylko aktualizacje Meta**. Mechanizm aktualizacji Meta zainstalował WebView 16.0.1 (Chromium **138.0.7204.180**) na testowanym 10-calowym modelu 2. generacji. Innych modeli nie zweryfikowano                                                                                                                                                                                                                                         |
| Amazon Fire HD 10 (11. generacja, `KFTRWI`)     | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** w Fire OS 7.3.3.1 (`PS7331.4494N`)                                     | **Tylko Amazon OTA lub Appstore**. Nie instaluj ręcznie `com.android.webview` ani `com.google.android.webview`                                                                                                                                                                                                                                                                                                                           |

Chromium 138 to ostatnia wersja główna dla Androida 8 i 9. Nie otrzymuje już poprawek bezpieczeństwa. Sama wersja Androida nie przesądza o tym, czy panel zaakceptuje nowszy WebView. Jeśli w wierszu Twojego panelu widnieje **Nie ustalono**, nie znamy działającego zamiennika, więc nie instaluj żadnego ręcznie.

Jeśli Twojego panelu nie ma na liście, nie mamy dla niego potwierdzonego zamiennika.

<a id="provider-regimes"></a>

## Reguły wyboru dostawców WebView

Android ignoruje lub odrzuca WebView, którego nie akceptuje oprogramowanie układowe panelu. Instaluj tylko pakiet wskazany w wierszu Twojego panelu.

<a id="vendor-locked-panels"></a>

### Panele z blokadą producenta

Meta Portal i Fire HD 10 akceptują wyłącznie WebView własnego producenta. Tylko aktualizacja od producenta może go zastąpić.

### Shelly Wall Display V2

Na panelach V2 (X1i, X2i, XL, U1 i D1) z oprogramowaniem układowym w wersji 2.8.5 lub nowszej użyj dostępnych w nim ustawień WebView.

<a id="manual-fallback"></a>

## Ręczna metoda awaryjna

Wykonaj poniższe kroki tylko wtedy, gdy w tabeli widnieje **Zainstaluj ręcznie**. Potrzebujesz komputera z narzędziem `adb` dla Androida. [Włącz debugowanie](/pl/install/prepare-a-panel/) na panelu, a następnie [zainstaluj `adb` i połącz się z panelem](/pl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Ręczna instalacja i weryfikacja

1. Pobierz kompilację z linku w wierszu Twojego panelu.

   Jeśli wybierzesz inną kompilację **Android System WebView**, jej pakiet musi mieć nazwę **`com.android.webview`**. ABI musi być zgodne z tabelą, a kompilacja musi być podpisana tym samym kluczem co zainstalowany WebView. Kompilacje 150 wymagają Androida 10 lub nowszego.

   Cromite 147 blokuje automatyczne odtwarzanie, więc strumienie z kamer w Home Assistant nie uruchamiają się samoczynnie.

2. Zainstaluj kompilację, podając nazwę pobranego pliku:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: panel nie może zaakceptować tej kompilacji. Zatrzymaj się na tym etapie. Wymiana z uprawnieniami roota stosowana na TPA10 nie jest uniwersalną metodą dla innych paneli.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: plik ma niewłaściwe ABI.

3. Sprawdź aktywny WebView i jego wersję w wierszu `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Jeśli nadal aktywny jest stary WebView, otwórz **Opcje programisty → Implementacja WebView**. Jeśli na liście jest więcej niż jeden WebView, wybierz tam nowy lub uruchom polecenie:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
