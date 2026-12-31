---
title: Dodawanie panelu
description: Dodawanie panelu z poziomu Home Assistant, przez sieć lub przez kabel USB.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Wymieniasz uszkodzony panel? Najpierw przeczytaj [Wymiana uszkodzonego panelu](/pl/manage/replace-a-panel/).

Najpierw [przygotuj panel](/pl/install/prepare-a-panel/). Na nowym panelu Sonoff NSPanel Pro co najmniej raz otwórz też wbudowaną aplikację eWeLink.

Jeśli panel wciąż jest w pudełku lub oprogramowanie producenta utrudnia dostęp przez sieć, [zainstaluj aplikację przez USB](/pl/install/install-over-usb/).

<a id="over-the-network"></a>

## Przez sieć

1. W Home Assistant wybierz kolejno **Ustawienia**, **Urządzenia oraz usługi** i dodaj **Panel Assistant**.
2. Podaj adres panelu. Znajdziesz go na liście podłączonych urządzeń w routerze.
3. Jeśli panel poprosi o zezwolenie na debugowanie, zaznacz **Zawsze zezwalaj z tego komputera** i dotknij **Zezwól**.
4. Potwierdź instalację w Home Assistant.
5. Dokończ konfigurację w kreatorze na ekranie panelu lub zeskanuj wyświetlony kod QR, aby dokończyć ją z telefonu. W kreatorze nadasz panelowi nazwę i wybierzesz pulpit nawigacyjny.

Home Assistant doda wtedy panel jako urządzenie.

