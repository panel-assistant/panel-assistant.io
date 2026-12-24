---
title: Naprawy
description: Co oznacza każda naprawa Panel Assistant, dlaczego się pojawia i jak ją rozwiązać.
sourceCommit: 909b9380c8cfacc743c099e74e56e8ef2524d3b8
---

Otwórz **Ustawienia → System → Naprawy** w Home Assistant i wybierz komunikat Panel Assistant. Pierwszy odnośnik otwiera odpowiednie ustawienie lub kroki odzyskiwania. Wybierz **Dowiedz się więcej**, aby przeczytać wyjaśnienie poniżej.

Jeśli w Panel Assistant 1.1 po wybraniu opcji **Zatwierdź** w zgłoszeniu naprawy strona pozostaje otwarta z komunikatem o błędzie, na tej samej stronie możesz wybrać **Spróbuj ponownie**, **Wyślij do dewelopera** lub **Raport dla wsparcia**.

Zachowaj zapisany raport pomocy podczas sprawdzania nieudanej instalacji lub aktualizacji. Działanie **Wyczyść błąd** usuwa ten raport; nie zmienia panelu.

Używaj zabezpieczonego działania **Spróbuj ponownie** w istniejącej naprawie dopiero po sprawdzeniu jej raportu i panelu. Nie rozpoczynaj nowej instalacji automatycznej, odinstalowania ani resetowania, gdy stan instalacji jest nieznany. Zobacz [odzyskiwanie instalacji](/pl/manage/troubleshooting/#instalacja-sieciowa-zatrzymała-się-w-trakcie) i [raporty pomocy](/pl/home-assistant/support-report/).

## Znajdź swoją naprawę

- [Usuń Panel Assistant z panelu &lt;panel&gt;](#usuń-panel-assistant-z-panelu-panel)
- [Zbyt stara aplikacja panelu](#panel-app-too-old)
- [Panel nadal używa starej aplikacji](#old-app-needs-090)
- [Uprawnienia panelu](#panel-permissions)
- [Dokończ konfigurację panelu](#finish-setting-up)
- [Konfiguracja zbliżenia panelu](#panel-proximity-setup)
- [Niefiltrowany pulpit](#dashboard-unfiltered)
- [Cisza z mikrofonu głosowego](#voice-microphone-silent)
- [Brak dźwięku z mikrofonu głosowego](#voice-microphone-no-audio)
- [Szczegóły braku dźwięku z mikrofonu głosowego](#voice-microphone-no-audio-detail)
- [Zachowane słowo budzące](#wake-word-kept)
- [Odrzucone słowo budzące](#wake-word-refused)
- [Usunięta encja liczbowa głośności](#volume-number-removed)
- [Wymagane ponowne uruchomienie](#restart-required)
- [Niezgodność użytkownika panelu](#panel-user-mismatch)
- [Brak ścieżki aktualizacji](#no-update-route)
- [Scalona tożsamość panelu](#merged-panel-identity)
- [Niepowodzenie instalatora](#installer-failure)
- [Niepowodzenie instalatora: autoryzacja](#installer-failure-authorization-failed)
- [Niepowodzenie instalatora: odrzucone sprawdzenie wstępne](#installer-failure-preflight-rejected)
- [Niepowodzenie instalatora: odrzucony artefakt](#installer-failure-artifact-rejected)
- [Niepowodzenie instalatora: transport](#installer-failure-transport-failed)
- [Niepowodzenie instalatora: instalacja](#installer-failure-install-failed)
- [Niepowodzenie instalatora: uruchamianie](#installer-failure-launch-failed)
- [Niepowodzenie instalatora: sprawdzenie działania](#installer-failure-health-check-failed)
- [Niepowodzenie instalatora: niejednoznaczna zmiana](#installer-failure-ambiguous-mutation)
- [Niepowodzenie instalatora: wymagana weryfikacja](#installer-failure-verification-required)
- [Niepowodzenie instalatora: aktualizacja](#installer-failure-update)
- [Niepowodzenie instalatora: wstrzymana ponowna próba](#installer-failure-retry-hold)
- [Nieosiągalny adres panelu](#panel-address-unreachable)
- [Niezweryfikowany adres panelu](#panel-address-unverified)
- [Niezgodna tożsamość panelu](#panel-identity-mismatch)
- [Współdzielony identyfikator połączenia panelu](#panel-link-shared)
- [Potwierdzenie tożsamości panelu](#panel-identity-confirmation)
- [Niepowodzenie instalatora: autoryzacja ADB](#installer-failure-adb-authorization)
- [Autoryzacja aktualizacji ADB](#adb-update-authorization)
- [Certyfikat Home Assistant](#home-assistant-certificate)
- [Mało miejsca w pamięci panelu](#panel-storage-low)
- [Inny Home Assistant](#another-home-assistant)

## Usuń Panel Assistant z panelu &lt;panel&gt;

**Co to oznacza:** Ktoś nacisnął **Usuń z tego panelu** na stronie urządzenia tego panelu. Przycisk tworzy oczekujące żądanie i pozostawia panel w dotychczasowym stanie.

**Dlaczego:** Panel Assistant prosi o potwierdzenie, zanim rozpocznie przekazywanie ekranu głównego i spróbuje odinstalować ha-paneld. Po pomyślnym usunięciu panel znika także z Home Assistant.

**Jak naprawić:** Aby wycofać żądanie, wybierz **Zachowaj Panel Assistant** w menu zgłoszenia. Aby kontynuować, wybierz **Usuń Panel Assistant**, przeczytaj [co robi usuwanie i jak ponownie zainstalować](/pl/manage/removal-risks/), a następnie wybierz **Zatwierdź**. Jeśli zgłoszenie poprosi, aby na panelu zezwolić Home Assistant na połączenie, postępuj zgodnie z instrukcjami i ponownie potwierdź usunięcie, gdy formularz potwierdzenia znów się pojawi.

<a id="panel-app-too-old"></a>

## Zbyt stara aplikacja panelu

**Co to oznacza:** Home Assistant nie może zobaczyć panelu ani nim sterować przez aktualny protokół połączenia.

**Dlaczego:** Aplikacja panelu nie zgłasza obsługiwanego protokołu połączenia albo jej zakres protokołów nie pokrywa się z zakresem obsługiwanym przez tę wersję Panel Assistant.

**Jak naprawić:** Otwórz aktualizacje Home Assistant i zainstaluj zgodną aktualizację aplikacji dla tego panelu, jeśli jest oferowana. Poczekaj na ponowne połączenie. Jeśli żadna nie jest oferowana, użyj przewodnika odzyskiwania aktualizacji; nie obniżaj wersji w ciemno.

<a id="old-app-needs-090"></a>
<a id="stara-aplikacja-wymaga-090"></a>

## Panel nadal używa starej aplikacji

**Co to oznacza:** Ten panel nadal używa starej aplikacji ha-paneld. Aktualny Panel Assistant nie może przenieść go automatycznie.

**Dlaczego tak się dzieje:** Automatyczne przenoszenie ze starej aplikacji ha-paneld usunięto w 1.0.

**Jak to naprawić:** Użyj aktualnej wersji Panel Assistant, aby zastąpić starą aplikację. Zastępuje ona aplikację i tworzy nowe urządzenie Home Assistant: historia zaczyna się od nowa, a automatyzacje korzystające ze starych encji wymagają sprawdzenia. Nie wymaga obniżania wersji Panel Assistant.

1. W interfejsie internetowym starej aplikacji otwórz **Instalacja** i użyj **Eksportuj ustawienia**. Zachowaj plik przed usunięciem aplikacji. Eksport domyślnie pomija hasła i tokeny, więc zachowaj dane uwierzytelniające potrzebne do ponownego wprowadzenia.
2. Jeśli stara aplikacja służyła do wyciszenia aplikacji producenta, użyj **Przywróć ekran główny** na stronie **Instalacja** przed jej usunięciem. Pozostaw sieciowe ADB włączone na porcie **5555**, aby Panel Assistant mógł zainstalować nową aplikację.
3. Połącz się z panelem przez ADB i usuń tylko starą aplikację:

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   Zastąp `PANEL_IP` adresem panelu. Nie resetuj panelu.

4. Usuń istniejący wpis tego panelu z Panel Assistant w Home Assistant, jeśli taki istnieje. Mając zainstalowany aktualny Panel Assistant, [dodaj panel](/pl/install/installing-ha-paneld/), aby zainstalować aktualną aplikację. Dokończ podlinkowaną stronę konfiguracji panelu, w tym nazwę, adres Home Assistant, logowanie i pulpit, potem wróć do Home Assistant i wybierz **Zatwierdź**.
5. W interfejsie internetowym nowej aplikacji otwórz **Instalacja**, wybierz **Importuj ustawienia…** i wskaż eksport. Przejrzyj listę zmian przed ich zastosowaniem. Ustawienia MQTT nie są przenoszone. Ustawienia zapisane z wartościami domyślnymi starej aplikacji mogą zastąpić domyślne wartości nowej, więc potem sprawdź asystenta głosowego i filtr encji na stronie **Konfiguracja**.
6. Po imporcie otwórz **Konfiguracja → Połączenie z Home Assistant** i użyj **Połącz ponownie** obok **Logowanie w przeglądarce**, aby ponownie się zalogować. Import może wyczyścić część danych logowania i spowodować **Odrzucono logowanie do Home Assistant** przy kolejnym odświeżeniu tokenu. Sprawdź, czy pulpit się ładuje i panel łączy się w Home Assistant, a następnie sprawdź ustawienia i automatyzacje.

<a id="panel-permissions"></a>

## Uprawnienia panelu

**Co to oznacza:** Niektóre funkcje panelu nie mogą działać, ponieważ Android nie przyznał im uprawnień. Pulpit pozostaje dostępny.

**Dlaczego:** Starsza instalacja lub zmiana uprawnień Androida może pozostawić brak wymaganej zgody. Uprawnienie kamery ma znaczenie przy włączonej kamerze; uprawnienie mikrofonu przy włączonej kamerze lub głosie. Nieznany stan funkcji utrzymuje ostrzeżenie do czasu sprawdzenia.

**Jak naprawić:** Na fizycznym panelu otwórz Ustawienia Androida → Aplikacje → Panel Assistant. Zezwól na kamerę, mikrofon i powiadomienia tam, gdzie są wymienione. W specjalnym dostępie aplikacji zezwól na modyfikowanie ustawień systemowych i wyświetlanie nad innymi aplikacjami, a następnie włącz Panel Assistant w Ułatwieniach dostępu. Jeśli nawigacja jest ustawiona na odsłanianie gestem lub stale włączoną i brakuje uprawnienia nakładki, przesuń palcem w górę od dołu pulpitu, aby otworzyć wyświetlanie nad innymi aplikacjami, zezwól, wróć i przesuń ponownie. Wróć do naprawy i wybierz Wyślij. Home Assistant musi na nowo zweryfikować wszystkie istotne uprawnienia; sam nieudany odczyt lub aktualizacja aplikacji nie zamyka naprawy.

<a id="finish-setting-up"></a>

## Dokończ konfigurację panelu

**Co to oznacza.** Podczas instalacji lub aktualizacji nie ukończono ostatniego kroku konfiguracji. Ten krok stosuje ustawienia właściwe dla modelu panelu i ustawia Panel Assistant jako ekran główny, jeśli tego zażądano. Może też nadać aplikacji panelu uprawnienia administratora urządzenia, aby mogła blokować ekran.

**Dlaczego.** Panel Assistant potrzebuje aktualnej odpowiedzi od właściwego panelu. Konfiguracja na samym panelu musi być ukończona, a połączenie musi umożliwiać dokończenie tego kroku. Naprawa znika, gdy kontrole konfiguracji zakończą się pomyślnie, a panel potwierdzi, że żądanie ustawienia ekranu głównego nie oczekuje już na realizację. Jeśli podczas konfiguracji pojawi się żądanie uprawnień administratora urządzenia, Android musi potwierdzić ich przyznanie. Jeśli po zatwierdzeniu naprawa wyświetli **Wynik kontroli**, znajdziesz tam informację, która kontrola przerwała tę próbę.

**Jak naprawić.** Upewnij się, że panel jest włączony i połączony. W razie potrzeby dokończ konfigurację w kreatorze panelu i poczekaj na zakończenie trwającej na nim instalacji lub aktualizacji. Otwórz naprawę, wybierz **Dokończ konfigurację teraz**, jeśli ta opcja jest dostępna, i kliknij **Zatwierdź**. Jeśli na panelu pojawi się prośba o zatwierdzenie Home Assistant, potwierdź ją. Jeśli kontrola nadal kończy się niepowodzeniem, usuń zgłoszoną przyczynę przed ponowną próbą.

Jeśli naprawa udostępnia opcję **Nie pytaj ponownie**, wybierz ją, aby usunąć naprawę i pozostawić panel w obecnym stanie. Przy następnej instalacji lub aktualizacji, którą rozpoczniesz dla tego panelu, krok konfiguracji zostanie wykonany ponownie. Panel Assistant 1.0.4 od razu wyświetla przycisk **Zatwierdź** i podaje ogólny komunikat o błędzie, jeśli panel nadal nie jest gotowy.

<a id="panel-proximity-setup"></a>

## Konfiguracja zbliżenia panelu

**Co to oznacza:** Panel nie może wybudzać się gestem, dopóki jego czujnik zbliżeniowy nie zostanie skonfigurowany. Zbliżenie jest opcjonalne: dotknięcie ekranu zawsze wybudza panel i tylko Wybudzanie gestem go wymaga.

**Dlaczego:** Wybudzanie gestem jest włączone, a panel zgłasza, że jego czujnik zbliżeniowy nie ma zapisanej kalibracji. Kalibracja mierzy tę instalację i wymaga osoby przed panelem.

**Jak naprawić:** Aby korzystać z Wybudzania gestem, otwórz stronę Konfiguracja tego panelu, sekcję Obecność i wybudzanie, i wybierz Konfiguruj zbliżenie na panelu. Następnie wykonaj instrukcje na panelu; trwa to około minuty. Działanie Otwórz konfigurację zbliżenia na pulpicie także rozpoczyna konfigurację na panelu. Naprawa znika sama, gdy panel zgłosi zapisaną kalibrację. Jeśli nie chcesz wybudzać panelu gestem lub konfiguracji nie da się ukończyć na Twoim panelu, wyłącz jego przełącznik Wybudzanie gestem albo wybierz Ignoruj w naprawie.

<a id="dashboard-unfiltered"></a>

## Niefiltrowany pulpit

**Co to oznacza:** Panel pokazuje pulpit ze wszystkimi encjami Home Assistant zamiast tylko tych, których pulpit używa.

**Dlaczego:** Gdy panel uczy się, których encji używa jego pulpit, czeka za ekranem wyjaśniającym, na co oczekuje. Jeśli trwa to ponad 90 sekund, pokazuje niefiltrowany pulpit, aby nie pozostawić Cię bez niego. Krótki okres bez filtrowania powoduje jedynie ostrzeżenie w dzienniku Home Assistant; naprawa pojawia się, gdy po 30 minutach pulpit nadal nie jest filtrowany. Typowe przyczyny to skan, na który Home Assistant nie odpowiedział, odrzucone logowanie, reguły pulpitu wymagające Twojej decyzji i zbyt stary silnik przeglądarki do filtrowania. Panel nadal próbuje w tle pulpitu.

**Jak naprawić:** Otwórz ten panel na pasku bocznym Panel Assistant, a następnie Encje, aby sprawdzić, na co oczekuje. Rozstrzygnij tam decyzję dotyczącą oznaczonych reguł albo zaloguj się ponownie w Konfiguracji, jeśli Home Assistant odrzucił logowanie. Jeśli Panel Assistant oferuje nowszy silnik przeglądarki dla panelu, zainstaluj go. Panel sam powróci do filtrowanego pulpitu, a naprawa zniknie.

<a id="voice-microphone-silent"></a>

## Cisza z mikrofonu głosowego

**Co to oznacza:** Panel nie nasłuchuje słowa budzącego, ponieważ test przechwytywania mikrofonu zarejestrował tylko ciszę.

**Dlaczego:** Test wykrył tylko ciszę lub stały poziom tła audio.

**Jak naprawić:** Otwórz ten panel na pasku bocznym Panel Assistant, a następnie Konfiguracja → Asystent głosowy. Wyłącz i włącz funkcję, aby powtórzyć test. Jeśli nadal się nie udaje, zmień Źródło dźwięku na tej samej karcie głosu; bezpośredni odnośnik odsłania ustawienie zaawansowane. Udany test usuwa naprawę. Wyłączenie głosu także ją wycofuje, ponieważ nasłuchiwanie nie jest już wymagane.

<a id="voice-microphone-no-audio"></a>

## Brak dźwięku z mikrofonu głosowego

**Co to oznacza:** Panel nie nasłuchuje słowa budzącego, ponieważ test przechwytywania mikrofonu nie otrzymał dźwięku.

**Dlaczego:** Przechwytywanie Androida nie dostarczyło dźwięku, bez dokładniejszego błędu.

**Jak naprawić:** Otwórz ten panel na pasku bocznym Panel Assistant, a następnie Konfiguracja → Asystent głosowy. Wyłącz i włącz funkcję, aby powtórzyć test. Jeśli nadal się nie udaje, zmień Źródło dźwięku na tej samej karcie głosu; bezpośredni odnośnik odsłania ustawienie zaawansowane. Udany test usuwa naprawę. Wyłączenie głosu także ją wycofuje, ponieważ nasłuchiwanie nie jest już wymagane.

<a id="voice-microphone-no-audio-detail"></a>

## Szczegóły braku dźwięku z mikrofonu głosowego

**Co to oznacza:** Panel nie nasłuchuje słowa budzącego, ponieważ test przechwytywania mikrofonu nie otrzymał dźwięku.

**Dlaczego:** Przechwytywanie Androida nie zwróciło dźwięku; szczegóły zgłoszone przez panel wyjaśniają błąd przechwytywania.

**Jak naprawić:** Otwórz ten panel na pasku bocznym Panel Assistant, a następnie Konfiguracja → Asystent głosowy. Wyłącz i włącz funkcję, aby powtórzyć test. Jeśli nadal się nie udaje, zmień Źródło dźwięku na tej samej karcie głosu; bezpośredni odnośnik odsłania ustawienie zaawansowane. Udany test usuwa naprawę. Wyłączenie głosu także ją wycofuje, ponieważ nasłuchiwanie nie jest już wymagane.

<a id="wake-word-kept"></a>

## Zachowane słowo budzące

**Co to oznacza:** Panel zachował własny model pod współdzielonym identyfikatorem słowa budzącego, więc nie używa modelu współdzielonego.

**Dlaczego:** Zainstalowany model ma inny SHA-256 niż model współdzielony i nie jest jego poprzednią kopią. Panel Assistant zachowuje niezależnie zaimportowany model zamiast go nadpisywać.

**Jak naprawić:** Otwórz ten panel w Panel Assistant, Konfiguracja, Słowa budzące. Jeśli chcesz tam model współdzielony, zaimportuj na tym panelu jego pasujący manifest .json i model .tflite. Jeśli obecny model jest zamierzony, pozostaw go; automatyczne współdzielenie nigdy go nie zastępuje. Import przez pasek boczny czyni zaimportowany model także kopią współdzieloną; współdzielenie nie aktywuje słów budzących.

Import przez pasek boczny zastępuje kopię współdzieloną i może zaktualizować inne panele. Zobacz [własne słowa budzące](/pl/manage/custom-wake-words/).

<a id="wake-word-refused"></a>

## Odrzucone słowo budzące

**Co to oznacza:** Współdzielone słowo budzące nie zostało zainstalowane na tym panelu; jego pozostałe zainstalowane słowa pozostają dostępne.

**Dlaczego:** Panel odrzucił importowany model i podał przyczynę. Model może mieć nieprawidłowy manifest, przekraczać limity, nie przejść sprawdzenia silnika słów budzących lub nie zostać zapisany. Model zaakceptowany przez jeden panel może zostać odrzucony przez inny.

**Jak naprawić:** Otwórz ten panel w Panel Assistant, Konfiguracja, Słowa budzące. Użyj zgłoszonej przyczyny, aby poprawić lub ponownie wytrenować model microWakeWord, a następnie zaimportuj tam pasujący manifest .json i plik .tflite. Import pokazuje odpowiedź panelu i przy odmowie zachowuje jego ostatni poprawny model. Współdzielenie nie aktywuje słowa budzącego; wybierz je, jeśli panel ma go nasłuchiwać. Nieobsługiwane polecenia starszej aplikacji i przekroczenia czasu połączenia powodują ostrzeżenia zamiast tej naprawy.

Import przez pasek boczny zastępuje kopię współdzieloną i może zaktualizować inne panele. Zobacz [własne słowa budzące](/pl/manage/custom-wake-words/).

<a id="volume-number-removed"></a>

## Usunięta encja liczbowa głośności

**Co to oznacza:** Automatyzacje lub skrypty nadal odwołują się do oddzielnej encji liczbowej głośności, usuniętej z panelu, który ma teraz odtwarzacz multimediów. Te działania wymagają aktualizacji.

**Dlaczego:** Głośność należy teraz do odtwarzacza multimediów panelu. Panel Assistant po uruchomieniu Home Assistant usuwa tylko dawną encję liczbową głośności tego panelu i wymienia automatyzacje oraz skrypty, które nadal się do niej odwołują.

**Jak naprawić:** Otwórz Automatyzacje lub Skrypty i znajdź pozycje wymienione w naprawie. Zastąp działania number.set_value skierowane do usuniętej encji działaniami media_player.volume_set skierowanymi do odtwarzacza panelu; ustaw volume_level od 0 do 1, np. 0.5 dla 50%. Zaktualizuj inne odwołania zgodnie z ich celem. Zapisz, sprawdź działanie automatyzacji lub skryptu, a następnie zignoruj naprawę. Panel Assistant nie przepisuje ich automatycznie.

<a id="restart-required"></a>

## Wymagane ponowne uruchomienie

**Co to oznacza:** Home Assistant nadal używa poprzedniej wersji Panel Assistant.

**Dlaczego:** Zainstalowana wersja/kompilacja integracji różni się od kodu już załadowanego w Home Assistant.

**Jak naprawić:** Otwórz naprawę, sprawdź zainstalowaną i uruchomioną wersję, a następnie wybierz Wyślij, gdy będziesz gotowy ponownie uruchomić Home Assistant i załadować zainstalowaną wersję.

<a id="panel-user-mismatch"></a>

## Niezgodność użytkownika panelu

**Co to oznacza:** Żądanie konta panelu czeka na Twoje potwierdzenie.

**Dlaczego:** Zalogowany użytkownik Home Assistant poprosił o połączenie jako ten panel. Pierwsze powiązanie lub zmiana zapisanego konta wymaga Twojej zgody.

**Jak naprawić:** Otwórz naprawę i porównaj podany panel i użytkownika z celowo skonfigurowanym kontem. Wybierz Wyślij tylko wtedy, gdy rozpoznajesz żądanie. Jeśli panel ma już inne konto, potwierdzenie zmiany kończy akceptowanie tamtego konta. Przy nieoczekiwanym żądaniu zamknij okno i zignoruj problem: każdy zalogowany użytkownik może zażądać połączenia panelu.

<a id="no-update-route"></a>

## Brak ścieżki aktualizacji

**Co to oznacza:** Panel Assistant nie może instalować aktualizacji aplikacji; panel pozostaje przy obecnej wersji, a jego pozostałe funkcje nadal działają.

**Dlaczego:** Panel nie oferuje już użytecznej ścieżki aktualizacji, co może nastąpić po zmianach firmware lub resetowaniu.

**Jak naprawić:** Wykonaj [przewodnik dla panelu, którego nie można zaktualizować](/pl/manage/updates-and-recovery/#panel-którego-nie-można-zaktualizować). Odzyskiwanie zależy od modelu i firmware: przywracaj debugowanie lub łącz ponownie przez USB tylko wtedy, gdy przewodnik tego wymaga. Naprawa znika, gdy Home Assistant ma działającą ścieżkę aktualizacji.

<a id="merged-panel-identity"></a>

## Scalona tożsamość panelu

**Co to oznacza:** Kilka wpisów deklaruje jedną tożsamość, uniemożliwiając bezpieczne przypisanie natywne.

**Dlaczego:** Sklonowane lub historyczne współdzielone identyfikatory czynią sesję niejednoznaczną; integracja odmawia wybrania panelu.

**Jak naprawić:** Zaktualizuj aplikację na każdym fizycznym panelu objętym problemem, aby każdy zgłaszał własną tożsamość. Następnie usuń scalone urządzenie w Home Assistant i pozwól panelom zarejestrować się ponownie. Przejrzyj encje wyłączone przez wcześniejsze wydanie; nie są przywracane automatycznie.

<a id="installer-failure"></a>

## Niepowodzenie instalatora

**Co to oznacza:** Instalacja lub aktualizacja nie została ukończona.

**Dlaczego:** Niepowodzenie nie pasowało do dokładniejszej przyczyny naprawy.

**Jak naprawić:** Otwórz raport pomocy, aby sprawdzić, co się stało, a następnie użyj Spróbuj ponownie po usunięciu zgłoszonej przyczyny.

<a id="installer-failure-authorization-failed"></a>

## Niepowodzenie instalatora: autoryzacja

**Co to oznacza:** Instalacja nie mogła połączyć się z Androidem na panelu.

**Dlaczego:** Panel nie zaakceptował połączenia ADB z Home Assistant.

**Jak naprawić:** Sprawdź debugowanie panelu i prośbę o zgodę według przewodnika Przygotowanie panelu, a następnie użyj Spróbuj ponownie w naprawie.

<a id="installer-failure-preflight-rejected"></a>

## Niepowodzenie instalatora: odrzucone sprawdzenie wstępne

**Co to oznacza:** Żądana aplikacja nie została zainstalowana.

**Dlaczego:** Sprawdzenia instalatora odrzuciły panel przed instalacją.

**Jak naprawić:** Otwórz raport pomocy, popraw zgłoszony warunek, a następnie użyj Spróbuj ponownie, jeśli panel i wybrane wydanie nadal są zgodne.

<a id="installer-failure-artifact-rejected"></a>

## Niepowodzenie instalatora: odrzucony artefakt

**Co to oznacza:** Żądana aplikacja nie została zainstalowana.

**Dlaczego:** Nie udało się uwierzytelnić wydania albo nie przeszło ono lokalnych sprawdzeń przygotowania, w tym niebezpiecznej lub zajętej ścieżki roboczej.

**Jak naprawić:** Otwórz raport pomocy, aby ustalić odrzucone wydanie lub sprawdzenie przygotowania, a następnie ponów przez naprawę po usunięciu przyczyny.

<a id="installer-failure-transport-failed"></a>

## Niepowodzenie instalatora: transport

**Co to oznacza:** Home Assistant nie mógł ukończyć przesyłania lub instalowania aplikacji.

**Dlaczego:** Operacja transportu nie powiodła się; może to być problem połączenia albo odrzucona operacja przesyłania lub instalacji.

**Jak naprawić:** Przywróć połączenie panelu, a następnie użyj Spróbuj ponownie w naprawie, aby Panel Assistant sprawdził jego bieżący stan przed kontynuacją.

<a id="installer-failure-install-failed"></a>

## Niepowodzenie instalatora: instalacja

**Co to oznacza:** Android odrzucił żądaną instalację.

**Dlaczego:** Instalacja pakietu na panelu nie powiodła się; raport pomocy zawiera wynik.

**Jak naprawić:** Przeczytaj raport pomocy i usuń zgłoszony błąd Androida, a następnie użyj Spróbuj ponownie w naprawie.

<a id="installer-failure-launch-failed"></a>

## Niepowodzenie instalatora: uruchamianie

**Co to oznacza:** Aplikacja jest zainstalowana, lecz nie uruchomiła się.

**Dlaczego:** Instalator nie mógł uruchomić Panel Assistant po instalacji.

**Jak naprawić:** Otwórz Panel Assistant z listy aplikacji panelu, a następnie użyj Spróbuj ponownie w naprawie, aby sprawdzić i zakończyć próbę. Jeśli aplikacja nie otwiera się, użyj raportu pomocy, szukając wsparcia.

<a id="installer-failure-health-check-failed"></a>

## Niepowodzenie instalatora: sprawdzenie działania

**Co to oznacza:** Aplikacja uruchomiła się, lecz nie potwierdzono jej prawidłowego działania.

**Dlaczego:** Instalator nie otrzymał wymaganej odpowiedzi potwierdzającej prawidłowe działanie.

**Jak naprawić:** Sprawdź aplikację na panelu, a następnie użyj Spróbuj ponownie w naprawie, aby sprawdzić jej stan. Jeśli nadal działa nieprawidłowo, użyj raportu pomocy, szukając wsparcia.

<a id="installer-failure-ambiguous-mutation"></a>

## Niepowodzenie instalatora: niejednoznaczna zmiana

**Co to oznacza:** Panel Assistant nie może ustalić, czy nieudana próba zmieniła panel.

**Dlaczego:** Wynik instalacji nie dowiódł końcowego stanu pakietu na panelu.

**Jak naprawić:** Sprawdź zawartość fizycznego panelu i otwórz raport pomocy naprawy. Użyj zabezpieczonego działania Spróbuj ponownie dopiero po sprawdzeniu zgłoszonego stanu; nie odinstalowuj, nie usuwaj danych aplikacji ani nie resetuj panelu, aby skasować komunikat.

<a id="installer-failure-verification-required"></a>

## Niepowodzenie instalatora: wymagana weryfikacja

**Co to oznacza:** Kolejna instalacja jest wstrzymana do czasu sprawdzenia panelu.

**Dlaczego:** Poprzednia próba wymaga weryfikacji przed dalszą instalacją.

**Jak naprawić:** Sprawdź panel i jego raport pomocy, a następnie użyj Spróbuj ponownie w naprawie, aby ponownie sprawdzić bieżący stan. Nie odinstalowuj, nie usuwaj danych aplikacji ani nie resetuj panelu, aby skasować komunikat.

<a id="installer-failure-update"></a>

## Niepowodzenie instalatora: aktualizacja

**Co to oznacza:** Home Assistant nie mógł potwierdzić ukończenia aktualizacji. Aplikacja panelu może być już zainstalowana, podczas gdy aktualizacja silnika przeglądarki pozostaje niedokończona.

**Dlaczego:** Aktualizacja aplikacji lub silnika przeglądarki nie powiodła się albo nie mogła zostać zweryfikowana. Naprawa zachowuje raport całej próby.

**Jak naprawić:** Przeczytaj raport pomocy, przywróć zgłoszone połączenie lub spełnij warunek instalacji, a następnie wybierz **Spróbuj ponownie**. Jeśli niedokończona pozostaje tylko aktualizacja silnika przeglądarki, a Panel Assistant potwierdzi zainstalowanie żądanej wersji aplikacji, kontynuuje ten etap bez ponownego instalowania aplikacji. Jeśli oferowane jest **Zezwól na aktualizacje**, najpierw użyj go do zatwierdzenia Home Assistant na panelu. Zobacz [przewodnik WebView](/pl/hardware/guides/update-the-webview/), jeśli silnika przeglądarki nie można zaktualizować.

<a id="installer-failure-retry-hold"></a>

## Niepowodzenie instalatora: wstrzymana ponowna próba

**Co to oznacza:** Ponowna próba jest wstrzymana i nie ma zgody na kontynuację.

**Dlaczego:** Sprawdzenie bezpieczeństwa lub nieoczekiwany błąd ponownej próby zatrzymał tę próbę. Zapisany raport zawiera obserwacje; wstrzymanie nie daje zgody na ponowną instalację.

**Jak naprawić:** Przeczytaj zgłoszony błąd ponownej próby i raport pomocy, sprawdź zgodność zamierzonego panelu i wydania, a następnie użyj Spróbuj ponownie po usunięciu przyczyny. Wyczyszczenie błędu usuwa tylko jego naprawę i zapisany raport.

<a id="panel-address-unreachable"></a>

## Nieosiągalny adres panelu

**Co to oznacza:** Sterowanie pozostaje dostępne przez aktywne połączenie, ale operacje HTTP nie mają zweryfikowanego osiągalnego adresu.

**Dlaczego:** Zapisany adres przestał odpowiadać; automatyczne odzyskiwanie nie miało użytecznego kandydata albo nie mogło go zweryfikować.

**Jak naprawić:** Przywróć osiągalność sieciową/HTTP panelu albo dodaj ten sam panel pod bieżącym adresem; nie omijaj sprawdzenia tożsamości.

<a id="panel-address-unverified"></a>

## Niezweryfikowany adres panelu

**Co to oznacza:** Sterowanie pozostaje dostępne przez aktywne połączenie, ale operacje HTTP nie mają zweryfikowanego osiągalnego adresu.

**Dlaczego:** Zapisany adres przestał odpowiadać; automatyczne odzyskiwanie nie miało użytecznego kandydata albo nie mogło go zweryfikować.

**Jak naprawić:** Przywróć osiągalność sieciową/HTTP panelu albo dodaj ten sam panel pod bieżącym adresem; nie omijaj sprawdzenia tożsamości.

<a id="panel-identity-mismatch"></a>

## Niezgodna tożsamość panelu

**Co to oznacza:** Stan panelu i sterowanie są odrzucane pod adresem końcowym o innej tożsamości.

**Dlaczego:** Adres odpowiada teraz jako inna instalacja albo nie można bezpiecznie uzgodnić zapisanych dowodów tożsamości.

**Jak naprawić:** Sprawdź fizyczny panel i adres; dodaj ponownie bieżący znany panel, jeśli został przeniesiony. Nigdy nie zatwierdzaj innej tożsamości wyłącznie dlatego, że używa starego adresu.

<a id="panel-link-shared"></a>

## Współdzielony identyfikator połączenia panelu

**Co to oznacza:** Ponownie zainstalowanego panelu nie można bezpiecznie przypisać do jednej istniejącej konfiguracji.

**Dlaczego:** Kilka wpisów zapisało ten sam dawny identyfikator połączenia urządzenia; sama osiągalność adresu nie jest problemem.

**Jak naprawić:** Zachowaj działające pozostałe panele; usuń tylko nieużywane wpisy albo dodaj ponownie zainstalowany panel oddzielnie.

<a id="panel-identity-confirmation"></a>

## Potwierdzenie tożsamości panelu

**Co to oznacza:** Istniejące konfiguracje paneli czekają na Twoje potwierdzenie po zgłoszeniu przez panele nowych tożsamości urządzeń.

**Dlaczego:** Panel Assistant nie mógł automatycznie dowieść, że każda nowa tożsamość należy do poprzedniej konfiguracji.

**Jak naprawić:** Przejrzyj każdą nazwę i adres panelu na liście. Wybierz Wyślij tylko wtedy, gdy każdy wymieniony panel należy do swojej istniejącej konfiguracji. Otwarcie okna niczego nie zmienia.

<a id="installer-failure-adb-authorization"></a>

## Niepowodzenie instalatora: autoryzacja ADB

**Co to oznacza:** Nieudana aktualizacja nie może być kontynuowana, dopóki panel nie zezwoli Home Assistant.

**Dlaczego:** Nadal wymagana jest zgoda zaufania ADB; raport nieudanej aktualizacji pozostaje dostępny.

**Jak naprawić:** Wybierz Zezwól na aktualizacje w naprawie i Wyślij, a następnie na wskazanym panelu zaznacz Zawsze zezwalaj z tego komputera i dotknij Zezwól. Wróć do naprawy i użyj Spróbuj ponownie dla nieudanej aktualizacji.

<a id="adb-update-authorization"></a>

## Autoryzacja aktualizacji ADB

**Co to oznacza:** Home Assistant nie może używać ADB do aktualizacji tego panelu, dopóki panel na to nie zezwoli.

**Dlaczego:** Ścieżka aktualizacji wymaga wyraźnej zgody zaufania na panelu.

**Jak naprawić:** Otwórz naprawę i wybierz Wyślij, a następnie na wskazanym panelu zaznacz Zawsze zezwalaj z tego komputera i dotknij Zezwól. Android może nazywać Home Assistant komputerem; proces jest kontynuowany po zgodzie.

<a id="home-assistant-certificate"></a>

## Certyfikat Home Assistant

> Odzyskiwanie certyfikatu i lokalny HTTPS są dostępne od wersji 1.1 Panel Assistant. Poniższe wskazówki wymagają, aby zarówno aplikacja panelu, jak i integracja Home Assistant obsługiwały te funkcje.

**Co to oznacza:** Panel jest zalogowany, ale nie może zweryfikować certyfikatu pod zapisanym na nim adresem Home Assistant. Pulpit nawigacyjny i elementy sterujące Home Assistant mogą być niedostępne do czasu ponownego połączenia.

**Jak działa odzyskiwanie:** Gdy Home Assistant sam obsługuje HTTPS, Panel Assistant może przesłać jego certyfikat za pomocą już autoryzowanego połączenia Android Debug Bridge (ADB). Panel obsługujący zarządzany dostęp ADB przez sieć może go ponownie otworzyć po pięciu minutach bez połączenia z Panel Assistant, jeśli błąd certyfikatu nadal występuje. Panel ponownie zamyka zarządzany dostęp ADB przez sieć, gdy odzyska połączenie.

**Jak naprawić:** Jeśli naprawa informuje, że trwa odzyskiwanie, daj panelowi czas na ponowne połączenie. W przeciwnym razie otwórz stronę **Logi** panelu, aby sprawdzić nieudane połączenie. Upewnij się, że adres URL na panelu wskazuje twój Home Assistant, a certyfikat jest nadal ważny i obejmuje ten adres. Jeśli certyfikat przedstawia odwrotny serwer proxy, skonfiguruj go tak, aby używał certyfikatu, któremu panel już ufa, albo użyj adresu Home Assistant z zaufanym certyfikatem. Naprawa znika, gdy panel ponownie się połączy.

### Lokalny HTTPS dla nowych paneli

Jeśli Home Assistant obsługuje zwykły HTTP, możesz włączyć osobny adres HTTPS dla paneli. Dodaj poniższą konfigurację do `configuration.yaml` Home Assistant (jeśli sekcja `panel_assistant` już istnieje, dodaj ustawienie do niej) i uruchom ponownie Home Assistant.

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant używa portu TCP 8124 pod wykrytym adresem prywatnym Home Assistant. Home Assistant zachowuje obecny port HTTP, a dotychczasowi klienci i skonfigurowane panele zachowują swoje adresy URL. Zgodny nowy panel może otrzymać adres HTTPS i certyfikat podczas konfiguracji. Dokończ logowanie na panelu, aby mógł używać otrzymanego certyfikatu.

<a id="panel-storage-low"></a>

## Mało miejsca w pamięci panelu

**Co to oznacza:** Panel nadal działa, ale może zabraknąć miejsca na kolejną aktualizację aplikacji. Od wersji 1.1.0-rc2 Panel Assistant wysyła aktualizację tylko wtedy, gdy na panelu jest wystarczająco dużo miejsca. Aktualizacje automatyczne czekają, aż zwolni się odpowiednia ilość miejsca.

**Dlaczego:** Instalacja wymaga miejsca na kilka kopii aplikacji jednocześnie. Android również rezerwuje część pamięci. W systemie Android 11 starsze wersje mogły po każdej aktualizacji pozostawiać starą kopię aż do ponownego uruchomienia panelu. Wersja 1.1.0-rc2 zapobiega temu, ale po jej instalacji może pozostać jeszcze jedna kopia.

**Jak naprawić:** Uruchom ponownie panel i odblokuj go, jeśli pojawi się taka prośba. Jeśli po dziesięciu minutach naprawa nadal jest widoczna, usuń nieużywane aplikacje w ustawieniach Androida na panelu. Zachowaj Panel Assistant i jego dane. Wyczyszczenie danych aplikacji usuwa ustawienia i sparowanie. Naprawa zniknie automatycznie, gdy będzie wystarczająco dużo miejsca.

<a id="another-home-assistant"></a>

## Inny Home Assistant

**Co to oznacza:** Dodanie tutaj panelu nie zmienia jego zapisanego serwera ani konta.

**Dlaczego:** Zapisany na panelu adres Home Assistant wskazuje inny serwer niż ten.

**Jak naprawić:** Jeśli chcesz, aby panel łączył się tutaj, użyj odnośnika naprawy do Konfiguracji, wpisz ten adres Home Assistant, zapisz, a następnie połącz ponownie i zaloguj się na konto, którego panel ma używać. Jeśli należy do innego serwera, pozostaw jego ustawienia i zignoruj naprawę. Jeśli pasek boczny nie może go osiągnąć, otwórz Konfigurację bezpośrednio w sieci panelu.

<a id="entity-filter-not-converged"></a>

## Panel nie zaakceptował swojego filtra encji

> Filtrowanie encji zarządzane przez serwer jest dostępne od wersji Panel Assistant 1.1.

Od co najmniej 30 minut panel odrzuca tę samą aktualizację filtra encji lub nie może jej zastosować. Jego pulpit nadal korzysta z poprzedniego zestawu encji.

Otwórz **ustawienia encji** z poziomu naprawy, aby sprawdzić filtr panelu i stan jego połączenia. Postępuj zgodnie z wyświetlanymi instrukcjami. Ostrzeżenie znika, gdy panel zaakceptuje aktualizację lub zgłosi, że odpowiadający jej zestaw encji został już zastosowany albo oczekuje na zastosowanie.

<a id="entity-filter-analysis-unavailable"></a>

## Analiza filtra encji niedostępna

> Filtrowanie encji zarządzane przez serwer jest dostępne od wersji Panel Assistant 1.1.

To stan analizy pulpitu. Panel Assistant może go wyświetlić, gdy nie może odczytać lub przeanalizować pulpitu. Sprawdź, czy pulpit otwiera się w Home Assistant. Jeśli stan się utrzymuje, poszukaj błędów Panel Assistant w sekcji **Ustawienia → System → Logi**.
