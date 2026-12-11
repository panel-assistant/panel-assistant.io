---
title: Testowanie profili i rozwiązywanie problemów
description: Jak etapami sprawdzić profil panelu na rzeczywistym sprzęcie, jakie wyniki udokumentować i jak odzyskać sprawność panelu, gdy testowany profil działa nieprawidłowo.
---

Poprawny plik YAML to jeszcze nie zweryfikowany profil sprzętowy. Walidacja potwierdza, że struktura dokumentu pozwala aplikacji ha-paneld bezpiecznie go zinterpretować. Dopiero testy etapowe pokazują, czy zapisane dane i wybrane sterowniki odpowiadają rzeczywistemu panelowi.

## Przed aktywacją

Jeśli testowany profil wpływa na zasilanie ekranu, przechwytywanie wejścia, diody LED, przekaźniki, aplikacje uruchamiające, pakiety lub sprzęt wymagający podwyższonych uprawnień, przy panelu musi być ktoś, kto go widzi i może go dotknąć. W ramach testów profilu nie uruchamiaj ponownie panelu obsługiwanego zdalnie, nie odinstalowuj aplikacji panelu ani nie wgrywaj na niego oprogramowania układowego. Nie uruchamiaj ponownie zdalnie obsługiwanego panelu zablokowanego kodem PIN. W systemie Android szyfrowanie plikowe może uniemożliwić uruchomienie aplikacji ha-paneld przed odblokowaniem.

Zanim przygotujesz zmianę do aktywacji, sprawdź, czy obecna aktywna rewizja działa prawidłowo i czy strona „Profil” wskazuje oczekiwaną rewizję do odzyskiwania. Wyeksportuj zarówno aktywną rewizję, jak i nową propozycję. Przed testowaniem działania ekranu upewnij się, że nadal masz dostęp do panelu przez lokalny interfejs zarządzania i że skonfigurowano zwykły pulpit.

## Kolejność testów

### Etap 1. Tylko identyfikacja i dopasowanie

Zacznij od metadanych, wymagań i dokładnych reguł dopasowania. Pomiń opcjonalny sprzęt. Zaimportuj profil, sprawdź jego poprawność i porównaj go bez aktywowania. Upewnij się, że docelowy zestaw cech identyfikacyjnych pasuje, a podobne urządzenia, które nie spełniają reguły, są odrzucane. Zwróć na to szczególną uwagę w przypadku paneli opartych na tym samym modelu referencyjnym Rockchip. Jeśli profil zawiera też szeroką regułę zastępczą, nadaj tej grupie niższy priorytet gałęzi. Sprawdź przypadek, w którym do panelu pasują różne profile, a rozstrzygnąć musi dokładna reguła innego produktu.

Najpierw aktywuj tę minimalną rewizję. Sprawdź, czy usługa wznawia działanie, strona „Profil” oznacza rewizję jako aktywną, funkcje bezpieczne w profilu Generic nadal działają, a wycofanie przywraca poprzednią rewizję.

### Etap 2. Standardowe funkcje systemu Android

Dodaj dane opisujące ekran i czujniki oraz standardowe mechanizmy systemu Android. Sprawdź jasność, dźwięk, nawigację, renderowanie pulpitu, czujniki światła i zbliżenia udostępniane przez Android oraz raport o dostępnych funkcjach. Jeśli Android nie udostępnia opcjonalnego czujnika, profil powinien nadal działać w ograniczonym zakresie.

### Etap 3. Propozycje z diagnostyki pasywnej i dane tylko do odczytu

Dodaj proponowane ścieżki lub warianty oprogramowania układowego, które mają potwierdzenie w diagnostyce pasywnej. W diagnostyce porównaj deklaracje profilu z wynikami kontroli podczas działania panelu. Skompilowany sterownik ani nazwa węzła znaleziona w oprogramowaniu układowym nie wystarczą. Docelowy panel musi udostępniać rzeczywisty interfejs podczas pracy i zezwalać na jego użycie.

### Etap 4. Po jednej funkcji sterowania sprzętem widocznej dla użytkownika

W każdej rewizji przetestuj tylko jedną diodę LED, jeden przycisk, jeden przekaźnik albo jeden mechanizm sterowania ekranem. Zadbaj o to, by dało się zaobserwować skutek na sprzęcie i odzyskać sprawność panelu bez używania nowej funkcji. Jeśli testujesz wyłączanie ekranu, najpierw sprawdź, czy ekran można wybudzić dotykiem na panelu. Dopiero potem polegaj na Home Assistant lub czujniku zbliżenia. Aplikacja ha-paneld nigdy nie może pozostawić panelu z ciemnym ekranem, który nie reaguje.

