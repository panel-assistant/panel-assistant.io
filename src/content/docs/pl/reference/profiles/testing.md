---
title: Testowanie profili i rozwiązywanie problemów
description: Jak przetestować profil panelu na rzeczywistym sprzęcie, co udokumentować i jak przywrócić sprawność panelu, gdy profil działa nieprawidłowo.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Testuj profil etapami na panelu, który widzisz i którego możesz dotknąć. Walidacja sprawdza tylko, czy plik można bezpiecznie odczytać. Nie sprawdza, czy poprawnie opisuje Twój panel.

<a id="before-activation"></a>

## Przed aktywacją

Podczas testowania profilu nie uruchamiaj zdalnego panelu ponownie, nie odinstalowuj z niego aplikacji ani nie wgrywaj na niego oprogramowania układowego. Po ponownym uruchomieniu panel zablokowany kodem PIN może nie uruchomić ha-paneld, dopóki ktoś go nie odblokuje.

1. Otwórz ustawienia profilu odpowiednie dla swojej wersji:
   - **Aplikacja panelu 1.0:** strona **Profil** na panelu.
   - **Panel Assistant 1.1 z aplikacją panelu 1.1:** **Wszystkie panele** → **Profile**. Wybierz panel w sekcji **Narzędzia panelu**, a potem otwórz **Odzyskiwanie**.
