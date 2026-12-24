---
title: Dodawanie panelu
description: Dodawanie panelu z poziomu Home Assistant, przez sieć lub przez kabel USB.
sourceCommit: 47e7db24fbacaf766f2c303f2d5152f90ee6afff
---

Panel dodaje się z poziomu Home Assistant, bez wiersza poleceń. Są dwie ścieżki i obie kończą się tym, że panel pojawia się jako urządzenie.

Niezależnie od tego, którą wybierzesz, najpierw przejdź przez [Przygotowanie panelu](/pl/install/prepare-a-panel/).

Na nowym Sonoff NSPanel Pro otwórz na panelu wbudowaną aplikację eWeLink co najmniej raz, zanim uruchomisz którykolwiek z instalatorów.

## Przez sieć

Dla panelu, który jest już w twojej sieci. Przejdź do **Ustawienia**, **Urządzenia oraz usługi**, dodaj **Panel Assistant** i podaj adres panelu. Integracja sprawdza, co jest na panelu, w razie potrzeby prosi cię o zatwierdzenie prośby o debugowanie na ekranie samego panelu, prosi o potwierdzenie instalacji, instaluje aplikację panelu, uruchamia ją i dopiero wtedy tworzy urządzenie. Jeśli na panelu aplikacja już działa, integracja ją przejmuje, co jest szybsze.

## Przez USB

Dla panelu, który wciąż leży w pudełku albo którego oprogramowanie producenta utrudnia dostęp przez sieć. Podłącz go do laptopa i zainstaluj z przeglądarki przez kabel USB. Przeglądarka pozostaje połączona z Home Assistant, który dostarcza zweryfikowane wydanie; panel nie potrzebuje sieciowego ADB. Zacznij od **Ustawienia**, **Urządzenia oraz usługi**, **Dodaj integrację**, **Panel Assistant**, **Zainstaluj przez USB na tym komputerze**; potrzebna jest przeglądarka oparta na Chromium. Zobacz [Instalacja przez USB](/pl/install/install-over-usb/).

Oba instalatory mogą też zażądać zweryfikowanej, zgodnej aktualizacji silnika przeglądarki na obsługiwanych panelach. Aktualizacja, której nie można dokończyć, nie blokuje konfiguracji ani parowania; odzyskiwanie opisuje [Przygotowanie panelu](/pl/install/prepare-a-panel/).

## Przed czym chroni instalator

Obie ścieżki sprawdzają panel, zanim cokolwiek zmienią. Ścieżka sieciowa przejmuje istniejącą aplikację, zamiast instalować ją ponownie. USB nie nadpisuje innej istniejącej instalacji; jeśli zainstalowana jest dokładnie wybrana kompilacja, kończy jej konfigurację. Instalator USB może wznowić instalację od zapisanego etapu dla tego samego panelu i wydania, jeśli kontrole przebiegną pomyślnie. Kopie zapasowe przed aktualizacją aplikacji opisano w [Aktualizacjach i odzyskiwaniu](/pl/manage/updates-and-recovery/).

## Co zmienia konfiguracja

### Na panelu

Panel Assistant wprowadza te zmiany tylko w trakcie uruchomionej przez ciebie instalacji lub aktualizacji albo po potwierdzeniu komunikatu w sekcji Naprawy, który pozwala ją dokończyć. Regularne sprawdzanie panelu przez Home Assistant, ponowne połączenie ani ponowne uruchomienie nigdy nie wprowadzają tych zmian ponownie, chyba że jest to konieczne do dokończenia uruchomionej przez ciebie instalacji. Jeśli przywrócisz ustawienie na panelu, pozostanie takie, jak je ustawisz, aż do następnej aktualizacji. Wyjątkami są usługa ułatwień dostępu i debugowanie sieciowe na panelach z dostępem do roota, opisane niżej.

