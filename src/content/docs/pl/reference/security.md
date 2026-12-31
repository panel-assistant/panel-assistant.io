---
title: Model bezpieczeństwa
description: Jak ograniczyć dostęp do panelu, co aplikacja panelu udostępnia w sieci i jak chronione są poszczególne elementy.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Podłącz panel do zaufanej sieci i za pomocą routera lub zapory sieciowej [zezwól na dostęp do niego tylko wybranym urządzeniom](/pl/manage/panel-security/#put-the-panel-on-a-separate-network).

Usługa WWW panelu używa nieszyfrowanego protokołu HTTP. Urządzenie w Twojej sieci może się z nią połączyć bez logowania.

Następnie sprawdź te ustawienia:

- **[Starszy interfejs REST API](/pl/reference/api/#the-rest-api-is-deprecated)**: domyślnie wyłączony, gdy aplikacja panelu jest w wersji 1.1, a panelem zarządza Panel Assistant 1.1.
- **Zezwalaj na instalowanie plików APK na tym panelu**: opcja domyślnie włączona. Odznacz ją, aby wyłączyć funkcję **Zainstaluj plik APK**.
- **ADB przez sieć**: ustawienie jest domyślnie wyłączone, ale przy nowej instalacji przez USB aplikacja próbuje otworzyć ADB na porcie 5555. Jeśli oprogramowanie układowe panelu otwiera ADB, pozostaje ono otwarte.
- **[Asystent głosowy](/pl/manage/voice-assistant/#turn-it-on)**: na wielu panelach z mikrofonem jest domyślnie włączony i nasłuchuje słowa wybudzającego.
- **Pozostaw ADB wyłączone**: opcja domyślnie wyłączona, dostępna na obsługiwanych panelach z uprawnieniami root. Zamyka ADB, gdy panel jest połączony z Home Assistant. Po utracie połączenia ADB może się ponownie otworzyć.

<a id="who-the-panel-trusts"></a>

## Komu ufa panel

- **Panel Assistant**: żądania przechodzą przez uwierzytelnione połączenie panelu z Home Assistant i wymagają tam uprawnień administratora.
- **Twoja sieć lokalna**: usługa WWW nie ma tokenu API ani listy dozwolonych urządzeń. Lista dozwolonych adresów IP i `ip_ban` w Home Assistant nie obejmują tej usługi.
- **Oprogramowanie na panelu**: aplikacje już zainstalowane na panelu są zaufane. Model bezpieczeństwa nie obejmuje ataków ze strony osób z uprawnieniami root lub dostępem do plików ani szyfrowania zapisanych danych uwierzytelniających.

<a id="what-the-panel-opens"></a>

## Co udostępnia panel

| Element                                                           | Dostępność                                                                                                                                                                                                                                                                                                                                | Ograniczenia                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Usługa WWW** (domyślnie `:8888`)                                | Wszystkie interfejsy (`::`, IPv4 i IPv6), bez uwierzytelniania, nieszyfrowany HTTP                                                                                                                                                                                                                                                        | Zobacz [kontrole żądań z przeglądarki](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Zdalne debugowanie WebView** (przekaźnik DevTools, CDP) `:9222` | Wyłączone do czasu uruchomienia ze stron panelu, potem `0.0.0.0`, bez uwierzytelniania                                                                                                                                                                                                                                                    | Podczas działania zapewnia pełny dostęp do sesji pulpitu.                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **RTSP kamery** `:8554`                                           | Na wszystkich interfejsach, bez uwierzytelniania. Port jest otwarty, gdy kamera jest włączona. Domyślnie kamera jest wyłączona. Od wersji 1.1.0-rc2 panel z głośnikiem po nawiązaniu połączenia z Panel Assistant otwiera ten port również na potrzeby rozmów, niezależnie od ustawienia Kamera, aż do usunięcia panelu z Panel Assistant | Wideo H.264 i opcjonalnie dźwięk z pomieszczenia, jeśli zezwolono na dostęp do mikrofonu. Przechwytywanie wymaga widocznego wskaźnika użycia kamery. Przy włączaniu encji kamery w Home Assistant na panelu pojawia się prośba o zgodę. Kamerę można też włączyć osobno na stronie **Konfiguracja**. Gdy kamera jest wyłączona, nie ma obrazu. Podczas połączeń panel odtwarza przesyłany do niego głos, a dźwięk z pomieszczenia wysyła dopiero po naciśnięciu przez kogoś przycisku **Odbierz** na panelu. |
| **ADB przez sieć** `5555`                                         | Ustawienie domyślnie wyłączone, ale przy nowej instalacji przez USB aplikacja próbuje otworzyć ADB. Po włączeniu dostępne w sieci lokalnej                                                                                                                                                                                                | Android może też udostępnić sparowanym urządzeniom debugowanie bezprzewodowe na dynamicznym porcie TLS.                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Pomocnik root** (abstrakcyjne gniazdo UNIX `@hapaneld-helper`)  | Tylko aplikacja ha-paneld i użytkownik root                                                                                                                                                                                                                                                                                               | Zobacz [opis pomocnika root](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Usługa ułatwień dostępu**                                       | Aplikacja włącza ją przy każdym uruchomieniu                                                                                                                                                                                                                                                                                              | Odczytuje zawartość okien, przechwytuje naciśnięcia klawiszy i symuluje dotknięcia ekranu. Wykonuje zrzuty ekranu w systemie Android 11 lub nowszym. W ograniczonym zakresie obsługuje wybór aplikacji HOME. Obsługuje też potwierdzanie aktualizacji samej aplikacji.                                                                                                                                                                                                                                       |
| **Wywołania `su`**                                                | W aplikacji                                                                                                                                                                                                                                                                                                                               | Regulator częstotliwości CPU jest sprawdzany pod kątem zgodności ze wzorcem, a rola Zigbee z listą dozwolonych ról.                                                                                                                                                                                                                                                                                                                                                                                          |

<a id="what-the-web-service-can-do"></a>

## Co umożliwia usługa WWW

Gdy **REST API** jest wyłączone, z innego urządzenia można tylko odczytywać strony WWW panelu.

- **Zmiana adresu Home Assistant**: usuwa zapisane dane uwierzytelniające, chyba że przy tym samym zapisie podasz nowe. Może przerwać połączenie.
- **Odtwarzanie multimediów**: z dowolnego adresu URL HTTP lub HTTPS. HTTPS korzysta z systemowego magazynu zaufanych certyfikatów i standardowej weryfikacji nazwy hosta. W przypadku Panel Assistant 1.1 i aplikacji panelu w wersji 1.1 panel ufa też certyfikatowi Twojej instancji Home Assistant.
- **Zmiana profilu**: zapisanie, aktywacja lub przywrócenie poprzedniej wersji profilu może zmienić sterowniki sprzętu i dostępne funkcje po ponownym uruchomieniu usługi.
- **Dane diagnostyczne**: `GET /diag` zwraca informacje o urządzeniu i jego funkcjach.
- **Podgląd ekranu i sterowanie nim**: za pomocą uprawnień root, pomocnika lub usługi ułatwień dostępu. Zrzuty ekranu za pomocą usługi ułatwień dostępu wymagają systemu Android 11 lub nowszego.
- **Instalowanie składników**: tylko wersje ha-paneld lub minimalnej aplikacji mobilnej Home Assistant podpisane przez z góry określonego sygnatariusza.
- **Zainstaluj plik APK**: instalacja innych aplikacji z przesłanego pliku lub linku `https`. Wymaga uprawnień root lub pomocnika. W przypadku tych aplikacji sygnatariusz nie jest z góry ustalony, więc przed instalacją sprawdź wyświetlone dane sygnatariusza.
- **Tworzenie i przywracanie kopii zapasowych**: pełna kopia zapasowa może zawierać poufne dane konfiguracji. Jeśli masz uprawnienia root lub korzystasz z pomocnika, możesz też wybrać, czy uwzględnić dane logowania do aplikacji mobilnej Home Assistant. Używaj szyfrowanego formatu `.hpb`.

<a id="browser-checks"></a>

## Kontrole żądań z przeglądarki

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) chroni przed fałszowaniem żądań między witrynami (CSRF) i atakami typu DNS rebinding.

- **Zmiany** (`POST`, `PUT`, `PATCH`, `DELETE`): niepusty nagłówek `Origin` lub zastępujący go `Referer` musi odpowiadać nagłówkowi `Host` żądania. Jeśli wysłano którykolwiek z tych dwóch nagłówków, żądanie bez `Host` lub z niemożliwym do odczytania adresem źródłowym zostaje odrzucone. Żądania bez obu nagłówków przechodzą tę kontrolę, na przykład żądania curl i `rest_command` w Home Assistant.
- **Kontrola hosta**: obejmuje wszystkie metody HTTP. Żądania bez nagłówka `Host` przechodzą tę kontrolę, podobnie jak żądania z poniższymi nazwami. Inne nazwy są odrzucane, więc zamiast nich użyj adresu IP panelu.
  - Adresy IP, `localhost` i `*.local` (mDNS).
  - Nazwa hosta panelu i nazwa urządzenia, samodzielnie lub z domeną wyszukiwania Twojej sieci.
  - Nazwy wymienione w `http_allowed_hosts`.
- **Aktywne żądania `GET`** (przechwytywanie, uruchamianie podprocesu, próbkowanie lub odświeżanie informacji o sieci): żądanie z nagłówkiem `Sec-Fetch-Site` o wartości `cross-site` lub `same-site` zostaje odrzucone.
  - W pozostałych przypadkach podany `Origin` lub `Referer` musi odpowiadać nagłówkowi hosta.
  - Żądania wyglądające na wysłane przez przeglądarkę są odrzucane, jeśli nie zawierają żadnego z tych nagłówków. Żądania automatyzacji bez nagłówków przechodzą tę kontrolę.
- **Zwykłe żądania `GET`**: obowiązuje tylko kontrola hosta.

<a id="root-helper"></a>

## Pomocnik root

- **Wywołujący**: obie strony sprawdzają identyfikatory użytkowników (`SO_PEERCRED`). Serwer musi działać jako root, a klient jako ha-paneld lub root. Zwykła powłoka ADB nie uzyska dostępu.
- **Polecenia**: zwykłe polecenia są sprawdzane na podstawie listy dozwolonych poleceń i oczyszczane z niedozwolonych znaków. Jedno polecenie administracyjne, dostępne tylko dla wymienionych wywołujących, pozwala uruchomić dowolny program jako root z ograniczeniem czasu i ilości danych wyjściowych.
- **Dane logowania do aplikacji mobilnej Home Assistant**: tworzenie i przywracanie kopii zapasowej obejmuje tylko pakiet z listy dozwolonych pakietów i z góry określone pliki.

<a id="downloads"></a>

## Pobieranie

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) pobiera pliki APK wyłącznie przez HTTPS, również przy każdym przekierowaniu. Następnie weryfikacja sygnatariusza i pakietu blokuje podmieniony plik APK, z wyjątkiem instalacji za pomocą funkcji **Zainstaluj plik APK**.

W przypadku aktualizacji WebView adres URL HTTPS, wersja, suma kontrolna i skrót certyfikatu sygnatariusza są wbudowane w aplikację. Uruchomiona przez Ciebie aktualizacja zostanie przeprowadzona tylko wtedy, gdy zainstalowany dostawca WebView, sygnatariusz, wersja systemu Android, ABI i sposób instalacji są zgodne.

<a id="profiles"></a>

## Profile

Pliki profili są traktowane jako niezaufane dane. Mogą wybierać tylko sterowniki wbudowane w ha-paneld. Nie mogą nadawać uprawnień ani zawierać poleceń powłoki, poleceń pomocnika, kodu natywnego ani skryptów.

- **Panel Assistant 1.1**: funkcja **Sprawdź** weryfikuje poprawność pliku, ale nie ostrzega o ryzykownych ustawieniach. [Sprawdź, czy takie ustawienia występują](/pl/reference/profiles/architecture/#before-you-save-or-activate), zanim zapiszesz profil, ponieważ zapis może zaktualizować wszystkie panele korzystające z tego profilu.
- **Strona profilu w wersji 1.0**: podgląd wyróżnia ryzykowne deklaracje. Zapisywana treść YAML musi być identyczna z wyświetloną w podglądzie. Jest zapisywana jako niezmienna rewizja. Następnie aktywujesz dokładnie tę rewizję i jej skrót.
- **Uruchamianie**: w razie problemów aplikacja wraca do ostatniej sprawnej rewizji.
- **Sprzęt**: każdy sterownik sprawdza poprawność swoich parametrów istotnych dla bezpieczeństwa. Deklaracje nigdy nie zastępują bieżących kontroli uprawnień root, pomocnika ani sprzętu.

Zobacz [architekturę profili](/pl/reference/profiles/architecture/).
