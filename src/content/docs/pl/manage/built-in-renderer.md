---
title: Wbudowany renderer
description: Jak aplikacja panelu samodzielnie wyświetla pulpit Home Assistant, odzyskuje działanie po awarii i filtruje odbierane encje.
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

Aplikacja panelu wyświetla pulpit Home Assistant we własnym WebView zamiast przekazywać go osobnej aplikacji pulpitu. Dzięki temu szybko wraca do pulpitu po ponownym uruchomieniu: może otworzyć ostatni pulpit zweryfikowany przez Home Assistant dla tego samego serwera, konta i ustawienia pulpitu głównego, jednocześnie odświeżając listę pulpitów w tle. Jeśli Home Assistant zgłosi usunięcie pulpitu lub zmianę domyślnego pulpitu konta, panel przechodzi do bieżącego wyboru.

Po uruchomieniu pulpitu aplikacja panelu potrafi wykrywać zablokowane połączenie, zwalniać nagromadzoną pamięć WebView i ograniczać skutki awarii renderera. Wbudowane połączenie umożliwia również filtrowanie encji pulpitu. Panel pozostaje urządzeniem obsługiwanym przez jedną aplikację, którą trzeba instalować i aktualizować.

Wbudowany renderer jest zdecydowanie zalecanym sposobem wyświetlania pulpitu i wybiera go konfiguracja z przewodnikiem. Osobna aplikacja pulpitu nadal jest obsługiwana, na przykład gdy panel potrzebuje więcej niż jednego serwera Home Assistant lub powiadomień push aplikacji Companion na Androidzie (zobacz [Ograniczenia](#ograniczenia)). Sterowanie głosowe Assist nie zależy od aplikacji pulpitu: na panelu z mikrofonem zapewnia je własny [asystent głosowy](/pl/manage/voice-assistant/) panelu, niezależnie od uruchomionej aplikacji.

## Uruchamianie i odzyskiwanie

Renderer korzysta z udokumentowanego interfejsu Home Assistant `?external_auth=1`, dzięki czemu aplikacja panelu rozpoznaje połączenie pulpitu zamiast traktować stronę jak czarną skrzynkę. Renderer:

- Po ponownym uruchomieniu aplikacji otwiera ostatni zweryfikowany pulpit i odświeża listę pulpitów Home Assistant w tle. Najpierw nadal wykonuje krótki test zgodności. Zapamiętany pulpit jest powiązany z serwerem Home Assistant, kontem i skonfigurowanym pulpitem. Panel używa wskazanego przez użytkownika pulpitu lub jego karty, jeśli są dostępne.
- Wstrzymuje pulpit po wyłączeniu ekranu i wznawia go po wybudzeniu. Jeśli strona nadal się ładuje w chwili wyłączenia ekranu, działa jeszcze przez chwilę przed wstrzymaniem.
- Ponownie ładuje pulpit, który się otworzył, ale nie nawiązał połączenia. Po kolejnych niepowodzeniach próbuje rzadziej, a panel pokazuje czytelny ekran **Ponowne łączenie z Home Assistant…** zamiast strony błędu przeglądarki.
- Ponawia sprawdzenia, których błąd można usunąć, z rosnącymi opóźnieniami. Trwale odrzucone logowanie zatrzymuje próby i wyświetla instrukcje logowania przez przeglądarkę. Nieobsługiwana wersja Home Assistant lub niezgodny WebView wskazują wymaganą aktualizację i czekają na nią.
- Zwalnia nagromadzoną pamięć przez niewidoczne przeładowania przy wyłączonym ekranie.
- Ogranicza skutki i częstotliwość awarii renderera. Strona, która ciągle ulega awarii, wraca do ekranu administracyjnego zamiast uruchamiać się ponownie przez całą noc.
- Gdy Home Assistant ogłasza zatrzymanie lub przestaje być dostępny, pokazuje na panelu natywny komunikat i usuwa go dopiero po potwierdzeniu powrotu Home Assistant.

Przy domyślnym geście pociągnij w dół od samej górnej krawędzi ekranu, aby odświeżyć stronę, albo zrób to szybko dwa razy z rzędu, aby całkowicie ją przeładować. Renderer obsługuje też opcjonalny powrót do pulpitu głównego po bezczynności, automatyczne odtwarzanie strumieni z kamer oraz HTTPS z prywatnym urzędem certyfikacji zainstalowanym przez użytkownika. **Ukryj paski systemowe Android** pozwala wypełnić ekran pulpitem; przesuń palcem od krawędzi, aby ponownie pokazać paski. Na panelach korzystających z programowego paska nawigacji aplikacji przycisk **Pulpit** przenosi renderer na pierwszy plan bez przeładowania, a **Odśwież pulpit** jest osobnym działaniem naprawczym.

W Panel Assistant 1.1 z aplikacją panelu 1.1 na karcie **Gesty** w sekcji **Wszystkie panele → Ustawienia** wybierzesz działanie każdego gestu na wszystkich panelach: pociągnięcia w dół od górnej krawędzi, przesunięcia palcem od lewej lub prawej krawędzi, przesunięcia dwoma palcami w dowolnym kierunku, dwukrotnego dotknięcia dwoma palcami, przytrzymania dowolnego rogu oraz machnięcia dłonią. Możesz m.in. wrócić, przejść do następnego lub poprzedniego widoku pulpitu, otworzyć pulpit, przeładować stronę, wybudzić lub wyłączyć ekran, zmienić jasność i uruchomić Assist. Inne działania wykonuje Home Assistant: włączenie lub wyłączenie świateł w obszarze panelu, uruchomienie skryptu lub automatyzacji albo wysłanie zdarzenia gestu. Panel Assistant przekazuje nazwę i obszar panelu, dzięki czemu to samo ustawienie działa w każdym pomieszczeniu. Gest z takim działaniem jest też zgłaszany w encji zdarzeń **Gest** panelu i może wyzwolić automatyzację. Domyślnie działanie ma tylko gest od górnej krawędzi. Na stronie Konfiguracja, w sekcji **Gesty na tym panelu**, można wybrać własne działanie dla dowolnego gestu. Pozostałe gesty korzystają z ustawień wszystkich paneli. Przesunięcie w górę od dolnej krawędzi, siedem dotknięć lewego górnego rogu i wybudzanie dotykiem działają tak samo na każdym panelu.

**Powiększenie (%)** dostosowuje rozmiar wyświetlanego pulpitu; wartość domyślna to 100%. Renderer dodaje do paska bocznego Home Assistant pozycję **Ustawienia aplikacji**, która otwiera konfigurację panelu. Przy pierwszym uruchomieniu ukrywa przypięty pasek boczny i utrzymuje połączenie podczas bezczynności; później można otworzyć pasek lub zmienić te ustawienia. Osobna opcja **Ukryj nawigację Home Assistant (natywnie)** prosi frontend o usunięcie nawigacji, gdy aktywny jest natywny tryb kiosku. Jeśli pulpit ma po prostu niewłaściwy rozmiar, zobacz [rozmiar wyświetlania](/pl/manage/display-sizing/).

## Wymagania i zgodność

Wbudowany renderer wymaga obu elementów:

- **Home Assistant 2026.4.2 lub nowszego**;
- Android System WebView obsługującego odbiorniki WebMessage i skrypty uruchamiane na początku ładowania dokumentu, których używa natywny interfejs hosta Home Assistant.

Większość osób potrzebuje tylko aktualnego Android System WebView. Przed załadowaniem pulpitu aplikacja panelu sprawdza te funkcje WebView i ustala wersję Home Assistant. Gdy Home Assistant jest chwilowo niedostępny, aplikacja może użyć zgodnej wersji zweryfikowanej wcześniej pod tym samym adresem Home Assistant.

Jeśli panel pokazuje **Wymagana aktualizacja Home Assistant**, zaktualizuj Home Assistant i wybierz **Spróbuj ponownie**. Nic na panelu nie może zastąpić tej aktualizacji.

Jeśli pokazuje **Komponent WebView na tym panelu jest zbyt stary**, wykonaj [aktualizację WebView](/pl/hardware/guides/update-the-webview/). Aktualizacja aplikacji panelu rozpoczęta z Home Assistant może również zainstalować zweryfikowany, zgodny WebView, jeśli panel na to pozwala. Pozostałe panele wymagają metody opisanej w przewodniku. Po aktualizacji WebView wybierz **Spróbuj ponownie**.

Wbudowany renderer zachowuje ten sam izolowany most, gdy test zgodności się nie powiedzie. Inna aplikacja pulpitu może pomóc, gdy nie można zaktualizować samego Home Assistant. Aplikacje korzystające z tego samego systemowego WebView nadal zależą od jego możliwości.

## Konfiguracja

Na nowym lub zresetowanym panelu wybierz **Konfiguracja** na samym panelu albo otwórz jego stronę konfiguracji na laptopie lub telefonie (na przykład `http://<panel>:8888/setup` przy domyślnym porcie). Konfiguracja z przewodnikiem wybiera renderer, loguje do Home Assistant i wybiera domyślny pulpit konta, pulpit lub konkretną kartę. Na panelach z lokalnym sterowaniem filtrowaniem encji pyta też o filtr przed pierwszym załadowaniem pulpitu. Autoryzacja odbywa się w przeglądarce administratora, więc na panelu nie wpisuje się danych logowania.

Na już skonfigurowanym panelu użyj **Odwiedź** na stronie urządzenia panelu w Home Assistant, a następnie otwórz **Konfiguracja**. W sekcji **Połączenie z Home Assistant** wpisz adres URL Home Assistant i wybierz **Logowanie przez przeglądarkę**, a następnie wybierz **Wbudowany renderer (Panel Assistant)** w polu **Aplikacja pulpitu**.

## Wygląd pulpitu i blokada Androida

Ustawienia zaawansowane na stronie Konfiguracja obejmują trzy niezależne opcje, z których każda dotyczy innej warstwy:

| Opcja konfiguracji                                                  | Co zmienia                                                                                                                                                                                                                                                                                                  | Czego **nie** zmienia                                                                                                                                                                       |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ukryj nawigację Home Assistant (natywnie)** (domyślnie wyłączona) | Po połączeniu Home Assistant prosi jego frontend o ukrycie nawigacji. Tylko wbudowany renderer.                                                                                                                                                                                                             | Nie blokuje Androida, nie ukrywa jego pasków systemowych ani nie wstrzykuje lub zmienia CSS pulpitu. Jeśli Home Assistant odrzuca żądanie lub go nie obsługuje, pulpit pozostaje bez zmian. |
| **Ukryj paski systemowe Android** (domyślnie włączona)              | Ukrywa paski stanu i nawigacji Androida, aby pulpit wypełniał ekran. Przesuń palcem od krawędzi, aby je pokazać. Tylko wbudowany renderer.                                                                                                                                                                  | Nie uniemożliwia opuszczenia aplikacji ani nie ukrywa menu i nawigacji samego Home Assistant.                                                                                               |
| **Zablokuj Android na pulpicie** (domyślnie wyłączona)              | Gdy dostępne są uprawnienia root i debugowanie przez sieć, ukrywa paski systemowe Androida i wraca do wybranego pulpitu w ciągu około trzech sekund po otwarciu innej aplikacji lub ostatnich aplikacji. Zniechęca do przypadkowego użycia; nie stanowi granicy bezpieczeństwa wobec zdeterminowanej osoby. | Nie zmienia wyglądu pulpitu. Nie działa bez root. Po ponownym uruchomieniu pozostawia 60 sekund bez blokady na odzyskiwanie, po czym ponownie stosuje zapisaną blokadę.                     |

Aby uprościć wygląd pulpitu, włącz **Ukryj nawigację Home Assistant (natywnie)**, gdy nikt nie potrzebuje nawigacji Home Assistant na panelu; **Ukryj paski systemowe Android** jest już włączone. Włącz **Zablokuj Android na pulpicie** tylko wtedy, gdy chcesz zniechęcić do swobodnego opuszczania aplikacji, i dopiero po sprawdzeniu sposobów wyjścia: strony Konfiguracja, przełącznika Home Assistant, `adb`, siedmiu szybkich dotknięć lewego górnego rogu lub okresu bez blokady po ponownym uruchomieniu.

Przy wersji 1.1 aplikacji panelu i integracji w Panel Assistant opcja **Wszystkie panele → Ustawienia → Wbudowany mechanizm renderowania** ustawia wspólne wartości motywu pulpitu, powrotu po bezczynności, pasków systemowych Androida i nawigacji Home Assistant. Panel może zachować własną wartość każdego z tych ustawień i przywrócić wartość wspólną. W Panel Assistant 1.1 opcja **Ukryj paski systemowe Android** jest także encją konfiguracyjną urządzenia panelu w Home Assistant, domyślnie wyłączoną.

## Filtr encji

:::caution
Automatyczne uczenie nie może potwierdzić każdej zależności niestandardowej karty lub dynamicznego szablonu, a niepełny zbiór encji może powodować brak kart lub nieaktualne dane. Sprawdzaj wyuczony zbiór po zmianach pulpitu i zachowaj możliwość szybkiego wyłączenia filtra.
:::

Filtr dotyczy tylko wbudowanego renderera. Zmienia subskrypcję frontendu w Home Assistant, dzięki czemu Home Assistant filtruje stany przed ich serializacją i wysłaniem do panelu. Nie wpływa na inne aplikacje pulpitu. [Wydajność](/pl/manage/performance/) wyjaśnia, dlaczego zwykle daje to największą poprawę na wolnym panelu.

### Automatyczny przebieg

Na panelach, które zarządzają filtrowaniem encji lokalnie, wykonaj te kroki.

1. Użyj **Odwiedź** na stronie urządzenia panelu w Home Assistant, otwórz **Konfiguracja**, następnie **Pulpit**, wybierz **Wbudowany renderer (Panel Assistant)** i włącz **Filtrowanie encji**.
2. Otwórz kartę **Encje** i wybierz **Przeskanuj pulpit teraz**.
3. Odwiedź każdą kartę pulpitu i użyj jej elementów sterujących, okien oraz treści warunkowych, aby panel mógł obserwować ich zależności podczas działania.
4. Przejrzyj listy bieżących, sugerowanych i wykluczonych encji. Przypnij encje używane pośrednio przez niestandardowe karty lub szablony i rozwiąż problemy filtra wskazane nad tabelami.
5. Gdy proponowany zbiór będzie gotowy, wybierz **Zastosuj zestaw reguł**. Panel pokazuje starą i nową liczbę encji przed prośbą o potwierdzenie, po czym przeładowuje pulpit z filtrowaną subskrypcją.

![Karta Encje interfejsu internetowego panelu z filtrem subskrypcji encji oraz encjami bieżącymi i sugerowanymi](/screenshots/ui-entities-dark.png)

Strona Encje wyjaśnia powód znalezienia każdej encji, zapisuje ręczne przypięcia i wykluczenia oraz pokazuje rozpoznane szerokie lub dynamiczne reguły, dopóki ich nie poprawisz albo jawnie nie wybierzesz dalszego postępowania. Nierozpoznane zachowania nadal mogą występować, dlatego po włączeniu filtra sprawdź każdą kartę pulpitu. Jeśli czegoś brakuje, wyłącz **Filtrowanie encji** na stronie Konfiguracja i przeładuj pulpit przed poprawieniem proponowanego zbioru.

### Gdy panel wstrzymuje pulpit

Jeśli automatyczne filtrowanie jest włączone, ale filtr nie jest gotowy, wbudowany renderer może pokazać natywny ekran wstrzymania przed otwarciem pulpitu. Jeśli po około 90 sekundach wciąż czeka na filtr, może otworzyć pulpit bez filtrowania i sprawdzać filtr w tle. Nadal obowiązują wymagania dotyczące logowania i zgodności z Home Assistant. Na panelach z lokalnym filtrowaniem encji pierwsze skanowanie, które się nie zakończyło lub nie powiodło, jest ponawiane z coraz dłuższymi przerwami. Jeśli Home Assistant odrzuci dane uwierzytelniające panelu, panel pokaże instrukcje logowania. Jeśli skanowanie wykryje regułę, której zakresu nie może ograniczyć, na przykład pulpit generowany przez strategię lub selektor bez ograniczeń, panel może poprosić o decyzję: zignorować reguły, które na to pozwalają, i kontynuować, wyłączyć filtrowanie albo przejrzeć reguły na stronie Encje. Decyzję można podjąć na panelu lub z dowolnego urządzenia w sieci: użyj **Odwiedź** na stronie urządzenia panelu w Home Assistant, a następnie otwórz **Encje** (na przykład `http://<panel>:8888/entities` przy domyślnym porcie). Ekran wstrzymania również pokazuje adres.

W oczekiwaniu na decyzję panel unika wielokrotnego skanowania katalogu encji. Po raz pierwszy sprawdza, czy pulpit się zmienił, po pięciu minutach, a następnie wydłuża odstępy do godziny. Może ponowić skanowanie po zmianie konfiguracji pulpitu lub domyślnego pulpitu konta, po podjęciu decyzji albo po zmianie ustawień Home Assistant na panelu.

Aktualizacja aplikacji panelu może wymagać nowego skanowania pulpitu, który już korzysta z filtra. Jeśli skanowanie znajdzie reguły, które wolno zignorować, panel może zapisać je jako zignorowane i wznowić renderowanie z filtrem, jeśli zachowa wszystkie encje z poprzednio zaakceptowanego zbioru i nie pozostanie żadna reguła blokująca. Zignorowane reguły pozostają widoczne na stronie Encje, gdzie można je ponownie włączyć. To odzyskiwanie dotyczy tylko skanowania wymaganego przez aktualizację. Reguły, których nie wolno ignorować, na przykład pulpit zbyt duży do analizy, nadal mogą spowodować opisane wyżej wstrzymanie.

### Szablony i ręczne przypięcia

Aplikacja panelu nie uruchamia szablonów pulpitu renderowanych na serwerze Home Assistant, więc nie może wiedzieć, jakie encje zwraca szablon, i nie zgaduje. Dwa rodzaje encji używanych przez szablon traktuje inaczej.

Encje, które szablon tylko **odczytuje**, na przykład stan sprawdzany w warunku, nie wymagają działań. Home Assistant sam renderuje szablon i wysyła wynik osobną subskrypcją, której filtr nie dotyka. Te encje celowo nie występują na listach strony Encje; ich dodanie tylko niepotrzebnie powiększyłoby subskrypcję.

Encje **zwracane** przez szablon są inne. Stają się kartami pulpitu, które odczytują stan przez filtrowaną subskrypcję, więc muszą do niej należeć. Panel nie może ich odkryć bez uruchomienia szablonu, a zgoda na kontynuowanie mimo ostrzeżenia przy wykrywaniu encji również ich nie dodaje; pozwala tylko kontynuować automatyczne aktualizacje bez nich.

Aby dodać encję, wpisz dowolny fragment jej nazwy lub identyfikatora w polu wyszukiwania u góry strony Encje. Wyszukiwanie obejmuje katalog Home Assistant zsynchronizowany z panelem, a nie tylko już znalezione encje, i pokazuje liczbę dopasowań w każdej tabeli. Ustaw każdą potrzebną encję jako **Przypięte**. Ręczne przypięcie pozostaje do czasu usunięcia, również po zmianach pulpitu i ponownych skanowaniach.

### Resetowanie wyuczonych danych

Użyj **Zresetuj wyuczone dane** na stronie Encje, gdy stare dane o pulpicie lub wcześniejsze ręczne decyzje zniekształcają proponowany zbiór. Po potwierdzeniu usuwa to wyuczony skład pulpitu i dane o zależnościach, ręczne przypięcia i wykluczenia oraz zignorowane decyzje bezpieczeństwa. Zachowuje sprawdzony aktywny filtr i katalog Home Assistant używany do nazw proponowanych encji, a przy włączonym uczeniu rozpoczyna nowe skanowanie. Reset odbudowuje zatem proponowany zbiór zamiast od razu rozszerzać subskrypcję do wszystkich stanów Home Assistant.

## Motywy

**Motyw pulpitu** (Konfiguracja, następnie Wbudowany renderer) określa, kto wybiera tryb jasny lub ciemny:

- **Zgodnie z Home Assistant** (domyślnie) pozostawia wybór Home Assistant. Panel dostarcza tylko punkt wyjścia: na Androidzie 13 i nowszym śledzi ustawienie systemowe na bieżąco, na Androidzie 10–12 stosuje je podczas ładowania pulpitu, a na Androidzie 9 i starszym określa je przełącznik **Tryb ciemny** (Konfiguracja, następnie Wyświetlacz). Motyw wybrany w Home Assistant ma pierwszeństwo przed tym punktem wyjścia.
- **Według otoczenia** wybiera tryb jasny lub ciemny na podstawie modelu pomieszczenia używanego przez automatyczną jasność. Automatyczna jasność musi być włączona; przed uzyskaniem użytecznych odczytów panel stosuje wybór Home Assistant. Zmiana wymaga pełnej minuty utrzymującego się światła lub ciemności.
- **Ciemny** i **Jasny** oddają wybór panelowi. Przydaje się to, gdy chcesz zachować stały wygląd panelu ściennego.

Wymuszenie motywu ustawia tryb jasny lub ciemny, zachowując nazwę wybranego motywu i własne ustawienia kolorów. Powrót do opcji **Zgodnie z Home Assistant** przywraca poprzedni tryb lub tryb automatyczny, jeśli żadnego nie ustawiono. Wymuszony przez panel tryb nigdy nie jest zapisywany na koncie Home Assistant.

Nazwany motyw Home Assistant, który definiuje tylko jeden tryb, wciąż może określać wygląd. Jeśli Home Assistant zastąpi tryb wybrany przez panel, karta **Diagnostyka działania** w interfejsie internetowym zgłosi to, a wiersz `[renderer]` raportu `/diag` będzie zawierał `theme_overridden=true`.

Interfejs internetowy panelu jest od tego niezależny i zawsze stosuje ustawienie przeglądarki, w której go oglądasz.

## Korzystanie z osobnej aplikacji pulpitu

Jeśli panel potrzebuje funkcji wymienionej w [Ograniczeniach](#ograniczenia), otwórz stronę Konfiguracja i wybierz inną zainstalowaną aplikację w polu **Aplikacja pulpitu**. Zapisz zmianę, aby przełączyć aplikację pulpitu. Nie wybieraj w tym celu **auto**, ponieważ ta opcja korzysta z wbudowanego renderera, gdy jest gotowy.

## Ograniczenia

- **Jeden serwer Home Assistant na pulpit.** Wbudowany renderer nie odbiera powiadomień push aplikacji Companion na Androidzie. Przy wersji 1.1 aplikacji panelu i integracji obsługuje [karty powiadomień na panelu](/pl/manage/notifications/), z lokalnym sygnałem dźwiękowym na obsługiwanych panelach. Aby korzystać z wielu serwerów lub powiadomień push Companion, użyj osobnej aplikacji pulpitu, która je obsługuje. Sterowanie głosowe Assist zapewnia własny [asystent głosowy](/pl/manage/voice-assistant/) panelu z mikrofonem, niezależnie od aktywnej aplikacji pulpitu.
- **Brak wyboru plików i odtwarzania przez przesyłanie na inne urządzenia.** Wbudowany renderer obsługuje pełnoekranowy tryb odtwarzania wideo na pulpicie.
- Do wyświetlania frontendu Home Assistant nadal potrzebny jest **zgodny systemowy WebView**. Przestarzały WebView powoduje ostrzeżenie o stanie w interfejsie internetowym; zaktualizuj go [metodą dla swojego panelu](/pl/hardware/guides/update-the-webview/).
- Logowanie przez przeglądarkę i zaawansowana instalacja bez interakcji działają bez root.