- **Ekran główny.** Aplikacja staje się ekranem głównym panelu. Każda instalacja i aktualizacja ponownie ją ustawia jako ekran główny.
- **Uprawnienia.** Dostęp do kamery i mikrofonu, jeśli panel je ma, zezwolenie na wysyłanie powiadomień w Androidzie 13 lub nowszym oraz uprawnienia do modyfikowania ustawień systemowych, wyświetlania nad innymi aplikacjami, instalowania własnych aktualizacji i zmieniania ustawień zabezpieczonych. Uprawnienie, które wyłączysz, pozostanie wyłączone.
- **Debugowanie sieciowe.** Panel Assistant aktualizuje aplikację przez debugowanie sieciowe (ADB na porcie 5555). Przy pierwszej instalacji przez USB instalator próbuje włączyć debugowanie sieciowe. To, czy pozostanie ono włączone po ponownym uruchomieniu, zależy od oprogramowania układowego panelu i sposobu włączenia debugowania. Od wersji 1.0.5 aplikacji panelu panel z dostępem do roota pozostawia debugowanie sieciowe w stanie określonym przez oprogramowanie układowe. Jeśli włączysz ustawienie **Pozostaw ADB wyłączone** na samym panelu (domyślnie jest wyłączone), port zamknie się, gdy tylko panel połączy się z Home Assistant, i pozostanie zamknięty, ponieważ Panel Assistant korzysta z połączenia samej aplikacji.
- **Administrator urządzenia.** Po konfiguracji Panel Assistant może zezwolić aplikacji panelu na blokowanie ekranu. Aplikacja potrzebuje tego uprawnienia tylko wtedy, gdy panel może wyłączać ekran za pomocą blokady ekranu Androida, choćby tylko jako rozwiązania awaryjnego.
- **Usługa ułatwień dostępu.** Jest włączana i ponownie włączana przy każdym uruchomieniu aplikacji. Aplikacja używa jej do wykonywania następujących czynności.
  - przekazywanie naciśnięć fizycznych przycisków do Home Assistant
  - wyświetlanie przycisków Wstecz i Ostatnie aplikacje na panelach bez przycisków nawigacji
  - wykonywanie zrzutów ekranu (w Androidzie 11 lub nowszym) i odtwarzanie dotknięć ze strony panelu na panelach bez dostępu do roota
  - wybieranie samej siebie, gdy Android pyta, która aplikacja ma być ekranem głównym
  - naciskanie Zainstaluj, gdy Android prosi o potwierdzenie aktualizacji tej aplikacji
  - na Meta Portal zamykanie komunikatu Meta z prośbą o zezwolenie na nakładkę przy uruchomieniu i ustawianie nazwy urządzenia
- **Silnik przeglądarki.** Na panelach, które tego potrzebują, instalacja lub aktualizacja może zaktualizować WebView w Androidzie, czyli silnik wyświetlający twój pulpit nawigacyjny, jak opisano wyżej.
- **Rozmiar wyświetlania i tekstu.** Ustawia się go jednokrotnie na modelach, które tego potrzebują.
- **Meta Portal.** Wygaszacz ekranu Meta zostaje wyłączony. Centrum sterowania Meta przestaje wyświetlać nad innymi aplikacjami pasek, który można przeciągnąć w górę. Weryfikator pakietów Androida zostaje wyłączony, aby aplikacja mogła się aktualizować samodzielnie. Ostatnia zmiana dotyczy zabezpieczeń. Portal przestaje sprawdzać przed instalacją nowych aplikacji, czy są podpisane przez Meta.
- **Shelly Wall Display.** Launcher Shelly przestaje wyświetlać swoją nakładkę w rogu ekranu nad innymi aplikacjami.

