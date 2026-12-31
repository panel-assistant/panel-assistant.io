---
title: 'Naprawy'
description: 'Jak rozwiązać każdy problem zgłoszony przez Panel Assistant w sekcji Naprawy w Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

W Home Assistant otwórz **Ustawienia → System → Naprawy** i wybierz komunikat Panel Assistant. Opcja **Dowiedz się więcej** otwiera odpowiednią sekcję poniżej. Jeśli takiej sekcji nie ma, postępuj zgodnie z instrukcjami w zgłoszeniu naprawy.

Jeśli żadne zgłoszenie naprawy nie wyjaśnia problemu, zobacz [Rozwiązywanie problemów](/pl/manage/troubleshooting/).

<a id="usuń-panel-assistant-z-panelu-panel"></a>

<a id="remove-panel-assistant-from-panel"></a>

## Usuń Panel Assistant z &lt;panel&gt;

Do czasu potwierdzenia nic się na panelu nie zmieni.

- **Aby zachować aplikację:** wybierz **Zachowaj Panel Assistant**.
- **Aby usunąć aplikację:** wybierz **Usuń Panel Assistant**, przeczytaj, [jakie są skutki usunięcia i jak ponownie zainstalować aplikację](/pl/manage/removal-risks/), a następnie wybierz **Zatwierdź**.

Po pomyślnym usunięciu aplikacji panel zostanie też usunięty z Home Assistant. Jeśli w zgłoszeniu naprawy pojawi się prośba o przyznanie dostępu Home Assistant, zezwól na dostęp na panelu, a następnie ponownie potwierdź usunięcie.

<a id="panel-app-too-old"></a>

## Zbyt stara wersja aplikacji na panelu

