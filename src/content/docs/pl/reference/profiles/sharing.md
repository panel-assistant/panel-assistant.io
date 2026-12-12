---
title: Udostępnianie i zgłaszanie profili
description: Jak bezpiecznie przygotować do udostępnienia, sprawdzić i wymieniać społecznościowy profil panelu oraz jakie wymagania musi spełnić profil, zanim będzie można dołączyć go do aplikacji panelu.
sourceCommit: e132b3f499b292a1757d97d76675e840a7a25067
---

Profile wczytywane w czasie działania umożliwiają wymianę obsługi paneli bez wymagania od każdego użytkownika samodzielnego kompilowania ha-paneld. Nie oznacza to, że każdy wymieniany plik jest oficjalnie wspieranym profilem. Ułatwiaj społeczności eksperymentowanie, jednocześnie jasno przedstawiając pochodzenie, dowody i stopień dojrzałości.

## Profile społecznościowe i wyselekcjonowane

**Profil społecznościowy** jest tworzony i wymieniany niezależnie, a następnie świadomie instalowany przez administratora panelu. Może korzystać z pełnego publicznego schematu profili i katalogu wkompilowanych sterowników, ale jego obecność w zgłoszeniu, wpisie na forum lub repozytorium podmiotu trzeciego nie oznacza, że projekt zapewnia mu wsparcie lub potwierdza jego bezpieczeństwo.

**Profil dołączony/wyselekcjonowany** jest dostarczany z ha-paneld. W zainstalowanej aplikacji jest niezmienny i podlega projektowym standardom wydawania, przeglądu, testowania i dokumentowania. Użytkownicy mogą go wyeksportować lub utworzyć lokalne odgałęzienie, ale lokalne zmiany nie modyfikują dołączonego źródła.

Włączenie profilu społecznościowego do aplikacji wymaga osobnej decyzji o przyjęciu wkładu. Popularność lub zgodność ze schematem nie wystarczą; dopasowanie, fakty sprzętowe niemożliwe do sprawdzenia w czasie działania, ścieżki wymagające podwyższonych uprawnień, zakres obsługi oprogramowania układowego i bezpieczne ograniczanie funkcjonalności wymagają dowodów, które można poddać przeglądowi.

## Metadane i pochodzenie

Przed udostępnieniem profilu uzupełnij jego metadane:

- stały identyfikator profilu i wersja jego zawartości;
- rodzina/model panelu w formie czytelnej dla człowieka;
- autor lub organizacja utrzymująca profil;
- źródło/strona główna, gdzie znajdują się aktualizacje i dowody;
- opcjonalne odnośniki do produktu, dostawcy, społeczności lub materiałów referencyjnych, wyświetlane wraz z nazwą hosta docelowego;
- licencja zezwalająca na redystrybucję;
- stopień dojrzałości, na przykład roboczy, eksperymentalny lub zweryfikowany;
- dokładne modele, kompilacje systemu Android i wersje oprogramowania układowego objęte testami;
- istotne nieprzetestowane warianty;
- ograniczenia, zredukowane możliwości i uwagi dotyczące przywracania działania;
- wskazania źródeł faktów sprzętowych, których nie można sprawdzić w czasie działania.

Używaj oznaczenia `draft` (roboczy), gdy plik jest generowany głównie na podstawie Generic lub dowodów z oprogramowania układowego bądź materiałów sprzedażowych, `experimental` (eksperymentalny), gdy został aktywowany na sprzęcie, ale istotne funkcje sterowania lub warianty oprogramowania układowego pozostają niezweryfikowane, oraz `verified` (zweryfikowany) tylko wtedy, gdy deklarowane zachowanie zostało przetestowane na wskazanym sprzęcie i istnieją dowody potwierdzające możliwość wycofania zmian/przywrócenia działania. Te oznaczenia opisują dowody, a nie zaufanie wynikające z podpisywania kodu.