Dwie czynności odbywają się automatycznie. Po ponownym uruchomieniu panelu z dostępem do roota Home Assistant uruchamia ponownie proces pomocniczy aplikacji działający jako root, jeśli ten proces się zatrzymał. Proces ten obsługuje debugowanie sieciowe. Za każdym razem, gdy Shelly Wall Display ponownie się łączy, Home Assistant sprawdza panel przez debugowanie sieciowe. Jeśli oprogramowanie układowe Shelly zatrzymało aplikację, Home Assistant jeden raz naciska przycisk Ekran główny, aby ją przywrócić.

Przy pierwszym uruchomieniu aplikacja wycisza też dzwonek i powiadomienia, co wycisza dźwięk uruchamiania, oraz ustawia najdłuższy czas wygaszania ekranu w Androidzie, aby oprogramowanie układowe nie przyciemniało ekranu. Obie funkcje można wyłączyć w ustawieniach aplikacji.

Aby cofnąć konfigurację, wybierz **Usuń z tego panelu** w opcjach Panel Assistant dla tego panelu. Ta opcja przywraca ekran główny, rozmiar wyświetlania i tekstu oraz zmienione ustawienia producenta. Debugowanie sieciowe i zaktualizowany silnik przeglądarki pozostają w dotychczasowym stanie.

### W twojej sieci i w internecie

- **Urządzenia ogłaszające debugowanie sieciowe.** Każde urządzenie z Androidem, które je ogłasza, jest proponowane jako panel, na którym można zainstalować aplikację.
- **Panele znane innym aplikacjom.** Paneli znanych już Fully Kiosk, Shelly, ESPHome lub aplikacji Companion szuka się tylko po otwarciu kreatora dodawania panelu. Kreator krótko sprawdza porty debugowania sieciowego i porty aplikacji tych paneli.
  - W **Panel Assistant 1.1** możesz też włączyć opcję _Szukaj ich po uruchomieniu Home Assistant_. Na pasku bocznym otwórz **Wszystkie panele** i przejdź do **Ustawienia**, do sekcji _Panele znane innym aplikacjom_. Opcja jest domyślnie wyłączona. Po jej włączeniu Panel Assistant przeprowadza to samo sprawdzenie jeden raz w tle.
    - Od uruchomienia Home Assistant musi minąć co najmniej 15 minut. Sprawdzenie odbywa się tylko wtedy, gdy Home Assistant jest bezczynny. Jeśli przez kolejną godzinę pozostaje zajęty, Panel Assistant pomija sprawdzenie aż do następnego uruchomienia Home Assistant.
    - Sprawdza cztery urządzenia jednocześnie, po najwyżej siedem sekund na każde.
    - Nigdy nie łączy się z adresem, który już dodano.
    - Pokazuje każdy znaleziony panel w sekcji **Wykryte** i przerywa sprawdzanie po zatrzymaniu Home Assistant lub wyłączeniu opcji.
- **W internecie.** Strona instalatora USB jest wczytywana z install.panel-assistant.io. Co sześć godzin Home Assistant sprawdza, czy na panel-assistant.io są nowe wydania aplikacji panelu. Jeśli ta lista jest niedostępna, sprawdza GitHub. Aktualizacje WebView są pobierane z panel-assistant.io.

## Po instalacji

Panel pojawia się jako urządzenie z czujnikiem stanu i diagnostyką, a także na stronie Panel Assistant na pasku bocznym. Następnie kończysz pracę w kreatorze konfiguracji samego panelu, w którym nadajesz mu nazwę i wybierasz pulpit nawigacyjny. Dopóki konfiguracja nie jest ukończona, ekran panelu pokazuje kod QR i przycisk **Skonfiguruj**, więc możesz też dokończyć ją z telefonu lub na samym panelu. Aby później zmienić pulpit nawigacyjny, otwórz stronę urządzenia panelu w Home Assistant i wybierz **Odwiedź**. Jeśli otwierasz adres panelu bezpośrednio, użyj zgłaszanego przez niego portu HTTP; domyślny to 8888.

Przejdź dalej do [Podłączanie panelu](/pl/home-assistant/connect-a-panel/).
