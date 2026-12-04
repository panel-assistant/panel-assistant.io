---
title: Dodawanie panelu
description: Dodawanie panelu z poziomu Home Assistant, przez sieć lub przez kabel USB.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Panel dodaje się z poziomu Home Assistant, bez wiersza poleceń. Są dwie ścieżki i obie kończą się tym, że panel pojawia się jako urządzenie.

Niezależnie od tego, którą wybierzesz, najpierw przejdź przez [Przygotowanie panelu](/pl/install/prepare-a-panel/).

## Przez sieć

Dla panelu, który jest już w twojej sieci. Przejdź do **Ustawienia**, **Urządzenia oraz usługi**, dodaj **Panel Assistant** i podaj adres panelu. Integracja sprawdza, co jest na panelu, w razie potrzeby prosi cię o zatwierdzenie prośby o debugowanie na ekranie samego panelu, prosi o potwierdzenie instalacji, instaluje aplikację panelu, uruchamia ją i dopiero wtedy tworzy urządzenie. Jeśli na panelu aplikacja już działa, integracja ją przejmuje, co jest szybsze.

## Przez USB

Dla panelu, który wciąż leży w pudełku albo którego oprogramowanie producenta utrudnia dostęp przez sieć. Podłącz go do laptopa i zainstaluj z przeglądarki przez kabel USB. Przeglądarka pozostaje połączona z Home Assistant, który dostarcza zweryfikowane wydanie; panel nie potrzebuje sieciowego ADB. Zacznij od **Ustawienia**, **Urządzenia oraz usługi**, **Dodaj integrację**, **Panel Assistant**, **Zainstaluj przez USB na tym komputerze**; potrzebna jest przeglądarka oparta na Chromium. Zobacz [Instalacja przez USB](/pl/install/install-over-usb/).

Oba instalatory mogą też zażądać zweryfikowanej, zgodnej aktualizacji silnika przeglądarki na obsługiwanych panelach. Aktualizacja, której nie można dokończyć, nie blokuje konfiguracji ani parowania; odzyskiwanie opisuje [Przygotowanie panelu](/pl/install/prepare-a-panel/).

## Przed czym chroni instalator

Obie ścieżki sprawdzają panel, zanim cokolwiek zmienią. Ścieżka sieciowa przejmuje istniejącą aplikację, zamiast instalować ją ponownie. USB nie nadpisuje innej istniejącej instalacji; jeśli zainstalowana jest dokładnie wybrana kompilacja, kończy jej konfigurację. Przerwaną instalację USB można ponowić z tym samym wydaniem, sprawdzając przed kontynuacją, co zostało ukończone. Kopie zapasowe przed aktualizacją aplikacji opisano w [Aktualizacjach i odzyskiwaniu](/pl/manage/updates-and-recovery/).

## Co zmienia konfiguracja

### Na panelu

- **Debugowanie sieciowe.** Panel Assistant aktualizuje aplikację przez debugowanie sieciowe (ADB na porcie 5555). Instalacja przez USB je włącza, a na panelach z dostępem do roota instalacja sprawia, że pozostaje włączone po ponownym uruchomieniu. Od wersji 1.0.5 aplikacji panelu panel z dostępem do roota pozostawia debugowanie sieciowe w stanie określonym przez oprogramowanie układowe. Jeśli włączysz ustawienie **Pozostaw ADB wyłączone** na samym panelu (domyślnie jest wyłączone), port zamknie się, gdy tylko panel połączy się z Home Assistant, i pozostanie zamknięty, ponieważ Panel Assistant korzysta z połączenia samej aplikacji.
- **Administrator urządzenia.** Po zakończeniu pracy w kreatorze konfiguracji panelu aplikacja zostaje administratorem urządzenia. Używa tego uprawnienia tylko do blokowania ekranu na panelach, na których Android nie wyłącza go po upływie ustawionego czasu.
- **Silnik przeglądarki.** Na panelach, które tego potrzebują, instalacja lub aktualizacja może zaktualizować WebView w Androidzie, czyli silnik wyświetlający twój pulpit nawigacyjny, jak opisano wyżej.

### W twojej sieci i w internecie

- **Panele znane innym aplikacjom.** Paneli znanych już Fully Kiosk, Shelly, ESPHome lub aplikacji Companion szuka się tylko po otwarciu kreatora dodawania panelu. Kreator krótko sprawdza porty debugowania sieciowego i porty aplikacji tych paneli.
  - W **Panel Assistant 1.1** możesz też włączyć opcję _Szukaj ich po uruchomieniu Home Assistant_. Na pasku bocznym otwórz **Wszystkie panele** i przejdź do **Ustawienia**, do sekcji _Panele znane innym aplikacjom_. Opcja jest domyślnie wyłączona. Po jej włączeniu Panel Assistant przeprowadza to samo sprawdzenie jeden raz w tle.
    - Od uruchomienia Home Assistant musi minąć co najmniej 15 minut. Sprawdzenie odbywa się tylko wtedy, gdy Home Assistant jest bezczynny. Jeśli przez kolejną godzinę pozostaje zajęty, Panel Assistant pomija sprawdzenie aż do następnego uruchomienia Home Assistant.
    - Sprawdza cztery urządzenia jednocześnie, po najwyżej siedem sekund na każde.
    - Nigdy nie łączy się z adresem, który już dodano.
    - Pokazuje każdy znaleziony panel w sekcji **Wykryte** i przerywa sprawdzanie po zatrzymaniu Home Assistant lub wyłączeniu opcji.

## Po instalacji

Panel pojawia się jako urządzenie z czujnikiem stanu i diagnostyką, a także na stronie Panel Assistant na pasku bocznym. Następnie kończysz pracę w kreatorze konfiguracji samego panelu, w którym nadajesz mu nazwę i wybierasz pulpit nawigacyjny. Dopóki konfiguracja nie jest ukończona, ekran panelu pokazuje kod QR i przycisk **Skonfiguruj**, więc możesz też dokończyć ją z telefonu lub na samym panelu. Aby później zmienić pulpit nawigacyjny, otwórz stronę urządzenia panelu w Home Assistant i wybierz **Odwiedź**. Jeśli otwierasz adres panelu bezpośrednio, użyj zgłaszanego przez niego portu HTTP; domyślny to 8888.

Przejdź dalej do [Podłączanie panelu](/pl/home-assistant/connect-a-panel/).