W przypadku urządzeń wejściowych sprawdź węzeł zdarzeń, typ i kod zdarzenia, zachowanie przy naciśnięciu i zwolnieniu oraz to, czy wyłączne przejęcie wejścia blokuje istotną akcję systemu Android. Nie przejmuj na wyłączność wejścia obsługującego przycisk zasilania ani wejścia nawigacyjnego tylko dlatego, że numer zdarzenia wydaje się pasować.

Przekaźniki i sprzęt podłączony do sieci elektrycznej testuj pod nadzorem, z bezpiecznym obciążeniem testowym. Sprawdź zarówno wyłączenie, jak i włączenie. Same pozorne węzły sysfs nie świadczą o obecności fizycznego przekaźnika.

### Etap 5. Działanie zależne od uprawnień

Deklarowaną ścieżkę uprzywilejowaną testuj dopiero po potwierdzeniu, że standardowa ścieżka działa prawidłowo. Sprawdź faktycznie dostępne uprawnienia niezależnie od deklaracji w profilu.

Sterownik korzystający z uprawnień root lub z pomocnika musi pozostać ograniczony do skompilowanej operacji i zweryfikowanych parametrów. Przetestuj typowe sytuacje awaryjne, takie jak brak pomocnika, odmowę wykonania `su`, niedostępny węzeł i wynik odczytu w nieprawidłowym formacie.

### Etap 6. Restart, aktualizacja i odzyskiwanie

Uruchom ponownie usługę ha-paneld przez procedurę aktywacji profilu. Następnie sprawdź zwykły restart urządzenia tylko na sprzęcie, który jest pod nadzorem na miejscu i dla którego taki restart jest bezpieczny. Upewnij się, że po restarcie wraca wybrana rewizja, utrata uprawnień jest zgłaszana wprost, a interfejs zarządzania nadal działa, gdy próba wykrycia sprzętu przez sterownik się nie powiedzie.

Wyświetl podgląd celowo niepoprawnego lub niezgodnego profilu i potwierdź, że nie można go zapisać ani aktywować przez zwykły interfejs. W środowisku deweloperskim sprawdź też za pomocą mechanizmu testowego, co się stanie, gdy już zainstalowana rewizja stanie się niezgodna po aktualizacji rdzenia aplikacji. Potwierdź automatyczny powrót do ostatniej znanej poprawnej rewizji. Sprawdź, czy zmiana dostępnych funkcji zarówno dodaje nowe encje przez mechanizm wykrywania Home Assistant, jak i usuwa z niego nieaktualne encje.

## Co dokumentować

Dla każdej przetestowanej funkcji warto zebrać poniższe informacje.

- producenta i model panelu oraz dokładny ciąg znaków wersji produktu w systemie Android
- ID profilu, jego wersję, rewizję i skrót treści
- wersję ha-paneld
- wersję systemu Android i ABI
- faktycznie dostępną ścieżkę uprawnień (standardowy Android, pomocnik, `su` producenta lub jawnie zadeklarowany wariant alternatywny)
- dane z diagnostyki pasywnej uzasadniające wybór sterownika
- zaobserwowany efekt na sprzęcie i wynik odzyskiwania
- przetestowane wersje oprogramowania układowego oraz istotne wersje, których nie przetestowano
- wszystkie funkcje niedostępne, zablokowane lub działające w ograniczonym zakresie

Nie publikuj adresów ani identyfikatorów paneli, szczegółów Wi-Fi, danych uwierzytelniających MQTT, adresów URL ani tokenów Home Assistant, zawartości pulpitu ani prywatnych danych pakietów lub aplikacji.

## Rozwiązywanie problemów

### Nie można zaimportować YAML

Sprawdź ścieżkę pola oraz numer wiersza i kolumny podane w komunikacie błędu. Typowe przyczyny to powtórzone klucze, niepoprawne wcięcia, nieznane pole, wartość skalarna niewłaściwego typu, nieobsługiwana wartość wyliczeniowa, nieobsługiwane ID sterownika lub dokument zapisany według nowszego schematu. Nie próbuj obchodzić błędu nieznanego pola, przenosząc je do innej sekcji. Sprawdź plik zgodnie ze schematem i katalogiem sterowników docelowego panelu.

### Walidacja zgłasza potrzebę nowszego rdzenia aplikacji lub brak sterownika

