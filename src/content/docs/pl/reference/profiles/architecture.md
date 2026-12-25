---
title: Architektura profili urządzeń
description: Jak aplikacja panelu wybiera profil, jakie są jego możliwości i ograniczenia oraz co się dzieje, gdy profil zawiedzie.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Aby utworzyć, przetestować lub zmienić profil, skorzystaj z [przewodnika po profilach paneli ładowanych w czasie działania](/pl/reference/profiles/).

Profil to plik YAML z informacjami o jednym typie panelu. Panel używa jednego profilu naraz. Aplikacja wybiera go w następującej kolejności:

1. Konkretna rewizja profilu wybrana dla panelu. To przypięty profil.
2. Wbudowany profil, który najlepiej pasuje do panelu.
3. Wbudowany `generic.yaml`, gdy nic nie pasuje lub najlepsze dopasowania mają dokładnie taki sam wynik.
4. Tryb awaryjny bez funkcji sprzętowych, gdy brakuje pliku `generic.yaml` lub jest on nieprawidłowy. Nadal możesz zarządzać panelem lokalnie.

Jeśli panel używa niewłaściwego profilu lub nowy profil działa źle, wybierz inny:

- **Panel Assistant 1.1 z aplikacją panelu 1.1:** w Home Assistant otwórz **Wszystkie panele** → **Profile**. Znajdź panel w sekcji **Twoje panele**, a następnie wybierz **Automatycznie** lub [inny profil](/pl/reference/profiles/#panel-assistant-11).
- **Aplikacja panelu 1.0:** otwórz [stronę **Profil**](/pl/reference/profiles/#panel-app-10) na panelu, wybierz inny profil i kliknij **Aktywuj**. Wybierz **Przywróć**, aby wrócić do poprzedniego działającego profilu.

<a id="before-you-save-or-activate"></a>

## Przed zapisaniem lub aktywacją

W Panel Assistant 1.1 opcja **Sprawdź** pokazuje problemy wykryte podczas walidacji i różnice względem aktywnego profilu wybranego panelu. Nie ostrzega o poniższych ryzykownych ustawieniach. Przed zapisaniem sprawdź poniższe ustawienia w pliku YAML, ponieważ zapis może zaktualizować panele korzystające z tego profilu:

- ścieżki kontrolowane przez roota;
- zapis do przekaźników lub GPIO;
- odczyt i wyłączne przechwytywanie zdarzeń evdev;
- zalecane intencje wyłączenia pakietów;
- metadane starszych artefaktów WebView;
- profil lokalny używający identyfikatora profilu wbudowanego.

Podgląd na stronie **Profil** w wersji 1.0 wyróżnia te ustawienia.

<a id="profile-versus-driver"></a>

## Profil i sterownik

- **Profil**: zawiera dane identyfikacyjne panelu, reguły dopasowania, nazwane strategie, potencjalne funkcje, ustawienia sterowników i [inne pola](/pl/reference/profiles/format/).
- **Sterownik**: kod wbudowany w aplikację, który sprawdza lub obsługuje jeden mechanizm sprzętowy.

Profil może wybierać wyłącznie sterowniki dostępne w uruchomionej aplikacji. Nie może zawierać kodu, skryptów, wyrażeń, poprawek warunkowych, poleceń powłoki, operacji pomocnika, bibliotek natywnych, danych przekazywanych do ioctl ani nowego protokołu. Nowy mechanizm musi najpierw trafić do wydania aplikacji.

Na stronie **Profil** w wersji 1.0 opcja **Sprawdź poprawność YAML** zgłasza brak sterownika w aplikacji. W edytorze wersji 1.1 wybrany panel sprawdza poprawność YAML.

Odnośniki do produktów i materiałów referencyjnych używają HTTPS i służą tylko do wyświetlania. Aplikacja nigdy nie pobiera ich zawartości.

<a id="activation"></a>

## Aktywacja

Zmiana profilu powoduje ponowne uruchomienie usługi aplikacji. Na stronie **Profil** w wersji 1.0 przebiega to następująco:

1. Aplikacja sprawdza poprawność YAML bez wprowadzania zmian w działającym panelu.
2. Pokazuje skrót proponowanej rewizji, zgodność, wynik dopasowania, ryzyka i różnice względem aktywnej rewizji.
3. Zapis lub import tworzy nieaktywną rewizję, której nie można edytować.
4. Gdy aktywujesz konkretną rewizję, aplikacja zapisuje Twój wybór i ponownie uruchamia usługę.
5. Aplikacja uznaje aktywację za udaną dopiero wtedy, gdy podczas uruchamiania osiągnie wymagany punkt kontroli sprawności.
6. Jeśli nie uda się wczytać profilu lub uruchomić usługi, aplikacja wybiera ostatnią znaną sprawną rewizję i ponownie uruchamia usługę.

### Panel Assistant 1.1

W przypadku aplikacji panelu 1.1 biblioteka profili znajduje się w Home Assistant:

- **Zapisz profil** zapisuje rewizję w bibliotece i może zaktualizować panele przypisane do tego profilu.
- Profil ustawiony dla konkretnego panelu ma pierwszeństwo przed profilem domyślnym dla jego typu.
- Panel nadal sprawdza poprawność profilu i uruchamia się ponownie, aby go aktywować.
- **Odzyskiwanie** jest oddzielone od biblioteki. Centralne przypisanie lub ustawienie domyślne może mieć pierwszeństwo przed operacją odzyskiwania lub ją uniemożliwić.

<a id="sources"></a>

## Źródła

[Wbudowane profile](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) są dostarczane w pliku APK i nie można ich edytować ani usuwać. Edycja takiego profilu tworzy lokalną kopię.

Panel przechowuje każdą zaimportowaną rewizję na podstawie identyfikatora profilu i skrótu SHA-256 obliczonego z dokładnej treści pliku YAML. Skrót jest zapisany małymi literami. Import na panelu zapisuje wyłącznie tę treść YAML, którą widzisz w podglądzie.

<a id="matching"></a>

## Dopasowanie

Podczas dopasowania aplikacja odczytuje model i nazwę urządzenia z kompilacji Androida, wersję produktu podaną przez producenta oraz wyświetlany identyfikator kompilacji. W YAML właściwości `ro.build.display.id` odpowiada pole `build_display`. Aplikacja panelu 1.1 uwzględnia też inne dane, takie jak płyta, sprzęt i marka OEM. Zobacz [pełną listę](/pl/reference/profiles/format/#match).

Kilka płyt zgłasza `px30_evb`, dlatego wersja 1.1 sprawdza też zainstalowane pakiety, wybrane pliki systemowe oraz rozmiar ekranu i gęstość pikseli. Podczas dopasowania aplikacja nie zapisuje niczego w sprzęcie ani nie uruchamia uprzywilejowanych poleceń.

Dokładne dopasowania produktu mają pierwszeństwo przed wbudowanymi profilami zastępczymi dla platform takich jak `px30`, `rk3326`, `rk3566` i `rk3576`. Aplikacja porównuje najwyższy priorytet dopasowanej grupy, a następnie priorytet profilu.

Profile lokalne i społecznościowe musisz aktywować lub przypisać. Panel odrzuca profil, którego reguły do niego nie pasują. W wersji 1.1 może zaakceptować wbudowany profil innego modelu, więc najpierw sprawdź model. Po zaimportowaniu nowszej rewizji panel zachowuje dokładnie tę rewizję, którą przypięto.

Nazwane strategie wbudowane w aplikację mogą na podstawie tych danych ustawić kilka wartości, takich jak etykieta modelu lub gęstość pikseli.

<a id="live-checks"></a>

## Sprawdzanie sprzętu podczas działania

Jeśli Android udostępnia wiarygodny mechanizm sprawdzania, sterownik potwierdza obecność i dostępność sprzętu.

- **Generic zachowuje ostrożność.** Może korzystać na przykład ze standardowych czujników Androida i dostępnych regulatorów częstotliwości CPU. Pomija przekaźniki, przyciski evdev, moduły radiowe producenta, układy sterowania klimatem i artefakty aktualizacji.
- **Generic może korzystać z uprawnień roota.** Jeśli panel udostępnia standardowe polecenie `su` Androida, Generic próbuje go użyć między innymi do wykonywania zrzutów ekranu i regulacji częstotliwości CPU.
- **Profil nie przyznaje uprawnień roota.** Sterownik wymagający roota jest niedostępny, gdy bieżące sprawdzenie `su` lub pomocnika kończy się niepowodzeniem.
- **Aplikacja zgłasza brakujące funkcje.** Interfejs i diagnostyka pokazują, co działa i kiedy brakuje dostępu.

Niektórych danych nie da się wykryć, dlatego muszą pochodzić z profilu:

- model SoC i klasa rdzeni CPU;
- osobny węzeł podświetlenia przycisków;
- mapowanie przycisków evdev;
- zachowanie czujników charakterystyczne dla oprogramowania układowego;
- fizyczna gęstość pikseli ekranu w PPI;
- identyfikator sprawdzonego artefaktu aktualizacji. Jego adres URL, wersja i skrót identyfikujący podpisującego są wbudowane w aplikację.

Profil może też zawierać wyniki pomiarów kalibracyjnych czujnika zbliżenia. Przed ich użyciem aplikacja sprawdza działanie czujnika.

<a id="generic-passive-draft"></a>

## Szkic Generic na podstawie pasywnych odczytów

Na stronie **Profil** w wersji 1.0 na panelu korzystającym z Generic opcja **Wygeneruj szkic urządzenia** tworzy wstępny profil. Nie zapisuje danych w sprzęcie ani nie sonduje go aktywnie. Nie zmienia też ustawień, nie uruchamia `su` ani nie wywołuje pomocnika.

Nieznane wartości są oznaczone. Zobacz [Jak zacząć od profilu Generic](/pl/reference/profiles/#starting-from-generic).

Edytor Panel Assistant 1.1 nie ma takiego przycisku. Zacznij od [minimalnego przykładu profilu społecznościowego](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Schemat i zgodność

- Jedynym akceptowanym formatem jest schemat 2. Zapisane rewizje ze schematem 1 można zidentyfikować, wyeksportować i usunąć, ale nie można ich aktywować ani do nich wrócić przy wycofywaniu zmian.
- Nieznane pola powodują błąd walidacji. Wymagane identyfikatory sterowników i receptur muszą istnieć w uruchomionej aplikacji.
- Po aktualizacji aplikacja ponownie sprawdza zainstalowane profile. Niezgodna rewizja lokalna nie może zastąpić sprawnego aktywnego profilu.

Informacje o uprawnieniach roota, pomocniku i dostępie do sieci znajdziesz w [modelu bezpieczeństwa](/pl/reference/security/).