W Home Assistant otwórz **Ustawienia → System → Aktualizacje**, zainstaluj aktualizację aplikacji dla tego panelu i poczekaj, aż panel ponownie się połączy. Jeśli nie ma dostępnej aktualizacji, postępuj zgodnie z [instrukcją dla panelu, którego nie można zaktualizować](/pl/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Nie instaluj starszej wersji w ciemno.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Panel nadal korzysta ze starej aplikacji

Panel Assistant w wersji 1.0 i nowszych nie może automatycznie przenieść starej aplikacji ha-paneld. Po jej zastąpieniu panel pojawi się w Home Assistant jako nowe urządzenie, a jego historia zacznie się od nowa.

1. W interfejsie WWW starej aplikacji otwórz stronę **Instalacja** i wybierz **Eksportuj ustawienia**. W wersjach starszych niż 0.9.5 wybierz **Eksportuj pakiet** na stronie **Konfiguracja**.

   Przed usunięciem aplikacji zapisz plik. Domyślnie nie zawiera on haseł ani tokenów, więc zanotuj te, które będą jeszcze potrzebne.

2. Zanim zmienisz ekran główny, przeczytaj, [jak usunięcie aplikacji może wpłynąć na panel](/pl/manage/removal-risks/). Pozostaw włączony dostęp do ADB przez sieć na porcie **5555**, aby Panel Assistant mógł zainstalować nową aplikację.

   Nie uruchamiaj ponownie panelu między usunięciem starej aplikacji a zainstalowaniem nowej. Z niektórych ekranów głównych nie można otworzyć ustawień systemu Android. Dotyczy to m.in. paneli Shelly Wall Display oraz paneli Sonoff NSPanel Pro z oprogramowaniem układowym w wersji starszej niż 4.0.0.

   Dostęp do ustawień systemu Android jest potrzebny, jeśli panelu nie ma w Panel Assistant lub wersja starej aplikacji jest wcześniejsza niż 0.9.8. Sprawdź teraz, czy możesz [otworzyć ustawienia systemu Android ze starej aplikacji](/pl/manage/removal-risks/#opening-android-settings-from-ha-paneld). Jeśli nie możesz, przerwij w tym miejscu i nadal korzystaj ze starej aplikacji.

   Jeśli za pomocą starej aplikacji wyłączono aplikacje producenta, otwórz w niej stronę **Instalacja** i wybierz **Przywróć ekran główny**. W wersjach starszych niż 0.9.8 wybierz **Włącz ponownie** obok każdej aplikacji w sekcji **Pakiety producenta** (w wersjach starszych niż 0.9.5 na stronie **Konfiguracja**).

3. Usuń starą aplikację. Jeśli panel jest w Panel Assistant i ma starą aplikację w wersji 0.9.8 lub nowszej, otwórz jego menu **Konfiguruj** w Home Assistant.

   Wybierz **Usuń z tego panelu**, a następnie **Zatwierdź**. Spowoduje to odinstalowanie starej aplikacji i usunięcie panelu z Home Assistant.

   W przeciwnym razie lub jeśli usuwanie zostanie przerwane z powodu błędu, którego nie możesz naprawić, otwórz ustawienia systemu Android ze starej aplikacji. W sekcji Aplikacje najpierw ustaw inną aplikację ekranu głównego jako domyślną. Następnie otwórz ha-paneld i wybierz **Odinstaluj**.

   Jeśli nie możesz otworzyć ustawień systemu Android lub nie ma do wyboru innej aplikacji ekranu głównego, nie odinstalowuj starej aplikacji. Nadal z niej korzystaj. Nie resetuj panelu.

4. Usuń z Panel Assistant wszystkie pozostałe wpisy dotyczące tego panelu. Następnie [dodaj panel](/pl/install/installing-ha-paneld/) za pomocą aktualnej wersji Panel Assistant. Gdy pojawi się pytanie o wersję, wybierz najnowszą wersję z serii 1.0. Aplikacja w wersji 1.1.0-rc2 i nowszych nie może zaimportować ustawień starej aplikacji.

   Dokończ konfigurację panelu na stronie wskazanej w odnośniku, a następnie wróć do Home Assistant i wybierz **Zatwierdź**.

5. W interfejsie WWW nowej aplikacji otwórz stronę **Instalacja**, wybierz **Importuj ustawienia…** i wskaż wyeksportowany plik. Przejrzyj zmiany przed ich zastosowaniem.

   Ustawienia MQTT nie są przenoszone. Domyślne ustawienia starej aplikacji mogą zastąpić domyślne ustawienia nowej, więc sprawdź asystenta głosowego i filtr encji na stronie **Konfiguracja**.

6. Otwórz **Konfiguracja → Połączenie z Home Assistant** i wybierz **Połącz ponownie** obok pozycji **Logowanie w przeglądarce**. Import może usunąć część danych logowania.

   Sprawdź, czy pulpit się wczytuje i czy panel łączy się z Home Assistant. Następnie zaktualizuj automatyzacje korzystające ze starych encji.

<a id="panel-permissions"></a>

## Uprawnienia panelu

Niektóre funkcje panelu nie będą działać, dopóki system Android nie przyzna odpowiednich uprawnień. Pulpit nadal działa.

1. Na panelu otwórz Ustawienia systemu Android → Aplikacje → Panel Assistant. Zezwól na dostęp do aparatu i mikrofonu oraz na wysyłanie powiadomień, jeśli te opcje są dostępne.
2. W sekcji Specjalny dostęp aplikacji zezwól na modyfikowanie ustawień systemu i wyświetlanie nad innymi aplikacjami.
3. Włącz Panel Assistant w sekcji Ułatwienia dostępu.
4. Wróć do zgłoszenia naprawy i wybierz **Zatwierdź**.

Gdy aparat jest włączony, aplikacja potrzebuje dostępu do aparatu. Gdy włączony jest aparat lub obsługa głosowa, aplikacja potrzebuje dostępu do mikrofonu.

<a id="finish-setting-up"></a>

## Dokończ konfigurację

1. Upewnij się, że panel jest włączony i ma połączenie. W razie potrzeby dokończ konfigurację w kreatorze na panelu.
2. Poczekaj na zakończenie trwającej na tym panelu instalacji lub aktualizacji.
3. Otwórz zgłoszenie naprawy, wybierz **Dokończ konfigurację teraz**, jeśli ta opcja jest dostępna, a następnie wybierz **Zatwierdź**.
4. Jeśli na panelu pojawi się prośba o przyznanie dostępu Home Assistant, zezwól na dostęp. Jeśli system Android poprosi o przyznanie aplikacji uprawnień administratora urządzenia, potwierdź, aby mogła blokować ekran.

Jeśli konfiguracja nadal się nie udaje, usuń przyczynę problemu wskazaną w sekcji **Wyniki sprawdzania** w zgłoszeniu naprawy, a następnie spróbuj ponownie.

Aby pozostawić panel w obecnym stanie, wybierz **Nie pytaj ponownie**, jeśli ta opcja jest dostępna. Przy następnej instalacji lub aktualizacji, którą rozpoczniesz dla tego panelu, krok konfiguracji zostanie wykonany ponownie.

<a id="panel-proximity-setup"></a>

## Konfiguracja czujnika zbliżeniowego panelu

Dopóki czujnik zbliżeniowy nie zostanie skonfigurowany, nie można wybudzić panelu machnięciem ręki. Wybudzanie dotykiem nadal działa na panelach, które je obsługują.

1. Na stronie **Konfiguracja** tego panelu przejdź do sekcji **Obecność i wybudzanie** i wybierz **Skonfiguruj czujnik zbliżeniowy na panelu**.
2. Stań przed panelem i postępuj zgodnie z wyświetlanymi na nim instrukcjami.

Jeśli nie chcesz tego robić lub nie można dokończyć konfiguracji, wyłącz **Wybudzanie machnięciem ręki** albo wybierz **Ignoruj** w zgłoszeniu naprawy.

Automatyczne usypianie może wymagać tej samej konfiguracji, gdy dla opcji **Obecność** wybrano tryb **Automatyczny**, **Ręczny** lub **Hybrydowy**. Do czasu skalibrowania czujnika automatyczne usypianie jest wstrzymane. Na niektórych panelach tryby **Automatyczny** i **Hybrydowy** mogą uczyć się na podstawie dotknięć ekranu.

<a id="dashboard-unfiltered"></a>

## Pulpit bez filtrowania

Panel wczytuje wszystkie encje z Home Assistant zamiast tylko tych, z których korzysta jego pulpit.

1. Otwórz ten panel na pasku bocznym Panel Assistant, a następnie wybierz **Encje**, aby sprawdzić, na co czeka panel.
2. Podejmij tam wszystkie wymagane decyzje dotyczące oznaczonych reguł.
3. Jeśli Home Assistant odrzucił próbę logowania, zaloguj się ponownie na stronie **Konfiguracja**.
4. Jeśli Panel Assistant oferuje nowszy silnik przeglądarki dla tego panelu, zainstaluj go.

Panel wróci wtedy do filtrowanego pulpitu, a zgłoszenie naprawy zniknie automatycznie.

<a id="voice-microphone-silent"></a>

## Mikrofon asystenta głosowego rejestruje ciszę

Panel nie nasłuchuje słowa wybudzającego, ponieważ podczas testu mikrofonu zarejestrowano tylko ciszę lub stały szum tła.

1. Otwórz ten panel na pasku bocznym Panel Assistant, a następnie wybierz **Konfiguracja → Asystent głosowy**.
2. Wyłącz asystenta i włącz go ponownie, aby powtórzyć test.
3. Jeśli test nadal kończy się niepowodzeniem, zmień **Źródło dźwięku** w ustawieniach zaawansowanych na tej samej karcie.

Po pomyślnym teście zgłoszenie naprawy znika. Znika też po wyłączeniu obsługi głosowej.

<a id="voice-microphone-no-audio"></a>

## Brak dźwięku z mikrofonu asystenta głosowego

Panel nie nasłuchuje słowa wybudzającego, ponieważ podczas testu mikrofonu nie odebrano żadnego dźwięku. Wykonaj czynności opisane w sekcji [Mikrofon asystenta głosowego rejestruje ciszę](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Brak dźwięku z mikrofonu asystenta głosowego — szczegóły

Podczas testu mikrofonu nie odebrano żadnego dźwięku, a w zgłoszeniu naprawy widoczny jest błąd zgłoszony przez panel. Wykonaj czynności opisane w sekcji [Mikrofon asystenta głosowego rejestruje ciszę](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Zachowano słowo wybudzające

Ten panel ma własny model o tym samym identyfikatorze słowa wybudzającego, więc nie korzysta z modelu współdzielonego. Jeśli taki był zamiar, pozostaw ustawienia bez zmian.

Aby użyć współdzielonego modelu, otwórz panel w Panel Assistant, a następnie wybierz **Konfiguracja**, **Słowa wybudzające**. W wersji 1.1 najpierw wyświetl ustawienia zaawansowane karty **Głos**.

Zaimportuj tam manifest .json i odpowiadający mu plik .tflite współdzielonego modelu. Spowoduje to zastąpienie współdzielonej kopii i może zaktualizować inne panele.

Jeśli zamiast tego panel wyświetla opcję **Zmień we wszystkich panelach**, postępuj zgodnie z instrukcją [zastępowania współdzielonego słowa wybudzającego](/pl/manage/custom-wake-words/#replacing-a-shared-wake-word). Potrzebujesz obu plików i nowej nazwy dla tej pary. Jeśli nie masz tych plików, pozostaw wszystko bez zmian.

<a id="wake-word-refused"></a>

## Odrzucono słowo wybudzające

Ten panel odrzucił współdzielone słowo wybudzające. Pozostałe słowa wybudzające na tym panelu nadal działają.

1. Na podstawie przyczyny podanej w zgłoszeniu w sekcji Naprawy popraw model microWakeWord lub wytrenuj go ponownie.
2. Otwórz ten panel w Panel Assistant, a następnie wybierz **Konfiguruj**, **Słowa wybudzające**.
3. W wersji 1.1 najpierw wyświetl ustawienia zaawansowane karty **Głos**. Zaimportuj manifest .json i odpowiadający mu plik .tflite. Spowoduje to zastąpienie współdzielonej kopii i może zaktualizować inne panele.
4. Wybierz słowo wybudzające, jeśli chcesz, aby panel go nasłuchiwał.

Jeśli zamiast tego panel wyświetla opcję **Zmień we wszystkich panelach**, postępuj zgodnie z instrukcją [zastępowania współdzielonego słowa wybudzającego](/pl/manage/custom-wake-words/#replacing-a-shared-wake-word), używając poprawionych plików. Zachowaj stare słowo wybudzające, dopóki nowe nie zacznie działać, ponieważ usunięcie starego słowa spowoduje jego usunięcie ze wszystkich paneli.

<a id="volume-number-removed"></a>

## Usunięto encję liczbową głośności

Głośnością panelu steruje teraz jego odtwarzacz multimediów. Osobna encja liczbowa głośności została usunięta.

1. Otwórz Automatyzacje lub Skrypty i znajdź pozycje wymienione w zgłoszeniu w sekcji Naprawy.
2. Zastąp akcje number.set_value dotyczące usuniętej encji liczbowej akcjami media_player.volume_set dla odtwarzacza multimediów panelu.
3. Ustaw volume_level na wartość od 0 do 1, na przykład 0.5 dla 50%.
4. Zaktualizuj wszystkie pozostałe odwołania do starej encji liczbowej, zapisz zmiany i sprawdź, czy każde odwołanie działa. Następnie zignoruj zgłoszenie w sekcji Naprawy.

<a id="restart-required"></a>

## Wymagane ponowne uruchomienie

Home Assistant nadal korzysta z poprzedniej wersji Panel Assistant. Gdy zechcesz ponownie uruchomić Home Assistant, otwórz zgłoszenie w sekcji Naprawy i wybierz **Zatwierdź**.

<a id="panel-user-mismatch"></a>

## Niezgodność użytkownika panelu

Zalogowany użytkownik Home Assistant poprosił o połączenie jako ten panel. Wybierz **Zatwierdź** tylko wtedy, gdy konto użytkownika wskazanego w zgłoszeniu w sekcji Naprawy zostało przez Ciebie skonfigurowane dla tego panelu. Jeśli prośba jest nieoczekiwana, zamknij okno dialogowe i zignoruj zgłoszenie w sekcji Naprawy.

Jeśli panel ma już inne konto, po potwierdzeniu dotychczasowe konto przestanie być akceptowane.

<a id="no-update-route"></a>

## Brak dostępnej metody aktualizacji

Postępuj zgodnie z [instrukcją dotyczącą panelu, którego nie można zaktualizować](/pl/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Przywróć dostęp do debugowania lub ponownie połącz się przez USB tylko wtedy, gdy instrukcja tego wymaga.

Panel nadal działa z obecną wersją aplikacji.

<a id="merged-panel-identity"></a>

## Scalona tożsamość paneli

Kilka paneli zgłasza tę samą tożsamość, więc Home Assistant nie może ich odróżnić.

1. Zaktualizuj aplikację na każdym panelu, którego dotyczy problem, aby każdy zgłaszał własną tożsamość.
2. Usuń scalone urządzenie w Home Assistant. Spowoduje to również usunięcie jego elementów sterujących, czujników, historii wykorzystania pamięci masowej i nagrań wybudzeń, ale nie aplikacji na panelu ani jej ustawień.
3. Ponownie dodaj każdy panel osobno.
4. Sprawdź wszystkie encje wyłączone przez wcześniejszą wersję. Nie są one przywracane automatycznie.

<a id="installer-failure"></a>

## Błąd instalatora

Otwórz [raport pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead) ze zgłoszenia w sekcji Naprawy, usuń podaną w nim przyczynę błędu, a następnie wybierz **Spróbuj ponownie**.

Dopóki nie ustalisz, co jest zainstalowane, nie rozpoczynaj nowej automatycznej instalacji, nie odinstalowuj aplikacji ani nie resetuj panelu. Zobacz [przywracanie instalacji](/pl/manage/troubleshooting/#a-network-install-stopped-partway).

Opcja **Wyczyść błąd** usuwa raport i nie wprowadza żadnych zmian na panelu.

<a id="installer-failure-authorization-failed"></a>

## Błąd instalatora: autoryzacja nie powiodła się

Instalacja została przerwana przed wprowadzeniem jakichkolwiek zmian na panelu. Dodaj panel ponownie, używając tego samego adresu, i zatwierdź Home Assistant na panelu, jeśli pojawi się taka prośba. Jeśli to się nie uda, wyślij [raport pomocy technicznej](/pl/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Błąd instalatora: negatywny wynik kontroli wstępnej

Aplikacja nie została zainstalowana, ponieważ panel nie przeszedł kontroli. Rozwiąż problem wskazany w [raporcie pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead). Sprawdź, czy nadal chcesz użyć wybranego panelu i wydania, a następnie wybierz **Spróbuj ponownie**.

<a id="installer-failure-artifact-rejected"></a>

## Błąd instalatora: odrzucono pakiet instalacyjny

Aplikacja nie została zainstalowana, ponieważ nie udało się zweryfikować lub przygotować wydania. Rozwiąż problem wskazany w [raporcie pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead), a następnie ponów próbę ze zgłoszenia w sekcji Naprawy.

<a id="installer-failure-transport-failed"></a>

## Błąd instalatora: przesyłanie nie powiodło się

Home Assistant nie mógł dokończyć przesyłania lub instalowania aplikacji. Przywróć połączenie z panelem, a następnie wybierz **Spróbuj ponownie**. Przed kontynuowaniem Panel Assistant sprawdzi panel.

<a id="installer-failure-install-failed"></a>

## Błąd instalatora: instalacja nie powiodła się

Android odrzucił instalację. Usuń przyczynę błędu systemu Android wskazanego w [raporcie pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead), a następnie wybierz **Spróbuj ponownie**.

<a id="installer-failure-launch-failed"></a>

## Błąd instalatora: uruchomienie nie powiodło się

Aplikacja jest zainstalowana, ale się nie uruchomiła. Otwórz Panel Assistant z listy aplikacji na panelu, a następnie wybierz **Spróbuj ponownie**. Jeśli aplikacja się nie otwiera, przeczytaj [raport pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Błąd instalatora: kontrola działania nie powiodła się

Home Assistant nie otrzymał odpowiedzi od aplikacji na porcie TCP 8888.

1. Sprawdź, czy panel jest włączony i połączony z siecią, z której zwykle korzysta, a następnie otwórz na nim Panel Assistant.
2. Sprawdź w ustawieniach routera, czy adres panelu jest zgodny z adresem wprowadzonym w Home Assistant.
3. Jeśli adresy są zgodne, w ustawieniach zapory lub regułach sieciowych zezwól Home Assistant na dostęp do panelu przez port TCP 8888.
4. Dodaj panel ponownie, używając jego aktualnego adresu.
5. Jeśli po tej czynności zgłoszenie nadal widnieje w sekcji Naprawy, wybierz **Wyczyść błąd**.

<a id="installer-failure-ambiguous-mutation"></a>

## Błąd instalatora: nie wiadomo, czy wprowadzono zmiany

Panel Assistant nie może ustalić, czy nieudana próba spowodowała zmiany na panelu. Nie odinstalowuj aplikacji, nie czyść jej danych ani nie resetuj panelu w celu usunięcia komunikatu.

Przeczytaj [raport pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead) ze zgłoszenia w sekcji Naprawy.

Jeśli aplikacja Panel Assistant jest na panelu i się otwiera, wybierz **Spróbuj ponownie**. W przeciwnym razie [poproś o pomoc](/pl/manage/troubleshooting/#the-install-may-have-changed-the-panel) przed ponowną próbą.

<a id="installer-failure-verification-required"></a>

## Błąd instalatora: wymagana weryfikacja

Panel Assistant musi sprawdzić panel, zanim zainstaluje cokolwiek więcej.

Nie odinstalowuj aplikacji, nie czyść jej danych ani nie resetuj panelu w celu usunięcia komunikatu. Przeczytaj [raport pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead).

Jeśli aplikacja Panel Assistant jest na panelu i się otwiera, wybierz **Spróbuj ponownie**. W przeciwnym razie [poproś o pomoc](/pl/manage/troubleshooting/#the-install-may-have-changed-the-panel) przed ponowną próbą.

<a id="installer-failure-update"></a>

## Błąd instalatora: aktualizacja

Home Assistant nie mógł potwierdzić zakończenia aktualizacji. Aplikacja może już być zaktualizowana, a jej silnik przeglądarki (WebView) jeszcze nie. Dopóki nie masz pewności, nie odinstalowuj aplikacji ani nie resetuj panelu.

1. Jeśli w zgłoszeniu w sekcji Naprawy jest dostępna opcja **Zezwól na aktualizacje**, użyj jej, aby zatwierdzić Home Assistant na panelu.
2. Przeczytaj [raport pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead) i rozwiąż wskazany w nim problem z połączeniem lub instalacją.
3. Wybierz **Spróbuj ponownie**. Jeśli pozostała tylko aktualizacja silnika przeglądarki, a wersja aplikacji została potwierdzona, aplikacja nie zostanie ponownie zainstalowana.

Jeśli nie można zaktualizować silnika przeglądarki, zobacz [instrukcję dotyczącą WebView](/pl/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Błąd instalatora: ponowna próba wstrzymana

Kontrola bezpieczeństwa lub nieoczekiwany błąd spowodowały wstrzymanie ponownej próby. Dopóki nie masz pewności, co jest zainstalowane, nie instaluj aplikacji ponownie, nie odinstalowuj jej ani nie resetuj panelu.

Usuń przyczynę błędu podaną w [raporcie pomocy technicznej](/pl/home-assistant/support-report/#copy-the-report-instead). Sprawdź, czy nadal chcesz użyć wybranego panelu i wydania, a następnie wybierz **Spróbuj ponownie**.

<a id="panel-address-unreachable"></a>

## Adres panelu jest nieosiągalny

Home Assistant nadal może sterować panelem, ale panel przestał odpowiadać pod zapisanym adresem. Ponownie połącz panel z siecią lub [dodaj ten sam panel ponownie](/pl/install/installing-ha-paneld/) pod jego aktualnym adresem. Nie zatwierdzaj innego panelu pod tym adresem.

<a id="panel-address-unverified"></a>

## Niezweryfikowany adres panelu

Home Assistant nadal może sterować panelem, ale nie udało mu się zweryfikować adresu panelu. Ponownie połącz panel z siecią lub [dodaj ten sam panel ponownie](/pl/install/installing-ha-paneld/) pod jego aktualnym adresem. Nie zatwierdzaj innego panelu pod tym adresem.

<a id="panel-identity-mismatch"></a>

## Niezgodność tożsamości panelu

Pod adresem tego panelu może odpowiadać inny panel lub inna instalacja, dlatego odczyt stanu i sterowanie panelem są zablokowane.

Sprawdź panel i jego adres. Jeśli adres panelu się zmienił, dodaj go ponownie pod aktualnym adresem. Nigdy nie zatwierdzaj innej tożsamości tylko dlatego, że korzysta ze starego adresu.

<a id="panel-link-shared"></a>

## Wspólne powiązanie kilku paneli

Panel Assistant nie może ustalić, do którego z istniejących wpisów należy panel po ponownej instalacji. Zachowaj wpisy paneli, których nadal używasz. Usuń tylko nieużywane wpisy lub dodaj panel po ponownej instalacji osobno.

<a id="panel-identity-confirmation"></a>

## Potwierdzenie tożsamości panelu

Panel Assistant nie zdołał dopasować paneli o nowych tożsamościach do ich dotychczasowych konfiguracji. Sprawdź nazwę i adres każdego panelu na liście. Wybierz **Zatwierdź** tylko wtedy, gdy każdy panel na liście odpowiada swojej dotychczasowej konfiguracji.

<a id="installer-failure-adb-authorization"></a>

## Błąd instalatora: autoryzacja ADB

1. W oknie naprawy wybierz **Zezwól na aktualizacje**, a następnie **Zatwierdź**.
2. Na wskazanym panelu zaznacz **Zawsze zezwalaj z tego komputera** i dotknij **Zezwól**.
3. Wróć do okna naprawy i wybierz **Spróbuj ponownie**.

<a id="adb-update-authorization"></a>

## Autoryzacja aktualizacji przez ADB

Home Assistant nie może zaktualizować tego panelu, dopóki panel na to nie zezwoli. Otwórz okno naprawy i wybierz **Zatwierdź**. Na wskazanym panelu zaznacz **Zawsze zezwalaj z tego komputera** i dotknij **Zezwól**.

<a id="home-assistant-certificate"></a>

## Certyfikat Home Assistant

Panel jest zalogowany, ale nie może zweryfikować certyfikatu pod zapisanym adresem Home Assistant. Odzyskiwanie certyfikatu wymaga Panel Assistant 1.1 i aplikacji panelu obsługującej tę funkcję.

1. Jeśli w oknie naprawy widzisz informację, że trwa odzyskiwanie, daj panelowi czas na ponowne nawiązanie połączenia.
2. W przeciwnym razie sprawdź, czy adres na panelu wskazuje na Twoją instancję Home Assistant.
3. Sprawdź, czy certyfikat jest ważny i obejmuje ten adres.
4. Jeśli certyfikat przedstawia odwrotny serwer proxy, skonfiguruj na nim certyfikat, któremu panel już ufa. Możesz też użyć adresu Home Assistant z zaufanym certyfikatem.

Po pięciu minutach bez połączenia niektóre panele mogą ponownie włączyć zarządzany dostęp do ADB przez sieć w celu odzyskania certyfikatu. Po ponownym nawiązaniu połączenia wyłączają ten dostęp.

<a id="local-https-for-new-panels"></a>

### Lokalny dostęp przez HTTPS dla nowych paneli

Jeśli Home Assistant udostępnia usługę przez nieszyfrowany protokół HTTP, możesz dodać osobny adres HTTPS dla nowych paneli. Wymaga to Panel Assistant w wersji 1.1.0-rc2 lub nowszej oraz aplikacji panelu obsługującej tę funkcję.

1. W Home Assistant otwórz **Ustawienia → Urządzenia i usługi → Panel Assistant** i wybierz **Konfiguracja** przy dowolnym panelu.
2. Wybierz **Lokalny HTTPS**, włącz opcję **Włącz lokalny HTTPS dla nowych paneli** i wybierz **Zatwierdź**.

Adres ten wykorzystuje wykryty prywatny adres IP instancji Home Assistant i port TCP 8124. Obecny port HTTP, dotychczasowe aplikacje klienckie i skonfigurowane panele pozostają bez zmian.

Dokończ logowanie na nowym panelu, aby mógł korzystać z tego adresu i certyfikatu.

<a id="panel-storage-low"></a>

## Mało miejsca w pamięci panelu

Panel nadal działa, ale może zabraknąć miejsca na kolejną aktualizację aplikacji.

1. Uruchom ponownie panel i odblokuj go, jeśli pojawi się taka prośba.
2. Jeśli po dziesięciu minutach naprawa nadal jest widoczna, usuń nieużywane aplikacje w ustawieniach Androida na panelu.

Zachowaj Panel Assistant i jego dane na panelu. Wyczyszczenie danych aplikacji usuwa jej ustawienia i sparowanie.

<a id="another-home-assistant"></a>

## Inna instancja Home Assistant

Ten panel jest skonfigurowany do pracy z inną instancją Home Assistant. Dodanie go tutaj nie zmieni zapisanego na nim serwera ani konta.

Jeśli panel ma działać z tamtym serwerem, pozostaw jego ustawienia bez zmian i zignoruj tę naprawę. Aby zamiast tego połączyć go z tym serwerem:

1. Bezpośrednio na ekranie panelu wybierz **Konfiguracja**, a następnie **Połączenie z Home Assistant**.
2. Wpisz adres tej instancji Home Assistant i zapisz zmiany.
3. Połącz się ponownie i zaloguj na konto, z którego ma korzystać panel.

<a id="entity-filter-not-converged"></a>

## Filtr encji nie został zsynchronizowany

Panel od co najmniej 30 minut nie przyjmuje tej samej aktualizacji filtra encji. Jego pulpit nadal korzysta z poprzedniego zestawu encji. Ta naprawa jest dostępna od wersji 1.1 programu Panel Assistant.

Jeśli na pulpicie czegoś brakuje lub coś jest nieaktualne, uruchom ponownie panel. Odblokuj go, jeśli o to poprosi. Zgłoszenie w sekcji Naprawy zniknie, gdy panel przyjmie aktualizację.

<a id="entity-filter-analysis-unavailable"></a>

## Analiza filtra encji niedostępna

Panel Assistant nie zdołał odczytać lub przeanalizować pulpitu. Sprawdź, czy pulpit otwiera się w Home Assistant. Jeśli stan się nie zmienia, przejdź do **Ustawienia → System → Dzienniki** i sprawdź, czy występują błędy Panel Assistant.

Ten stan jest dostępny od wersji 1.1 programu Panel Assistant.

<a id="panel-storage-writes"></a>

## Zapis danych w pamięci panelu

Panel nadal działa. Ostatnio zapisywał w pamięci tak dużo danych, że pamięć może się przedwcześnie zużyć. W oknie naprawy znajdziesz dzienną ilość zapisywanych danych i limit dla tego panelu.

1. Zainstaluj każdą aktualizację aplikacji, którą Home Assistant oferuje dla tego panelu. Nowsze wersje aplikacji zapisują mniej danych.
2. W ustawieniach systemu Android na panelu usuń aplikacje, których nie używasz. Pozostaw na panelu aplikację Panel Assistant i jej dane.
3. Jeśli po tygodniu naprawa nadal jest widoczna, otwórz ją, wybierz **Zapytaj programistę**, pozostaw zaznaczoną opcję **Automatycznie** i wybierz **Zatwierdź**.

Jeden dzień intensywnego zapisu danych, np. podczas aktualizacji aplikacji, zwykle nie powoduje pojawienia się tej naprawy. Pojawia się ona dopiero przy wysokiej średniej z okresu od trzech do siedmiu dni i znika samoczynnie, gdy średnia spadnie. Może to potrwać kilka dni.

Aby szybciej sprawdzić, czy zmiana pomogła, na stronie panelu wśród urządzeń sprawdź wartość **Zapis w pamięci na dobę**. Obejmuje ona ostatnią dobę.

Ta naprawa jest dostępna od wersji 1.1 programu Panel Assistant.

<a id="home-screen-kept"></a>

## Zachowano ekran główny

Android na tym panelu zachowuje własną aplikację ekranu głównego. Panel Assistant nadal działa, a konfiguracja została zakończona. Wybierz **Ignoruj**.

<a id="root-access-lost"></a>

## Utracono dostęp do roota

Uruchom ponownie panel, aby odzyskać dostęp do roota. Jeśli panel nie ma blokady ekranu, Home Assistant może go uruchomić ponownie ze zgłoszenia w sekcji Naprawy. W przeciwnym razie uruchom panel ponownie ręcznie i odblokuj go.
