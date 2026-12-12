---
title: Architektura profili urządzeń
description: Jak aplikacja panelu dobiera jeden niezmienny profil na cały czas działania usługi, rozpoznaje panele i oddziela informacje o sprzęcie od skompilowanych sterowników.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Każdy obsługiwany panel ma jeden nadrzędny profil opisujący wszystkie zachowania ha-paneld właściwe dla tego sprzętu. Moduły obsługujące poszczególne funkcje korzystają z dobranego profilu, więc nie muszą zawierać własnych ścieżek ani wyjątków sprzętowych. Dzięki temu można w jednym miejscu sprawdzić, co ha-paneld robi na danym panelu.

Profile to wersjonowane dokumenty YAML wczytywane w czasie działania. ha-paneld dostarcza niezmienne profile wbudowane dla sprzętu utrzymywanego przez projekt. Administratorzy mogą przeglądać profile oraz tworzyć, importować i aktywować lokalne rewizje bez ponownego budowania aplikacji Androida. Profile z obu źródeł przechodzą przez ten sam parser, walidator i mechanizm dopasowania oraz korzystają z tego samego katalogu skompilowanych sterowników. Wczytywanie YAML w czasie działania pozwala opisać sprzęt panelu w jednym miejscu i aktualizować ten opis niezależnie od cyklu wydań aplikacji. Poszczególne funkcje nadal obsługują skompilowane sterowniki.

Sposób tworzenia opisuje [przewodnik po profilach paneli](/pl/reference/profiles/). Model dokumentu opisuje [format i zgodność profili](/pl/reference/profiles/format/).

<a id="profile-versus-driver"></a>

## Profil i sterownik

Profil opisuje sprzęt i wybiera mechanizmy. Sterownik realizuje dany mechanizm.

- **Profil** obejmuje tożsamość panelu, reguły rozpoznawania, nazwane strategie dla wersji oprogramowania układowego i modeli, potencjalne funkcje, typowane parametry sterowników, metadane ekranu, czujników i SoC, odnośniki informacyjne oraz zalecenia dotyczące aktualizacji i dostępu.
- **Sterownik** to skompilowany kod, który sprawdza lub obsługuje interfejs API Androida, węzeł urządzenia, klasę sysfs, polecenie pomocnika lub inny mechanizm o ograniczonym zakresie.

Ten podział ułatwia utrzymanie i wyznacza granicę bezpieczeństwa. Importowany profil może wybierać wyłącznie sterowniki znane uruchomionej aplikacji. Nie może zawierać kodu wykonywalnego, poleceń powłoki, operacji pomocnika, bibliotek natywnych, danych przekazywanych do ioctl ani nowego protokołu. Odnośniki HTTPS do produktów i materiałów referencyjnych służą tylko do wyświetlania. Aplikacja nigdy ich nie pobiera ani nie interpretuje jako danych konfiguracyjnych. Wprowadzenie nowego mechanizmu wymaga wdrożenia go w ha-paneld i wydania aplikacji. Gdy mechanizm trafi do katalogu, kolejne panele mogą go wybrać w YAML.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Jeden dobrany profil na cały czas działania usługi

Usługa pierwszoplanowa dobiera profil raz, podczas uruchamiania, po czym przekazuje ten sam niezmienny wynik czujnikom, kontrolerom sprzętu, interfejsowi HTTP i encjom Panel Assistant. Aktywacja profilu wymaga więc restartu usługi. Zmiana wybranych pól w trakcie działania spowodowałaby, że działające kontrolery, mechanizmy nasłuchiwania evdev i encje Home Assistant korzystałyby z różnych informacji o panelu.

Poniżej opisano transakcję aktywacji na panelu, dostępną na samodzielnej stronie **Profil** w wydanej aplikacji 1.0:

1. Przeanalizuj i zweryfikuj niezaufany YAML bez zmiany stanu działającej usługi.
2. Pokaż dokładny skrót wybranej wersji, wyniki sprawdzenia zgodności i dopasowania, ryzyka oraz różnice względem aktywnej rewizji.
3. Zapisz niezmienną, nieaktywną rewizję. Zapis ani import sam w sobie nie zmienia wyboru profilu.
4. Po jawnym poleceniu aktywacji zapisz dokładną żądaną rewizję i generację, zwróć odpowiedź HTTP, a następnie zrestartuj usługę.
5. Dobierz konfigurację i utwórz wszystkie kontrolery na podstawie tej rewizji.
6. Uznaj aktywację za udaną, dopiero gdy uruchamianie osiągnie wymagany etap potwierdzający sprawność.
7. Jeśli dobór profilu lub uruchamianie się nie powiedzie albo usługa nie wstanie, wybierz ostatnią znaną sprawną rewizję i ostrożnie wykonaj restart.

W kroku 4 odpowiedź HTTP wraca _przed_ restartem. Wywołujący otrzymuje wynik, zanim usługa zamknie połączenie.