2. Sprawdź, czy obecny profil działa i do którego profilu możesz wrócić.
3. Zachowaj dokładne kopie plików YAML aktywnej i nowej rewizji.
4. Sprawdź, czy możesz otworzyć [lokalną stronę panelu](/pl/home-assistant/connect-a-panel/#open-the-status-page) i czy skonfigurowano zwykły pulpit.

<a id="staged-test-sequence"></a>

## Kolejność testów

<a id="stage-1-identity-and-matching-only"></a>

### Etap 1. Tylko identyfikacja i dopasowanie

1. Zacznij od metadanych, wymagań i dokładnych [reguł dopasowania](/pl/reference/profiles/format/#match-rules). Pomiń opcjonalny sprzęt.
2. Sprawdź YAML bez aktywowania profilu.
   - **1.0:** zaimportuj plik i przeprowadź walidację.
   - **1.1:** wybierz panel w polu **Sprawdź na**, a potem wybierz **Sprawdź**.
3. Upewnij się, że reguły pasują do Twojego panelu, ale nie do podobnych paneli, zwłaszcza tych o tym samym modelu referencyjnym Rockchip. Każdej grupie ogólnych reguł zastępczych nadaj niższy priorytet gałęzi i sprawdź, czy dokładna reguła dla innego produktu ma przed nią pierwszeństwo.
4. Zapisz profil, a potem zacznij go używać.
   - **1.0:** zapisz nieaktywną rewizję lokalną, a następnie ją aktywuj.
   - **1.1:** zapisz niezależny profil, a następnie przypisz go do panelu testowego. Zapisanie zmian we wspólnym profilu może zaktualizować wszystkie korzystające z niego panele.
5. Upewnij się, że działa właściwa rewizja i że podstawowe funkcje nadal działają.
6. Sprawdź w praktyce, czy możesz wrócić do poprzedniego profilu.
   - **1.0:** użyj opcji **Wycofaj**.
   - **1.1:** znajdź panel w sekcji **Twoje panele** i wybierz jego wcześniejszy profil lub opcję **Automatycznie**.

W wersji 1.1 opcja **Przywróć ostatni działający profil** jest niedostępna, gdy do panelu lub typu panelu przypisano profil. Skorzystaj wtedy z kroku 6.

<a id="stage-2-standard-android-capabilities"></a>

### Etap 2. Standardowe funkcje systemu Android

Dodaj dane opisujące ekran i czujniki oraz standardowe funkcje systemu Android. Sprawdź jasność, dźwięk, nawigację, pulpit, czujniki światła i zbliżenia oraz raport o dostępnych funkcjach.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Etap 3. Propozycje z diagnostyki pasywnej i dane tylko do odczytu

Dodaj proponowane ścieżki lub warianty oprogramowania układowego, które mają potwierdzenie w diagnostyce pasywnej. Porównaj deklaracje profilu z wynikami uzyskanymi na działającym panelu. Sama nazwa znaleziona w oprogramowaniu układowym niczego nie dowodzi. Panel musi udostępniać dany element i zezwalać na jego użycie.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Etap 4. Po jednej funkcji sterowania sprzętem widocznej dla użytkownika

W każdej rewizji przetestuj tylko jedną diodę LED, jeden przycisk, jeden przekaźnik albo jeden mechanizm sterowania ekranem. Zadbaj o możliwość odzyskania sprawności panelu bez użycia nowego mechanizmu.

- **Wyłączanie ekranu:** najpierw sprawdź w praktyce, czy dotyk lub fizyczny przycisk wybudza panel. Wybudzanie przez Home Assistant lub czujnik zbliżenia nie wystarczy.
- **Przyciski i inne wejścia:** sprawdź węzeł zdarzeń, typ i kod zdarzenia oraz zachowanie przy naciśnięciu i zwolnieniu. Sprawdź, czy przejęcie wejścia na wyłączność blokuje istotną akcję systemu Android. Nigdy nie przejmuj na wyłączność wejścia przycisku zasilania ani wejścia nawigacyjnego na podstawie samego numeru zdarzenia.
- **Przekaźniki i sprzęt podłączony do sieci elektrycznej:** pozostań przy panelu i użyj obciążenia testowego bezpiecznego pod względem elektrycznym. Sprawdź zarówno wyłączenie, jak i włączenie. Nigdy nie zakładaj, że panel ma przekaźnik, tylko na podstawie obecności węzłów sysfs.

<a id="stage-5-authority-dependent-behaviour"></a>

### Etap 5. Działanie zależne od uprawnień

Ścieżkę korzystającą z uprawnień root lub pomocnika testuj dopiero wtedy, gdy wszystko powyżej działa. Sprawdź, czy ścieżka jest dostępna. Następnie przetestuj brak pomocnika, odmowę wykonania `su`, niedostępny węzeł i wynik odczytu w nieprawidłowym formacie. W każdym przypadku operacja powinna zakończyć się niepowodzeniem bez stwarzania zagrożenia.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Etap 6. Restart, aktualizacja i odzyskiwanie

1. Uruchom ponownie usługę ha-paneld, przełączając się na poprzedni profil i z powrotem. Uruchom ponownie panel tylko wtedy, gdy jesteś przy nim i jest to bezpieczne również pod innymi względami.
2. Upewnij się, że po restarcie wraca wybrana rewizja, utrata uprawnień jest zgłaszana, a lokalna strona panelu nadal działa, gdy próba wykrycia sprzętu przez sterownik się nie powiedzie.
3. Sprawdź, czy zmiana dostępnych funkcji powoduje dodanie nowych encji Home Assistant i usunięcie starych.

<a id="what-to-record"></a>

## Co dokumentować

Diagnostyka pod adresem `http://<panel-ip>:8888/diag` podaje dane identyfikacyjne panelu, wersje i dostępne funkcje.

- producenta i model panelu oraz dokładny ciąg znaków wersji produktu w systemie Android;
- ID profilu, jego wersję, rewizję i skrót treści;
- wersję ha-paneld;
- wersję systemu Android i ABI;
- faktycznie dostępną ścieżkę uprawnień (standardowy Android, pomocnik, `su` producenta lub zadeklarowany wariant alternatywny);
- dane diagnostyczne uzasadniające wybór sterownika;
- zaobserwowany efekt na sprzęcie i wynik odzyskiwania;
- przetestowane wersje oprogramowania układowego oraz istotne wersje, których nie przetestowano;
- wszystkie funkcje niedostępne, zablokowane lub działające w ograniczonym zakresie.

Nie publikuj adresów ani identyfikatorów paneli, szczegółów Wi-Fi ani danych uwierzytelniających MQTT. Pomiń adresy URL Home Assistant, tokeny, zawartość pulpitu oraz prywatne dane aplikacji.

<a id="troubleshooting"></a>

## Rozwiązywanie problemów

<a id="the-panel-is-dark-or-unresponsive"></a>

### Ekran panelu jest ciemny lub panel nie reaguje

Przerwij testy. Z innego urządzenia przywróć ostatni sprawdzony działający profil zgodnie z krokiem 6 [etapu 1](#stage-1-identity-and-matching-only). Jeśli nie możesz tego zrobić lub ekran pozostaje ciemny, postępuj zgodnie z instrukcjami w poradniku [Jak przywrócić działanie zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/), aby przywrócić jasność lub podświetlenie ekranu.

Nie zachowuj profilu, który może pozostawić ciemny ekran bez możliwości wybudzenia go bezpośrednio przy panelu.

<a id="the-yaml-will-not-import"></a>

### Nie można zaimportować YAML

Przejdź do ścieżki pola oraz wiersza i kolumny podanych w komunikacie błędu. Sprawdź, czy w pliku nie ma powtórzonych kluczy, niepoprawnych wcięć, nieznanych pól, wartości niewłaściwego typu, nieobsługiwanych sterowników lub opcji i czy nie użyto nowszego schematu. Porównaj pola z [opisem formatu](/pl/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### Walidacja zgłasza potrzebę nowszego rdzenia aplikacji lub brak sterownika

Zaktualizuj ha-paneld do zgodnego wydania lub usuń z profilu zbędne elementy. Ani instalacja pomocnika, ani przyznanie uprawnień root nie dodadzą brakującego sterownika.

<a id="the-profile-does-not-match"></a>

### Profil nie pasuje do panelu

Porównaj [dane identyfikacyjne szkicu](/pl/reference/profiles/#starting-from-generic) z regułą znak po znaku, uwzględniając znaki przestankowe użyte przez producenta i format wersji produktu. Popraw wąską regułę zamiast dodawać ogólny alias układu. Przy remisie między dwoma profilami dołączonymi do aplikacji panel wybiera Generic. Popraw kolejność reguł, tak by dokładna miała pierwszeństwo przed zastępczą.

Panel nigdy nie wybiera profilu lokalnego ani społecznościowego na podstawie priorytetu dopasowania. Na samodzielnym panelu aktywuj taki profil ręcznie. Panel zarządzany korzysta z przypisanego mu profilu lub z obowiązującego go wspólnego profilu domyślnego.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Profil przechodzi walidację, ale funkcja jest niedostępna

Sprawdź kartę **Funkcje** na [stronie stanu](/pl/home-assistant/connect-a-panel/#open-the-status-page). W oprogramowaniu układowym może brakować węzła, zabezpieczenia systemu Android (SELinux) mogą odmawiać aplikacji dostępu lub ścieżka uprzywilejowana może być niedostępna. Twój model może nie mieć danego podzespołu.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### Aktywacja ma stan oczekujący i strona traci połączenie

Krótkie rozłączenie podczas ponownego uruchamiania aplikacji jest normalne. Połącz się ponownie i sprawdź, czy nowy profil jest aktywny, oczekuje na aktywację, czy został automatycznie wycofany. W wersji 1.1 sprawdź, którą wersję panel zgłasza jako działającą. Sam zapis przypisania nie potwierdza aktywacji.

<a id="the-candidate-auto-rolled-back"></a>

### Testowana rewizja została automatycznie wycofana

1. Pozostaw aktywną ostatnią sprawną rewizję. W wersji 1.1 sprawdź, czy przypisanie lub wspólne ustawienie domyślne może zastąpić przywrócony profil lub zablokować odzyskiwanie.
2. Wyeksportuj lub zachowaj profil, którego aktywacja się nie powiodła, i przejrzyj diagnostykę jego aktywacji. Nie aktywuj wielokrotnie tego samego pliku.
3. Ogranicz zmianę do jednej funkcji, sprawdź jej wymagania i uprawnienia, a potem przetestuj ją w nowej rewizji.

<a id="a-save-preview-or-activation-is-stale"></a>

### Podgląd zapisu lub aktywacja są nieaktualne

- **1.0, zapis:** ponownie przeprowadź walidację niezmienionego pliku YAML, a następnie ponownie wybierz **Zapisz rewizję**.
- **1.0, aktywacja:** odśwież katalog, ponów porównanie i aktywuj dokładnie tę rewizję, którą sprawdzono.
- **1.1:** jeśli ktoś inny zmienił wspólny profil, wczytaj go ponownie i ponów porównanie. Aby zachować własny szkic, wybierz zamiast tego **Edytuj kopię**.

<a id="the-local-profile-catalogue-is-full"></a>

### Lokalny katalog profili jest pełny

W wersji 1.0 wyeksportuj rewizje, których nadal potrzebujesz, a następnie na stronie **Profil** usuń stare nieaktywne rewizje lokalne. Nie można usunąć rewizji aktywnych, oczekujących ani ostatniej sprawnej rewizji.

Gdy zacznie działać nowsza rewizja z Panel Assistant, aplikacja panelu 1.1 usuwa starsze zaimportowane rewizje danego profilu. Zachowuje te, których potrzebuje do odzyskiwania. Opcja **Usuń tę wersję…** usuwa tylko kopię w Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant nadal pokazuje usuniętą encję

Zanim ręcznie usuniesz encje, poczekaj, aż panel ponownie się połączy.
