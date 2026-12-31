---
title: Format profilu i zgodność
description: Omówienie pól, wartości i limitów profili paneli w schemacie 2 oraz reguł dopasowania i zgodności stosowanych przez aplikację panelu.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Zacznij od [minimalnego przykładu przygotowanego przez społeczność](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) i edytuj opisane poniżej pola. Następnie sprawdź plik na panelu, który będzie z niego korzystać:

- **Panel Assistant 1.1 z aplikacją panelu 1.1:** otwórz **Wszystkie panele** → **Profile**. Wybierz panel w polu **Sprawdź na**, a następnie wybierz **Sprawdź**.
- **Aplikacja panelu 1.0:** otwórz stronę **Profil** na panelu i wybierz **Sprawdź poprawność YAML**.

Sprawdź plik w tej wersji aplikacji, która będzie aktywować profil. Ta strona zawiera ogólne informacje. Wszystkie pola i dozwolone wartości określają schemat i katalog sterowników danej wersji. Pełną instrukcję znajdziesz w artykule [Profile paneli używane podczas działania](/pl/reference/profiles/).

Jeśli sprawdzanie się nie powiedzie, odszukaj pole i wiersz wskazane w komunikacie o błędzie, korzystając z podanej ścieżki pola. Zobacz [Nie można zaimportować pliku YAML](/pl/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Zasady zapisu

- Nazwy pól zapisuj małymi literami w formacie `snake_case`. Wielkość liter w wartościach ma znaczenie, chyba że opis pola stanowi inaczej.
- Pola nieznane aplikacji panelu, powtórzone klucze, aliasy i klucze rekurencyjne są błędami.
- Tagi YAML nie mogą tworzyć obiektów. Wyrażenia regularne nie są obsługiwane.
- Pola wymagane nie mogą mieć wartości null. Jeśli nie znasz wartości pola opcjonalnego, pomiń je.
- Puste ciągi, listy lub mapy, zero i `false` mogą dawać inny wynik niż pominięcie pola.

<a id="syntax-and-storage-quotas"></a>

### Limity składni i przechowywania

| Zakres                                              | Limit                                                   |
| --------------------------------------------------- | ------------------------------------------------------- |
| Jedna surowa rewizja YAML                           | 128 KiB danych w kodowaniu UTF-8.                       |
| Liczba dokumentów YAML                              | Dokładnie jeden. Puste dane wejściowe są nieprawidłowe. |
| Aliasy YAML                                         | Zero.                                                   |
| Zagnieżdżenie                                       | Najwyżej 20 poziomów kolekcji.                          |
| Praca parsera                                       | Najwyżej 20 000 zdarzeń parsera.                        |
| Jedna mapa lub lista                                | Najwyżej 512 wpisów. Niektóre pola mają niższy limit.   |
| Jeden ciąg                                          | Najwyżej 16 384 znaki. Niektóre pola mają niższy limit. |
| Profile importowane na panelu                       | Najwyżej 128 rewizji.                                   |
| Jeden identyfikator importowanego profilu na panelu | Najwyżej 16 rewizji.                                    |
| Miejsce na importowany YAML na panelu               | Łącznie najwyżej 4 MiB.                                 |

Ostatnie trzy limity nie dotyczą biblioteki Home Assistant. Aby zwolnić miejsce na panelu, zobacz [Lokalny katalog profili jest pełny](/pl/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Tożsamość i wersje

Wybierz stały `id`. Jeśli nazwa modelu może kolidować z inną, dodaj prefiks, np. `org.example.wallpanel-x1`.

Zwiększaj `version` przy każdej zmianie profilu. Pozostaw `schema` ustawione na `2`. Jeśli udostępniasz profil, stosuj wersjonowanie semantyczne:

- patch — bez zmian w dopasowaniu ani działaniu,
- minor — dodatkowe funkcje, nowy zgodny wariant firmware lub bezpieczniejsze zalecenie,
- major — zmiana danych identyfikacyjnych używanych do dopasowania, sterowników lub wymaganych uprawnień albo dowolna inna zmiana wymagająca migracji.

<a id="fields"></a>

## Pola

Klucze oznaczone jako „Wymagane” muszą występować w profilu, a w przypadku pola `[]` w każdym elemencie listy. Samo oznaczenie „Opcjonalne” oznacza brak wartości domyślnej. W większości pól opcjonalnych wartość null działa tak samo jak pominięcie klucza.

„Zwykły tekst” oznacza niepusty ciąg, który nie składa się wyłącznie z białych znaków i nie zawiera znaków sterujących C0 ani DEL.

Następujące pola opcjonalne nie mogą mieć wartości null:

- `metadata.maturity`,
- `field` i `op` predykatu,
- `desired_state` i `importance` pakietu.

Liczby całkowite muszą mieścić się w zakresie 32-bitowej liczby całkowitej ze znakiem. W polach zmiennoprzecinkowych pozostałe liczby muszą być skończonymi 32-bitowymi liczbami zmiennoprzecinkowymi.

<a id="root-fields"></a>

### Pola główne

| Pole           | Obecność                   | Typ i walidacja                                                                                                                                                                                                                                            |
| -------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Wymagane                   | Liczba całkowita, dokładnie `2`.                                                                                                                                                                                                                           |
| `id`           | Wymagane                   | Ciąg od 1 do 128 znaków. Dozwolone są małe litery ASCII i cyfry, a `.` lub `-` tylko wewnątrz ciągu. `..` jest zabronione.                                                                                                                                 |
| `version`      | Wymagane                   | Dokładnie trzy części rozdzielone kropkami, każda to `0` lub od 1 do 9 cyfr bez początkowego zera. Opcjonalne identyfikatory wersji wstępnej rozdzielone kropkami mogą zawierać litery ASCII, cyfry i `-`. Sufiks metadanych kompilacji jest niedozwolony. |
| `display_name` | Wymagane                   | Ciąg od 1 do 100 znaków, w tym co najmniej jeden znak inny niż biały.                                                                                                                                                                                      |
| `soc_class`    | Wymagane                   | Ogólna etykieta rodziny układów. Ciąg od 1 do 100 znaków, w tym co najmniej jeden znak inny niż biały.                                                                                                                                                     |
| `soc`          | Opcjonalne                 | Mapa.                                                                                                                                                                                                                                                      |
| `metadata`     | Wymagane                   | Mapa.                                                                                                                                                                                                                                                      |
| `requires`     | Wymagane                   | Mapa.                                                                                                                                                                                                                                                      |
| `match`        | Wymagane                   | Mapa.                                                                                                                                                                                                                                                      |
| `platform`     | Wymagane                   | Mapa.                                                                                                                                                                                                                                                      |
| `hardware`     | Wymagane                   | Mapa.                                                                                                                                                                                                                                                      |
| `sensors`      | Opcjonalne, domyślnie `{}` | Mapa.                                                                                                                                                                                                                                                      |
| `identity`     | Opcjonalne, domyślnie `{}` | Mapa.                                                                                                                                                                                                                                                      |
| `input`        | Opcjonalne, domyślnie `{}` | Mapa.                                                                                                                                                                                                                                                      |
| `cpu`          | Opcjonalne, domyślnie `{}` | Mapa.                                                                                                                                                                                                                                                      |
| `display`      | Opcjonalne, domyślnie `{}` | Mapa.                                                                                                                                                                                                                                                      |
| `provisioning` | Wymagane                   | Mapa.                                                                                                                                                                                                                                                      |

<a id="metadata-and-requires"></a>

### `metadata` i `requires`

| Pole                        | Obecność                      | Typ i walidacja                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Wymagane                      | Ciąg od 1 do 100 znaków, w tym co najmniej jeden znak inny niż biały.                                                                                                                                                                                                                                                                                           |
| `metadata.source`           | Opcjonalne                    | Bezwzględny adres URL HTTPS, najwyżej 500 znaków, z niepustą nazwą hosta i bez danych użytkownika.                                                                                                                                                                                                                                                              |
| `metadata.links`            | Opcjonalne, domyślnie `[]`    | Lista najwyżej ośmiu linków służących tylko do wyświetlania. Adresy URL i etykiety muszą być unikalne, a link nie może powtarzać `metadata.source`.                                                                                                                                                                                                             |
| `metadata.links[].label`    | Wymagane                      | Ciąg od 1 do 48 znaków, w tym co najmniej jeden znak inny niż biały, bez znaków sterujących ani znaków formatujących Unicode.                                                                                                                                                                                                                                   |
| `metadata.links[].url`      | Wymagane                      | Te same reguły co dla `metadata.source`.                                                                                                                                                                                                                                                                                                                        |
| `metadata.license`          | Wymagane                      | Co najmniej jeden identyfikator w stylu SPDX o długości od 1 do 64 znaków pasujący do `[A-Za-z0-9][A-Za-z0-9.+-]*`. Identyfikatory rozdzielaj wyłącznie przez `AND` lub `OR`. Nawiasy, `WITH` i tekst opisowy są niedozwolone.                                                                                                                                  |
| `metadata.maturity`         | Opcjonalne, domyślnie `draft` | `draft`, `experimental` lub `verified`.                                                                                                                                                                                                                                                                                                                         |
| `metadata.tested_firmware`  | Opcjonalne, domyślnie `[]`    | Lista maksymalnie 32 ciągów po maksymalnie 120 znaków każdy. Każdy musi zawierać co najmniej jeden znak inny niż biały.                                                                                                                                                                                                                                         |
| `metadata.limitations`      | Opcjonalne, domyślnie `[]`    | Lista maksymalnie 32 ciągów po maksymalnie 500 znaków każdy. Każdy musi zawierać co najmniej jeden znak inny niż biały.                                                                                                                                                                                                                                         |
| `requires.min_core_version` | Opcjonalne                    | Numer wersji o długości najwyżej 64 znaków. Zawiera od 1 do 4 części numerycznych rozdzielonych kropkami, po 1 do 6 cyfr każda. Opcjonalny sufiks wersji wstępnej składa się z części rozdzielonych kropkami i może zawierać litery i cyfry ASCII oraz `-`. Aplikacja panelu musi mieć tę samą lub nowszą wersję, z uwzględnieniem kolejności wersji wstępnych. |
| `requires.drivers`          | Wymagane                      | Lista identyfikatorów sterowników rdzenia. Nieznane identyfikatory są błędami. Nieużywany sterownik powoduje ostrzeżenie. Zobacz [tabelę sterowników](#conditional-driver-requirements).                                                                                                                                                                        |

Metadane nie mogą wpływać na dopasowanie, sterowniki, dostęp ani działanie.

### `soc`

Dodawaj tylko informacje potwierdzone w publicznie dostępnym źródle lub na podstawie danych ze sprzętu.

| Pole                           | Obecność                      | Typ i walidacja                                                                                                              |
| ------------------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Wymagane, gdy występuje `soc` | Zwykły tekst, od 1 do 100 znaków.                                                                                            |
| `soc.introduced_year`          | Opcjonalne                    | Liczba całkowita od 1970 do 2100. Podaj rok wprowadzenia SoC, a nie panelu.                                                  |
| `soc.cpu_cores`                | Opcjonalne, domyślnie `[]`    | Najwyżej osiem grup rdzeni według architektury i łącznie 256 rdzeni. Pusta lista oznacza, że układ rdzeni CPU jest nieznany. |
| `soc.cpu_cores[].architecture` | Wymagane                      | Zwykły tekst, od 1 do 64 znaków. Wartość musi być unikalna bez uwzględniania wielkości liter.                                |
| `soc.cpu_cores[].count`        | Wymagane                      | Liczba całkowita od 1 do 128.                                                                                                |

### `match`

Profil pasuje, gdy pasuje dowolna grupa w `match.any`. Wszystkie predykaty (testy pojedynczych pól) na liście `all` danej grupy muszą być spełnione. Wystarczy dopasowanie jednej z wartości `values` predykatu.

Zapisuj wartości małymi literami, ponieważ aplikacja panelu najpierw zamienia litery w danych kompilacji panelu na małe.

Na panelu z aplikacją 1.0 i profilem Generic opcja [Wygeneruj szkic dla urządzenia](/pl/reference/profiles/#starting-from-generic) zapisuje wartości odczytane z panelu. W Panel Assistant 1.1 otwórz **Wszystkie panele** → **Profile** i wybierz panel w sekcji **Narzędzia panelu**. Zobaczysz wersję produktu, model i urządzenie.

| Pole                       | Obecność                       | Typ i walidacja                                                                                                                                                                                                                                                                                                                          |
| -------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Wymagane                       | Liczba całkowita od 0 do 1000. Rozstrzyga remisy po porównaniu priorytetów grup.                                                                                                                                                                                                                                                         |
| `match.fallback`           | Wymagane                       | Wartość logiczna. `true` jest dozwolone tylko dla wbudowanego profilu `generic`.                                                                                                                                                                                                                                                         |
| `match.any`                | Wymagane                       | Lista najwyżej 64 obiektów grup. Tylko wbudowany profil Generic może mieć pustą listę.                                                                                                                                                                                                                                                   |
| `match.any[].priority`     | Wymagane                       | Liczba całkowita od 0 do 1000. Porównywana przed priorytetem profilu.                                                                                                                                                                                                                                                                    |
| `match.any[].all`          | Wymagane                       | Lista od 1 do 8 obiektów predykatów.                                                                                                                                                                                                                                                                                                     |
| `match.any[].all[].field`  | Opcjonalne, domyślnie `model`  | `model`, `device`, `product_version` lub `build_display`. Aplikacja panelu w wersji 1.0.10 i nowszych akceptuje także `smatek_show_navigationbar`. Aplikacja panelu 1.1 akceptuje również `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` i `product`. |
| `match.any[].all[].op`     | Opcjonalne, domyślnie `equals` | `equals`, `starts_with` lub `contains`. Aplikacja panelu 1.1 akceptuje także `not_equals`. W wersji 1.1 grupa wymaga co najmniej jednego predykatu, który nie używa `not_equals`.                                                                                                                                                        |
| `match.any[].all[].values` | Wymagane                       | Lista od 1 do 32 wartości zapisanych małymi literami jako zwykły tekst, każda o długości najwyżej 100 znaków.                                                                                                                                                                                                                            |

Nadaj grupie dokładnie dopasowującej produkt wyższy priorytet niż ogólnej grupie awaryjnej. Sama wspólna nazwa, np. `px30`, `rk3326`, `rk3566` lub `rk3576`, nie wystarcza do uzasadnienia użycia funkcji sterowania właściwych dla konkretnego sprzętu.

<a id="platform-and-hardware"></a>

### `platform` i `hardware`

Wiele ustawień w tej sekcji, w tym wyłączanie ekranu i obsługa przekaźników, wymaga też wpisu w `requires.drivers`. Zobacz [tabelę sterowników](#conditional-driver-requirements).

| Pole                                     | Obecność                         | Typ i walidacja                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Wymagane                         | `none`, `android` lub `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `platform.app_can_su`                    | Wymagane                         | Wartość logiczna. Musi mieć wartość `false`, gdy `su_form` to `none`. Przy `android` lub `toolbox` również może mieć wartość `false`.                                                                                                                                                                                                                                                                                                                                                                             |
| `platform.has_recents`                   | Opcjonalne, domyślnie `true`     | Wartość logiczna.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `platform.has_native_navbar`             | Opcjonalne                       | Wartość logiczna. Zastępuje wynik sprawdzenia przez aplikację panelu. Pomiń to pole, aby zachować sprawdzanie.                                                                                                                                                                                                                                                                                                                                                                                                    |
| `platform.launcher.vendor_home_packages` | Opcjonalne, domyślnie puste      | Lista najwyżej 8 nazw pakietów Androida, bez duplikatów. Wymienia aplikacje ekranu głównego producenta, które nie są szufladami aplikacji. Przycisk Launcher na pasku nawigacyjnym je pomija, a gdy nic innego nie pasuje, otwiera Launcher panelu.                                                                                                                                                                                                                                                               |
| `hardware.led`                           | Wymagane                         | Mapa.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.led.mechanism`                 | Wymagane                         | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` lub `sysfs-daemon`. Od wersji 1.1.0-rc2 także `sysfs` ze ścieżkami diod LED w `hardware.led.sysfs`. Mechanizmy działające wyłącznie przez demona są odrzucane, gdy `platform.app_can_su` to `true`.                                                                                                                                                                                                                                                   |
| `hardware.led.transfer`                  | Opcjonalne, domyślnie `identity` | Krzywa przenoszenia, np. `identity`, `rk3576-four-bit`, `perceptual`, `gamma` lub zmierzone punkty `points`. Parametry znajdziesz w udostępnianym schemacie.                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.screen_off`                    | Wymagane                         | Sterownik wyłączania ekranu, np. `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` lub `accessibility-lock` (od wersji 1.0.9). `vendor-rpc` wymaga także `platform.launcher.vendor_service`, czyli mapy zawierającej `activity` aplikacji producenta (np. `com.example.app/.MainActivity`) i lokalny port TCP `port`. Wymagania dotyczące dostępu i wybudzania zależą od sterownika. Sprawdź udostępniany schemat i przetestuj działanie na sprzęcie. |
| `hardware.has_button_backlight`          | Opcjonalne, domyślnie `false`    | Wartość logiczna. `true` włącza podświetlenie przycisków za pośrednictwem usługi pomocniczej.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.local_wake`                    | Opcjonalne                       | Unikalne wartości określające, co wybudza całkowicie wygaszony panel. Do wyboru są `touch`, `proximity` (machnięcie ręką po kalibracji) i `button` (przycisk sprzętowy). Pomiń pole, jeśli nie znasz tych sposobów. Pusta lista lub null oznacza, że panel wybudza wyłącznie Home Assistant.                                                                                                                                                                                                                      |
| `hardware.zigbee_gateway_dir`            | Opcjonalne                       | Tylko `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.relay_base`                    | Opcjonalne                       | Jedna ze ścieżek `/sys/class/relay`, `/sys/class/st_relay` lub `/sys/class/strelay`. Aplikacja panelu w wersji 1.0.7 i nowszych akceptuje także `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                     |
| `hardware.relay_base_fallbacks`          | Opcjonalne, domyślnie `[]`       | Lista najwyżej trzech unikalnych ścieżek z tego samego zestawu, bez powtarzania `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.relay_polarity`                | Opcjonalne, domyślnie `normal`   | Aplikacja panelu w wersji 1.1 i nowszych. `normal` (1 oznacza włączenie) lub `inverted` (0 oznacza włączenie). Błędna wartość odwraca działanie wszystkich przekaźników.                                                                                                                                                                                                                                                                                                                                          |
| `hardware.button_led_gpio_base`          | Opcjonalne                       | Liczba całkowita od 0 do 4092 oznaczająca pierwszy z czterech GPIO.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `hardware.camera`                        | Opcjonalne                       | Wartość logiczna. Pomiń pole, aby używać kamer wykrytych przez Androida. `true` proponuje kamerę, nawet jeśli Android żadnej nie wykrywa. `false` ją ukrywa. Przechwytywanie obrazu zawsze wymaga wskaźnika ekranowego. Przy wyłączonym ekranie musi też świecić dioda LED. W przeciwnym razie przechwytywanie obrazu zostaje przerwane.                                                                                                                                                                          |
| `hardware.microphone`                    | Opcjonalne                       | `true` deklaruje mikrofon, którego obecność potwierdzono. `false` go ukrywa. Pomiń pole, aby po sprawdzeniu nagrywania używać mikrofonu wykrytego przez Androida.                                                                                                                                                                                                                                                                                                                                                 |
| `hardware.camera_lens_offset_px`         | Opcjonalne                       | Liczba całkowita określająca odległość w pikselach ekranu od górnej krawędzi aktywnego obszaru wyświetlacza w górę do środka obiektywu. Ustala położenie wskaźnika użycia kamery. Jeśli nie masz pomiaru, pomiń pole. Wskaźnik użyje wtedy wartości domyślnej.                                                                                                                                                                                                                                                    |
| `hardware.touch_click_gain`              | Opcjonalne, domyślnie `0.2`      | Liczba od 0,05 do 1,0 określająca mnożnik głośności dźwięku dotknięcia.                                                                                                                                                                                                                                                                                                                                                                                                                                           |

<a id="sensors-and-identity"></a>

### `sensors` i `identity`

| Pole                            | Obecność                             | Typ i walidacja                                                                                                                |
| ------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `sensors.proximity_technology`  | Opcjonalne                           | Zwykły tekst, od 1 do 100 znaków. Deklaruje czujnik zbliżeniowy Androida.                                                      |
| `sensors.proximity_gpio`        | Opcjonalne                           | Liczba całkowita od 0 do 4095. Wymaga uprawnień roota.                                                                         |
| `sensors.light_technology`      | Opcjonalne                           | Zwykły tekst, od 1 do 100 znaków. Deklaruje czujnik światła Androida.                                                          |
| `sensors.vi530x`                | Opcjonalne, domyślnie `false`        | Wartość logiczna. Czujnik odległości VI530x mierzący czas przelotu sygnału. Wymaga uwierzytelnionej usługi pomocniczej.        |
| `sensors.cht8305`               | Opcjonalne, domyślnie `false`        | Wartość logiczna. Czujnik warunków klimatycznych w pomieszczeniu zgodny z CHT8305. Wymaga uwierzytelnionej usługi pomocniczej. |
| `sensors.room_temp_offset_c`    | Opcjonalne, domyślnie `0.0`          | Skończona liczba od -30 do 30 °C.                                                                                              |
| `identity.manufacturer`         | Opcjonalne                           | Zwykły tekst, od 1 do 100 znaków. Po pominięciu pola producent jest wykrywany automatycznie.                                   |
| `identity.model`                | Opcjonalne                           | Zwykły tekst, od 1 do 100 znaków. Po pominięciu pola model jest wykrywany automatycznie.                                       |
| `identity.model_label_strategy` | Opcjonalne, domyślnie `display-name` | `display-name` lub `nspanel-product-version`.                                                                                  |

`nspanel-product-version` odczytuje wariant NSPanel i etykietę firmware z wersji produktu panelu.

`sensors.proximity_calibration` może dostarczyć zmierzone domyślne wartości kalibracji dla obsługiwanych źródeł działających na panelu.

Aplikacja nadal akceptuje, ale ignoruje cztery wycofane klucze: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` i `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` i `display`

| Pole                                | Obecność                                    | Typ i walidacja                                                                                                                                                                                                          |
| ----------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `input.evdev_buttons`               | Opcjonalne, domyślnie `[]`                  | Lista najwyżej 32 obiektów mapowania evdev. Powtórzone pary `(sw, code)` są odrzucane nawet przy różnych węzłach. Mapowania o różnych wartościach `device_name` mogą używać tej samej pary.                              |
| `input.evdev_buttons[].node`        | Wymagane, jeśli nie ustawiono `device_name` | Ciąg pasujący do `/dev/input/eventN`, gdzie `N` to od 1 do 3 cyfr.                                                                                                                                                       |
| `input.evdev_buttons[].device_name` | Wymagane, jeśli nie ustawiono `node`        | Dokładna nazwa urządzenia wejściowego Androida, najwyżej 128 znaków. Zdarzenia klawiszy docierają przez `AccessibilityService` Androida, bez usługi pomocniczej. Nie można łączyć z `node`, `grab: true` ani `sw: true`. |
| `input.evdev_buttons[].code`        | Wymagane                                    | Kod wejścia lub przełącznika w systemie Linux, liczba całkowita od 1 do 767.                                                                                                                                             |
| `input.evdev_buttons[].grab`        | Wymagane                                    | Wartość logiczna. true żąda wyłącznego dostępu przez `EVIOCGRAB`.                                                                                                                                                        |
| `input.evdev_buttons[].event_type`  | Wymagane                                    | Ciąg najwyżej 64 znaków pasujący do `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                                |
| `input.evdev_buttons[].sw`          | Opcjonalne, domyślnie `false`               | Wartość logiczna. false wybiera `EV_KEY`, true wybiera `EV_SW`.                                                                                                                                                          |
| `input.evdev_buttons[].release`     | Opcjonalne, domyślnie `false`               | Wartość logiczna. true zgłasza także zwolnienie klawisza jako wartość `event_type` z dopisanym `_RELEASED`.                                                                                                              |
| `cpu.governors`                     | Opcjonalne                                  | Mapa, której jedyne dozwolone klucze to `Performance`, `Efficiency` i `Auto`. Każda wartość to nazwa mechanizmu zarządzania częstotliwością CPU o długości od 1 do 32 znaków, zgodna z wzorcem `[a-z][a-z0-9_-]*`.       |
| `display.physical_ppi`              | Opcjonalne                                  | Liczba całkowita od 50 do 1000.                                                                                                                                                                                          |

### `provisioning`

| Pole                                          | Obecność                                                  | Typ i walidacja                                                                                                                                                                                                |
| --------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Wycofane                                                  | Akceptowane i ignorowane.                                                                                                                                                                                      |
| `provisioning.software`                       | Opcjonalne, domyślnie `{}`                                | Mapa.                                                                                                                                                                                                          |
| `provisioning.software.webview.artifact`      | Wymagane, gdy występuje `provisioning.software.webview`   | Identyfikator z poniższej tabeli.                                                                                                                                                                              |
| `provisioning.software.companion.max_version` | Wymagane, gdy występuje `provisioning.software.companion` | Ta sama składnia i limit długości co w `requires.min_core_version`.                                                                                                                                            |
| `provisioning.display.density`                | Opcjonalne                                                | Liczba całkowita od 80 do 640 dpi lub `nspanel-variant`.                                                                                                                                                       |
| `provisioning.display.font_scale`             | Opcjonalne                                                | Skończona liczba od 0,5 do 1,5.                                                                                                                                                                                |
| `provisioning.packages`                       | Opcjonalne, domyślnie `[]`                                | Lista najwyżej 128 obiektów pakietów.                                                                                                                                                                          |
| `provisioning.packages[].package`             | Wymagane                                                  | Unikalna nazwa pakietu Androida pasująca do `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                         |
| `provisioning.packages[].desired_state`       | Opcjonalne, domyślnie `disabled`                          | `disabled`. Określa stan docelowy i nie oznacza zgody na jego zastosowanie.                                                                                                                                    |
| `provisioning.packages[].importance`          | Opcjonalne, domyślnie `optional`                          | `recommended` lub `optional`. Wpływa tylko na sposób wyświetlania. Zmiana nigdy nie jest stosowana domyślnie.                                                                                                  |
| `provisioning.packages[].tags`                | Opcjonalne, domyślnie `[]`                                | Lista najwyżej ośmiu tagów. Każdy ma od 1 do 24 znaków, zaczyna się literą i zawiera tylko małe litery ASCII, cyfry lub `-`.                                                                                   |
| `provisioning.packages[].note`                | Opcjonalne, domyślnie pusty ciąg                          | Ciąg najwyżej 500 znaków.                                                                                                                                                                                      |
| `provisioning.recipes`                        | Opcjonalne, domyślnie `[]`                                | Lista najwyżej 32 procedur.                                                                                                                                                                                    |
| `provisioning.recipes[].id`                   | Wymagane                                                  | Unikalny zarejestrowany identyfikator. Schemat 2 obsługuje `nspanel-pro.watchdog-e2big-repair` i `tpa10.vendor-stack-minimize`. Argumenty, polecenia, adresy URL i definicje przepływów pracy są niedozwolone. |

`nspanel-variant` wybiera na podstawie wersji produktu panelu udokumentowaną gęstość dla wariantu 86P lub 120P.

`provisioning.software.webview.artifact` akceptuje następujące identyfikatory:

| Identyfikator artefaktu | Kompilacja                                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`     | LineageOS System WebView `138.0.7204.63`, ABI ARM `armeabi-v7a` i `arm64-v8a`, Android 8–9.           |
| `lineageos-150-arm`     | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a`, Android 10 lub nowszy.               |
| `lineageos-150-arm64`   | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a` i `arm64-v8a`, Android 10 lub nowszy. |
| `lineageos-156-arm`     | LineageOS System WebView `156.0.8078.47`, ABI ARM `armeabi-v7a`, Android 10 lub nowszy.               |

Import lub aktywacja profilu nie rozpoczyna aktualizacji. Zobacz [Aktualizacja WebView](/pl/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Sterowniki wymagane w określonych warunkach

Sterowniki są wbudowane w aplikację panelu. Wymień w `requires.drivers` każdy sterownik wybrany przez pola profilu. Kilka z nich działa bez uprawnień roota.

| Warunek profilu                                                           | Wymagany sterownik          |
| ------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` i `platform.app_can_su: true`                 | `access.android-su`         |
| `platform.su_form: toolbox` i `platform.app_can_su: true`                 | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                      | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                    | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                             | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                    | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 i nowsze)                      | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                    | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                         | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                     | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                           | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                     | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                       | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                         | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (od wersji 1.0.9)               | `screen.accessibility-lock` |
| Występuje `hardware.zigbee_gateway_dir`                                   | `radio.siliconlabs-host`    |
| Występuje `hardware.relay_base` lub `relay_base_fallbacks` nie jest puste | `relay.sysfs`               |
| Występuje `hardware.button_led_gpio_base`                                 | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                     | `input.button-backlight`    |
| Występuje `sensors.proximity_technology` lub `sensors.light_technology`   | `sensor.android`            |
| Występuje `sensors.proximity_gpio`                                        | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                   | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                    | `sensor.vi530x-daemon`      |
| Występuje `input.evdev_buttons[].node`                                    | `input.evdev`               |
| Występuje `input.evdev_buttons[].device_name`                             | `input.android-keys`        |
| Występuje `provisioning.software.webview`                                 | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Funkcje i wkompilowane sterowniki

Profil nie może dostarczać:

- poleceń powłoki ani tablic argumentów,
- nazw poleceń demona pomocniczego,
- dowolnych operacji odczytu lub zapisu w systemie plików,
- bibliotek natywnych, numerów ioctl ani ładunków bajtowych,
- adresów URL plików APK, skrótów identyfikujących podmioty podpisujące ani nowych artefaktów aktualizacji,
- wykonywalnych wyrażeń z dostępem do sieci, systemu plików, procesów, refleksji lub zegara,
- danych uwierzytelniających, tokenów Home Assistant ani konfiguracji MQTT.

Zadeklarowanie funkcji nie dowodzi, że działa.

<a id="match-rules"></a>

## Reguły dopasowania

Panel wybiera pierwszą pasującą pozycję z poniższej listy:

1. prawidłowy profil wybrany przez Ciebie i przypięty do konkretnej rewizji,
2. profil wbudowany w aplikację, który dokładnie pasuje do produktu,
3. wbudowany profil awaryjny zapewniający zgodność,
4. Generic.

Spośród pasujących profili wbudowanych wygrywa ten, którego dopasowana grupa ma najwyższy priorytet. `match.priority` rozstrzyga pozostały remis. Jeśli nadal jest remis, panel wybiera Generic.

Panel nigdy nie wybiera automatycznie importowanego profilu, niezależnie od jego priorytetu. Musisz wybrać go samodzielnie, a jego reguły muszą pasować do panelu.

W aplikacji panelu 1.0 zapisz profil, a następnie wybierz **Aktywuj** na stronie **Profil**. Ktoś musi być przy panelu. Zobacz [Aplikacja panelu 1.0](/pl/reference/profiles/#panel-app-10).

W Panel Assistant 1.1 otwórz **Wszystkie panele** → **Profile**, aby wybrać profil dla jednego panelu lub typu paneli. Zapisanie tam zmiany we wspólnym profilu automatycznie aktualizuje korzystające z niego panele.

<a id="compatibility-behaviour"></a>

## Zachowanie przy niezgodności

Niezgodny profil nie blokuje uruchamiania aplikacji panelu.

- Rewizje profili zgodne ze schematem 1 można wyświetlać na liście, eksportować i usuwać, ale nie można ich aktywować.
- Nieznany wymagany sterownik lub przekształcenie uniemożliwia aktywację.
- Po aktualizacji aplikacji panel ponownie sprawdza lokalne rewizje.
- Jeśli wybrana rewizja jest niezgodna, panel używa ostatniej sprawdzonej działającej rewizji, pasującego profilu wbudowanego lub Generic.
- Niepowodzenie aktywacji przywraca ostatnią sprawdzoną działającą rewizję.
- Jeśli żaden profil przeznaczony dla danego panelu nie może działać, panel używa wbudowanego pliku `generic.yaml`.
- Jeśli brakuje tego pliku lub jest on uszkodzony, lokalne strony zarządzania pozostają dostępne bez żadnych funkcji sprzętowych.

<a id="compatibility-checklist-for-authors"></a>

## Lista kontrolna zgodności dla autorów

Przed udostępnieniem nowej rewizji sprawdź, czy:

- każde pole i każdy wymagany sterownik działa w najstarszej wersji aplikacji panelu, którą plik deklaruje jako obsługiwaną,
- dla każdego deklarowanego modelu i każdej deklarowanej rodziny oprogramowania układowego istnieje test dokładnego dopasowania,
- plik nie pasuje do innego produktu z tym samym SoC,
- każdą nazwaną strategię, np. `nspanel-variant`, przetestowano tuż poniżej progu przejścia, na progu i tuż powyżej niego,
- każda grupa dokładnego dopasowania ma wyższy priorytet niż jej ogólna grupa awaryjna i przetestowano kolizje z innymi profilami,
- brak opcjonalnego sprzętu lub dostępu nie blokuje uruchomienia,
- nadal można przywrócić poprzednią rewizję.
