---
title: Asystent głosowy
description: Włącz asystenta głosowego panelu dla funkcji Assist w Home Assistant, wybierz hasła wybudzania i potoki oraz rozwiąż typowe problemy.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Panel z mikrofonem może przyjmować polecenia głosowe dla funkcji [Assist](https://www.home-assistant.io/voice_control/) w Home Assistant i odczytywać odpowiedzi.

<a id="turn-it-on"></a>

## Włączanie

Potrzebujesz potoku Assist z funkcjami zamiany mowy na tekst i tekstu na mowę. Home Assistant nazywa potok asystentem, a ten utworzony automatycznie może nie mieć żadnej z tych funkcji. Aby je dodać, postępuj zgodnie z [dokumentacją Assist w Home Assistant](https://www.home-assistant.io/voice_control/).

1. Na stronie urządzenia panelu w Home Assistant wybierz **Odwiedź**, a następnie **Konfiguracja**.
2. Na karcie **Głos** włącz opcję **Asystent głosowy**. Po nowej instalacji ta opcja może już być włączona.
3. Wybierz hasła wybudzania:
   - **Jeśli na karcie Głos widzisz opcję Zmień we wszystkich panelach**, otwórz **Wszystkie panele → Ustawienia** na pasku bocznym Panel Assistant. Zaznacz hasła wybudzania na karcie **Asystent głosowy**.
   - **W przeciwnym razie** zaznacz je w sekcji **Hasła wybudzania** na karcie **Głos** panelu.
4. Aby przypisać hasłu wybudzania osobny potok, na przykład dla innego języka, rozwiń ustawienia zaawansowane tej karty. Na karcie **Głos** panelu użyj opcji **Potoki haseł wybudzania**.

Jeśli nie ma przełącznika **Asystent głosowy**, panel nie zgłasza mikrofonu. Informacje o mikrofonie i głośniku panelu możesz znaleźć na jego [stronie sprzętu](/pl/hardware/).

Wyłącz opcję **Asystent głosowy**, aby panel przestał nasłuchiwać hasła wybudzania. Inna funkcja, na przykład przesyłanie dźwięku z pomieszczenia przez kamerę, może nadal używać mikrofonu.

Aby całkowicie zatrzymać nasłuchiwanie, użyj opcji [**Wyciszenie mikrofonu**](#settings) (Panel Assistant 1.1 z aplikacją panelu 1.1). W aplikacji panelu 1.0 na stronie **Konfiguracja** wyłącz opcję **Asystent głosowy** oraz opcję **Kamera**, jeśli jest widoczna.

<a id="wake-words-and-pipelines"></a>

## Hasła wybudzania i potoki

Panel zawiera cztery hasła wybudzania: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** i **Alexa**. Możesz używać kilku naraz lub dodawać i [dostrajać](/pl/manage/custom-wake-words/#testing-and-tuning) [własne hasła wybudzania](/pl/manage/custom-wake-words/). Hasło wybudzania korzysta z preferowanego potoku Home Assistant, chyba że wybierzesz inny.

- **Panel Assistant 1.1 z aplikacją panelu 1.1:** panele z mikrofonem mają wspólną listę haseł wybudzania i potoków. Początkowo lista zawiera hasła używane już przez te panele, więc panel może zacząć nasłuchiwać nowego hasła. Po utworzeniu listy nie można już zmieniać haseł wybudzania w ustawieniach encji Assist.
- **Aplikacja panelu 1.0:** każdy panel ma własne hasła wybudzania i potoki na swojej stronie Konfiguracja.
- **Panel Assistant 1.0:** w sekcji **Ustawienia > Asystenci głosowi** możesz też zmieniać hasła wybudzania, ale nie ich potoki.

Panel sam wykrywa hasła wybudzania. Gdy asystent głosowy czeka na hasło, panel nie wysyła dźwięku do Home Assistant.

Po wybudzeniu panel wysyła dźwięk do końca polecenia. Jeśli opcja [**Zachowuj nagrania sprzed wybudzenia**](#wake-clips) jest włączona, panel wysyła też 3 sekundy dźwięku sprzed wybudzenia.

Od wersji 1.1.0-rc2 włączenie opcji **Głos nowej generacji** w Home Assistant Labs również powoduje, że panel wysyła te 3 sekundy nagrania. Wypowiedz wtedy słowo wybudzające i polecenie jednym tchem, ponieważ panel nie odtwarza dźwięku wybudzenia.

Dodatkowe pytania, rozmowy rozpoczynane przez automatyzację i przycisk Assist na pulpicie nie wymagają hasła wybudzania. Z mikrofonu mogą też korzystać funkcje nagrywania na pulpicie i przesyłania dźwięku z pomieszczenia przez kamerę.

<a id="during-a-conversation"></a>

## Podczas rozmowy

Gdy panel usłyszy hasło wybudzania, emituje krótki sygnał i wyświetla rozchodzącą się falę. Krawędzie ekranu pulsują w kolorze przypisanym do potoku. Jeśli agent zada dodatkowe pytanie, panel ponownie zacznie nasłuchiwać bez potrzeby powtarzania hasła. Stała pomarańczowa poświata wokół ekranu oznacza, że trwa odtwarzanie komunikatu głosowego lub słychać dzwonek połączenia przychodzącego.

W Panel Assistant 1.1 odtwarzacze multimediów grające w obszarze panelu są ściszane lub wyciszane, a po rozmowie wracają do poprzedniego stanu. Aby temu zapobiec, otwórz krok **Głos** w opcjach panelu w Home Assistant. Wyłącz opcję **Ścisz inne odtwarzacze w tym obszarze, gdy panel nasłuchuje**.

Jeśli dwa urządzenia zgłoszą to samo słowo wybudzające w odstępie do dwóch sekund, odpowie tylko jedno z nich, nawet jeśli znajdują się w różnych obszarach. Spośród paneli w jednym obszarze z aplikacją panelu w wersji 1.1.0-rc2 odpowie ten, który najlepiej usłyszał słowo wybudzające.

Aby wybrać, które urządzenie odpowie, przypisz im różne słowa wybudzające. Jeśli korzystają ze wspólnej listy **Wszystkie panele**, wyłącz opcję **Asystent głosowy** na urządzeniu, które nie powinno odpowiadać.

<a id="announcements-and-starting-a-conversation"></a>

## Komunikaty i rozpoczynanie rozmowy

Te akcje wymagają włączonej opcji **Asystent głosowy**:

- **`assist_satellite.announce`** odczytuje wiadomość, opcjonalnie poprzedzoną krótkim sygnałem.
- **`assist_satellite.start_conversation`** odczytuje komunikat rozpoczynający rozmowę, a następnie nasłuchuje odpowiedzi. Agent rozmowy musi obsługiwać tę funkcję. Wbudowany agent Home Assistant jej nie obsługuje.

Jeśli panel nie ma mikrofonu lub asystenta głosowego, użyj [zamiany tekstu na mowę](/pl/manage/text-to-speech/#use-a-text-to-speech-voice).

Od wersji 1.1.0-rc2 karta **Panel Assistant Komunikat głosowy** umożliwia nadawanie komunikatów na panele lub nawiązywanie z nimi połączeń głosowych. Na telefonie lub komputerze musisz w tym celu otworzyć Home Assistant przez HTTPS, również w domu. Pulpit na samym panelu nie wymaga HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## Przycisk Assist na pulpicie

Od wersji 1.1 aplikacji panelu wbudowany przycisk Assist w Home Assistant może uruchomić asystenta głosowego panelu przez HTTP lub HTTPS. Opcja **Asystent głosowy** musi być włączona, a mikrofon dostępny. W przeciwnym razie Home Assistant otwiera własne okno dialogowe Assist. Jeśli mikrofon jest wyciszony, panel informuje, że nie może nasłuchiwać.

Od wersji 1.1 aplikacji panelu strona pulpitu może nagrywać dźwięk, jeśli Home Assistant jest wczytany przez HTTPS. Na czas nagrywania panel wstrzymuje nasłuchiwanie hasła wybudzania. Aby wyłączyć nagrywanie na pulpicie, wyłącz **Mikrofon pulpitu** w sekcji Konfiguracja → Pulpit.

<a id="settings"></a>

## Ustawienia

Rozwiń ustawienia zaawansowane karty **Głos**, aby zobaczyć te opcje:

- **Czułość wybudzania:** niska, normalna lub wysoka. Przy wysokiej czułości panel wybudza się łatwiej, ale też częściej przez pomyłkę.
- **Wzmocnienie mikrofonu (dB):** zwiększ je, jeśli panel się wybudza, ale błędnie rozpoznaje polecenia z drugiego końca pokoju.
- **Źródło dźwięku:** pozostaw **Rozpoznawanie głosu**, chyba że otrzymasz inne zalecenie.

Panel Assistant 1.1 i aplikacja panelu 1.1 dodają do karty Głos następujące ustawienia:

- **Wyciszenie mikrofonu:** wyłącza nasłuchiwanie na panelu we wszystkich funkcjach: wykrywaniu hasła wybudzania, Assist, przesyłaniu dźwięku z pomieszczenia przez kamerę i nagrywaniu na stronach pulpitu. Ta opcja jest też dostępna jako przełącznik na urządzeniu panelu w Home Assistant.
- **Czujnik hałasu w pomieszczeniu** (domyślnie wyłączony): udostępnia czujnik „Poziom hałasu w pomieszczeniu”, który podaje w decybelach, o ile poziom hałasu przekracza poziom odniesienia panelu w ciszy. Dźwięk nie jest nagrywany ani przesyłany. Czujnik używa mikrofonu nawet wtedy, gdy asystent głosowy jest wyłączony.
- **Adaptacyjna głośność mowy** (domyślnie wyłączona): w cichym pomieszczeniu panel ciszej odtwarza odpowiedzi i komunikaty. Wymaga włączonego czujnika hałasu w pomieszczeniu. **Adaptacyjna głośność w ciszy (%)** ustala poziom głośności w ciszy, domyślnie 70% głośności panelu.

<a id="wake-clips"></a>

## Nagrania sprzed wybudzenia

Opcja **Zachowuj nagrania sprzed wybudzenia** pozwala usłyszeć, co wybudziło panel. Przesyła do Home Assistant 3 sekundy dźwięku sprzed każdego wybudzenia, po którym rozpoczyna się rozmowa.

Wymagane są Panel Assistant 1.1 i aplikacja panelu 1.1. Opcja jest widoczna tylko wtedy, gdy panel jest połączony z Panel Assistant.

1. Na samym panelu lub na jego stronie Konfiguracja w Panel Assistant rozwiń ustawienia zaawansowane karty **Głos**.
2. Wybierz czas zbierania nagrań: 1 godzinę, 1 dzień lub 7 dni. Po tym czasie zbieranie nagrań zakończy się automatycznie.
3. Na stronie Konfiguracja w Panel Assistant możesz odtwarzać, pobierać lub usuwać nagrania.

Home Assistant usuwa każde nagranie po około 30 dniach od jego otrzymania. Kopie zapasowe Home Assistant nie obejmują nagrań.

<a id="troubleshooting"></a>

## Rozwiązywanie problemów

**Panel nigdy się nie wybudza.** Sprawdź, czy opcja **Asystent głosowy** jest włączona, a używane hasło wybudzania zaznaczone. Następnie ustaw [**Czułość wybudzania**](#settings) na wysoką.

**Panel się wybudza, ale nie rozumie polecenia lub wyświetla komunikat „Nie udało się zrozumieć”.** Sprawdź, czy potok przypisany do hasła wybudzania ma zarówno funkcję zamiany mowy na tekst, jak i tekstu na mowę. Następnie nieco zwiększ [**Wzmocnienie mikrofonu (dB)**](#settings).

**Encja Assist jest niedostępna lub wyłączona.** Sprawdź, czy panel jest połączony z Home Assistant i czy opcja **Asystent głosowy** jest włączona. Panel Assistant wyłącza encję, gdy połączony, zgodny panel zgłasza, że funkcja głosowa jest wyłączona.
