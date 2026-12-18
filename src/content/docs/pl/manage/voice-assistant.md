---
title: Asystent głosowy
description: Mikrofon panelu jako asystent głosowy dla Assist w Home Assistant. Hasła wybudzania, potoki, komunikaty i rozwiązywanie problemów.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Panel z mikrofonem może działać jako asystent głosowy dla funkcji [Assist](https://www.home-assistant.io/voice_control/) w Home Assistant. Nasłuchuje hasła wybudzania, przesyła polecenie do Home Assistant i odczytuje odpowiedź przez głośnik panelu. Nie trzeba dodawać osobnego urządzenia. Asystent głosowy jest dostępny jako encja `assist_satellite.<panel>` na istniejącym urządzeniu panelu w Home Assistant, a dźwięk płynie przez to samo połączenie, którego panel już używa.

:::note
Karta Głos jest dostępna, gdy profil urządzenia deklaruje mikrofon lub Android zgłasza wbudowany mikrofon na panelu, którego profil tego nie określa. Niezweryfikowany mikrofon musi przejść kontrolę przechwytywania dźwięku panelu przed rozpoczęciem nasłuchiwania. Profil jawnie deklarujący brak mikrofonu nie udostępnia Głosu.
:::

## Włączanie

Przy nowej instalacji głos jest domyślnie włączony, gdy profil urządzenia panelu deklaruje mikrofon. Istniejące zapisane ustawienia są zachowywane. Na pozostałych panelach z kartą Głos włącz **Asystent głosowy**, aby go używać. Wyłącz go, jeśli nie chcesz, aby panel nasłuchiwał hasła wybudzania.

1. Użyj **Odwiedź** na stronie urządzenia panelu w Home Assistant, a następnie otwórz **Konfiguracja** (na przykład `http://<panel>:8888/` przy domyślnym porcie).
2. Na karcie **Głos** włącz **Asystent głosowy**.
3. W **Słowa budzące** zaznacz każde hasło, którego panel ma nasłuchiwać.
4. W **Potoki słów budzących** wybierz potok Assist dla każdego zaznaczonego hasła.

Gdy asystent głosowy jest wyłączony, zwalnia swoje rezerwacje mikrofonu. Gdy połączony, zgodny panel zgłosi, że funkcja głosowa jest wyłączona, integracja Panel Assistant wyłącza jego encję Assist w Home Assistant. Inna włączona funkcja, na przykład dźwięk pomieszczenia kamery, może nadal używać mikrofonu.

## Hasła wybudzania i potoki

Panel zawiera cztery hasła wybudzania: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** i **Alexa**. Kilka może być aktywnych naraz, a każde może wskazywać inny potok Assist, więc jedno hasło może odpowiadać w innym języku lub przekazywać rozmowę innemu agentowi niż drugie. Pozostawienie domyślnego ustawienia hasła używa potoku aktualnie uznawanego przez Home Assistant za preferowany. Jeśli przypisany potok zostanie później usunięty, hasło również wraca do preferowanego potoku.

Aktywne hasła wybudzania możesz zmieniać także w samym Home Assistant: ustawienia encji Assist w **Ustawienia > Asystenci głosowi** lub na stronie urządzenia panelu pokazują tę samą listę i zapisują zmiany na panelu. Potok dla każdego hasła ustawia się na stronie Konfiguracja panelu.

Samo wykrywanie hasła działa na panelu, nie w chmurze ani na serwerze Home Assistant. Panel rozpoczyna wysyłanie dźwięku do Home Assistant dopiero po usłyszeniu hasła i tylko tak długo, jak rozpoznawanie mowy nadal odbiera polecenie; kończy wysyłanie, gdy Home Assistant zgłosi zakończenie polecenia. Wyjątkiem jest opcja **Zachowuj nagrania sprzed wybudzenia**. Gdy jest włączona, panel wysyła również 3 sekundy dźwięku sprzed każdego wybudzenia, po którym rozpoczyna się rozmowa. Dzięki temu możesz usłyszeć, co wybudziło panel (zobacz [Nagrania sprzed wybudzenia](#nagrania-sprzed-wybudzenia)).

Chcesz hasło spoza tej listy? Zobacz [własne hasła wybudzania](/pl/manage/custom-wake-words/).

## Co pokazuje panel

Krótki sygnał i rozchodząca się fala oznaczają moment usłyszenia hasła przez panel. Podczas słuchania, myślenia lub odpowiadania krawędzie ekranu przyjmują delikatne, powoli pulsujące zabarwienie. Kolor określa odpowiadający potok: Panel Assistant przypisuje każdemu potokowi kolor przy pierwszym użyciu przez dowolny panel i zachowuje tę parę, więc ten sam potok wygląda tak samo na każdym panelu w domu. Nie ma tu nic do konfigurowania.

Jeśli agent rozmowy potoku zada dodatkowe pytanie, panel sam ponownie rozpoczyna słuchanie, bez potrzeby powtarzania hasła.

W Panel Assistant 1.1, gdy Home Assistant przesyła odpowiedź głosową strumieniowo, panel może zacząć ją odtwarzać już po odebraniu pierwszego fragmentu dźwięku. Jeśli agent zada dodatkowe pytanie, panel wznowi nasłuchiwanie po zakończeniu odpowiedzi.

## Komunikaty i rozpoczynanie rozmowy

Gdy asystent głosowy jest włączony, `assist_satellite.announce` odczytuje na panelu wiadomość z dowolnej automatyzacji lub skryptu, opcjonalnie poprzedzoną krótkim sygnałem. `assist_satellite.start_conversation` odczytuje komunikat rozpoczynający rozmowę i nasłuchuje odpowiedzi; Home Assistant pozwala na to tylko z agentem rozmowy obsługującym samodzielne rozpoczynanie rozmowy, czego wbudowany agent Home Assistant nie obsługuje. Obie usługi wymagają włączonego asystenta głosowego. Na panelu bez mikrofonu lub z wyłączonym asystentem użyj odtwarzacza multimediów panelu z dowolnym głosem syntezy mowy. Zobacz [Zamiana tekstu na mowę](/pl/manage/text-to-speech/#użyj-głosu-syntezy-mowy).

## Inne odtwarzacze w pomieszczeniu

W Panel Assistant 1.1 w opcjach panelu w Home Assistant, w kroku **Głos**, jest domyślnie włączone ustawienie **Ścisz inne odtwarzacze w tym obszarze, gdy panel nasłuchuje**. Na czas rozmowy grające w obszarze panelu odtwarzacze multimediów dowolnej integracji są ściszane lub wyciszane, a po rozmowie wracają do poprzedniego stanu. Odtwarzacze ścisza tylko panel, który wygrał wykrywanie hasła wybudzania.

## Kilku asystentów w jednym pomieszczeniu

Jeśli dwa urządzenia zgłoszą to samo hasło wybudzania do Assist w tej samej instancji Home Assistant w odstępie do dwóch sekund, Assist zignoruje drugie zgłoszenie. Dotyczy to również urządzeń w różnych obszarach. Ustaw różne hasła wybudzania, aby głosowo wybrać urządzenie, które ma odpowiedzieć.

<a id="the-dashboards-own-assist-button"></a>

## Przycisk Assist na pulpicie

Od wersji 1.1 aplikacji panelu dotknięcie przycisku Assist w Home Assistant może uruchomić asystenta głosowego panelu zarówno przez HTTP, jak i HTTPS, jeśli opcja **Asystent głosowy** jest włączona i można użyć mikrofonu. Jeśli panel nie oferuje natywnej obsługi Assist, Home Assistant otwiera własne okno dialogowe Assist.

Nagrywanie w przeglądarce wymaga wczytania Home Assistant przez HTTPS. Z mikrofonu mogą korzystać tylko strony o tym samym pochodzeniu co Home Assistant. Witryny o innym pochodzeniu nie mogą nagrywać, nawet jeśli są osadzone na pulpicie. Na czas nagrywania panel wstrzymuje nasłuchiwanie hasła wybudzania i wznawia je po zakończeniu nagrywania.

Aby wyłączyć nagrywanie w przeglądarce, wyłącz **Mikrofon pulpitu** w sekcji Konfiguracja → Pulpit. To ustawienie dotyczy wyłącznie nagrywania w przeglądarce.

## Ustawienia

Karta Głos ma kilka opcji regulacji poza listą haseł:

- **Czułość budzenia:** niska, normalna lub wysoka. Wysoka obniża próg modelu hasła, więc panel wybudza się łatwiej, ale też częściej po fałszywym dopasowaniu; niska wymaga wyraźniejszego dopasowania przed wybudzeniem.
- **Wzmocnienie mikrofonu (dB):** wzmacnia tylko dźwięk wysyłany do Home Assistant do transkrypcji, nigdy dźwięk analizowany przez detektor hasła. Zwiększ je, jeśli hasło niezawodnie wyzwala panel, ale polecenia z drugiego końca pokoju są pomijane lub błędnie rozpoznawane.
- **Źródło dźwięku:** źródło dźwięku Androida używane do przechwytywania mikrofonu. Pozostaw domyślne (`voice_recognition`), chyba że otrzymasz inne zalecenie.

Panel Assistant 1.1 i aplikacja panelu 1.1 dodają do karty **Głos** następujące ustawienia:

- **Wyciszenie mikrofonu** zatrzymuje wszelkie nasłuchiwanie na panelu, w tym wykrywanie hasła wybudzania, Assist, dźwięk otoczenia z kamery i nasłuch na stronach pulpitu. Połączenie na pulpicie, np. w karcie domofonu, pozostaje aktywne, ale przesyła tylko ciszę. Android może więc nadal pokazywać, że mikrofon jest używany. Na urządzeniu panelu w Home Assistant jest też przełącznik, który pozwala wyciszyć panel z automatyzacji. Własne wyciszanie mikrofonu w Androidzie jest osobną funkcją, jeśli panel ją obsługuje.
- **Czujnik hałasu w pomieszczeniu** (domyślnie wyłączony) przekazuje do Home Assistant odczyty czujnika Poziom hałasu w pomieszczeniu w decybelach ponad własny poziom odniesienia panelu dla ciszy. Z panelu wysyłana jest wyłącznie wartość liczbowa. Dźwięk nie jest nagrywany ani przesyłany. Gdy asystent głosowy jest wyłączony, włączenie tej opcji uruchamia mikrofon wyłącznie do pomiaru.
- **Adaptacyjna głośność mowy** (domyślnie wyłączona) korzysta z odczytu hałasu, aby ciszej odtwarzać odpowiedzi i komunikaty w cichym pomieszczeniu, a w głośnym zwiększać ich głośność do poziomu panelu. Wymaga włączonego czujnika hałasu. Muzyka i inne multimedia zachowują głośność panelu. **Adaptacyjna głośność w cichym pomieszczeniu (%)** ustala poziom dla ciszy, domyślnie 40% głośności panelu.

## Nagrania sprzed wybudzenia

Opcja **Zachowuj nagrania sprzed wybudzenia** zapisuje 3 sekundy dźwięku sprzed każdego wybudzenia, po którym rozpoczyna się rozmowa, i przesyła je do Home Assistant. Dzięki temu możesz odsłuchać, co wybudziło panel, np. gdy stało się to przez pomyłkę lub podczas [trenowania hasła wybudzania](/pl/manage/custom-wake-words/#testowanie-i-dostrajanie). Wymagane są Panel Assistant 1.1 i aplikacja panelu 1.1. Opcja jest dostępna wyłącznie wtedy, gdy panel jest połączony z Panel Assistant.

Na karcie **Głos** ustaw termin zakończenia zbierania nagrań. Do wyboru są 1 godzina, 1 dzień lub 7 dni. Zbieranie zakończy się automatycznie po upływie wybranego czasu. Home Assistant usuwa każde nagranie 30 dni po jego zarejestrowaniu. Kopie zapasowe Home Assistant nie obejmują nagrań. Na stronie Konfiguracja panelu w Panel Assistant możesz odtwarzać lub usuwać pojedyncze nagrania oraz pobrać lub usunąć wszystkie naraz. Przy każdym nagraniu widać hasło wybudzania, wynik dopasowania oraz informację o tym, czy potem padło polecenie. Zbieranie nagrań może włączyć tylko właściciel panelu. Nie mogą tego zrobić Panel Assistant, profile ani zaimportowane ustawienia.

## Rozwiązywanie problemów

**Panel nigdy się nie wybudza.** Potwierdź, że **Asystent głosowy** jest włączony, a wypowiadane hasło zaznaczone w **Słowa budzące**. Spróbuj **Czułość budzenia: wysoka** i mów z miejsca, z którego normalnie używasz panelu, nie tuż przy mikrofonie.

**Wybudza się, ale nie rozumie polecenia.** Nieco zwiększ **Wzmocnienie mikrofonu (dB)** i spróbuj ponownie; wpływa to tylko na dźwięk wysyłany do transkrypcji, więc samo w sobie nie ułatwi wybudzania. Jeśli trenujesz własne hasło, dziennik panelu zapisuje też prawie udane wykrycia wraz z osiągniętym wynikiem, co najprościej pokazuje, czy pominięte hasło było blisko progu, czy daleko od niego. Zobacz [własne hasła wybudzania](/pl/manage/custom-wake-words/#testowanie-i-dostrajanie).

**Encja Assist jest niedostępna lub wyłączona.** Sprawdź, czy panel jest połączony z Home Assistant i czy opcja **Asystent głosowy** jest włączona. Jeśli zarówno aplikacja panelu, jak i integracja mają wersję 1.0.0 lub nowszą, ponowne włączenie encji Assist w Home Assistant może włączyć funkcję głosową na połączonym, zgodnym panelu. Działa to wtedy, gdy integracja wyłączyła encję, ponieważ funkcja głosowa była wyłączona. Możesz też włączyć opcję **Asystent głosowy** na stronie **Konfiguracja** panelu, jeśli jest tam dostępna.
