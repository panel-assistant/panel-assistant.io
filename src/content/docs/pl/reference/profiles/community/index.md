---
title: Społecznościowe profile paneli
description: Zaimportuj profil społecznościowy, głównie dla paneli bez wbudowanego profilu, lub włącz kamerę, której profil nie deklaruje.
sidebar:
  label: Przegląd
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Znajdź swój panel w [katalogu](#catalogue), pobierz jego plik YAML i wykonaj kroki dla swojej wersji. Jeśli panelu nie ma na liście, możesz [napisać profil](/pl/reference/profiles/).

Aplikacja panelu nigdy nie wybiera tych profili automatycznie. Profil może opisywać zmodyfikowany panel lub pojedynczą zgłoszoną instalację. Obecność panelu na liście nie oznacza, że aplikacja panelu ha-paneld działa na nim w stanie fabrycznym.

<a id="trying-a-community-profile-safely"></a>

## Bezpieczne wypróbowanie profilu społecznościowego

Profil wypróbuj tylko wtedy, gdy ktoś widzi panel i może go dotknąć. Postępuj zgodnie z [listą kontrolną testowania profilu](/pl/reference/profiles/testing/).

Przed importem przeczytaj plik YAML. Opisane w nim oprogramowanie układowe, modyfikacje i wszystkie reguły z jednej pełnej [grupy dopasowania](/pl/reference/profiles/format/#match) muszą być zgodne z Twoim panelem.

Aby sprawdzić wartości dla swojego panelu, otwórz `http://<panel-ip>:8888/diag`. Na końcu pola `Device` znajdziesz model, a po nim nazwę urządzenia w nawiasach. Pole `Firmware` zawiera wartość `build_display`, a `ha-paneld` wskazuje wersję aplikacji. Aby odczytać wartość oznaczoną w katalogu jako `ro.…`, uruchom `adb shell getprop`, podając po nim tę nazwę.

<a id="released-panel-app-10"></a>

### Oficjalne wydanie aplikacji panelu 1.0

1. W Home Assistant otwórz stronę urządzenia panelu, wybierz **Odwiedź**, a następnie otwórz **Profil**. Możesz też otworzyć `http://<panel-ip>:8888/profiles` (port domyślny).
2. Wyeksportuj aktywną wersję profilu i [utwórz pełną kopię zapasową panelu](/pl/manage/updates-and-recovery/#make-a-backup).
3. Wybierz **Importuj**, a następnie **Sprawdź poprawność YAML**. Nie kontynuuj, jeśli dopasowanie tożsamości jest niepełne, brakuje wymaganego sterownika lub kontrola zgłosi niebezpieczne mapowanie wejść.
4. Wybierz **Zapisz wersję**.
5. Wybierz **Aktywuj**. Aplikacja panelu uruchomi się ponownie.
6. Sprawdź aktywną wersję profilu, a następnie przetestuj elementy sterujące i encje Home Assistant. Udana aktywacja nie dowodzi, że wszystkie działają.
7. Przetestuj opcję **Cofnij**, zanim pozostawisz panel bez nadzoru. Jeśli aplikacja nie uruchomi się prawidłowo, może sama przywrócić ostatni działający profil.

Opcja **Włącz tryb automatyczny** przywraca wbudowany profil panelu lub wybiera Generic, jeśli żaden profil nie pasuje.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 z aplikacją panelu 1.1

1. [Utwórz pełną kopię zapasową panelu](/pl/manage/updates-and-recovery/#make-a-backup).

   W Home Assistant otwórz **Wszystkie panele** → **Profile**, a następnie aktywny profil. Skopiuj całą jego treść i zachowaj ją razem z nowym plikiem YAML.

2. Wybierz **Nowy profil** i zastąp tekst w edytorze treścią nowego pliku YAML.
3. W polu **Sprawdź na** wybierz panel i kliknij **Sprawdź**. Nie kontynuuj, jeśli brakuje wymaganego sterownika lub kontrola zgłosi niebezpieczne mapowanie wejść.

   Opcja **Sprawdź** nie ostrzega, gdy profil jest przeznaczony dla innego sprzętu, więc samodzielnie porównaj reguły dopasowania z danymi panelu.

4. Wybierz **Zapisz profil**. Jeśli zamiast tego edytujesz wspólny profil, możesz zaktualizować wszystkie przypisane do niego panele.
5. Użyj przycisku **Wypróbuj na** z nazwą swojego panelu. Aplikacja panelu uruchomi się ponownie.
6. Sprawdź aktualnie używaną wersję profilu, a następnie przetestuj elementy sterujące i encje Home Assistant. Udana aktywacja nie dowodzi, że wszystkie działają.
7. Zanim pozostawisz panel bez nadzoru, przetestuj powrót do poprzednich ustawień. W sekcji **Twoje panele** wybierz **Automatycznie** lub poprzedni profil panelu.

W obu wersjach, jeśli ekran zgaśnie lub przestanie reagować, postępuj zgodnie z [instrukcją przywracania działania panelu](/pl/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Włączanie kamery na panelu, którego profil jej nie deklaruje

Większość paneli z działającą kamerą nie wymaga zmiany profilu. Jeśli kamera nie pojawia się wśród dostępnych opcji, otwórz stronę urządzenia panelu w Home Assistant, wybierz **Odwiedź**, a następnie **Konfiguracja**. Karta Kamera wskazuje jedną z następujących przyczyn:

- **Profil ją ukrywa.** `hardware.camera: false` oznacza urządzenie, które nie nadaje się do obserwacji pomieszczenia, np. wejście do przechwytywania obrazu HDMI. Aby je udostępnić, usuń ten wiersz lub ustaw wartość `true`.
- **Android nie wykrył żadnej kamery.** Jeśli panel ją ma, ustaw w jego profilu `hardware.camera: true`.
- **Android jeszcze nie odpowiedział.** Poczekaj kilka sekund i odśwież stronę **Konfiguracja**.

Aby zmienić profil, utwórz jego kopię, wprowadź w niej zmiany i zastosuj ją na panelu zgodnie z [instrukcją dla wersji 1.1](/pl/reference/profiles/#panel-assistant-11) lub [instrukcją dla wersji 1.0](/pl/reference/profiles/#panel-app-10). Ustawienie `hardware.camera` opisano w [dokumentacji formatu](/pl/reference/profiles/format/#platform-and-hardware).

Jeśli zadeklarujesz kamerę, której panel nie ma, próba jej otwarcia zakończy się błędem `no_camera_id`. Przy wyłączonym ekranie kamera działa tylko wtedy, gdy panel ma sprawny wskaźnik LED.

Kamera pozostaje wyłączona, dopóki jej nie włączysz. Próba włączenia kamery za pomocą jej encji w Home Assistant powoduje wyświetlenie prośby o zgodę na ekranie panelu.

<a id="catalogue"></a>

## Katalog

Wszystkie poniższe profile to szkice. Pliki bez osobnego linku znajdziesz w [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Wymagają Panel Assistant 1.1 z aplikacją panelu 1.1.

Ta instrukcja nie obejmuje odblokowywania, wgrywania oprogramowania ani utrzymania ROM-ów.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 i Echo Spot

Dla urządzeń z MT8163, na których właściciel zainstalował LineageOS 18.1. Fabryczny Fire OS nie jest obsługiwany. Znajdź nazwę kodową swojego urządzenia w [tabeli modeli](/pl/hardware/panels/amazon/echo-show-5-gen2/#models), a następnie przeczytaj [uwagi o danych dla tych profili](/pl/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` i `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Szkic `cronos` dostępny pod powyższym linkiem wymaga aplikacji panelu 1.1. W wersji 1.0 użyj [szkicu `cronos` dla wersji 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), który wyłącza ekran przez `brightness-zero`.

Wersja 1.0 nie sprawdza obecności LineageOS i wymaga dostępu do roota dla aplikacji. Pasuje tylko wtedy, gdy nazwa modelu w systemie Android to dokładnie `AMZN Echo Show 5 (2nd Generation)`.

W Panel Assistant 1.1 wszystkie trzy szkice:

- wymagają `ro.product.system.device` oraz danych identyfikujących kompilację LineageOS;
- działają całkowicie bez roota, korzystając z usługi `AccessibilityService` systemu Android bez `su` na poziomie aplikacji;
- domyślnie wyłączają ekran przez `brightness-zero`;
- zakładają brak czujnika zbliżeniowego w `rook`, gdzie `OPT3001` mierzy tylko oświetlenie otoczenia;
- pozostawiają przełącznik osłony kamery Show 5/8 w trybie tylko do odczytu.

Szkic `cronos` dostępny pod powyższym linkiem ustawia też `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 i S1 Pro

Dla urządzeń przygotowanych przez właściciela. W stanie fabrycznym urządzenia nie mają ustawienia ADB dostępnego dla właściciela. Przygotowanie urządzenia wymaga FEL (S1) lub MediaTek BROM/fastboot (S1 Pro).

|                     | MagicPad S1                                  | MagicPad S1 Pro                                         |
| ------------------- | -------------------------------------------- | ------------------------------------------------------- |
| Plik                | `community-aqara-magicpad-s1.yaml`           | `community-aqara-magicpad-s1-pro.yaml`                  |
| Model               | `lumi.controller.a4acn1`                     | `lumi.controller.acn002` / `AIP10A`                     |
| Procesor            | Allwinner R311                               | MediaTek MT8788                                         |
| Android             | 8.1                                          | 9                                                       |
| ABI                 | tylko `armeabi-v7a`                          | `arm64-v8a` + `armeabi-v7a`                             |
| Czujnik zbliżeniowy | `Si1151` z odwróconą logiką `TYPE_PROXIMITY` | `STK3x1x`/`EPL2219` z odwróconą logiką `TYPE_PROXIMITY` |
| Radio               | UART `EFR32MG21` na `/dev/ttyS2`             | Brak radia Zigbee                                       |
| Przekaźniki         | Brak                                         | Brak                                                    |

### JBL Link View

- `community-jbl-link-view.yaml`: przygotowane przez właściciela urządzenia `opal` z Android Things 8.1 (`OIMK.211005.001`).
- Profil wymaga, aby `ro.oem.product.brand` miało wartość `jbl` bez względu na wielkość liter, więc nigdy nie pasuje do Lenovo Smart Display 8/10.
- Wyłącza ekran przez `brightness-zero`.
- Pozostaw włączony pakiet `com.google.android.things.sparrow.oem`. Zobacz [dane dla tego profilu](/pl/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: przygotowane przez właściciela urządzenia `CD-24502F` (`Helios`) z fabrycznym systemem Android 10 Go.
- Profil jest przeznaczony do konfiguracji bez roota z 32-bitowym programem uruchamiającym lub trybem kiosku (`armeabi-v7a`). Zobacz [dane dla tego profilu](/pl/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 i 10

- `community-lenovo-smart-display-8-10.yaml`: przygotowane przez właściciela urządzenia 8 (`amber`) i 10 (`blueberry`) z Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: przygotowane przez właściciela urządzenia 7 (`ivy`) wyłącznie z `OIMC`. Profil nie pasuje do społecznościowego systemu `ivy-aosp81`.
- Porównaj numer modelu i oprogramowanie układowe z [danymi dla tych profili](/pl/reference/profiles/community/lenovo-smart-display/).
- Oba profile obsługują wyłącznie 32-bitowy `armeabi-v7a` i wyłączają ekran przez `brightness-zero`.
- Pozostaw włączony pakiet `com.google.android.things.sparrow.oem`.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) jest przeznaczony dla urządzeń, na których właściciel zainstalował LineageOS 15.1 (Android 8.1). Pasuje do `lenovo starview` / `starfire`.

- Wyłącza ekran przez `KEYCODE_SLEEP`.
- Dotyk nie wybudza panelu, ale przycisk głośności tak.
- Współtwórca potwierdził, że z poziomu Home Assistant można przyciemnić i wyłączyć ekran oraz wybudzić panel. Zobacz [instrukcję konfiguracji](/pl/reference/profiles/community/lenovo-thinksmart-view/).

Szkic dostępny pod powyższym linkiem (`0.4.1`) wymaga aplikacji panelu 1.1 oraz `ro.lineage.device=starfire`. W wersji 1.0 użyj [szkicu `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) jest przeznaczony dla [Portworld YC-SM10P](/pl/hardware/panels/portworld/yc-sm10p/) w wersji z RK3566 i systemem Android 11. Wymaga dostępu do roota dla aplikacji. W wersjach 1.0 i 1.1 użyj tego samego pliku.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) jest przeznaczony dla KonstaKANG LineageOS (Android 16) z osobno zakupionym ekranem dotykowym. Dotyk wybudza ekran dopiero po dodaniu dla niego pliku konfiguracji urządzenia wejściowego systemu Android. W wersjach 1.0 i 1.1 użyj tego samego pliku.

### Sunworld YC-SM55P

Najpierw wypróbuj dołączony profil `sunworld-p76s01`. Od wersji 1.0.10 aplikacji panelu rozpoznaje on prefiks wyświetlanej nazwy kompilacji `P76S01-` zarówno na YC-SM55P, jak i YC-SM08P. W wersji 1.1 odczytuje też dane z czujnika ruchu, jeśli panel go ma.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) powstał na podstawie 5,5-calowego YC-SM55P z RK3576S należącego do jednego ze współtwórców.

- Panel korzysta z płyty Portworld P76S01, stosowanej też w 8-calowym YC-SM08P i jego wariantach sprzedawanych pod markami Wiren Board, ALLNET i herry-24.
- Opcjonalne czujniki i kamera pozostają wyłączone do czasu przetestowania ich na rzeczywistym panelu. Zobacz [dane dla tego profilu](/pl/reference/profiles/community/sunworld-yc-sm55p/).
- Szkic dostępny pod powyższym linkiem wymaga aplikacji panelu 1.1. W wersji 1.0 użyj [rewizji `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
