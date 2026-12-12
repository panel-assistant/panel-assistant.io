---
title: Profile paneli środowiska wykonawczego
description: Jak profile opisują model panelu ściennego z Androidem oraz jak pisać, testować i aktywować profil.
sidebar:
  label: Przegląd
  order: 0
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

Profile paneli opisują szczególne cechy modelu panelu ściennego z Androidem: sposób rozpoznawania przez ha-paneld, dozwolone skompilowane sterowniki sprzętu, znane cechy wyświetlacza i czujników oraz warianty zależne od firmware. Profile są czytelnymi plikami YAML. Można je przeglądać, eksportować, edytować, importować i aktywować z działającej instalacji ha-paneld bez ponownego budowania aplikacji Androida.

Ta strona jest praktycznym przewodnikiem tworzenia profili. [Dokumentacja formatu i zgodności](/pl/reference/profiles/format/) opisuje model dokumentu; przed aktywacją sterowania sprzętem przeczytaj [testowanie i rozwiązywanie problemów](/pl/reference/profiles/testing/), a przed publikacją [przewodnik udostępniania i współtworzenia](/pl/reference/profiles/sharing/). Istnieje też wyraźnie oddzielony katalog [profili społecznościowych](/pl/reference/profiles/community/); te pliki są importowane ręcznie, nie stanowią dołączonej obsługi.

Profile dołączone do aplikacji znajdują się w repozytorium ha-paneld w [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Strona Profil w aplikacji 1.0 z YAML dołączonej rewizji w edytorze, oznaczeniami zaleceń wyłączania pakietów, ścieżek root i metadanych artefaktów WebView oraz zaobserwowanymi danymi urządzenia poniżej](/screenshots/ui-profile-dark.png)

## Co może profil

Profil może wybierać sterowniki i przekształcenia już dostarczane przez ha-paneld oraz podawać ich parametry o określonych typach. Opisuje dane sprzętowe, reguły dopasowania, warianty firmware, zalecenia wyświetlania, proponowane funkcje i poziom uprawnień Androida przydatny na panelu.

Profil nie może dodawać kodu wykonywalnego, poleceń powłoki, operacji demona pomocnika, ioctl jądra, bibliotek natywnych ani nowego protokołu sprzętowego. Jeśli panel potrzebuje mechanizmu niewymienionego w edytorze profilu lub dokumentacji formatu, trzeba go najpierw wdrożyć i przejrzeć w samym ha-paneld. Ta granica zachowuje możliwość sprawdzenia wymienianego YAML i zapobiega przekształceniu profilu w dowolny skrypt root.

