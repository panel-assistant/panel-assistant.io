---
title: Aktualizacje i odzyskiwanie
description: Jak aktualizować aplikację na panelu i co można odzyskać w razie problemów.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Aktualizowanie panelu

1. Aby mieć pewność, że masz kopię zapasową, najpierw [ją utwórz](#make-a-backup).
2. W Home Assistant otwórz **Ustawienia → System → Aktualizacje** i znajdź encję aktualizacji panelu.
3. Jeśli dostępna jest nowsza wersja, zainstaluj ją. Panel Assistant potwierdzi, że panel znów działa prawidłowo.

Na obsługiwanych panelach aktualizacja może też zainstalować zgodny System WebView, który wyświetla pulpit. Jeśli ten etap nie zostanie ukończony, wybierz **Spróbuj ponownie** w [naprawie](/pl/home-assistant/repairs/) dotyczącej aktualizacji panelu. W przypadku pozostałych paneli zobacz [aktualizowanie systemowego WebView](/pl/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Automatyczne aktualizacje

Panel Assistant 1.0 aktualizuje panel tylko na żądanie. W Panel Assistant 1.1 otwórz **Wszystkie panele → Ustawienia** i w sekcji **System** znajdź opcję **Aktualizuj panele automatycznie**.

- **Włączona:** aktualizacja Panel Assistant instaluje też odpowiednią wersję aplikacji kolejno na każdym panelu. Jeśli panel jest wyłączony, otrzyma aktualizację po ponownym włączeniu.
- **Wyłączona:** aktualizacje rozpoczynają się tylko na żądanie.

W nowych instalacjach opcja jest domyślnie włączona. Jeśli panele były już dodane przed wersją 1.1, jest domyślnie wyłączona.

<a id="panels-that-need-adb"></a>

### Panele wymagające ADB

Niektóre panele nie mogą samodzielnie instalować aktualizacji aplikacji. Panel Assistant aktualizuje je przez ADB, czyli połączenie służące do debugowania systemu Android.

Jeśli panel wymaga zgody, Home Assistant wyświetla naprawę z nazwą panelu. Postępuj zgodnie z instrukcjami naprawy i zatwierdź monit na tym panelu.

Później możesz [wycofać zgodę](/pl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

<a id="a-panel-that-cannot-be-updated"></a>

### Panel, którego nie można zaktualizować

Jeśli ADB przestanie działać na panelu, który go wymaga, panel nadal działa w bieżącej wersji. Gdy Home Assistant wykryje problem, wyświetli naprawę z nazwą panelu. W Panel Assistant 1.1 w przypadku podłączonego panelu zwykle następuje to po nieudanej aktualizacji.

Aktualizacja oprogramowania układowego od producenta, przywrócenie ustawień fabrycznych lub opcja producenta przywracająca fabryczne oprogramowanie mogą wyłączyć ADB. Na większości paneli ponowne włączenie opcji programistycznych i debugowania USB przywraca możliwość aktualizacji. Zobacz [przygotowanie panelu](/pl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Użyj kabla USB, jeśli naprawa nadal się wyświetla lub panel sam wyłącza debugowanie sieciowe. Tak dzieje się na przykład w Meta Portal po ponownym uruchomieniu i w Shelly Wall Display po resecie.

W Sonoff NSPanel Pro 120P połączenie przez USB może spowodować usunięcie aplikacji i ustawień panelu, więc [najpierw spróbuj przez sieć](/pl/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Jeśli panel jest podłączony na stałe do sieci elektrycznej, przed zdjęciem go ze ściany wyłącz zasilanie wyłącznikiem w rozdzielnicy. Nie włączaj go, dopóki panel jest podłączony do komputera.
2. Podłącz panel do komputera przez USB.
3. Uruchom instalator USB z Home Assistant zgodnie z instrukcją [instalacji przez USB](/pl/install/install-over-usb/#it-starts-inside-home-assistant). Nie musisz najpierw usuwać aplikacji.
4. Jeśli panel zapyta, zaznacz **Zawsze zezwalaj z tego komputera** i dotknij **Zezwól**. Poczekaj, aż instalator poinformuje, że Panel Assistant znów może połączyć się z panelem.
5. Zainstaluj aktualizację panelu z Home Assistant. Ustawienia i historia panelu zostaną zachowane.

Jeśli Home Assistant pokazuje też **Zezwól na aktualizacje na …**, panel nie zaakceptował jeszcze tej instancji Home Assistant:

1. Otwórz tę naprawę. Możesz też przejść do **Ustawienia**, **Urządzenia i usługi**, **Panel Assistant**, wybrać **Konfiguruj** dla panelu, a następnie **Zezwól na aktualizacje**.
2. Gdy panel zapyta, zaznacz **Zawsze zezwalaj z tego komputera** i dotknij **Zezwól**.

<a id="what-an-update-protects"></a>

## Co chroni aktualizacja

Przed aktualizacją aplikacji panelu za pośrednictwem Home Assistant aplikacja Panel Assistant próbuje utworzyć i sprawdzić kopię zapasową ustawień panelu. Jeśli nie uda się utworzyć lub sprawdzić kopii:

- **Panel Assistant 1.0** zatrzymuje aktualizację.
- **Panel Assistant 1.1** zatrzymuje aktualizację, jeśli panel pozostaje zajęty. W większości pozostałych przypadków kontynuuje aktualizację bez nowej kopii zapasowej i wyświetla powiadomienie **Nie udało się utworzyć kopii zapasowej przed aktualizacją**.

Zobacz, [co zawierają kopie zapasowe i jak przywrócić dane z kopii](/pl/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Tworzenie kopii zapasowej

Zrób to przed każdą zmianą, co do której masz wątpliwości.

1. Na pasku bocznym Panel Assistant wybierz panel i otwórz **Instalacja**.
2. W sekcji **Kopia zapasowa i przywracanie** wybierz **Pobierz kopię zapasową**. Podaj hasło, aby otrzymać zaszyfrowany plik `.hpb`, lub wybierz niezaszyfrowany plik `.zip`. Zachowaj pobrany plik.

Aby użyć kopii zapasowej na innym panelu, zobacz [Wymiana uszkodzonego panelu](/pl/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Gdy przywracanie nie zostanie ukończone

W Panel Assistant 1.1 nieudane, częściowe lub przerwane przywracanie włącza opcję **REST API** na panelu. Dzięki temu nadal możesz połączyć się z panelem przez sieć i ponowić próbę.

Po przerwaniu przywracania aplikacja włącza tę opcję przy następnym uruchomieniu. Jeśli panel nie może zapisać zmiany, w wyniku przywracania pojawi się taka informacja. Aplikacja ponowi wtedy próbę przy następnym uruchomieniu.

Aby wyłączyć tę opcję, otwórz **Konfiguruj** na panelu lub na jego stronie na pasku bocznym Panel Assistant. Opcję **REST API** znajdziesz w ustawieniach zaawansowanych w sekcji **System**. Nie możesz jej zmienić na stronie otwartej pod adresem panelu na innym urządzeniu.

<a id="recovery"></a>

## Odzyskiwanie

- **Pulpit nie ładuje się po aktualizacji:** zobacz [Rozwiązywanie problemów](/pl/manage/troubleshooting/).
- **Czarny ekran, zawieszona aplikacja startowa lub pętla rozruchowa na panelu ściennym bez przycisków:** zobacz [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).
- **Oprogramowanie układowe:** Panel Assistant nigdy go nie modyfikuje. Na niektórych panelach z rootem można ręcznie [utworzyć kopię zapasową oprogramowania układowego i przywrócić je z kopii](/pl/hardware/guides/firmware-backup-and-restore/).

:::danger
Przywracanie oprogramowania układowego jest eksperymentalne i nie zostało przetestowane na urządzeniu, którego nie da się uruchomić. Każda operacja na partycjach może sprawić, że panel stanie się niezdatny do użytku. Przed rozpoczęciem przeczytaj cały poradnik.
:::