Jeśli Panel Assistant informuje, że na panelu nadal działa stara aplikacja, [najpierw ją zastąp](/pl/home-assistant/repairs/#old-app-needs-090). Jeśli instalacja zatrzyma się w trakcie, zobacz [Rozwiązywanie problemów](/pl/manage/troubleshooting/#a-network-install-stopped-partway).

Następnie [podłącz panel](/pl/home-assistant/connect-a-panel/), aby korzystać z jego funkcji sprzętowych w Home Assistant.

<a id="what-setup-changes"></a>

## Co zmienia konfiguracja

<a id="on-the-panel"></a>

### Na panelu

Panel Assistant wprowadza zmiany tylko podczas instalacji lub aktualizacji albo podczas naprawy, którą potwierdzisz, aby dokończyć instalację lub aktualizację. Od wersji 1.1 aktualizacje mogą być [automatyczne](/pl/manage/updates-and-recovery/#automatic-updates).

Jeśli przywrócisz poprzednią wartość ustawienia, pozostanie ona bez zmian aż do następnej aktualizacji. Wyjątkami są usługa ułatwień dostępu i debugowanie sieciowe na panelach z dostępem do roota, opisane niżej.

- **Ekran główny.** Każda instalacja lub aktualizacja ustawia aplikację jako ekran główny panelu, chyba że wcześniej wybrano inną aplikację do wyświetlania pulpitu nawigacyjnego.
- **Uprawnienia.** Uprawnienie, które wyłączysz, pozostanie wyłączone. Aplikacja otrzymuje:
  - dostęp do kamery i mikrofonu, jeśli panel je ma. [Strumień z kamery](/pl/reference/security/#what-the-panel-opens) jest domyślnie wyłączony
  - zezwolenie na wysyłanie powiadomień w Androidzie 13 lub nowszym
  - uprawnienia do modyfikowania ustawień systemowych, wyświetlania nad innymi aplikacjami, instalowania własnych aktualizacji i zmieniania chronionych ustawień
- **Asystent głosowy.** Na wielu panelach z mikrofonem jest domyślnie włączony i nasłuchuje słowa aktywującego. Aby go zatrzymać, wyłącz opcję [**Asystent głosowy**](/pl/manage/voice-assistant/#turn-it-on) na karcie **Głos** na stronie **Skonfiguruj** panelu.
- **Debugowanie sieciowe.** Panel Assistant aktualizuje aplikację przez ADB na porcie 5555. Przy nowej instalacji przez USB instalator próbuje włączyć debugowanie sieciowe. Na niektórych panelach po ponownym uruchomieniu debugowanie się wyłącza.
  - Od wersji 1.0.5 aplikacja panelu na urządzeniach z dostępem do roota pozostawia debugowanie sieciowe w stanie określonym przez oprogramowanie układowe.
  - Na obsługiwanych panelach z dostępem do roota możesz włączyć opcję **Pozostaw ADB wyłączone** w ustawieniach samego panelu. Port pozostaje wtedy zamknięty, dopóki panel jest połączony z Home Assistant. Panel Assistant korzysta wówczas z połączenia samej aplikacji.
- **Administrator urządzenia.** Jeśli blokada ekranu Androida pozwala wyłączyć ekran, aplikacja może otrzymać uprawnienie do jego blokowania.
- **Usługa ułatwień dostępu.** Aplikacja włącza ją przy każdym uruchomieniu, a jeśli ją wyłączysz, zwykle włącza ją ponownie w ciągu kilku sekund. Usługa umożliwia aplikacji:
  - przekazywanie naciśnięć fizycznych przycisków do Home Assistant
  - wyświetlanie przycisków Wstecz i Ostatnie aplikacje na panelach bez przycisków nawigacji
  - wykonywanie zrzutów ekranu (w Androidzie 11 lub nowszym) i odtwarzanie dotknięć ze strony panelu na panelach bez dostępu do roota
  - wybieranie samej siebie, gdy Android pyta, która aplikacja ma być ekranem głównym
  - naciskanie Zainstaluj, gdy Android prosi o potwierdzenie aktualizacji tej aplikacji
  - zamykanie przy uruchomieniu prośby Meta o zezwolenie na wyświetlanie nakładki i ustawianie nazwy urządzenia na Meta Portal
- **Silnik przeglądarki.** Na obsługiwanych panelach, które tego wymagają, może zostać zaktualizowany WebView w Androidzie, czyli silnik wyświetlający twój pulpit nawigacyjny. Jeśli aktualizacja się nie powiedzie, [nadal możesz dokończyć konfigurację](/pl/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Rozmiar wyświetlania i tekstu.** Aplikacja ustawia go raz na modelach, które tego wymagają.
- **Czas wygaszania ekranu.** Przy pierwszym uruchomieniu aplikacja ustawia najdłuższy dostępny czas. Aby temu zapobiec, wyłącz opcję **Zapobiegaj przyciemnianiu podczas bezczynności** w ustawieniach aplikacji.
- **Dźwięk uruchamiania.** Na panelu z dostępem do roota przy pierwszym uruchomieniu aplikacja wycisza dzwonek i powiadomienia. Aby temu zapobiec, wyłącz opcję **Wycisz dźwięk uruchamiania**.
- **Meta Portal.**
  - Wygaszacz ekranu Meta zostaje wyłączony.
  - Centrum sterowania Meta przestaje wyświetlać nad innymi aplikacjami pasek, który można przeciągnąć w górę.
  - Panel Assistant próbuje wyłączyć weryfikator pakietów Androida, aby aplikacja mogła się aktualizować samodzielnie. Jeśli się to uda, Portal przestaje sprawdzać przed instalacją nowych aplikacji, czy są podpisane przez Meta.
- **Shelly Wall Display.** Launcher Shelly przestaje wyświetlać swoją nakładkę w rogu ekranu nad innymi aplikacjami.

Home Assistant wykonuje też samodzielnie następujące czynności:

- Po restarcie panelu z dostępem do roota ponownie uruchamia proces pomocniczy aplikacji działający jako root, jeśli proces ten się zatrzymał.
- Jeśli oprogramowanie układowe Shelly zatrzyma aplikację na Wall Display X2i, Home Assistant otwiera ją ponownie, naciskając przycisk Ekran główny przez debugowanie sieciowe.

Przed cofnięciem konfiguracji przeczytaj [Zanim usuniesz ha-paneld](/pl/manage/removal-risks/). Usunięcie aplikacji powoduje też skasowanie jej ustawień. Na niektórych panelach nie da się potem wrócić do ustawień Androida.

Następnie otwórz menu **Skonfiguruj** panelu w Home Assistant i wybierz **Usuń z tego panelu**. Panel Assistant spróbuje przywrócić poprzedni ekran główny, rozmiar wyświetlania i tekstu oraz zmienione ustawienia producenta.

Usunięcie aplikacji nie wyłącza debugowania sieciowego. Od wersji 1.1.0-rc2 cofa też aktualizację silnika przeglądarki zainstalowaną za pomocą aplikacji panelu w wersji 1.1.0-rc2 lub nowszej. Pozostałe aktualizacje pozostają na panelu.

<a id="on-your-network-and-online"></a>

### W twojej sieci i w internecie

- **Urządzenia ogłaszające swoją obecność.** Każde urządzenie z Androidem, które ogłasza dostępność debugowania sieciowego, jest proponowane jako panel. To samo dotyczy każdego Shelly Wall Display, który ogłasza swoją obecność.
- **Panele znane innym aplikacjom.** Po wybraniu opcji Dodaj panel rozpoczyna się wyszukiwanie paneli znanych aplikacjom Fully Kiosk, Shelly, ESPHome lub Companion. Przez chwilę sprawdzane są ich porty debugowania sieciowego i porty aplikacji.
- **Sprawdzanie w tle.** Od wersji 1.1 takie sprawdzanie odbywa się też co najmniej 15 minut po uruchomieniu Home Assistant, chyba że Home Assistant nadal jest zajęty. Znalezione panele pojawiają się w sekcji Wykryte.
  - Aby wyłączyć tę opcję, na pasku bocznym otwórz **Wszystkie panele** i wybierz **Ustawienia**. W sekcji _Panele znane innym aplikacjom_ wyłącz opcję _Szukaj ich po uruchomieniu Home Assistant_.
- **W internecie.**
  - Strona instalatora USB jest wczytywana z install.panel-assistant.io.
  - Co sześć godzin Home Assistant sprawdza, czy na panel-assistant.io są nowe wydania aplikacji. Jeśli to się nie uda, sprawdza GitHub.
  - Aktualizacje WebView są pobierane z panel-assistant.io.