Profile nie nadają też uprawnień. Uprzywilejowany sterownik pozostaje niedostępny, jeśli wymagana rzeczywista ścieżka nie działa. Zobacz [Uprawnienia: standardowy Android i ścieżki uprzywilejowane](#uprawnienia-standardowy-android-i-ścieżki-uprzywilejowane).

## Szybki start bez środowiska deweloperskiego

Potrzebujesz instalacji ha-paneld obsługującej profile i przeglądarki. Android Studio, Gradle, Android SDK ani kopia repozytorium nie są wymagane.

**Wydana aplikacja panelu 1.0:** użyj samodzielnej strony **Profil** panelu.

1. Otwórz stronę urządzenia panelu w Home Assistant, wybierz **Odwiedź**, następnie **Profil**. Przy połączeniu bezpośrednim użyj portu HTTP zgłoszonego przez panel (`http://<panel-ip>:8888/profiles` przy domyślnym porcie).
2. Jeśli ha-paneld rozpoznaje już panel, użyj opcji **Eksportuj**, aby zachować dokładną aktywną rewizję. Profile dostarczone z aplikacją są niezmienne. **Rozgałęź** tworzy samodzielną kopię lokalną do edycji.
3. Jeśli panel używa **Generic**, wybierz **Wygeneruj wersję roboczą profilu urządzenia**. Szkic zawiera dane identyfikacyjne panelu i jawnie zaznaczone wartości nieznane lub TODO. Nie zgaduje, jaki sprzęt jest dostępny z podwyższonymi uprawnieniami, ani nie przeprowadza aktywnego testu.
4. Nadaj profilowi stabilny identyfikator małymi literami i wersję, uzupełnij pochodzenie i zgodność, a następnie zacznij od dokładnych reguł dopasowania. Użyj [poniższego przykładu](#przykłady) i [dokumentacji formatu](/pl/reference/profiles/format/).
5. Użyj opcji **Importuj** i **Sprawdź poprawność YAML**, aby wyświetlić podgląd proponowanego profilu. Sprawdź dane identyfikacyjne, sterowniki, ścieżki sprzętowe, zmiany encji Home Assistant i wymagane uprawnienia.
6. Wybierz **Zapisz wersję**, aby zapisać niezmienną, nieaktywną rewizję lokalną.
7. Postępuj według [listy kontrolnej testowania](/pl/reference/profiles/testing/). Zadbaj o obecność osoby przy panelu podczas zmian dotyczących ekranu, wejść, diod LED, przekaźników, pakietów lub innych funkcji wymagających podwyższonych uprawnień. **Aktywuj** wymaga potwierdzenia dokładnej rewizji i uruchamia ponownie aplikację panelu.
8. Po restarcie potwierdź oczekiwaną aktywną rewizję, dostępne funkcje i encje Home Assistant, a potem przetestuj **Cofnij**. Nieudana aktywacja może przywrócić ostatnią sprawną rewizję.

**Kompilacje rozwojowe Panel Assistant 1.1 ze zgodną aplikacją panelu:** otwórz **Wszystkie panele** → **Profile** w Home Assistant. Zgodna aplikacja panelu 1.1 wyświetla wskazówki na stronie osadzonej przez starsze integracje.

1. Wklej YAML do edytora. W polu **Sprawdź na** wybierz panel docelowy, a następnie wybierz **Sprawdź**. Przed zapisem przejrzyj wyniki walidacji i porównania na panelu. Ta kontrola pozostawia bibliotekę i działający panel bez zmian.
2. Wybierz **Zapisz profil**, aby zachować rewizję w Home Assistant. Panel zacznie używać nowego niezależnego profilu po jego przypisaniu. Zapisanie zmian we wspólnym profilu może automatycznie zaktualizować przypisane panele, w tym panele offline, gdy ponownie się połączą.
3. Gdy ktoś znajduje się przy panelu, użyj przycisku **Wypróbuj na panelu…** z nazwą wybranego panelu, aby przetestować niezależny profil. Po ponownym uruchomieniu aplikacji sprawdź działającą rewizję i funkcje. W sekcji **Narzędzia panelu** wybierz panel, a następnie otwórz **Odzyskiwanie**, aby sprawdzić dostępne działania. Centralne przypisanie lub ustawienie domyślne może przesłonić lub uniemożliwić operację odzyskiwania.

Zachowaj wyeksportowany YAML do wymiany, wraz z danymi o jego pochodzeniu i wynikami etapowych testów sprzętu.

## Przykłady

Przykład [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) używa publicznego schematu profilu. To materiał szkoleniowy, który nie odwołuje się do rzeczywistego sprzętu. Stanowi zachowawczy punkt wyjścia ze standardowym Androidem. Nie włącza protokołu producenta, ścieżki roota ani pomocnika, przekaźnika, wejścia evdev, artefaktu aktualizacji, docelowego stanu pakietów ani receptury konfiguracji.

Przed sprawdzeniem przykładu na rzeczywistym panelu zmień identyfikator, pochodzenie, dokładne dane identyfikacyjne, przetestowane oprogramowanie układowe i ograniczenia. Na potrzeby testu zapisz go jako nieaktywną rewizję na stronie **Profil** aplikacji 1.0 albo jako niezależny profil w edytorze **Profile** wersji rozwojowej 1.1. Samo dopasowanie nie przypisuje profilu społecznościowego.

Pełne przykłady produkcyjne uzyskasz, eksportując niezmienny dołączony profil z działającego panelu lub czytając [dołączone pliki YAML](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Używają tego samego schematu, ale mogą wybierać uprzywilejowane skompilowane sterowniki i artefakty rdzenia, których nie należy kopiować bez dowodów sprzętowych.

## Cykl życia profilu

ha-paneld przechowuje treść profilu w niezmiennych rewizjach, bez edycji aktualnych ustawień w miejscu. Poniższy cykl życia opisuje lokalny katalog panelu i jego stan podczas uruchamiania, w tym samodzielny tryb wydanej aplikacji 1.0.

- **W pakiecie**: dostarczony z ha-paneld i niezmienny. Można go wyeksportować lub utworzyć własną kopię.
- **Lokalna nieaktywna rewizja**: zaimportowana lub utworzona na panelu, zweryfikowana i zapisana, ale nieużywana przez działające kontrolery.
- **Oczekująca**: dokładna rewizja została zaakceptowana do aktywacji i usługa się restartuje.
- **Aktywne**: rewizja użyta do utworzenia bieżących czujników, kontrolerów sprzętu, modelu funkcji interfejsu i wykrywania Home Assistant.
- **Ostatnia sprawna**: poprzedni potwierdzony wybór zachowany jako cel odzyskiwania i ręcznego wycofania po uruchomieniu nowej rewizji.
- **Automatycznie wycofana**: proponowana rewizja, której aktywacja się nie udała i została zastąpiona ostatnią sprawną.

Zapisanie wiąże niezmienną wersję z dokładnie tym kodem YAML, który znajduje się w jej podglądzie walidacji. Aktywacja i usuwanie sprawdzają również generację katalogu; jeśli inna przeglądarka lub administrator zmienił katalog, te operacje oparte na nieaktualnym stanie są odrzucane. Odśwież stronę i ponownie porównaj, zanim podejmiesz działanie na podstawie nowego stanu.

Usunięcie nieaktywnej rewizji lokalnej nie zmienia działającego panelu. Aktywnej lub ostatniej sprawnej rewizji nie wolno usuwać, dopóki nie istnieje inna poprawna ścieżka odzyskiwania.

**Tryb automatyczny** przywraca przypięty panel do dopasowywania identyfikacji dołączonych profili przy następnym kontrolowanym restarcie. Importowane i społecznościowe rewizje nigdy nie uczestniczą w tym wyborze; są dostępne tylko do jawnej, przypiętej aktywacji.

## Początek od Generic

`Generic` to zachowawczy profil zastępczy dla nierozpoznanego panelu. Używa zwykłych kontroli funkcji Androida i bezpiecznych kontroli podczas działania, ale celowo nie wymyśla sprzętu producenta, przycisków evdev, przekaźników, radia, układów klimatu, artefaktów aktualizacji ani działań pakietów.

Dlatego Generic jest właściwym początkiem tworzenia profilu społecznościowego:

1. Na stronie **Profil** w wydanej aplikacji 1.0 użyj opcji **Wygeneruj wersję roboczą profilu urządzenia**, aby zebrać dokładne dane o modelu kompilacji, urządzeniu kompilacji i wersji produktu dostępne dla ha-paneld oraz wybrane pasywne obserwacje. Przed udostępnieniem dowodów przejrzyj odrębny raport pasywny o ograniczonym zakresie, oczyszczony z danych wrażliwych.
2. Przejrzyj i zredaguj przed udostępnieniem. Raport jest przeznaczony do wsparcia, ale autor odpowiada za usunięcie nazw paneli, adresów, danych Home Assistant, danych uwierzytelniających i zawartości pulpitu.
3. Najpierw dodaj tożsamość i pochodzenie. Użyj stabilnego identyfikatora małymi literami z prefiksem autora/organizacji, np. `org.example.wallpanel-x1`, oraz początkowej wersji profilu, informacji o autorze/źródle/licencji, poziomu dojrzałości, zakresu przetestowanego firmware i znanych ograniczeń.
4. Dodaj wąskie, dokładne reguły identyfikacji. Model producenta lub prefiks wersji produktu są zwykle bezpieczniejsze niż szeroki alias SoC, taki jak `px30`, `rk3326`, `rk3566` lub `rk3576`, wspólny dla niezwiązanych paneli.
5. Pomiń nieznane sekcje funkcji lub jawnie oznacz je jako nieznane. Nazwa pliku, oferta sklepowa czy sterownik jądra w firmware nie dowodzą obecności działającego sprzętu ani dostępu aplikacji Androida.
6. Dodawaj po jednej funkcji popartej dowodami, weryfikuj, porównuj i testuj przed kontynuacją.

Szkic celowo jest pasywny i tylko do odczytu. Nie zamieniaj badawczych poleceń powłoki lub jednorazowych eksperymentów root w pola profilu. Gdy nowa aktywna kontrola lub sterownik są potrzebne, zaproponuj ograniczoną implementację ha-paneld z własną walidacją i testami.

## Bezpieczne dopasowanie panelu

Dopasowanie jest decyzją bezpieczeństwa, nie tylko wygodą. Błędne może wybrać niewłaściwy sterownik lub zadeklarować funkcje innego produktu używającego tej samej płyty referencyjnej.

Preferuj dokładną tożsamość produktu w tej kolejności:

1. model producenta lub nazwa kodowa urządzenia unikalna dla produktu;
2. dokładny format wersji produktu lub ściśle zakotwiczony prefiks;
3. kombinacja niezależnych pól kompilacji;
4. szeroki alias SoC/platformy referencyjnej tylko jako celowy wariant zgodności.

Każdej dokładnej grupie nadaj priorytet gałęzi wyższy niż szerokiemu wariantowi zastępczemu. ha-paneld najpierw porównuje priorytet dopasowanej grupy, potem profilu; dokładny remis dołączonych profili bezpiecznie przechodzi do Generic. Priorytety odtwarzają celową kolejność gałęzi, ale nie zastępują wąskiej identyfikacji.

Rewizje społecznościowe i importowane nigdy nie uczestniczą w automatycznym dopasowywaniu na panelu, nawet gdy pasują dokładnie. Dopasowanie pomaga administratorowi ocenić plik. W trybie samodzielnym tylko jawna aktywacja przypina dokładną lokalną rewizję i jej skrót. Zarządzany panel używa przypisanego profilu z biblioteki lub właściwego wspólnego profilu domyślnego.

Gdy obsługiwana różnica w rodzinie sprzętu dotyczy na przykład etykiety produktu lub reguły gęstości, użyj nazwanego pola strategii zdefiniowanego w rdzeniu. Format nie zawiera ogólnego języka wyrażeń ani dowolnych poprawek wariantów. Skala zbliżenia, polaryzacja i działanie w trybie binarnym lub zakresowym celowo nie są strategiami profilu. Profil może zawierać zmierzoną kalibrację w `sensors.proximity_calibration`, z zastrzeżeniem kontroli rzeczywistego źródła podczas działania. Korzystaj z odrębnych profili, jeśli dostępne nazwane strategie nie opisują rzeczywistej różnicy w pozyskiwaniu danych, sterowniku, granicy uprawnień lub odzyskiwaniu.

## Uprawnienia: standardowy Android i ścieżki uprzywilejowane

Profile opisują możliwe mechanizmy; kontrole na żywo określają, czy działający panel może ich użyć.

### Standardowy Android

Zacznij tutaj. Renderowanie pulpitu, parowanie Panel Assistant oraz zwykłe czujniki Androida, jasność, dźwięk, nawigacja i lokalny interfejs WWW nie wymagają root. Nowy profil powinien potwierdzić tożsamość i zachowanie standardowego Androida przed dodaniem uprzywilejowanego sterownika.

### Root producenta lub pomocnik ha-paneld

Skompilowany sterownik może wymagać działającego `su` producenta lub osobno zainstalowanego pomocnika root ha-paneld. Deklaracja nie tworzy tej ścieżki, nie instaluje pomocnika ani nie rozszerza listy dozwolonych operacji. Pomocnik przyjmuje tylko skompilowane, ograniczone polecenia i uwierzytelnia partnera; profil podaje zweryfikowane parametry, nigdy tekst polecenia.

Nie zalecaj rootowania urządzenia dostarczonego bez root tylko dla spełnienia profilu. Uczciwie udokumentuj ograniczony zestaw funkcji. Sprzęt opisuje [Dostęp root](/pl/hardware/guides/root-access/).

## Aktualizacja zainstalowanego profilu

Wersja treści profilu i wersja schematu rozwiązują różne problemy. Zwiększ wersję profilu przy zmianie wiedzy o sprzęcie lub zachowania. Wersja schematu zmienia się tylko wtedy, gdy ha-paneld zmienia język dokumentu.

Przed zapisaniem aktualizacji porównaj ją z aktywną rewizją i przeczytaj raport zgodności. Jeśli zmieniasz wspólny profil w edytorze wersji rozwojowej 1.1, sprawdź zmianę przed zapisem, ponieważ przypisane panele mogą automatycznie przejąć nową rewizję. Aktualizacja ha-paneld ponownie sprawdza zainstalowane profile przed użyciem. Pliku wymagającego nowszego rdzenia, niedostępnego sterownika lub nieobsługiwanego przyszłego schematu nie można aktywować.

Zmianę dopasowania, uprzywilejowanego sterownika, ścieżki, wariantu firmware, żądanego stanu pakietów, receptury lub artefaktu aktualizacji rdzenia traktuj jako istotną dla zachowania nawet przy małej różnicy YAML. Powtórz odpowiednie etapy testowania i zwiększ wersję profilu.

## Dalsze kroki

- [Format i zgodność profilu](/pl/reference/profiles/format/)
- [Testowanie i rozwiązywanie problemów](/pl/reference/profiles/testing/)
- [Udostępnianie i współtworzenie profili](/pl/reference/profiles/sharing/)
- [Architektura profili urządzeń](/pl/reference/profiles/architecture/)
- [Model bezpieczeństwa](/pl/reference/security/)
- [Sprzęt paneli](/pl/hardware/)
