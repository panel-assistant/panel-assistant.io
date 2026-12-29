---
title: Wbudowany renderer
description: Skonfiguruj wyświetlanie pulpitu w aplikacji panelu, włącz filtrowanie encji i przywróć działanie pulpitu po awarii.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Aplikacja panelu sama wyświetla pulpit Home Assistant, więc nie potrzebujesz osobnej aplikacji pulpitu. Konfiguracja z przewodnikiem wybiera dla Ciebie wbudowany renderer.

<a id="setting-it-up"></a>

## Konfiguracja

Na nowym lub zresetowanym panelu:

1. Wybierz **Skonfiguruj** na panelu albo otwórz jego stronę konfiguracji na laptopie lub telefonie. Przy domyślnym porcie adres to `http://<panel>:8888/setup`.
2. Zaloguj się do Home Assistant na ekranie panelu lub w przeglądarce na laptopie lub telefonie.
3. Wybierz domyślny pulpit konta, dowolny pulpit lub konkretną zakładkę pulpitu.
4. Jeśli podczas konfiguracji pojawi się pytanie o filtrowanie encji, zdecyduj, czy używać [filtra encji](#entity-filter).

Na już skonfigurowanym panelu:

1. Wybierz **Odwiedź** na stronie urządzenia panelu w Home Assistant, a następnie otwórz **Konfiguracja**.
2. W sekcji **Połączenie z Home Assistant** wpisz adres URL Home Assistant i wybierz **Logowanie przez przeglądarkę**. Ta metoda działa bez uprawnień root.
3. Pokaż ustawienia zaawansowane na karcie **Pulpit**.
4. W polu **Aplikacja pulpitu** wybierz **Wbudowany renderer (Panel Assistant)**.

Jeśli pulpit ma niewłaściwy rozmiar, zmień ustawienie zaawansowane **Powiększenie (%)**, którego domyślna wartość to 100%, lub zobacz [rozmiar wyświetlania](/pl/manage/display-sizing/).

Aby panel wracał do pulpitu głównego, gdy nikt go nie dotyka, ustaw **Powrót do pulpitu głównego po bezczynności (min)** na karcie **Wbudowany renderer**. Wartość `0` wyłącza tę funkcję. Opcja **Pulpit główny** na karcie **Pulpit** określa, dokąd wraca panel.

<a id="show-a-page-you-built-yourself"></a>

## Wyświetl własną stronę internetową

Panel może wyświetlać Twoją stronę internetową na zwykłym pulpicie Home Assistant. Wystarczy wbudowana karta **Strona internetowa** w Home Assistant. Nie musisz niczego dodatkowo instalować.

1. Umieść stronę w folderze `www` w katalogu konfiguracji Home Assistant, na przykład jako `www/hallway.html`. Jeśli trzeba było utworzyć folder, uruchom ponownie Home Assistant.
2. W Home Assistant dodaj widok do pulpitu i ustaw jego **Układ** na **Panel (jedna karta)**.
3. Dodaj do niego kartę **Strona internetowa** z adresem `/local/hallway.html`.
4. Na stronie konfiguracji panelu wybierz ten pulpit w polu **Pulpit główny**. W razie potrzeby wskaż jego widok za pomocą opcji niestandardowej ścieżki.

Strona wypełnia pulpit poniżej górnego paska Home Assistant, a [powiadomienia panelu](/pl/manage/notifications/) nadal pojawiają się nad nią.

Każdy, kto może połączyć się z Twoim Home Assistant, może otwierać pliki w `www` bez logowania, więc nie umieszczaj na stronie haseł ani tokenów dostępu. Jeśli strona odczytuje encje Home Assistant za pośrednictwem pulpitu i [filtr encji](#entity-filter) jest włączony, przypnij te encje.

<a id="entity-filter"></a>

## Filtr encji

Dzięki filtrowi Home Assistant wysyła do panelu tylko encje używane przez jego pulpit. Zwykle daje to [największą poprawę wydajności na wolnym panelu](/pl/manage/performance/). Filtr działa tylko z wbudowanym rendererem.

Filtr może pominąć encje potrzebne niestandardowym kartom lub szablonom. Wtedy niektóre karty mogą zniknąć lub pokazywać nieaktualne dane. Aby ponownie odbierać wszystkie encje, wyłącz **Filtrowanie encji** na stronie Konfiguracja, jeśli ta opcja jest widoczna, i przeładuj pulpit. Jeśli filtrem zarządza Panel Assistant 1.1, zamiast tego przypnij brakującą encję.

<a id="automatic-workflow"></a>

### Automatyczna konfiguracja

1. Wybierz **Odwiedź** na stronie urządzenia panelu, a następnie otwórz **Konfiguracja**. Na karcie **Wbudowany renderer** włącz **Filtrowanie encji**. Jeśli tej opcji nie ma, wykonaj poniższe kroki dla Panel Assistant 1.1.
2. Otwórz zakładkę **Encje** i wybierz **Przeskanuj pulpit teraz**. Jeśli nie ma takiej zakładki, wykonaj te same kroki dla wersji 1.1.
3. Otwórz każdą zakładkę pulpitu i skorzystaj z jej elementów sterujących, wyskakujących okien i treści warunkowych.
4. Przejrzyj listy encji bieżących, sugerowanych oraz nieaktualnych lub generujących zbyt wiele aktualizacji. Rozwiąż wszystkie problemy wykryte podczas sprawdzania filtra encji i wyświetlone nad tabelami.
5. Wyszukaj każdą encję, której niestandardowe karty lub szablony używają pośrednio, i ustaw dla niej opcję **Przypięta**.
6. Jeśli przycisk obok **Przeskanuj pulpit teraz** ma etykietę **Włącz automatyczne aktualizacje** lub **Zastosuj zestaw reguł**, wybierz go i potwierdź. Komunikat **Subskrypcja jest aktualna** oznacza, że filtr już działa.
7. Sprawdź każdą zakładkę pulpitu. Jeśli czegoś brakuje, przypnij odpowiednią encję. Po każdej zmianie pulpitu ponownie przejrzyj listy.

![Zakładka Encje w interfejsie internetowym panelu z filtrem subskrypcji encji, aktualnie subskrybowanymi encjami i sugerowanymi encjami](/screenshots/ui-entities-dark.png)

Jeśli używasz Panel Assistant 1.1 i aplikacji panelu 1.1, po włączeniu opcji **Filtrowanie encji** Panel Assistant może przejąć zarządzanie filtrem. Znikają wtedy zakładka **Encje** i ustawienie **Filtrowanie encji**.

Otwórz **Panel Assistant** na pasku bocznym, następnie **Wszystkie panele → Filtr encji** i wybierz pulpit. Jeśli karta zniknie lub przestanie się aktualizować, [przypnij tam jej encję](/pl/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Szablony i ręczne przypięcia

Przypnij każdą encję, którą szablon zwraca jako kartę. Panel nie może sam znaleźć tych encji. Kontynuowanie mimo ostrzeżenia podczas sprawdzania filtra encji również ich nie dodaje. Encji, które szablon tylko odczytuje, nie trzeba przypinać.

<a id="when-the-panel-holds-the-dashboard"></a>

### Gdy panel wstrzymuje ładowanie pulpitu

Dopóki filtr nie jest gotowy, panel może wyświetlać ekran oczekiwania. Po około 90 sekundach może otworzyć pulpit bez filtrowania i nadal sprawdzać filtr w tle.

Panel może poprosić o decyzję. Możesz zignorować reguły, które na to pozwalają, i kontynuować, wyłączyć filtrowanie albo przejrzeć reguły. Aby je przejrzeć, wybierz **Otwórz ustawienia encji** lub otwórz `http://<panel>:8888/entities` na innym urządzeniu.

Zignorowane reguły możesz ponownie włączyć na stronie Encje. Po aktualizacji aplikacji panel może sam zignorować niektóre reguły.

<a id="reset-learned-data"></a>

### Resetowanie wyuczonych danych

Jeśli sugestie są mylące, wybierz **Zresetuj wyuczone dane** na stronie Encje. Spowoduje to usunięcie ręcznych przypięć i wykluczeń, zignorowanych decyzji dotyczących bezpieczeństwa oraz wszystkich wyuczonych danych o pulpicie. Aktywny filtr pozostanie bez zmian.

<a id="startup-and-recovery"></a>

## Uruchamianie i przywracanie działania

Pociągnij w dół od samej górnej krawędzi ekranu, aby przeładować pulpit. W aplikacji panelu 1.0 zrób to szybko dwa razy z rzędu, aby całkowicie przeładować pulpit.

| Co widzisz                                                                                                    | Co zrobić                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ponowne łączenie z Home Assistant…** lub informacja, że Home Assistant się zatrzymuje albo jest niedostępny | Poczekaj. Panel nadal ponawia próby połączenia.                                                                                                                                                                     |
| Instrukcje logowania                                                                                          | Home Assistant odrzucił próbę logowania. Postępuj zgodnie z instrukcjami.                                                                                                                                           |
| **Wymagana aktualizacja Home Assistant**                                                                      | Zaktualizuj Home Assistant do wersji 2026.4.2 lub nowszej, a następnie wybierz **Spróbuj ponownie**.                                                                                                                |
| **Komponent WebView na tym panelu jest zbyt stary**                                                           | [Zaktualizuj WebView](/pl/hardware/guides/update-the-webview/). Jeśli komunikat nie zniknie, uruchom panel ponownie. Samo wybranie **Spróbuj ponownie** nie wystarczy, aby panel zaczął korzystać z nowego WebView. |
| Ekran startowy administratora zamiast pulpitu                                                                 | Strona pulpitu wielokrotnie ulegała awarii. Zobacz [rozwiązywanie problemów](/pl/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                                               |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Wygląd pulpitu i blokada Androida

Te opcje znajdziesz w ustawieniach zaawansowanych na stronie Konfiguracja:

| Opcja konfiguracji                                                  | Co zmienia                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ukryj nawigację Home Assistant (natywnie)** (domyślnie wyłączona) | Prosi Home Assistant o ukrycie nawigacji. Tylko wbudowany renderer. Nie blokuje Androida.                                                                                                                                                                                                                                                                             |
| **Ukryj paski systemowe Androida** (domyślnie włączona)             | Ukrywa paski stanu i nawigacji Androida. Przesuń palcem od krawędzi, aby je pokazać. Tylko wbudowany renderer. Nie uniemożliwia opuszczenia aplikacji.                                                                                                                                                                                                                |
| **Zablokuj Androida na pulpicie** (domyślnie wyłączona)             | Ukrywa paski systemowe Androida i wraca do pulpitu w ciągu około trzech sekund po otwarciu innej aplikacji lub widoku ostatnich aplikacji. Wymaga [uprawnień root i debugowania przez sieć](/pl/hardware/guides/root-access/). Bez uprawnień root nie działa. Zniechęca do swobodnego korzystania z innych aplikacji, ale nie zabezpiecza przed zdeterminowaną osobą. |

Włącz **Ukryj nawigację Home Assistant (natywnie)** dopiero wtedy, gdy nikt nie potrzebuje tej nawigacji na panelu.

Zanim włączysz **Zablokuj Androida na pulpicie**, sprawdź dostępne sposoby wyjścia z blokady:

- stronę Konfiguracja;
- przełącznik **Blokada Androida na pulpicie** na stronie urządzenia panelu w Home Assistant (domyślnie ta encja jest wyłączona, więc najpierw ją włącz);
- `adb`;
- siedem szybkich dotknięć lewego górnego rogu, które wyłączają blokadę;
- 60 sekund bez blokady po ponownym uruchomieniu, zanim blokada znów zacznie działać.

Przy wersji 1.1 aplikacji panelu i integracji w sekcji **Wszystkie panele → Ustawienia → Wbudowany renderer** ustawisz wspólne wartości motywu pulpitu, powrotu po bezczynności, pasków systemowych Androida i nawigacji Home Assistant. Panel może zachować własną wartość każdego z tych ustawień.

<a id="gestures"></a>

## Gesty

W Panel Assistant 1.1 z aplikacją panelu 1.1 użyj karty **Gesty** w sekcji **Wszystkie panele → Ustawienia**. Określa ona działanie każdego gestu na wszystkich panelach. Aby zmienić ustawienia jednego panelu, wybierz **Ustaw dla tego panelu** na karcie **Gesty** na jego stronie Konfiguracja.

Domyślnie działa tylko pociągnięcie od górnej krawędzi. Możesz skonfigurować:

- pociągnięcie w dół od górnej krawędzi lub przesunięcie palcem do środka od lewej albo prawej krawędzi;
- przesunięcie dwoma palcami w dowolnym kierunku lub dwukrotne dotknięcie dwoma palcami;
- przytrzymanie palca w dowolnym rogu;
- machnięcie dłonią.

Gest może zmienić widok pulpitu, otworzyć lub przeładować pulpit, sterować ekranem lub jasnością albo uruchomić Assist. Może też włączyć lub wyłączyć światła w obszarze panelu, uruchomić skrypt lub automatyzację Home Assistant albo wysłać zdarzenie Gest.

Nie można zmienić działania przesunięcia w górę od dolnej krawędzi, siedmiu dotknięć lewego górnego rogu ani wybudzania dotykiem.

<a id="theming"></a>

## Motywy

Na stronie Konfiguracja w sekcji **Wbudowany renderer** ustaw **Motyw pulpitu**:

- **Zgodnie z Home Assistant** (domyślnie) pozwala Home Assistant wybrać tryb jasny lub ciemny.
- **Według otoczenia** dostosowuje tryb do oświetlenia w pomieszczeniu i wymaga włączonej automatycznej jasności. Tryb zmieni się dopiero po pełnej minucie nieprzerwanego światła lub ciemności.
- **Ciemny** i **Jasny** ustawiają stały wygląd.

Przy ustawieniu **Zgodnie z Home Assistant** początkowy tryb zależy od wersji Androida:

- **Android 13 i nowszy:** panel na bieżąco śledzi ustawienie systemowe.
- **Android 10–12:** panel stosuje ustawienie systemowe podczas ładowania pulpitu.
- **Android 9 i starszy:** panel stosuje ustawienie przełącznika **Tryb ciemny** na stronie Konfiguracja w sekcji **Wyświetlacz**.

Home Assistant nadal może zastąpić wybór panelu, na przykład gdy motyw ma tylko jeden tryb.

<a id="limits"></a>

## Ograniczenia

- Wymaga **Home Assistant 2026.4.2 lub nowszego**.
- Wymaga [aktualnego Android System WebView](/pl/hardware/guides/update-the-webview/) z obsługą odbiorników WebMessage i skryptów uruchamianych na początku ładowania dokumentu.
- Wyświetla jeden serwer Home Assistant na pulpit.
- Nie odbiera powiadomień push aplikacji Companion na Androidzie. Przy wersji 1.1 aplikacji panelu i integracji obsługuje [karty powiadomień na panelu](/pl/manage/notifications/).
- Nie obsługuje wyboru plików ani odtwarzania w trybie przesyłania multimediów. Wideo na pulpicie działa w trybie pełnoekranowym.
- HTTPS z prywatnym urzędem certyfikacji działa po zainstalowaniu certyfikatu tego urzędu na panelu.

[Sterowanie głosowe Assist](/pl/manage/voice-assistant/) działa z dowolną aplikacją pulpitu na panelu z mikrofonem.

<a id="using-a-separate-dashboard-app-instead"></a>

## Korzystanie z osobnej aplikacji pulpitu

Użyj osobnej aplikacji, jeśli potrzebujesz kilku serwerów Home Assistant lub powiadomień push aplikacji Companion.

1. Otwórz stronę Konfiguracja i pokaż ustawienia zaawansowane na karcie **Pulpit**.
2. W polu **Aplikacja pulpitu** wybierz inną zainstalowaną aplikację. Zmiana zadziała od razu. Nie wybieraj **Auto**, ponieważ ta opcja korzysta z wbudowanego renderera, gdy tylko jest gotowy.
