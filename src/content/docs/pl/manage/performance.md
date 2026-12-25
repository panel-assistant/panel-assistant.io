---
title: Wydajność
description: Przyspiesz działanie panelu ściennego, filtrując encje, a następnie sprawdź, co nadal działa wolno.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jeśli panel działa wolno, najpierw włącz **Filtrowanie encji**. Home Assistant będzie wtedy wysyłać do panelu tylko te encje, które podczas uczenia rozpoznał jako używane przez pulpit. Jeśli wolisz zacząć od pomiarów, przejdź do sekcji [Sprawdź, co nadal działa wolno](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtruj encje

Filtr działa tylko z [wbudowanym rendererem](/pl/manage/built-in-renderer/). Jeśli potrzebujesz powiadomień push aplikacji Companion na Androidzie, zachowaj dotychczasową aplikację pulpitu.

Automatyczne uczenie może pominąć encję potrzebną niestandardowej karcie lub dynamicznemu szablonowi. Jeśli karta przestanie się wtedy aktualizować lub będzie oznaczona jako niedostępna, [przypnij jej encję](#if-a-card-stops-updating). Jeśli masz kilka paneli, zacznij od takiego, bez którego możesz się obejść.

Na stronie urządzenia panelu w Home Assistant wybierz **Odwiedź** i poszukaj zakładki **Encje**. Jeśli jej nie ma, [filtrem zarządza Panel Assistant 1.1](#if-panel-assistant-manages-the-filter).

Jeśli zakładka jest dostępna, wykonaj poniższe kroki. Jeśli w trakcie zniknie, Panel Assistant 1.1 przejął zarządzanie filtrem, więc pomiń pozostałe kroki.

1. Jeśli panel używa innej aplikacji pulpitu, otwórz stronę **Konfiguracja** i wyświetl ustawienia zaawansowane na karcie **Pulpit**. W polu **Aplikacja pulpitu** wybierz **Wbudowany renderer (Panel Assistant)**.
2. Na stronie **Konfiguracja** na karcie **Wbudowany renderer** włącz **Filtrowanie encji** i pozostaw je włączone.
3. Otwórz zakładkę **Encje** i wybierz **Przeskanuj pulpit teraz**. Jeśli na przycisku widnieje **Skanowanie…**, poczekaj na zakończenie skanowania.
4. Otwórz każdą zakładkę pulpitu i skorzystaj z jej elementów sterujących, okien podręcznych i treści warunkowych.
5. Przejrzyj listy encji bieżących, sugerowanych oraz nieaktualnych lub zbyt często aktualizowanych. Każdej encji, której [potrzebuje niestandardowa karta lub szablon](/pl/manage/built-in-renderer/#templates-and-manual-pins), a której zabrakło na listach, nadaj status **Przypięta**.
6. Rozwiąż wszystkie problemy z filtrem encji wskazane nad listami. Zawęź zbyt szeroką lub dynamiczną regułę pulpitu albo dokonaj jawnego wyboru i zaakceptuj ostrzeżenie.
7. Jeśli na przycisku obok **Przeskanuj pulpit teraz** widnieje **Zastosuj zestaw reguł** lub **Włącz automatyczne aktualizacje**, wybierz go i potwierdź. Jeśli widnieje na nim **Subskrypcja aktualna**, filtr już działa.

<a id="if-a-card-stops-updating"></a>

### Jeśli karta przestanie się aktualizować

Pozostaw filtr włączony. Na zakładce **Encje** wyszukaj encję tej karty i nadaj jej status **Przypięta**. Jeśli nie ma zakładki **Encje**, [przypnij encję w Panel Assistant](#if-panel-assistant-manages-the-filter).

Aby ponownie otrzymywać wszystkie encje, wyłącz **Filtrowanie encji** na stronie **Konfiguracja**, jeśli ta opcja jest widoczna, i przeładuj pulpit. Jeśli filtrem zarządza Panel Assistant 1.1, zamiast tego przypnij brakującą encję.

Jeśli listy nie odpowiadają już zawartości pulpitu, [zresetuj wyuczone dane](/pl/manage/built-in-renderer/#reset-learned-data). Spowoduje to również usunięcie przypięć.

<a id="if-panel-assistant-manages-the-filter"></a>

### Jeśli filtrem zarządza Panel Assistant

Wymaga to Panel Assistant 1.1 i aplikacji panelu w wersji 1.1. Panel Assistant przejmuje zarządzanie dopiero po włączeniu opcji **Filtrowanie encji**. Z aplikacji panelu znikają wtedy zakładka **Encje** i ustawienie **Filtrowanie encji**.

1. Jeśli na stronie **Konfiguracja** panelu nadal widać wyłączoną opcję **Filtrowanie encji**, włącz ją.
2. Na pasku bocznym Home Assistant otwórz **Panel Assistant**, następnie **Wszystkie panele → Filtr encji** i wybierz pulpit.
3. Jeśli karta przestanie się aktualizować, przypnij tam jej encję. Zmiana trafi do wszystkich paneli korzystających z tego pulpitu, co może potrwać kilka minut.

<a id="2-lighten-the-dashboard"></a>

## 2. Odciąż pulpit

- Podziel rozbudowany pulpit na widoki poświęcone konkretnym zadaniom i usuń karty, których panel nigdy nie potrzebuje.
- Wybieraj karty wbudowane zamiast niestandardowych, które stale wyświetlają animacje lub wykonują dużo kodu JavaScript.
- Testuj osobno karty kamer i wykresów. Mogą działać wolno nawet wtedy, gdy filtr działa poprawnie.
- Uprość każdy widok, który działa znacznie wolniej niż pozostałe. Przycisk **Przeładuj pulpit** na stronie urządzenia panelu pozwala tymczasowo przywrócić jego działanie.

<a id="3-slow-down-noisy-entities"></a>

## 3. Ogranicz zbyt częste aktualizacje encji

Filtr nie ogranicza częstotliwości aktualizacji encji wyświetlanych na pulpicie. Mierniki mocy, czujniki odległości Bluetooth i szybko zmieniające się szablony mogą aktualizować się bardzo często.

Zmniejsz częstotliwość aktualizacji tam, gdzie pozwala na to integracja. Użyj filtrów throttle i delta w ESPHome, interwałów raportowania Zigbee, ustawienia `scan_interval` lub rzadszych aktualizacji szablonów. Przed kolejnymi zmianami sprawdź, czy automatyzacje i widoki historii nadal działają.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Dopasuj pulpit do sprzętu

Panele PX30 i RK3566 dobrze radzą sobie z pulpitem ograniczonym do najważniejszych funkcji, ale zwykle mają tylko 2 GB RAM. Unikaj dużych strumieni z kamer, złożonych animacji i bardzo dużych wykresów historii. Na [stronach sprzętu](/pl/hardware/) znajdziesz porównanie obsługiwanych paneli.

<a id="find-what-is-still-slow"></a>

## Sprawdź, co nadal działa wolno

Wybierz **Odwiedź**, a następnie otwórz zakładkę **Pulpit** w aplikacji panelu. Przed każdą zmianą i po niej korzystaj z tego samego widoku pulpitu przez mniej więcej tyle samo czasu. Następnie porównaj wyniki.

Gdy Panel Assistant 1.1 zarządza panelem, zawsze używaj przycisku **Odwiedź**. Pod własnym adresem panelu pierwsze trzy pozycje poniżej nie pokazują danych na żywo, chyba że włączono **REST API**.

- **Responsywność pulpitu**: czas ładowania, nieoczekiwane przeładowania i opóźnienie reakcji na dotyk, jeśli dostępne są pomiary WebView.
- **Strumień stanów Home Assistant**: liczba aktualizacji na sekundę i liczba encji. Może też pokazywać do trzech encji generujących największy ruch.
- **Wydajność** i **Najbardziej obciążające procesy**: użycie CPU i RAM, temperatura oraz najbardziej obciążające procesy, zależnie od dostępności danych.
- **Strumień z kamery**, na panelu udostępniającym kamerę: liczba odbiorców, przepływność i liczba klatek na sekundę.

Przy osobnej aplikacji pulpitu aplikacja panelu nie może zmierzyć opóźnienia reakcji na dotyk. Użycie CPU przez renderer i dane o renderowaniu w systemie Android pokazuje tylko wtedy, gdy dostępny jest root lub pomocnik.

Przy wbudowanym rendererze, jeśli jedna przyczyna wyraźnie się wyróżnia, pole **Prawdopodobna przyczyna** na karcie **Responsywność pulpitu** podaje tę przyczynę i poziom pewności.

| Objaw                                                                                                                              | Prawdopodobna przyczyna                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Opóźniona reakcja na dotyk lub zacinanie się przewijania przy dużej liczbie aktualizacji na sekundę                                | Duży strumień encji, czasem także obciążające karty            |
| Opóźniona reakcja na dotyk lub zacinanie się przewijania przy niewielu aktualizacjach                                              | Obciążające karty                                              |
| Jeden widok działa znacznie gorzej niż pozostałe                                                                                   | Obciążające karty, kamery lub wykresy historii                 |
| Widok staje się pusty lub renderer wielokrotnie się przeładowuje                                                                   | Niedobór pamięci WebView lub awaria renderera                  |
| Encje przestają się aktualizować, a potem wiele aktualizacji dociera naraz                                                         | Zerwane połączenie lub renderer, który nie nadąża              |
| NSPanel Pro z fabrycznym oprogramowaniem zwalnia około dziesięciu godzin po uruchomieniu, a `guard_process.sh` zajmuje jeden rdzeń | [Błąd nadzorcy Zigbee](#nspanel-pro-check-the-zigbee-watchdog) |

Jeśli wyniki przestaną się zmieniać z powodu przeciążenia pulpitu, [wykonaj pomiary z komputera](/pl/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Jeśli przyczyna nadal jest niejasna, skopiuj **Raport diagnostyczny** (`/diag`) z karty **Możliwości** do zgłoszenia błędu.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: sprawdź nadzorcę Zigbee

Starsze wersje fabrycznego oprogramowania Sonoff NSPanel Pro mogą zawierać błąd w skrypcie producenta `guard_process.sh`. Na panelu, który poza tym jest bezczynny, zwróć uwagę na następujące objawy:

- `guard_process.sh` stale wykorzystuje blisko 100% jednego rdzenia CPU. Zużycie pamięci przez ten proces znacznie przekracza prawidłowy poziom około 9 MB.
- Brakuje `zgateway` lub nie wraca on do działania, przez co Zigbee jest niedostępne.
- Ponowne uruchomienie pomaga, ale obciążenie wraca po około dziesięciu godzinach.

Wadliwy skrypt co pięć sekund wykonuje `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}`.

[Analiza przeprowadzona przez społeczność](https://github.com/panel-assistant/android/issues/34) potwierdziła błąd na NSPanel Pro 120 z fabrycznym oprogramowaniem w wersji 3.8.0.

Błąd może też występować w innych wersjach oprogramowania od 1.x do 3.x, ale tego nie zweryfikowano. Społeczność nie znalazła go podczas sprawdzania wersji 4.0.12 i 4.6.0.

[Czujnik stanu Zigbee](/pl/hardware/panels/sonoff/#zigbee-gateway) panelu ostrzega o obecności dokładnie tego wiersza.

:::caution
W podlinkowanym zgłoszeniu autor opisał obejście, które wykorzystuje uprawnienia root i ADB do zmiany skryptu producenta. Zespół projektu nie zweryfikował go niezależnie. Nie stosuj tego obejścia, chyba że dokładnie ten wiersz występuje w skrypcie jeden raz.
:::

Jeśli zdecydujesz się naprawić skrypt:

1. Najpierw sprawdź, czy kopia zapasowa nie jest pusta. Jeśli wynik wyszukiwania nie zgadza się z oczekiwaniami, przerwij przed wprowadzeniem jakichkolwiek zmian.
2. Zachowaj właściciela i grupę pliku, jego uprawnienia oraz metadane SELinux.
3. Wycofaj zmiany, jeśli ponowne uruchomienie lub weryfikacja się nie powiedzie.
4. Przywróć tryb tylko do odczytu dla `/vendor`.
5. Sprawdź `zgateway` i jego dostępność w Home Assistant.

Aktualizacja oprogramowania, która nadpisuje `/vendor`, usuwa poprawkę. Błąd wróci tylko wtedy, gdy nowe oprogramowanie nadal zawiera ten wiersz.

<a id="remote-webview-debugging"></a>

## Zdalne debugowanie WebView

Używaj karty **Zdalne debugowanie WebView** tylko do badania źródła strony. Przekaźnik sieciowy wymaga uprawnień root. W obu wariantach pulpitu po zakończeniu pracy naciśnij **Zatrzymaj** na tej karcie.

Jeśli używasz osobnej aplikacji pulpitu, najpierw włącz zdalne debugowanie WebView w ustawieniach tej aplikacji, a następnie ponownie uruchom pulpit.

Przy wbudowanym rendererze przekaźnik wymaga włączenia opcji **ADB przez sieć**. Gdy ta opcja jest włączona, istnieje ryzyko, że każdy w Twojej sieci będzie mógł sterować panelem.

1. Na stronie **Konfiguracja** panelu włącz **ADB przez sieć** w ustawieniach zaawansowanych w sekcji **System**.
2. Uruchom panel ponownie.
3. Po zakończeniu pracy ponownie wyłącz **ADB przez sieć**.
