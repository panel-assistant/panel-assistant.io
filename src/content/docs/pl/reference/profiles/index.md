---
title: Profile paneli używane w czasie pracy aplikacji
description: Jak napisać, przetestować i aktywować profil dla modelu panelu ściennego z Androidem.
sidebar:
  label: Przegląd
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Profil to plik tekstowy YAML. Określa, jak aplikacja panelu ha-paneld ma rozpoznać model panelu i których wbudowanych sterowników może używać.

- **Panel Assistant 1.1 z aplikacją panelu 1.1:** [użyj edytora profili w Home Assistant](#panel-assistant-11).
- **Aplikacja panelu 1.0:** [użyj strony Profil na panelu](#panel-app-10).

Aby sprawdzić wersję aplikacji panelu, otwórz `http://<panel-ip>:8888/diag` i odczytaj wiersz `ha-paneld`.

Najpierw przeczytaj [listę kontrolną testowania](/pl/reference/profiles/testing/). Podczas każdego testu sprzętu lub pakietu ktoś musi być przy panelu.

## Panel Assistant 1.1

1. W Home Assistant otwórz **Wszystkie panele** → **Profile**.
2. Zacznij pracę nad profilem. Nie wklejaj tekstu w miejsce profilu widocznego po otwarciu strony, ponieważ może być w użyciu.
   - **Nowy profil:** wybierz **Nowy profil**, a następnie zastąp tekst początkowy własnym kodem YAML lub [przykładem](#examples).
   - **Zmiana istniejącego profilu:** otwórz go, wybierz **Edytuj kopię**, a następnie zmień kopię. Ustawienie, które chcesz zmienić, znajdziesz w [dokumentacji formatu](/pl/reference/profiles/format/#fields).
3. W polu **Sprawdź na** wybierz panel, a następnie wybierz **Sprawdź**. Przejrzyj wyniki walidacji i porównania. Na tym etapie nic się jeszcze nie zmienia.
4. Zapisanie zmian we wspólnym profilu może zaktualizować wszystkie przypisane do niego panele, w tym panele offline, gdy ponownie się połączą.

   Wybierz **Zapisz profil**, aby zapisać go w Home Assistant. Zanim panel zacznie używać nowego lub skopiowanego profilu, trzeba mu go przypisać.

5. Gdy ktoś jest przy panelu, użyj przycisku **Wypróbuj na panelu…** z jego nazwą, aby przetestować nowy lub skopiowany profil.
6. Po ponownym uruchomieniu aplikacji sprawdź aktualnie używaną rewizję i dostępne funkcje.

Aby przywrócić poprzednie ustawienia, znajdź panel w sekcji **Twoje panele** i wybierz **Automatycznie** lub wcześniej używany profil. Opcja **Przywróć ostatni sprawny profil** w sekcji **Odzyskiwanie** pozostaje wyłączona, dopóki panel ma przypisany ręcznie wybrany profil.

<a id="panel-app-10"></a>

## Aplikacja panelu 1.0

1. Otwórz stronę urządzenia panelu w Home Assistant, wybierz **Odwiedź**, a następnie otwórz **Profil**. Możesz też użyć portu HTTP zgłoszonego przez panel. Domyślny adres to `http://<panel-ip>:8888/profiles`.
2. Jeśli ha-paneld rozpoznaje panel, wybierz **Eksportuj**, aby zachować aktywny profil, a następnie **Rozgałęź**, aby utworzyć kopię do edycji. Jeśli panel używa profilu **Generic**, postępuj zgodnie z instrukcjami w sekcji [Jak zacząć od profilu Generic](#starting-from-generic).
3. Korzystając z [dokumentacji formatu](/pl/reference/profiles/format/), dodaj stały identyfikator zapisany małymi literami, wersję oraz informacje o pochodzeniu i zgodności. Zacznij od dokładnych reguł [dopasowania](#matching).
4. Użyj opcji **Importuj** i **Sprawdź poprawność YAML**, aby wyświetlić podgląd profilu. Przejrzyj problemy wykryte podczas walidacji, oznaczenia ryzyka i różnice względem aktywnego profilu, w tym reguły dopasowania, sterowniki i ścieżki sprzętowe.
5. Wybierz **Zapisz rewizję**. Zapisana rewizja pozostaje nieaktywna i nie można jej edytować.
6. Gdy ktoś jest przy panelu, wybierz **Aktywuj** i potwierdź dokładną rewizję. Aplikacja panelu uruchomi się ponownie.
7. Sprawdź aktywną rewizję, dostępne funkcje i encje Home Assistant, a następnie przetestuj opcję **Cofnij**. Jeśli aktywacja się nie powiedzie, panel może wrócić do ostatniej sprawnej rewizji.

<a id="starting-from-generic"></a>

## Jak zacząć od profilu Generic

`Generic` to profil zastępczy dla panelu, którego ha-paneld nie rozpoznaje. Korzysta ze standardowych mechanizmów sprawdzania funkcji Androida i bezpiecznych testów wykrywających sprzęt. Nie zakłada obecności sprzętu producenta, takiego jak przekaźniki, przyciski czy moduły radiowe.

1. Na stronie **Profil** w aplikacji 1.0 wybierz **Wygeneruj szkic profilu urządzenia**. W szkicu zostaną zapisane dane identyfikacyjne panelu i oznaczone nieznane wartości.
2. Szkic otwiera się w trybie tylko do odczytu. Wybierz **Kopiuj szkic do edycji**.
3. Dodaj identyfikator z prefiksem autora lub organizacji, np. `org.example.wallpanel-x1`. Podaj wersję, autora, źródło, licencję, poziom dojrzałości, zakres przetestowanych wersji oprogramowania układowego i znane ograniczenia.
4. [Dopasuj](/pl/reference/profiles/format/#match-rules) dokładny model podany przez producenta lub dokładną wersję produktu. Unikaj nazw układów, takich jak `px30`, `rk3326`, `rk3566` lub `rk3576`, które mogą występować w niepowiązanych ze sobą panelach.
5. Pomiń sprzęt, o którym brak danych, lub oznacz go jako nieznany. Nazwa pliku, oferta sklepowa ani sterownik jądra nie dowodzą obecności sprzętu.
6. Dodawaj po jednej funkcji, dołączając wyniki z [etapów testowania](/pl/reference/profiles/testing/#staged-test-sequence) potwierdzające jej działanie. Dla każdej funkcji wykonaj kroki od 4 do 7 z sekcji [Aplikacja panelu 1.0](#panel-app-10), zanim dodasz następną.

Przed udostępnieniem szkicu lub raportu usuń nazwy paneli, adresy, dane Home Assistant, dane uwierzytelniające i zawartość pulpitu. Zobacz [Prywatność i usuwanie danych wrażliwych](/pl/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Przykłady

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) to punkt wyjścia dla fikcyjnego panelu. Przed sprawdzeniem profilu zmień jego identyfikator, pochodzenie, dane identyfikacyjne panelu, informacje o przetestowanym oprogramowaniu układowym i ograniczenia.
- [Profile dołączone do aplikacji](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) to kompletne przykłady. Nie kopiuj z nich uprzywilejowanych sterowników ani artefaktów aktualizacji bez potwierdzenia zgodności ze sprzętem.
- [Profile społecznościowe](/pl/reference/profiles/community/) to pliki, które importujesz samodzielnie. Na tej stronie znajdziesz informacje o tym, co sprawdzić przed użyciem profilu.

<a id="what-a-profile-can-do"></a>

## Możliwości profilu

Profil może określać reguły dopasowania, dane sprzętowe, warianty oprogramowania układowego, zalecenia dotyczące wyświetlania i parametry sterowników dostępnych już w ha-paneld.

Profil nie może dodawać kodu wykonywalnego, poleceń powłoki, operacji demona pomocniczego, wywołań ioctl jądra, bibliotek natywnych ani nowego protokołu sprzętowego.

Profil nie nadaje uprawnień root ani nie instaluje pomocnika root. Uprzywilejowany sterownik pozostaje niedostępny, jeśli wymagany przez niego dostęp nie działa na uruchomionym panelu.

Nie rootuj panelu tylko po to, by spełnić wymagania profilu. Pulpity, parowanie i standardowe funkcje sterowania Androidem działają bez [dostępu root](/pl/hardware/guides/root-access/).

<a id="matching"></a>

## Dopasowanie

Błędne dopasowanie może prowadzić do wyboru niewłaściwego sterownika. Użyj możliwie najdokładniejszej reguły:

1. oznaczenie modelu nadane przez producenta lub nazwa kodowa, jednoznacznie identyfikujące produkt;
2. dokładny format wersji produktu lub ściśle zakotwiczony prefiks;
3. kombinacja niezależnych pól kompilacji;
4. ogólna nazwa układu lub platformy referencyjnej, wyłącznie jako świadomie wybrany wariant zastępczy.

Każdej grupie dokładnych reguł nadaj wyższy priorytet niż jej ogólnemu wariantowi zastępczemu. Najpierw porównywany jest priorytet grupy, a potem priorytet profilu. W razie remisu między dołączonymi profilami panel użyje profilu Generic.

Panel nigdy nie wybiera automatycznie profilu importowanego ani społecznościowego. Na samodzielnym panelu aktywuj go ręcznie. Zarządzany panel używa przypisanego mu profilu lub obowiązującego go wspólnego profilu domyślnego.

<a id="profile-states-on-the-panel"></a>

## Stany profilu na panelu

| Stan                           | Znaczenie                                                                                           |
| ------------------------------ | --------------------------------------------------------------------------------------------------- |
| **W pakiecie**                 | Profil dostarczony z ha-paneld, tylko do odczytu. Można go wyeksportować lub utworzyć własną kopię. |
| **Lokalna nieaktywna rewizja** | Zapisana na tym panelu, ale nieużywana.                                                             |
| **Oczekująca**                 | Przyjęta do aktywacji. Trwa ponowne uruchamianie usługi.                                            |
| **Aktywna**                    | Używana przez panel.                                                                                |
| **Ostatnia sprawna**           | Poprzednia sprawdzona rewizja zachowana na potrzeby odzyskiwania i ręcznego przywracania.           |
| **Automatycznie wycofana**     | Aktywacja się nie powiodła i rewizję zastąpiła ostatnia sprawna rewizja.                            |

Opcja **Użyj trybu automatycznego** przywraca dopasowywanie dołączonych profili przy następnym kontrolowanym ponownym uruchomieniu panelu z przypiętym profilem.

Nie usuwaj aktywnej ani ostatniej sprawnej rewizji, dopóki nie będzie dostępna inna skuteczna metoda odzyskiwania.

<a id="updating-an-installed-profile"></a>

## Aktualizacja zainstalowanego profilu

1. Zwiększ numer wersji profilu, gdy zmienią się informacje o sprzęcie lub sposób jego działania.
2. Przed zapisaniem aktualizacji porównaj ją z aktywną rewizją i przeczytaj raport zgodności. W Panel Assistant 1.1 zapisanie wspólnego profilu może automatycznie zaktualizować przypisane do niego panele.
3. Powtórz odpowiednie [etapy testowania](/pl/reference/profiles/testing/#staged-test-sequence) nawet po niewielkiej zmianie któregokolwiek z tych elementów:
   - dopasowanie, uprzywilejowane sterowniki lub ścieżki;
   - warianty oprogramowania układowego, pakiety, receptury lub artefakty aktualizacji.

Po aktualizacji aplikacji ha-paneld ponownie sprawdza zainstalowane profile. Nie można aktywować profilu, który wymaga nowszej aplikacji, niedostępnego sterownika lub nieobsługiwanego schematu.