Aplikacja panelu zachowuje dostęp do lokalnego zarządzania, gdy profil zawiedzie. Jeśli żaden zainstalowany profil właściwy dla panelu nie może działać, ha-paneld zwykle wybiera dołączony profil zastępczy `generic.yaml`. Jeśli tego profilu brakuje lub jest uszkodzony, awaryjny zestaw bez funkcji sprzętowych zachowuje dostęp do lokalnego zarządzania bez przypisywania panelowi niepotwierdzonej obsługi sprzętu.

Przy zgodnych wersjach rozwojowych Panel Assistant 1.1 biblioteka zarządzanych profili znajduje się w Home Assistant. **Sprawdź** pokazuje podgląd niezapisanego YAML na wybranym panelu. **Zapisz profil** przechowuje rewizję w bibliotece i może uaktualnić rewizję używaną przez przypisane panele. Ustawienie dla konkretnego panelu ma pierwszeństwo przed wspólnym ustawieniem domyślnym dla typu. Dostarczenie profilu nadal obejmuje walidację na panelu oraz aktywację związaną z restartem. **Odzyskiwanie** jest oddzielone od biblioteki. Centralne przypisanie lub ustawienie domyślne może przesłonić lub uniemożliwić operację odzyskiwania.

<a id="sources-and-immutability"></a>

## Źródła i niezmienność