Zapisuj przypuszczenia jako ograniczenia, a nie jako potwierdzone możliwości. Na przykład konfiguracja jądra zawierająca sterownik czujnika nie dowodzi, że czujnik jest zamontowany, podłączony, udostępniany przez system Android lub dostępny dla ha-paneld.

Odnośniki w profilu ułatwiają nawigację; nie są wykonywalną konfiguracją ani wyrazem poparcia. Muszą używać HTTPS i są otwierane wyłącznie wtedy, gdy administrator je wybierze; ha-paneld nie pobiera z tych adresów URL zdalnych obrazów, metadanych, skryptów ani aktualizacji profilu. Używaj `metadata.source` do wskazania kanonicznej strony głównej profilu, a `metadata.links` do dodatkowych stron produktu, dostawcy, Wikipedii, repozytorium lub technicznych materiałów referencyjnych.

## Co udostępniać

Przydatny pakiet profilu społecznościowego to zwykle tylko:

1. wyeksportowana rewizja YAML;
2. krótki plik README lub wpis wskazujący przetestowany sprzęt i oprogramowanie układowe;
3. wyniki diagnostyki pasywnej z usuniętymi danymi wrażliwymi;
4. wyniki testów przeprowadzanych etapami zgodnie z opisem w sekcji [Testowanie i rozwiązywanie problemów](/pl/reference/profiles/testing/);
5. odnośniki do źródeł potwierdzających nieoczywiste fakty;
6. znane kroki przywracania działania i ograniczenia.

Nie umieszczaj w profilu plików APK, bibliotek natywnych, skryptów powłoki, binarnych plików oprogramowania układowego, danych uwierzytelniających ani prywatnych archiwów diagnostycznych. Jeśli potrzebny jest nowy sterownik, zgłoś go osobno do ha-paneld; profil może go wymagać dopiero wtedy, gdy implementacja będzie dostępna w wydanej wersji rdzenia.

## Bezpieczna wymiana

Sprawdzaj profil jako konfigurację, która ma konsekwencje dla sprzętu:

- przeczytaj reguły dopasowania i upewnij się, że identyfikują twój produkt, a nie tylko jego SoC;
- sprawdź każdy sterownik i każde wymaganie dotyczące uprawnień;
- sprawdź ścieżki systemu plików/urządzeń, zalecane pakiety i identyfikatory artefaktów aktualizacji zarządzanych przez rdzeń;
- zweryfikuj autora/źródło/licencję oraz skrót pliku otrzymany od wydawcy;
- przed zapisem lub przypisaniem wyświetl podgląd, sprawdź poprawność i porównaj wynik z aktywną rewizją na panelu docelowym;
- na stronie **Profil** wydanej aplikacji 1.0 zapisz profil lokalnie i aktywuj tylko dokładnie tę rewizję, którą sprawdzono;
- przy zgodnych wersjach rozwojowych Panel Assistant 1.1 otwórz **Wszystkie panele** → **Profile**, wybierz panel w polu **Sprawdź na**, a potem wybierz **Sprawdź**. **Zapisz profil** zachowuje treść w bibliotece. Zapisanie zmian we wspólnym profilu może automatycznie zaktualizować przypisane panele, w tym panele offline po ponownym połączeniu. Do pierwszego testu w obecności osoby przy urządzeniu użyj niezależnego profilu i jawnie przypisz go tylko do jednego panelu;
- zachowaj ostatnią sprawną rewizję na potrzeby wycofania i upewnij się, że centralne przypisanie lub ustawienie domyślne pozwoli odzyskać działanie w oczekiwany sposób.

Podpis opublikowany osobno przez autora może pomóc ustalić pochodzenie, ale ha-paneld nie traktuje go jako źródła uprawnień i nie pozwala on pominąć walidacji, bieżących testów uprawnień ani potwierdzenia aktywacji. Brak podpisu nie musi oznaczać złośliwości, a podpis nie oznacza, że profil jest odpowiedni dla twojego konkretnego sprzętu.

## Prywatność i usuwanie danych wrażliwych

