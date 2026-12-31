---
title: Shelly Wall Display X2i
description: Skonfiguruj Shelly Wall Display X2i z Panel Assistant i sprawdź, co działa na tym panelu o przekątnej 6,9 cala z Androidem 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 cala, 1440 × 720
support: Pełne
root: 'Root nie jest potrzebny. Konfiguracja wymaga debugowania USB, którego odblokowanie zależy od firmware'
webview_ships_with: 'Chromium 131.0.6778.200 na firmware 2.5.4'
webview_can_reach: 'Chromium 131 — według pomiarów przed firmware 2.8.5 tylko od producenta. Nie był dostępny nowszy dostawca podpisany przez Shelly. Wersja 2.8.5 pozwala właścicielowi wybrać WebView. Dostawców WebView nie zweryfikowano na tym X2i. Chromium 131 nie otrzymuje już poprawek bezpieczeństwa z projektu Chromium'
released: '2025-12 (szac.)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Pozostań przy firmware 2.8.5 lub starszym]
**Na razie nie aktualizuj X2i do firmware 2.8.6 ani nowszego.** W wersjach 2.8.6 i 2.8.7 launcher Shelly, czyli własna aplikacja ekranu głównego Shelly, zastępuje Panel Assistant jako ekran główny. Tych aktualizacji nie można cofnąć w Ustawieniach, a X2i odrzuca próby instalacji starszych wersji.

