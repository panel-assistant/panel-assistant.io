---
title: Udostępnianie i zgłaszanie profili
description: Jak udostępnić profil panelu, sprawdzić go przed użyciem i zgłosić do aplikacji panelu.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Udostępnianie własnego profilu

1. Pobierz pełny tekst YAML wersji, którą udostępniasz:
   - W wersji 1.0 wybierz **Eksportuj** na stronie **Profil**.
   - W Panel Assistant 1.1 otwórz profil w sekcji **Wszystkie panele** → **Profile** i skopiuj cały tekst.
2. [Uzupełnij metadane](#metadata-to-fill-in).
3. Przygotuj krótki plik README lub wpis wskazujący przetestowany sprzęt i oprogramowanie układowe.
4. Dołącz [wyniki testów przeprowadzonych etapami](/pl/reference/profiles/testing/) i wyniki diagnostyki pasywnej po usunięciu danych wrażliwych. Zobacz, [co zapisać](/pl/reference/profiles/testing/#what-to-record).
5. Przed publikacją [usuń prywatne dane](#privacy-and-redaction) z każdego pliku.

Nie umieszczaj w profilu plików APK, bibliotek natywnych, skryptów powłoki, binarnych plików oprogramowania układowego, danych uwierzytelniających ani prywatnych archiwów diagnostycznych. Nowy sterownik zgłoś osobno do aplikacji panelu ha-paneld. Profil może go wymagać dopiero wtedy, gdy będzie on dostępny w wydanej wersji aplikacji.

<a id="privacy-and-redaction"></a>

## Prywatność i usuwanie danych wrażliwych

Usuń:

- nazwy paneli, identyfikatory paneli i nazwy pomieszczeń;
- adresy IP, w tym publiczne adresy IPv6, oraz adresy MAC;
- identyfikatory SSID sieci Wi-Fi lub dane uwierzytelniające;
- nazwy hostów MQTT, nazwy użytkowników i hasła;
- adresy URL Home Assistant, tokeny, stany encji i zawartość pulpitów;
- prywatne dane pakietów lub aplikacji;
- numery seryjne lub identyfikatory producenta unikatowe dla jednego urządzenia, chyba że są bezwzględnie wymagane i świadomie je ujawniasz.

Zachowaj model i urządzenie wskazane w kompilacji, wersję systemu Android, ABI, wersję produktu określoną przez producenta i ścieżki sprzętowe. Te dane zwykle ułatwiają dopasowanie. Przed publikacją przejrzyj raport, nawet jeśli usunięto już z niego dane wrażliwe.

<a id="check-a-profile-before-you-use-it"></a>

## Sprawdzanie profilu przed użyciem

Samo opublikowanie profilu przez kogoś nie oznacza, że projekt zapewnia mu wsparcie lub go rekomenduje. Podpis nie potwierdza, że profil pasuje do twojego panelu. Oznaczenie dojrzałości, takie jak `verified`, opisuje dowody z testów, a nie wiarygodność podpisu.

1. Sprawdź, czy [reguły dopasowania](/pl/reference/profiles/format/#match) identyfikują twój produkt, a nie tylko jego układ scalony (SoC).
2. Sprawdź [sterowniki](/pl/reference/profiles/format/#capabilities-and-compiled-drivers), wymagane uprawnienia, ścieżki w systemie plików i ścieżki urządzeń, zalecane pakiety oraz identyfikatory artefaktów aktualizacji zarządzanych przez rdzeń.
3. Zweryfikuj autora, źródło, licencję i skrót pliku podany przez wydawcę.
4. Zachowaj sprawdzoną, działającą rewizję i upewnij się, że zarządzane przypisanie lub ustawienie domyślne pozwoli do niej wrócić.
5. Wyświetl podgląd profilu, sprawdź jego poprawność i porównaj go z aktywną rewizją na panelu docelowym.
6. Zapisz profil i użyj go zgodnie z poniższymi instrukcjami. Zadbaj o to, by podczas pierwszego testu ktoś był przy panelu.

[Instrukcja korzystania z profilu społecznościowego](/pl/reference/profiles/community/#trying-a-community-profile-safely) pokazuje, jak wczytać plik i wrócić do poprzedniej wersji.

**W wersji 1.0:** na stronie **Profil** zapisz lokalnie i aktywuj tylko tę rewizję, którą sprawdzono.

**W Panel Assistant 1.1 z aplikacją panelu 1.1:**

1. Otwórz **Wszystkie panele** → **Profile**, wybierz panel docelowy w polu **Sprawdź na**, a potem wybierz **Sprawdź**.
2. Do pierwszego testu użyj opcji **Nowy profil** lub **Edytuj kopię**. Zapisanie zmian we wspólnym profilu może automatycznie zaktualizować przypisane panele, w tym panele offline po ponownym połączeniu.
3. Wybierz **Zapisz profil**, a następnie przypisz profil tylko do tego jednego panelu.

<a id="metadata-to-fill-in"></a>

## Metadane do uzupełnienia

- stały identyfikator profilu i wersja jego zawartości;
- rodzina i model panelu opisane prostym językiem;
- autor lub organizacja utrzymująca profil;
- `metadata.source`: strona główna profilu;
- `metadata.links`: opcjonalne odnośniki do stron produktu, producenta, społeczności lub materiałów referencyjnych;
- licencja zezwalająca na redystrybucję;
- stopień dojrzałości zgodnie z poniższą tabelą;
- dokładne modele, kompilacje systemu Android i wersje oprogramowania układowego objęte testami oraz istotne nieprzetestowane warianty;
- ograniczenia, zredukowane możliwości i uwagi dotyczące przywracania działania;
- źródła informacji o sprzęcie, które nie są oczywiste lub których nie można sprawdzić w czasie działania.

Odnośniki muszą używać HTTPS. Dokładną listę pól znajdziesz w [opisie formatu](/pl/reference/profiles/format/#metadata-and-requires).

| Stopień dojrzałości | Kiedy go używać                                                                                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`             | Plik powstał głównie na podstawie profilu [Generic](/pl/reference/profiles/#starting-from-generic) lub informacji z oprogramowania układowego bądź materiałów sprzedażowych. |
| `experimental`      | Profil uruchomiono na sprzęcie, ale ważne funkcje sterowania lub warianty oprogramowania układowego pozostają niezweryfikowane.                                              |
| `verified`          | Deklarowane zachowanie przetestowano na wskazanym sprzęcie i istnieją dowody potwierdzające możliwość wycofania zmian i przywrócenia działania.                              |

Przypuszczenia zapisuj jako ograniczenia, nigdy jako możliwości profilu.

<a id="propose-a-profile-for-the-panel-app"></a>

## Zgłaszanie profilu do aplikacji panelu

Profil dostarczany wraz z ha-paneld nie podlega edycji w zainstalowanej aplikacji. Popularność ani poprawność pliku nie wystarczą. Dołącz wszystko, co jest potrzebne do [udostępnienia profilu](#share-your-profile), a ponadto:

- zestaw danych testowych do sprawdzania dopasowania, w którym dopasowania dokładne mają pierwszeństwo przed ogólnymi, z przypadkami pasującymi i niemal pasującymi;
- testy obejmujące schemat oraz niezmienniki dotyczące możliwości w różnych profilach;
- dowody dotyczące każdej ścieżki wymagającej podwyższonych uprawnień, każdego wybranego artefaktu aktualizacji zarządzanego przez rdzeń i każdej cechy sprzętu, której aplikacja nie może wykryć;
- dowody na to, że profil bezpiecznie ogranicza funkcjonalność;
- wyniki walidacji dla każdej deklarowanej rodziny oprogramowania układowego lub wyraźne wskazanie wariantów bądź ograniczeń tam, gdzie testy były niepełne;
- nadzorowane testy sprzętu widocznego dla użytkownika, przywracania poprzedniej wersji i działania mechanizmu zapobiegającego wygaszeniu ekranu;
- publiczną stronę sprzętu opisującą SoC/ABI, wyświetlacz, czujniki, diody LED, przekaźniki, przyciski, moduły radiowe, uprawnienia i metodę wdrożenia;
- aktualizacje indeksu obsługiwanego sprzętu i obu list sprzętu paneli w szablonach zgłoszeń;
- publiczne informacje o pobieraniu lub archiwum oprogramowania układowego, jeśli jego redystrybucja jest prawnie dozwolona, ale bez plików binarnych oprogramowania układowego;
- informacje o wydaniu opisujące wpływ na konfigurację i wszelkie działania wymagane w istniejących instalacjach.

Profil może pozostać na poziomie dojrzałości `draft` lub `experimental` do czasu uzyskania dowodów z testów na fizycznym sprzęcie.

<a id="maintain-a-shared-profile"></a>

## Utrzymywanie udostępnionego profilu

- Każdą zmianę publikuj jako [nową wersję zawartości](/pl/reference/profiles/format/#identity-and-versions). Nigdy nie zmieniaj opublikowanego wydania.
- Zachowuj stare pliki i ich skróty.
- Wyraźnie opisuj zmiany w dopasowywaniu, sterownikach, uprawnieniach i ustawieniach domyślnych. Odróżniaj poprawki dotyczące wyłącznie metadanych od zmian w działaniu profilu.
- Testuj z najstarszą wersją ha-paneld, dla której deklarujesz zgodność, i powtarzaj testy po zmianach schematu rdzenia lub sterowników.
- Jeśli przestaniesz utrzymywać profil, zaznacz to w metadanych źródła i zawęź zakres przetestowanych wersji oprogramowania układowego.