Wbudowane rewizje znajdują się w APK i nie można ich edytować ani usuwać. Edycja tworzy pełną lokalną kopię, dzięki czemu lokalny plik nie zależy od ukrytego, zmiennego stanu kopii wbudowanej. Wbudowane pliki znajdują się w repozytorium ha-paneld w katalogu [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

Na panelu importowane rewizje są przechowywane pod stabilnym identyfikatorem profilu i zapisanym małymi literami skrótem SHA-256 dokładnej treści YAML. Tokeny podglądu wiążą import na panelu ze sprawdzonymi bajtami. Numery generacji lokalnego katalogu zapobiegają wybraniu innej rewizji przez nieaktualną operację po zmianie katalogu przez innego administratora.

Panel używa jawnie przypiętej rewizji albo dopasowania automatycznego. Zapisanie nieaktywnej rewizji na panelu nie zmienia wyboru.

<a id="matching"></a>

## Dopasowanie

Automatyczne dopasowanie zależy wyłącznie od niezmiennych danych kompilacji: modelu i urządzenia z kompilacji Androida, właściwości producenta określającej wersję produktu oraz identyfikatora wyświetlanego dla kompilacji Androida (`ro.build.display.id`, dopasowywanego jako `build_display` w YAML profilu). Dopasowanie nie sprawdza sysfs ani nie uruchamia uprzywilejowanych poleceń.

Dokładne identyfikatory produktów we wbudowanych profilach są sprawdzane przed wbudowanymi regułami dopasowania do platform referencyjnych, takich jak `px30`, `rk3326`, `rk3566` i `rk3576`. Różni producenci mogą bowiem stosować ten sam SoC. Mechanizm porównuje najwyższy priorytet dopasowanej grupy, a następnie priorytet profilu. Przy pełnym remisie wybiera wbudowany profil Generic, a w razie jego braku awaryjny zestaw ustawień pozbawiony funkcji sprzętowych. Dzięki tym dwóm poziomom profil może zawierać zarówno dokładny identyfikator, jak i regułę zgodności o niższym priorytecie. Szersza reguła nie przesłania wtedy dokładnej reguły innego produktu. Reguły dopasowania w profilach lokalnych i społecznościowych służą tylko do oceny w podglądzie i nie uczestniczą w automatycznym wyborze. Lokalna rewizja może zastąpić wynik automatycznego wykrywania wyłącznie po jawnej aktywacji. Po przypięciu panel zachowuje dokładnie tę rewizję, niezależnie od kolejnych importów.

Mechanizm dopasowania działa w tej kolejności.

1. Używa jawnie przypiętej rewizji, jeśli taka istnieje.
2. W przeciwnym razie odczytuje niezmienne dane kompilacji i zbiera wbudowane profile, w których pasuje dokładny identyfikator produktu lub reguła platformy referencyjnej.
3. Sortuje kandydatów według najwyższego priorytetu dopasowanej grupy, a następnie według priorytetu profilu.
4. Wybiera wbudowany `generic.yaml`, jeśli nic nie pasuje lub najlepsi kandydaci mają dokładnie ten sam priorytet na obu poziomach.
5. Wybiera awaryjny zestaw ustawień pozbawiony funkcji sprzętowych, jeśli wbudowanego Generic brakuje lub jest nieprawidłowy.

W razie niepewności wybór pada najpierw na Generic, a następnie na awaryjny zestaw ustawień.

Nazwane strategie wbudowane w aplikację mogą wyprowadzać niewielki zestaw wartości o ograniczonym zakresie z tych samych danych, na przykład wariant produktu zmieniający lokalną nazwę modelu lub zalecaną gęstość ekranu. Schemat nie przewiduje skryptów ogólnego przeznaczenia, dowolnych wyrażeń ani sekcji warunkowych poprawek. Profile mogą zawierać wyniki pomiarów kalibracyjnych czujnika zbliżenia, w tym pomiary bez obiektu i z bliskim obiektem oraz zweryfikowany wzorzec machnięcia. Środowisko wykonawcze i tak sprawdza bieżące źródło przed użyciem.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Sprawdzanie sprzętu podczas działania

Profil deklaruje **potencjalne funkcje i cechy szczególne**. Jeśli platforma udostępnia wiarygodny mechanizm sprawdzania, sterownik używa go podczas działania. Profil określa, gdzie lub jak szukać interfejsu. Wynik sprawdzenia określa, czy interfejs faktycznie istnieje i jest dostępny.

Niektórych danych nie da się wykryć w uniwersalny sposób, dlatego profil podaje je jawnie. Należą do nich model SoC i typ rdzeni CPU, osobny węzeł podświetlenia przycisków, mapowanie przycisków evdev, zachowanie czujników charakterystyczne dla oprogramowania układowego, fizyczna gęstość ekranu w PPI oraz identyfikator znanego sprawnego artefaktu aktualizacji zarządzanego przez aplikację. Adres URL, wersja i skrót identyfikujący podpisującego artefakt są skompilowane w aplikacji. Przy udostępnianiu profilu trzeba przedstawić dowody na te dane i sprawdzić ich zgodność.

- **Generic zachowuje ostrożność.** Może obserwować standardowe czujniki Androida, dostępne regulatory CPU i inne bezpieczne mechanizmy. Przekaźniki, przyciski evdev, radia producenta, układy sterowania klimatem, artefakty aktualizacji i ścieżki uprzywilejowane pozostają niedostępne, dopóki nie zadeklaruje ich sprawdzony profil.
- **Sama deklaracja nie przyznaje uprawnień.** Sterownik wymagający roota jest niedostępny, gdy bieżące sprawdzenie `su` lub pomocnika kończy się niepowodzeniem.
- **Zakres funkcji może się zmniejszyć.** Interfejs i diagnostyka odróżniają deklarację, faktyczną dostępność i brak ścieżki uzyskania uprawnień.
- **Protokół pomocnika jest niezależny od profilu.** Polecenia roota i pomocnika są skompilowane, uwierzytelniane, ograniczone do listy dozwolonych poleceń i mają ustalony zakres niezależnie od YAML.

<a id="generic-passive-draft"></a>

## Szkic Generic na podstawie pasywnych odczytów

Nierozpoznany panel może wyeksportować szkic oparty wyłącznie na pasywnych odczytach. Generowanie szkicu odczytuje niezmienne dane identyfikacyjne i ograniczony zestaw informacji z Androida. Nie może zapisywać niczego w sprzęcie, zmieniać ustawień, uruchamiać `su` ani pomocnika czy wykonywać badawczych prób aktywnych.

Szkic celowo zawiera wartości nieznane i oznaczenia TODO. Daje członkom społeczności bezpieczny, powtarzalny punkt wyjścia. Same nazwy plików i deklaracje sprzedawców nie potwierdzają dostępności funkcji. Zobacz [Początek od Generic](/pl/reference/profiles/#początek-od-generic).

<a id="schema-and-compatibility"></a>

## Schemat i zgodność

Opis schematu profilu i katalog sterowników to typowane kontrakty środowiska wykonawczego używane do walidacji. Informacje te udostępnia samodzielna strona **Profil** aplikacji 1.0. W edytorze rozwojowym 1.1 wybrany panel udostępnia swój schemat i sprawdza YAML. Zwykłe nieznane pola nie przechodzą walidacji, wymagane identyfikatory sterowników i receptur muszą istnieć w działającym rdzeniu, a jedynym akceptowanym formatem dokumentu jest schemat 2. Zapisane na panelu rewizje ze schematem 1 nadal można zidentyfikować, wyeksportować i usunąć. Nie można ich aktywować ani używać jako celu wycofania.

Wersja treści profilu jest niezależna od schematu dokumentu. Po aktualizacji aplikacja ponownie sprawdza zainstalowane profile. Niezgodna rewizja lokalna nie może zastąpić sprawnego aktywnego profilu.

<a id="risks-highlighted-before-import"></a>

## Ryzyka wyróżniane przed importem

Walidacja odróżnia operacje o istotnych skutkach od zwykłych metadanych. Podgląd wyróżnia ścieżki kontrolowane przez roota, zapis do przekaźników lub GPIO, odczyt i wyłączne przechwytywanie zdarzeń evdev, zalecane intencje wyłączenia pakietów, metadane starszych artefaktów WebView oraz lokalny profil zastępujący dopasowanie wbudowane. Te informacje wskazują, co sprawdzić przed aktywacją, i nie przyznają uprawnień. Aktywacja nadal wymaga potwierdzenia dokładnej rewizji, a każdy sterownik sam sprawdza parametry i faktyczną dostępność.

:::note
Granice zaufania dotyczące importu profili, pomocnika roota, `su` i lokalnego interfejsu HTTP opisuje [model bezpieczeństwa](/pl/reference/security/).
:::