Obecna kompilacja ha-paneld nie może bezpiecznie zinterpretować żądanego działania. Zaktualizuj ha-paneld do zgodnego wydania lub zmień profil tak, by używał tylko potrzebnych mechanizmów. Zainstalowanie pomocnika ani przyznanie uprawnień root nie doda sterownika, którego nie wkompilowano w aplikację.

### Profil nie pasuje do panelu

Porównaj dane identyfikacyjne szkicu z regułą znak po znaku, uwzględniając znaki przestankowe użyte przez producenta i format wersji produktu. Popraw wąską regułę zamiast dodawać szeroki alias SoC. Przy remisie między profilami dołączonymi do aplikacji panel bezpiecznie wybiera Generic. Popraw dane uzasadniające dopasowanie i ustaw zamierzoną kolejność gałęzi, tak by reguła dokładna była rozpatrywana przed zastępczą. Nie podnoś priorytetów na ślepo. Rewizja lokalna lub społecznościowa nadal wymaga jawnego wyboru niezależnie od priorytetu dopasowania.

### Profil przechodzi walidację, ale funkcja jest niedostępna

Walidacja potwierdza poprawność deklaracji i parametrów, a nie obecność fizycznego sprzętu. Sprawdź wynik próby wykrycia na działającym panelu i stan uprawnień. W danej wersji oprogramowania układowego węzła może nie być, SELinux może odmówić aplikacji dostępu, zadeklarowana ścieżka uprzywilejowana może być niedostępna, a sprzedawany model może nie mieć podzespołu obecnego w pokrewnym wariancie SKU.

### Aktywacja ma stan oczekujący i strona traci połączenie

To normalne podczas ponownego uruchamiania usługi. Strona „Profil” regularnie sprawdza stan usługi i katalog. Połącz się ponownie z tym samym panelem i sprawdź, czy testowana rewizja jest już aktywna, nadal przez chwilę oczekuje na aktywację, czy została automatycznie wycofana.

### Testowana rewizja została automatycznie wycofana

Pozostaw aktywną ostatnią znaną poprawną rewizję. Wyeksportuj wersję, której nie udało się aktywować, i przejrzyj diagnostykę aktywacji, zanim zmienisz ją w nową rewizję. Nie ponawiaj aktywacji danych o identycznej zawartości bajtowej. Ogranicz zmianę do jednej funkcji, sprawdź wymagania i uprawnienia, a następnie ponów test.

### Podgląd zapisu lub stan katalogu przy aktywacji jest nieaktualny

Jeśli przy zapisie pojawi się komunikat o nieaktualnym podglądzie, jeszcze raz sprawdź poprawność tego samego YAML bez wprowadzania zmian, a następnie ponownie wybierz „Zapisz wersję”. Zapis używa krótkotrwałego, jednorazowego tokenu powiązanego z dokładną zawartością bajtową YAML. Jeśli przy aktywacji pojawi się komunikat o nieaktualnej wersji katalogu, odśwież katalog, ponownie porównaj rewizje i spróbuj jeszcze raz aktywować dokładnie tę rewizję, którą sprawdzono.

### Lokalny katalog profili jest pełny

Wyeksportuj rewizje, których nadal potrzebujesz, a następnie usuń niepotrzebne nieaktywne rewizje lokalne. Katalog celowo ogranicza łączną liczbę rewizji, liczbę rewizji o tym samym ID profilu oraz łączną liczbę bajtów YAML. Nie można usunąć rewizji aktywnych, oczekujących ani ostatniej znanej poprawnej rewizji. Przed wycofaniem chronionej rewizji służącej do odzyskiwania aktywuj zastępczą rewizję i potwierdź, że działa.

### Home Assistant nadal pokazuje usuniętą encję

Poczekaj, aż aplikacja panelu po restarcie ponownie się połączy, aby Home Assistant mógł usunąć nieaktualne encje. Dopóki panel jest offline, informacje potrzebne do usunięcia encji nie dotrą do Home Assistant. Zanim usuniesz encje ręcznie, sprawdź, czy panel jest połączony.

### Ekran panelu jest ciemny lub panel nie reaguje

Natychmiast skorzystaj z ustalonej lokalnej procedury odzyskiwania. Nie kontynuuj prób z profilem. Przywróć jasność lub podświetlenie ekranu oraz ostatni znany poprawny profil. Odrzuć profil, który może pozostawić ciemny ekran bez możliwości wybudzenia, nawet jeśli w zwykłych warunkach da się go wybudzić zdalnie przez Home Assistant.
