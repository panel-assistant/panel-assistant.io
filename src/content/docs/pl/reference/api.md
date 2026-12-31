---
title: Sterowanie panelem i integracja z Home Assistant
description: Encje i usługi Home Assistant do automatyzacji panelu, strony panelu i informacje o wycofywaniu REST API.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatyzuj i monitoruj panel za pomocą jego encji i usług w Home Assistant. [REST API jest wycofywane](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatyzacja panelu z poziomu Home Assistant

- **Odtwarzanie dźwięku lub komunikatu.** Wywołaj `media_player.play_media` na encji Odtwarzacz multimediów, podając adres URL lub źródło multimediów. Ustaw `announce: true`, aby komunikat był słyszalny na tle odtwarzanego dźwięku.
- **Sterowanie odtwarzaniem.** Użyj `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` i `media_player.volume_mute`.
- **Ustawianie głośności.** Na panelu z głośnikiem użyj `media_player.volume_set`. Na panelu bez głośnika użyj `number.set_value` na encji liczbowej Głośność.
- **Sterowanie ekranem i pulpitem.** Użyj encji oświetlenia Ekran, encji tekstowych Nawiguj i Pulpit główny oraz przycisku Załaduj ponownie pulpit. Aby otworzyć pulpit, wywołaj `text.set_value` na encji Nawiguj, podając ścieżkę pulpitu, np. `/lovelace/cameras`.
- **Monitorowanie panelu.** Obserwuj czujnik Stan i [czujniki diagnostyczne](#diagnostic-sensors) zamiast odpytywać panel ze skryptu.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Aby odtwarzać dźwięk na kilku panelach, wymień wszystkie encje Odtwarzacz multimediów w polu `entity_id`.

Źródło dźwięku dostępne przez HTTPS wymaga certyfikatu zgodnego z adresem, któremu ufa system Android na panelu. Certyfikat z podpisem własnym jest odrzucany, chyba że na panelu zainstalowano certyfikat jego urzędu certyfikacji (CA). Zwykły HTTP działa w przypadku zaufanych źródeł we własnej sieci.

W Panel Assistant 1.1 z aplikacją panelu 1.1 panel ufa też certyfikatowi Twojej instancji Home Assistant.

<a id="home-assistant-entities"></a>

## Encje Home Assistant

Panel nie ma encji dla sprzętu, którego zgodnie z profilem urządzenia nie ma na panelu.

Większość encji ustawień jest domyślnie wyłączona. Włącz potrzebne encje na stronie urządzenia panelu w Home Assistant. Na stronie Konfiguracja panelu możesz udostępniać lub ukrywać odczyty wielu czujników.

Poniższe identyfikatory dotyczą angielskiej wersji Home Assistant, a `<panel>` to nazwa panelu w Home Assistant. Jeśli panel jest przypisany do obszaru, na początku identyfikatora znajduje się nazwa obszaru. Wcześniej dodane encje zachowują swoje identyfikatory, więc sprawdź identyfikator przed użyciem.

| Encja                                                              | Działanie                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `light.<panel>_screen`                                             | Włączanie i wyłączanie ekranu oraz regulacja jasności (od `0` do `255`) zgodnie ze schematem JSON dla oświetlenia w Home Assistant. Zależnie od profilu wyłączenie ekranu wyłącza podświetlenie, usypia system Android (jak na Meta Portal) lub przyciemnia ekran. Po wybudzeniu panelu chronionego PIN-em, wzorem lub hasłem może być konieczne jego odblokowanie. Profil korzystający ze ścieżki `keyevent` przyciemnia ekran takiego panelu zamiast go usypiać. |
| `light.<panel>_led`                                                | Dioda LED panelu z obsługą RGB lub tylko z regulacją jasności. Na niektórych panelach dostępne są też efekty.                                                                                                                                                                                                                                                                                                                                                      |
| `light.<panel>_button_backlight`                                   | Podświetlenie przycisków z regulacją jasności, jeśli profil je deklaruje.                                                                                                                                                                                                                                                                                                                                                                                          |
| `light.<panel>_button_led_1` do `button_led_4`                     | Diody LED przycisków, jeśli profil je deklaruje.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `switch.<panel>_relay_1` do `relay_4`                              | Przekaźniki, jeśli profil je deklaruje.                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `text.<panel>_navigate`                                            | Wysyła ścieżkę pulpitu do aktywnego renderera. Może to być wbudowany renderer lub osobna aplikacja pulpitu, która otrzymuje ścieżkę jako głęboki odnośnik.                                                                                                                                                                                                                                                                                                         |
| `text.<panel>_home_dashboard`                                      | Ścieżka używana przez akcje powrotu do pulpitu.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `number.<panel>_volume`                                            | Głośność komunikatów od `0` do `100` procent w strumieniu muzycznym systemu Android, tylko na panelu bez głośnika.                                                                                                                                                                                                                                                                                                                                                 |
| `event.<panel>_button`                                             | Zdarzenia przycisków sprzętowych, jeśli włączono przechwytywanie przez funkcje ułatwień dostępu systemu Android lub profil deklaruje zweryfikowaną ścieżkę obsługi przycisków.                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_illuminance`                                       | Natężenie oświetlenia otoczenia w luksach ze standardowego czujnika światła systemu Android.                                                                                                                                                                                                                                                                                                                                                                       |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Odczyty temperatury i wilgotności z czujnika udostępnianego przez system Android.                                                                                                                                                                                                                                                                                                                                                                                  |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Zastępują dwie powyższe encje, jeśli profil deklaruje wbudowany czujnik temperatury i wilgotności.                                                                                                                                                                                                                                                                                                                                                                 |
| `binary_sensor.<panel>_proximity`                                  | Wykrywanie obecności na podstawie kalibracji odległości (blisko/daleko). Stan jest nieznany, dopóki kalibracja panelu nie jest wiarygodna.                                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_proximity_level`                                   | Poziom zbliżenia od `0` (skalibrowana pozycja daleka) do `100` (skalibrowana pozycja bliska).                                                                                                                                                                                                                                                                                                                                                                      |
| `sensor.<panel>_zigbee_gateway_health`                             | Stan bramki i atrybuty diagnostyczne z usuniętymi danymi wrażliwymi na panelach obsługujących Zigbee.                                                                                                                                                                                                                                                                                                                                                              |
| `sensor.<panel>_storage_health`                                    | Stan pamięci masowej i SQLite z atrybutami dotyczącymi wolnego miejsca, przyrostu bazy danych i jej integralności.                                                                                                                                                                                                                                                                                                                                                 |
| `camera.<panel>_camera`                                            | Podgląd na żywo i zdjęcia przez RTSP. Domyślnie wyłączona. Włączenie z Home Assistant wymaga zatwierdzenia na panelu, a wyłączenie nie. Wymaga uprawnienia do korzystania z kamery w systemie Android i działającego wskaźnika użycia kamery.                                                                                                                                                                                                                      |
| `button.<panel>_reload_dashboard`                                  | Ponownie ładuje wbudowany renderer lub uruchamia ponownie wybraną aplikację pulpitu.                                                                                                                                                                                                                                                                                                                                                                               |
| `button.<panel>_reboot`                                            | Uruchamia ponownie panel, jeśli aplikacja ma dostęp do uprzywilejowanej ścieżki. Aplikacja odmawia ponownego uruchomienia panelu chronionego PIN-em, wzorem lub hasłem, ponieważ bez odblokowania panelu nie mogłaby się ponownie uruchomić.                                                                                                                                                                                                                       |
| `media_player.<panel>_media_player`                                | Głośnik panelu. Umożliwia odtwarzanie, wygłaszanie komunikatów, wstrzymywanie, wznawianie i zatrzymywanie odtwarzania oraz regulację głośności i wyciszanie.                                                                                                                                                                                                                                                                                                       |
| `sensor.<panel>_status`                                            | Stan opisany poniżej. Atrybuty to `reachable`, `connected`, `build`, `config_hash` i `home_assistant_state`.                                                                                                                                                                                                                                                                                                                                                       |
| `assist_satellite.<panel>`                                         | [Asystent głosowy](/pl/manage/voice-assistant/) na panelu z mikrofonem. Encja jest wyłączona, gdy asystent głosowy jest wyłączony. Jeśli włączysz tę encję, gdy panel jest połączony, włączy się też asystent głosowy. Jeśli wyłączysz ją samodzielnie, pozostanie wyłączona, dopóki jej nie włączysz.                                                                                                                                                             |

<a id="status-values"></a>

### Wartości stanu

- `online`
- `connected`: sesja jest aktywna, ale zapisany adres panelu nie odpowiada.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: panel jest zalogowany do innej instancji Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: od wersji Panel Assistant 1.1 oznacza, że panel nie ufa certyfikatowi Home Assistant.

<a id="diagnostic-sensors"></a>

### Czujniki diagnostyczne

Te czujniki są domyślnie wyłączone. Włącz wybrany czujnik na stronie urządzenia panelu w Home Assistant. Następnie wybierz ikonę obok niego na stronie Konfiguracja panelu, aby udostępnić jego odczyty.

Obejmują one:

- Czas ostatniego uruchomienia
- Użycie CPU, użycie pamięci i temperaturę SoC
- Adres IP, sieć Wi-Fi, siłę sygnału Wi-Fi i przerwy w działaniu Wi-Fi (24 h)

Panel Assistant 1.1 z aplikacją panelu w wersji 1.1 dodaje jeszcze dwie encje. Ich ikony znajdziesz w sekcji **Diagnostyka** na stronie Konfiguracja po wyświetleniu ustawień zaawansowanych.

- **Godzina uruchomienia aplikacji** zmienia się przy każdym uruchomieniu aplikacji panelu. Jeśli **Czas ostatniego uruchomienia** pozostaje bez zmian, Android działał bez przerwy.
- **Powód ostatniego zamknięcia aplikacji** wymaga Androida 11 lub nowszego. Może mieć wartość **Awaria**, **Mało pamięci** lub **Brak odpowiedzi**, a w Androidzie 14 lub nowszym także **Aktualizacja aplikacji**. Wartość **Nieznany** oznacza, że brakuje wpisu, jest on niejednoznaczny lub nie pasuje do żadnej kategorii.

<a id="added-in-panel-assistant-11"></a>

### Nowości w Panel Assistant 1.1

Te encje wymagają też aplikacji panelu 1.1.

| Encja                                                                               | Działanie                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Wyciszenie mikrofonu**                                                            | Przełącznik na panelu z mikrofonem, domyślnie publikowany. Zobacz [Asystent głosowy](/pl/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                                         |
| **Poziom hałasu w pomieszczeniu**                                                   | Czujnik publikowany domyślnie. Zgłasza odczyty tylko wtedy, gdy włączony jest **Czujnik hałasu w pomieszczeniu**.                                                                                                                                                                                                                                                                                                                   |
| **Czujnik hałasu w pomieszczeniu**, **Adaptacyjna głośność mowy**                   | Przełączniki, domyślnie wyłączone.                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Adaptacyjna głośność w cichym pomieszczeniu**                                     | Encja liczbowa, domyślnie wyłączona.                                                                                                                                                                                                                                                                                                                                                                                                |
| **Poziom baterii**, **Stan baterii**, **Temperatura baterii**, **Kondycja baterii** | Czujniki dostępne tylko na panelu z rzeczywistą baterią.                                                                                                                                                                                                                                                                                                                                                                            |
| **Podłączone zasilanie zewnętrzne**                                                 | Czujnik binarny dostępny tylko na panelu z rzeczywistą baterią.                                                                                                                                                                                                                                                                                                                                                                     |
| **Wolne miejsce na panelu**                                                         | Czujnik diagnostyczny wolnego miejsca w pamięci danych. Atrybuty pokazują, co zajmuje miejsce.                                                                                                                                                                                                                                                                                                                                      |
| **Zapis w pamięci na dobę**                                                         | Czujnik diagnostyczny pokazujący w MiB ilość danych zapisanych przez panel w pamięci w ciągu ostatniej doby. Pojawia się po dobie tylko na panelach, które mogą udostępniać te dane. Zobacz [Zapis danych w pamięci panelu](/pl/home-assistant/repairs/#panel-storage-writes).                                                                                                                                                      |
| **Identyfikuj**                                                                     | Przycisk, który na krótko wyświetla nazwę panelu na pełnym ekranie i włącza miganie jego diody LED. Dotknięcie panelu kończy identyfikację.                                                                                                                                                                                                                                                                                         |
| **Gest**                                                                            | Encja zdarzeń dla gestów, których akcje są wykonywane w Home Assistant. Zobacz [wbudowany renderer](/pl/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                                 |
| **Proxy Bluetooth**                                                                 | Przełącznik dostępny też na stronie Konfiguracja. Domyślnie zarówno encja, jak i sama funkcja są wyłączone. Przekazuje pakiety rozgłoszeniowe Bluetooth odbierane przez panel do integracji Bluetooth w Home Assistant. Od wersji 1.1.0-rc2 Home Assistant może też łączyć się z urządzeniami w pobliżu panelu, z wyjątkiem tych, które wymagają wcześniejszego sparowania. Wyłączenie tej opcji lub usunięcie panelu usuwa skaner. |
| **Ukryj paski systemowe Androida**                                                  | Przełącznik konfiguracyjny, domyślnie wyłączony.                                                                                                                                                                                                                                                                                                                                                                                    |
| **Opóźnienie po ostatnim dotknięciu**                                               | Liczbowa encja konfiguracyjna w sekundach, domyślnie wyłączona.                                                                                                                                                                                                                                                                                                                                                                     |
| **Zrzut ekranu**, **Bieżąca strona**                                                | Od wersji 1.1.0-rc2 kamera pokazująca obraz ekranu panelu i czujnik wskazujący otwartą stronę pulpitu. Obie encje są domyślnie wyłączone. Każdy, kto ma dostęp do encji Zrzut ekranu, może zobaczyć ekran panelu.                                                                                                                                                                                                                   |
| **Powiększenie pulpitu**, **Maksymalna jasność w trybie automatycznym**             | Od wersji 1.1.0-rc2 encje liczbowe do konfiguracji wartości procentowych, domyślnie wyłączone. Aby automatyczna regulacja jasności uwzględniała ustawiony limit, potrzebny jest czujnik światła.                                                                                                                                                                                                                                    |
| **Uruchom ponownie aplikację pulpitu**                                              | Od wersji 1.1.0-rc2 przycisk domyślnie wyłączony. Zobacz [wymagania](/pl/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                                               |

<a id="the-panels-own-pages-and-endpoints"></a>

## Własne strony i punkty końcowe panelu

Wybierz **Odwiedź** na stronie urządzenia panelu w Home Assistant, aby otworzyć panel na pasku bocznym. Jeśli Home Assistant nie może połączyć się z panelem, odnośnik **Odwiedź** prowadzi do własnego adresu panelu.

Możesz też wpisać adres panelu w przeglądarce, np. `http://<panel>:8888/`. Domyślny port to `8888`.

| Ścieżka                      | Przeznaczenie                                                                                                                                                                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                          | Stan, możliwości, diagnostyka i podgląd pulpitu. Pole `configuration_url` urządzenia wskazuje tę stronę tylko wtedy, gdy Home Assistant nie może połączyć się z panelem.                                                                                                             |
| `/setup`                     | Konfiguracja przy pierwszym uruchomieniu i po resecie obejmuje tożsamość, połączenie, renderer, pulpit główny i filtr encji.                                                                                                                                                         |
| `/configure`                 | Ustawienia renderera i zachowania panelu.                                                                                                                                                                                                                                            |
| `/profiles`                  | W aplikacji panelu 1.0 wybór i przeglądanie profili urządzenia oraz tworzenie plików YAML. W aplikacji panelu 1.1 strona zwraca `404` w odpowiedzi na bezpośrednie żądanie, które do niej dotrze. W Panel Assistant 1.1 wybierz w Home Assistant **Wszystkie panele** → **Profile**. |
| `/entities`                  | Uczenie się encji przez wbudowany renderer, reguły i ich nadpisywanie. Zwraca `410`, gdy filtrem zarządza Panel Assistant 1.1. Wybierz w Home Assistant **Wszystkie panele** → **Filtr encji**.                                                                                      |
| `/install`                   | Oprogramowanie, kopie zapasowe, przywracanie i konserwacja.                                                                                                                                                                                                                          |
| `/logs`                      | W aplikacji panelu 1.0 bieżące logi aplikacji z usuniętymi danymi wrażliwymi. W Panel Assistant 1.1 wybierz w Home Assistant **Wszystkie panele** → **Logi**.                                                                                                                        |
| `/health` i `/api/v1/health` | Jednowierszowy [raport o stanie panelu](#the-health-line).                                                                                                                                                                                                                           |
| `/diag` i `/api/v1/diag`     | Raport diagnostyczny w zwykłym tekście. Przejrzyj go przed udostępnieniem.                                                                                                                                                                                                           |
| `/ui`                        | Gniazdo używane przez własne strony panelu. Nie jest interfejsem skryptowym i może się zmieniać między wydaniami.                                                                                                                                                                    |

Utrzymuj usługę HTTP panelu w zaufanej sieci i nie wystawiaj jej bezpośrednio do internetu. Zobacz [dokumentację bezpieczeństwa](/pl/reference/security/).

Otwórz odnośnik do logowania ze strony Konfiguracja w prywatnym oknie przeglądarki, aby uniknąć wpisywania danych logowania do Home Assistant na panelu. W ciągu dziesięciu minut logowanie musi przekierować Cię z powrotem na ten sam adres panelu.

<a id="the-health-line"></a>

### Wiersz ze stanem panelu

| Pole                                 | Znaczenie                                                                                                                                                                                                                                                      |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` lub `connection_lost`. Stan `connection_lost` oznacza zerwanie połączenia bez powiadomienia o zamknięciu.                                                                                                 |
| `ha_reason=<reason>`                 | Zawsze wysyłane razem z `ha`. Możliwe wartości to `restart`, `host_reboot`, `core_update` lub `unknown`.                                                                                                                                                       |
| `ha_net=<verdict>`                   | Ocena połączenia z Home Assistant na podstawie pomiarów. Możliwe wyniki to stan prawidłowy, ostrzeżenie lub stan poważny. Przez pierwsze trzy minuty po uruchomieniu aplikacji zgłaszane jest tylko `ha_net=settling`.                                         |
| `ha_resp=<healthy\|warning\|severe>` | Szybkość odpowiedzi Home Assistant. Ostrzeżenie oznacza, że czas oczekiwania na ponad 5% odpowiedzi (co najmniej dwie) przekroczył 250 ms. Dla stanu poważnego obowiązuje ta sama reguła z progiem 1000 ms. Ta ocena nigdy nie wywołuje ostrzeżenia na panelu. |
| `ha_net_p95=<ms>`                    | 95. percentyl czasu przesyłania pakietów testowych WebSocket w obie strony lub `-1`, jeśli nie otrzymano żadnej odpowiedzi.                                                                                                                                    |
| `ha_net_n=<count>`                   | Liczba prób w oknie pomiarowym.                                                                                                                                                                                                                                |
| `ha_net_miss=<count>`                | Liczba prób bez odpowiedzi.                                                                                                                                                                                                                                    |
| `ha_net_age=<ms>`                    | Czas od ostatniej próby, która otrzymała odpowiedź, lub `-1`, jeśli żadna jej nie otrzymała.                                                                                                                                                                   |

Pola `ha_net` i `ha_resp` pojawiają się po zalogowaniu panelu do Home Assistant i pozostają widoczne podczas ponownego nawiązywania połączenia. Nie są wyświetlane, gdy żadna funkcja panelu nie potrzebuje połączenia lub panel zrezygnował z prób jego nawiązania.

Pole `ha_net` opiera się na sześciu ostatnich seriach prób ICMP echo (ping) i uwzględnia opóźnienie oraz utratę pakietów. Jeśli ping nie jest obsługiwany lub nigdy nie otrzymał odpowiedzi, podstawą oceny są próby WebSocket z pięciu minut:

- **Ostrzeżenie:** brak odpowiedzi na ponad 5% prób (co najmniej dwie).
- **Stan poważny:** dwie kolejne próby bez odpowiedzi.

Nieudane próby wynikające z działania Home Assistant, np. z ponownego uruchomienia lub obciążenia serwera, nie są liczone jako utrata pakietów.

<a id="network-lines-in-the-diagnostics-report"></a>

### Wiersze dotyczące sieci w raporcie diagnostycznym

| Wiersz                                         | Znaczenie                                                                                                                                                                                                                           |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                 | Oceny `ha_net` i `ha_resp` bez adresu Home Assistant, nazwy sieci ani pojedynczych próbek.                                                                                                                                          |
| `[ha-path-probe]`                              | Wynik próby ping. `state=unsupported` oznacza, że system Android nie pozwala aplikacji wysyłać prób ping. `state=unproven` oznacza, że żadna próba ping nie otrzymała jeszcze odpowiedzi. Nie jest to liczone jako utrata pakietów. |
| `family=ipv4`, `family=ipv6` lub `family=none` | Część wiersza `[ha-path-probe]` określająca rodzinę adresów połączenia z Home Assistant. `none` oznacza nieznaną rodzinę.                                                                                                           |

<a id="the-rest-api-is-deprecated"></a>

## REST API jest wycofywane

REST API pod `/api/v1` jest wycofywane. Jeśli skrypt wysyła żądania do panelu pod te adresy, użyj zamiast nich [encji i usług panelu w Home Assistant](#automating-a-panel-from-home-assistant).

| Odpowiedź | Pole `error` w JSON | Kiedy                                   |
| --------- | ------------------- | --------------------------------------- |
| `410`     | `gone`              | Ścieżka została wycofana.               |
| `403`     | `rest_api_off`      | Ustawienie **REST API** jest wyłączone. |

W aplikacji panelu 1.1 opcja **REST API** jest domyślnie wyłączona, gdy panelem zaczyna zarządzać Panel Assistant 1.1. Raport o stanie panelu i diagnostyka pozostają dostępne, ale nadal podlegają odrębnym kontrolom. Nadal obsługiwane są też żądania z samego panelu i odczyty, do których ma uprawnienia Panel Assistant.

Gdy opcja **REST API** jest wyłączona, wbudowane strony są dostępne z innego urządzenia tylko do odczytu. Zmiany wprowadzaj na samym panelu lub na pasku bocznym Panel Assistant.

Jeśli przywracanie z kopii zapasowej nie zostanie ukończone, opcja **REST API** zostanie włączona. Po ukończeniu przywracania ustawienie pozostanie bez zmian. Zobacz [Jeśli przywracanie nie zostanie ukończone](/pl/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Parowanie i wykrywanie

Panel ogłasza w Twojej sieci usługę `_ha-paneld._tcp.local.` wraz z wersją, możliwościami, trasą i przyjazną nazwą. Diagnostyka ostrzega, jeśli ogłoszenie zniknie, a ponowne próby zakończą się niepowodzeniem.