Zanim publicznie załączysz profil lub raport diagnostyczny, usuń:

- nazwy paneli, identyfikatory paneli i nazwy pomieszczeń;
- adresy IP, MAC i globalnie routowalne adresy IPv6;
- identyfikatory SSID sieci Wi-Fi lub dane uwierzytelniające;
- nazwy hostów MQTT, nazwy użytkowników i hasła;
- adresy URL Home Assistant, tokeny, stany encji i zawartość pulpitów;
- prywatne dane pakietów/aplikacji;
- numery seryjne lub identyfikatory producenta unikatowe dla jednego urządzenia, chyba że są bezwzględnie wymagane i świadomie ujawniane.

Model kompilacji, urządzenie kompilacji, wersja systemu Android, ABI, wersja produktu określona przez producenta i ścieżki sprzętowe o ograniczonym zakresie to zwykle przydatne dane do dopasowywania. Przed opublikowaniem przejrzyj nawet wygenerowany raport oczyszczony z danych wrażliwych.

## Wymagania dotyczące zgłoszenia profilu do dołączenia do aplikacji

Propozycja dołączenia profilu do aplikacji powinna zawierać wszystkie materiały wymagane dla profilu społecznościowego, a ponadto:

- korpus testowy dopasowywania, w którym dopasowania dokładne mają pierwszeństwo przed ogólnymi, z przypadkami pozytywnymi i niemal pasującymi;
- pokrycie testami schematu i niezmienników funkcjonalności obowiązujących między profilami;
- dowody dotyczące każdej ścieżki wymagającej podwyższonych uprawnień, każdego wybranego artefaktu aktualizacji zarządzanego przez rdzeń i każdego faktu sprzętowego, którego nie można sprawdzić przez sondowanie;
- walidację na każdej deklarowanej rodzinie oprogramowania układowego lub wyraźnie określone warianty/ograniczenia tam, gdzie pokrycie jest niepełne;
- nadzorowane testy sprzętu widocznego dla użytkownika oraz przywracania poprzedniej wersji i działania mechanizmu zapobiegającego trwałemu wygaszeniu ekranu;
- publiczną stronę sprzętu opisującą SoC/ABI, wyświetlacz, czujniki, diody LED/przekaźniki/przyciski/moduły radiowe, uprawnienia i metodę wdrożenia;
- aktualizacje indeksu obsługiwanego sprzętu i obu list sprzętu paneli w szablonach zgłoszeń;
- publiczne informacje o pozyskiwaniu/archiwizowaniu oprogramowania układowego tam, gdzie jego redystrybucja jest prawnie dozwolona, bez dodawania plików binarnych oprogramowania układowego do repozytorium;
- informacje o wydaniu określające wpływ na konfigurację i to, czy istniejące instalacje wymagają podjęcia działań.

Projekt może pozostawić przydatny profil na poziomie dojrzałości społecznościowym lub eksperymentalnym, dopóki nie pojawią się dowody z fizycznego sprzętu. Zachowawcze działanie profilu Generic jest lepsze niż dołączanie do aplikacji domysłów sprawiających wrażenie pewnych ustaleń.

## Utrzymywanie udostępnionego profilu

Zachowuj niezmienność wydań. Gdy wprowadzasz zmiany, publikuj nową wersję zawartości profilu i zachowuj stare pliki/skróty, aby użytkownicy mogli odtworzyć działającą instalację. Wyraźnie opisuj zmiany w dopasowywaniu, sterownikach, uprawnieniach i ustawieniach domyślnych; poprawki dotyczące wyłącznie metadanych powinny pozostać odróżnialne od zmian zachowania.

Testuj z najstarszą wersją ha-paneld, dla której deklarujesz zgodność, i ponawiaj walidację po zmianach schematu rdzenia lub sterowników. Jeśli utrzymywanie profilu ustanie, zaznacz to w metadanych źródła i zawęź zakres przetestowanego oprogramowania układowego, zamiast sugerować dalszą zgodność.