Zobacz [ostrzeżenie dotyczące firmware](/pl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Instalacja Panel Assistant

1. [Odblokuj tryb programisty](#unlocking-developer-mode) i włącz debugowanie USB. Jeśli konfigurujesz panel na biurku, możesz go zasilać kablem USB z kroku 2, więc nie potrzebujesz zasilania sieciowego.
2. Podłącz panel do komputera kablem **USB-A–USB-C** obsługującym przesyłanie danych. Kabel USB-C–USB-C nie działa.
3. Uruchom [instalator USB](/pl/install/install-over-usb/) z poziomu Home Assistant. Jeśli panel poprosi o zaakceptowanie klucza komputera, zaakceptuj go.
4. Połącz się z Wi-Fi, gdy instalator otworzy ustawienia Wi-Fi na panelu. Jeśli ich nie otworzy lub pominiesz ten krok, później wybierz na panelu **Ustawienia sieci**.
5. Jeśli panel poprosi o wybór aplikacji ekranu głównego, postępuj zgodnie z instrukcją na ekranie.
6. Wykonaj ruchy dłoni wskazane podczas konfiguracji. Dzięki nim panel uczy się rozpoznawać, kiedy ktoś jest w pobliżu.

Jeśli instalator nie wykrywa panelu, [wypróbuj inny kabel](/pl/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Od wersji 1.0 Panel Assistant ustawia rozmiar obrazu i tekstu. Wyłącza też mały element sterujący Shelly wyświetlany nad każdą aplikacją.

Aby otworzyć aplikację Shelly, wyświetl pasek nawigacji i na ekranie **Konfiguracja** pozostaw automatyczny wybór w polu **Aplikacja ekranu głównego**. Następnie otwórz **Launcher** i wybierz aplikację Shelly, jeśli jest na liście.

<a id="unlocking-developer-mode"></a>

## Odblokowanie trybu programisty

Ta ukryta metoda odblokowania działała na starszych wersjach firmware, w tym 2.5.4. [Jeden z właścicieli zgłasza, że w wersji 2.8.4 już nie działa](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Otwórz **Ustawienia → Ogólne → Informacje o urządzeniu**.
2. Dotykaj **wartości** po prawej stronie tych dwóch wierszy w podanej niżej kolejności. Utrzymuj stałe tempo, bo po kilku sekundach bez dotknięcia ekran wraca do widoku głównego.

   > **Wersja firmware:**, **Wersja sprzętu:**, **Wersja firmware:**, **Wersja firmware:**, **Wersja sprzętu:**, **Wersja firmware:**, **Wersja sprzętu:**, **Wersja sprzętu:**

   ![Ekran Informacje o urządzeniu na panelu X2i. Karta Informacje o sprzęcie zawiera numer seryjny, identyfikator urządzenia, numeryczny identyfikator urządzenia i wersję sprzętu. Pierwsze trzy wartości zasłonięto na tym zrzucie. Karta Informacje o oprogramowaniu poniżej zawiera wersję firmware, datę firmware, WebView i wersję WebView. W wierszu Wersja sprzętu na górnej karcie i w wierszu Wersja firmware na dolnej karcie wartość po prawej stronie obramowano linią ciągłą, a etykietę po lewej linią przerywaną. Pod kartami znajdują się przełącznik raportów o awariach i przycisk Sprawdź aktualizacje.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Jeśli nic się nie otworzy, powtórz tę samą sekwencję na dwóch **etykietach** obramowanych linią przerywaną.
4. Włącz debugowanie USB w **Opcjach programisty**, które pojawiły się w Ustawieniach.

Jeśli odblokowanie nie działa, zapytaj Shelly, jak włączyć tryb programisty w Twoim konkretnym modelu i wersji firmware. Nie znamy sposobu na włączenie sieciowego ADB bez komputera, więc pierwsza instalacja wymaga USB.

<a id="screen-off-and-waking"></a>

## Wyłączanie i wybudzanie ekranu

Od wersji 1.0 aplikacja Panel Assistant na panelu może całkowicie wyłączyć podświetlenie bez roota. Ekran możesz wybudzić na kilka sposobów:

- **Dotyk:** dotknij ekranu raz.
- **Zbliżenie:** machnij ręką lub podejdź do panelu. Wymaga to wykonania ruchów dłoni podczas konfiguracji.
- **Home Assistant:** włącz ekran ręcznie lub za pomocą automatyzacji.

Od wersji 1.1.0-rc2, jeśli ochrona hasłem Shelly jest włączona, panel korzysta z systemowego limitu czasu wygaszania ekranu lub blokady ekranu w Androidzie. Jeśli żaden z tych sposobów nie działa, panel może jedynie przyciemnić ekran.

Gdy było ustawione hasło Shelly, symulowane dotknięcie nie wybudziło naszego panelu. Nie testowaliśmy wybudzania dotknięciem palca. Po usunięciu hasła Home Assistant ponownie włączył ekran.

<a id="relays"></a>

## Przekaźniki

Od wersji 1.0.1 aplikacji panelu Panel Assistant może przełączać przekaźniki w podstawie zasilającej bez roota. Przełączanie działało na testowanym przez nas X2i. Sterowanie przekaźnikami pojawia się w Home Assistant, gdy obsługują je profil panelu i firmware.

- **Przekaźniki nie działają, gdy panel jest zasilany przez USB.** Potrzebują zasilania sieciowego przez podstawę zasilającą.
- Aktualizacja firmware Shelly może zablokować sterowanie przekaźnikami.
- Od wersji 1.1.0-rc2 przycisk chwilowy podłączony do zacisku SW włącza lub wyłącza przekaźnik 1, nawet bez Home Assistant. W wersji oprogramowania Shelly 2.8.6 lub nowszej działa tylko przy włączonym ekranie. Nie można wyłączyć tej funkcji.

<a id="what-this-panel-does-not-have"></a>

## Czego nie ma ten panel

- **Ostatnie aplikacje:** firmware nie ma przełącznika zadań.
- **Sprzęt:** brak kamery, czujników temperatury i wilgotności oraz fizycznych przycisków.
- **Root:** fabryczny firmware nie oferuje obsługiwanej metody uzyskania roota. Ponowne uruchamianie z aplikacji panelu wymaga roota.

Zrzuty ekranu i zdalne dotknięcia mogą działać bez roota dzięki usłudze ułatwień dostępu. Zdalne dotknięcia zależą też od ustawień bezpieczeństwa.

Opracowana przez społeczność metoda uzyskania roota zmienia partycję rozruchową, a my nie mamy zweryfikowanego obrazu do jej przywrócenia. Nigdy nie wgrywaj na panel partycji `security` ani `trust` z innego egzemplarza. Zanim skopiujesz jakąkolwiek partycję, przeczytaj [uwagi dotyczące kopii zapasowej firmware Shelly](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware i znaczenie wersji fabrycznej

Wyniki pochodzą z jednego X2i z fabrycznym firmware 2.5.4.

| Firmware                    | Co stwierdziliśmy na tym panelu                                                                                                                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2.5.4                       | Brak właściciela urządzenia i administratora urządzenia                                                                                                                                                      |
| 2.7.4                       | Launcher Shelly przejmuje w Androidzie rolę „właściciela urządzenia” i nie można go już wyłączyć. Nie ograniczał działania innych aplikacji. Panel Assistant pozostał ekranem głównym i nadal działał        |
| 2.8.2                       | Aktualizacja aplikacji przez Home Assistant zachowała ustawienia i ekran główny                                                                                                                              |
| 2.8.3                       | Nowa instalacja przez sieć zakończyła się pomyślnie. W tej wersji nie testowaliśmy aktualizacji aplikacji przez Home Assistant                                                                               |
| 2.8.2 i 2.8.3               | Działało przywracanie ustawień, zachowanie jasności po ponownym uruchomieniu i wyłączanie ekranu (bez ustawionego hasła Shelly). Przywracanie pomija ustawienia wyciszenia dźwięku rozruchu i sieciowego ADB |
| 2.8.4 i 2.8.5               | Częściowo przetestowane. Zobacz [stronę rodziny urządzeń](/pl/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                    |
| Pakiet bezpieczeństwa 2.8.5 | Po zainstalowaniu tego osobno pobieranego pakietu, a nie standardowej aktualizacji 2.8.5, panel poprosił o zaakceptowanie klucza komputera na ekranie                                                        |

W wersjach 2.8.2 i 2.8.3 nie testowaliśmy wybudzania dotknięciem palca ani nie wykonywaliśmy pomiarów czujników zbliżenia i światła.

Firmware od 2.8.0 do 2.8.5 ma opcję **Odinstaluj wszystkie aktualizacje**, która przywraca fabryczną wersję aplikacji Shelly. **Jeśli panel miał fabrycznie firmware starszy niż 2.6.2, ta operacja przywraca też ustawienia fabryczne panelu.** Nie sprawdziliśmy, czy Panel Assistant pozostaje po niej zainstalowany.

Najpierw zapisz osobne kopie zapasowe ustawień Panel Assistant i Shelly. Żadna z nich nie jest pełną kopią zapasową Androida. Następnie przeczytaj [uwagi dotyczące odzyskiwania](/pl/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Specyfikacja

Firmware ma kryptonim **Jenna** i korzysta z kanału aktualizacji **WallDisplayV2**. Panel może korzystać z wbudowanego sklepu AppStore firmy Shelly.

|            |                                                                                                                                                                                                                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | RK3326-S według specyfikacji Shelly. Układ zgłasza rodzinę RK3326 i cztery rdzenie Cortex-A35                                                                                                                                                                                                           |
| Ekran      | **1440×720**, 6,9 cala, 240 dpi                                                                                                                                                                                                                                                                         |
| Android    | 11 (API 30), arm64-v8a, kompilacja `user`                                                                                                                                                                                                                                                               |
| WebView    | Fabryczny Chromium **131.0.6778.200** w wersji 2.5.4, powyżej minimum wymaganego przez Panel Assistant. Przed 2.8.5 tylko od producenta. Firmware 2.8.5 dodał możliwość wyboru WebView, której nie zweryfikowano na tym X2i. Chromium 131 nie otrzymuje już poprawek bezpieczeństwa z projektu Chromium |
| Czujniki   | Zbliżenia i światła otoczenia (Sensortek STK3A5x). Żaden nie wymaga uprawnień                                                                                                                                                                                                                           |
| Mikrofon   | Wbudowany. Sterowanie głosowe działa blisko panelu, ale mikrofon słabo zbiera głos z drugiego końca pokoju                                                                                                                                                                                              |
| Głośnik    | Wbudowany                                                                                                                                                                                                                                                                                               |
| Przekaźnik | Wymienna podstawa: standardowo 1 wyjście, opcjonalna podstawa z 2 wyjściami                                                                                                                                                                                                                             |
| Premiera   | Około 22 grudnia 2025 w Europie (szacunkowo, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                  |

Źródło: [Baza wiedzy Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
