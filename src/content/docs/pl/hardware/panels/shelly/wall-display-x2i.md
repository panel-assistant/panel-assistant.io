---
title: Shelly Wall Display X2i
description: Dane sprzętowe Shelly Wall Display X2i, panelu RK3326-S o przekątnej 6,9 cala z Androidem 11, kryptonim Jenna, zmierzone na fizycznym egzemplarzu.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 cala, 1440 × 720
support: Pełne
root: Root nie jest potrzebny; konfiguracja wymaga debugowania USB, którego odblokowanie zależy od firmware
webview_ships_with: 'Chromium 131.0.6778.200 na firmware 2.5.4'
webview_can_reach: 'Chromium 131 — tylko od producenta według pomiarów przed firmware 2.8.5; nie był dostępny nowszy dostawca podpisany przez Shelly. Wersja 2.8.5 dodaje WebView wybierany przez właściciela; jego dostawców nie zweryfikowano na tym X2i. Chromium 131 nie otrzymuje już poprawek bezpieczeństwa z projektu Chromium'
released: '2025-12 (szacunkowo)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Pozostań przy firmware 2.8.5 lub starszym]
**Nie aktualizuj panelu Shelly Wall Display X2i do firmware 2.8.6 ani 2.8.7, dopóki zgodność tych wersji nie zostanie potwierdzona.** Firmware 2.8.6 usuwa wyjątek zależny od modelu w blokadzie nakładanej przez właściciela urządzenia i dodaje mechanizm nadzorujący `ACTION_PREFERRED_ACTIVITY_CHANGED`. Za każdym razem, gdy uruchamia się główna aktywność Stargate lub zmienia się aplikacja HOME, mechanizm w ramach uprawnień właściciela urządzenia bezwarunkowo ustawia launcher Stargate firmy Shelly ponownie jako trwale preferowaną aplikację HOME. Firmware 2.8.7 zachowuje tę blokadę. Firmware 2.8.6 usuwa też opcję **Odinstaluj wszystkie aktualizacje**. Nie można więc cofnąć aktualizacji z poziomu ustawień. Zobacz [ostrzeżenie dotyczące firmware tej rodziny](/pl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**To jedyny Shelly Wall Display zbadany na prawdziwym sprzęcie.** Historyczne pomiary pochodzą z jednego egzemplarza detalicznego z fabrycznym firmware 2.5.4, a następnie 2.7.4. Wybrane operacje sprawdzono później na 2.8.2, 2.8.3, 2.8.4 i 2.8.5 podczas rozwoju wydania 1.0; [sekcja firmware](#firmware-and-why-the-shipped-version-matters) opisuje ich ograniczenia. Tabela specyfikacji łączy te pomiary z danymi produktu od Shelly. Wiedza o firmware Shelly uzyskana z X2i kształtuje również obsługę [X1i](/pl/hardware/panels/shelly/wall-display-x1i/) i [XL](/pl/hardware/panels/shelly/wall-display-xl/), jak wyjaśnia [strona rodziny](/pl/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line); opisane tutaj szczegóły sprzętowe dotyczą wyłącznie X2i.
:::

Wall Display X2i, kryptonim firmware **Jenna**, to panel 6,9 cala 1440×720 z Rockchip RK3326 (cztery Cortex-A35), Androidem 11 i arm64-v8a. Specyfikacja Shelly wskazuje wariant RK3326-S; sam układ zgłasza tylko rodzinę RK3326, co jest z tym zgodne. Korzysta z nowoczesnej gałęzi OTA **WallDisplayV2** razem z X1i, XL, Maverick i Dayna oraz ma dostęp do wbudowanego AppStore.

Panel Assistant działa na nim jak zwykła aplikacja Android. **Zmierzone czynności konfiguracji i codziennego sterowania działają bez roota**: instalacja, nadawanie własnych uprawnień, czujniki, jasność, przejęcie ekranu głównego oraz pełne wyłączanie ekranu i ponowne wybudzanie. [Testy rozwojowe 2.8.2](#firmware-and-why-the-shipped-version-matters) obejmują tylko wymienione tam operacje. Root nadal umożliwiałby kilka dodatkowych funkcji uprzywilejowanych, wymienionych w [Czego ten firmware nie ma](#what-this-firmware-does-not-have). To sprawia, że X2i jest najmniej restrykcyjnym opisanym tutaj Shelly Wall Display i jedynym z potwierdzoną ścieżką instalacji.

<span id="also-sold-as"></span>

## Sprzedawany także jako

Shelly Wall Display X2i, kryptonim firmware Jenna.

|            |                                                                                                                                                                                                                                                                                                                                        |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | RK3326-S według specyfikacji Shelly; układ zgłasza rodzinę RK3326, cztery Cortex-A35                                                                                                                                                                                                                                                   |
| Ekran      | **1440×720**, 6,9 cala, 240 dpi                                                                                                                                                                                                                                                                                                        |
| Android    | 11 (API 30), arm64-v8a, kompilacja `user`                                                                                                                                                                                                                                                                                              |
| WebView    | Fabryczny Chromium **131.0.6778.200**, powyżej minimum Panel Assistant; przed 2.8.5 tylko od producenta, bez nowszego dostawcy podpisanego przez Shelly; wybieranych implementacji WebView wprowadzonych przez Shelly w 2.8.5 nie zweryfikowano na tym X2i. Chromium 131 nie otrzymuje już poprawek bezpieczeństwa z projektu Chromium |
| Czujniki   | Zbliżenie i światło otoczenia, oba jako zwykłe czujniki Androida niewymagające uprawnień; **brak czujnika temperatury i wilgotności**                                                                                                                                                                                                  |
| Mikrofon   | Wbudowany; słowo wybudzające i polecenia głosowe działają blisko panelu, a odbiór z drugiego końca pokoju jest słaby                                                                                                                                                                                                                   |
| Przekaźnik | Wymienna podstawa: standardowo 1 wyjście, opcjonalna podstawa z 2 wyjściami. Potwierdzone przełączanie bez roota; bezpośrednie sterowanie przez Panel Assistant jest dostępne od aplikacji panelu 1.0.1; zobacz [Przekaźniki](#relays)                                                                                                 |
| Root       | Niepotrzebny. Konfiguracja używa debugowania USB; zobacz zależne od firmware [odblokowanie trybu programisty](#unlocking-developer-mode)                                                                                                                                                                                               |
| Premiera   | Około grudnia 2025 (szacunkowo); Shelly po cichu wprowadziło X2i w Europie około 22 grudnia 2025 ([informacja o premierze, Notebookcheck, grudzień 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                     |

<span id="unlocking-developer-mode"></span>

## Odblokowanie trybu programisty

Poniższe ukryte odblokowanie potwierdzono na X2i ze starszym firmware, w tym 2.5.4. Jego dostępność zależy od firmware: [relacja właściciela o 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) mówi, że sekwencja w <span lang="en">About Device</span> nie otwiera już trybu programisty. Ta relacja nie dowodzi trwałego usunięcia ani zachowania każdego modelu. Jeśli opcja jest niedostępna, przed próbą instalacji zapytaj Shelly o obsługiwaną procedurę trybu programisty dla dokładnego modelu i firmware.

Na potwierdzonym firmware otwórz **<span lang="en">Settings → General → About Device</span>** i dotykaj **wartości** po prawej stronie tych dwóch wierszy w tej kolejności:

> **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">FW Version:</span>**, **<span lang="en">Hardware Revision:</span>**, **<span lang="en">Hardware Revision:</span>**

![Ekran About Device panelu X2i. Karta Hardware Information wymienia numer seryjny, identyfikator urządzenia, numeryczny identyfikator urządzenia i rewizję sprzętu; pierwsze trzy wartości zasłonięto na tym zrzucie. Karta Software Information poniżej wymienia FW Version, FW Date, WebView i WebView Version. W wierszu Hardware Revision na górnej karcie i w wierszu FW Version na dolnej karcie wartość po prawej stronie obramowano linią ciągłą, a etykietę po lewej linią przerywaną. Pod kartami znajdują się przełącznik raportów awarii i przycisk Check for update.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Dotykaj dwóch wartości obramowanych linią ciągłą. Jeśli nic się nie otworzy, powtórz tę samą sekwencję na dwóch etykietach obramowanych linią przerywaną.** Odblokowaliśmy dwa panele X2i. Jeden reagował tylko na dotykanie wartości, a drugi tylko na dotykanie etykiet. Oba miały firmware 2.5.4 i nie wiemy, skąd ta różnica.

Dotykanie nagłówków kart „<span lang="en">Hardware Information</span>” i „<span lang="en">Software Information</span>” nie daje żadnego efektu. Prawidłowe miejsca dotknięcia nie gwarantują dostępności odblokowania na Twoim firmware.

Po kilku sekundach bezczynności ekran wraca do widoku głównego, więc dotykaj w stałym tempie zamiast zatrzymywać się między dotknięciami, by sprawdzać wynik.

Na zmierzonym starszym firmware w Ustawieniach pojawiały się wtedy opcje programisty i debugowanie USB. Kabel USB-A–USB-C łączył panel z adb, **bez prośby o autoryzację do zaakceptowania na ekranie**. Te obserwacje nie potwierdzają takiego samego zachowania konfiguracji na późniejszym firmware.

Nie jest znany sposób włączenia sieciowego ADB na X2i bez komputera, więc po udostępnieniu debugowania USB zainstaluj przez USB za pomocą [instalatora w przeglądarce](/pl/install/install-over-usb/).

:::caution
Kabel USB-C–USB-C **nie** zasila panelu ani nie pozwala wykryć go jako urządzenia USB. Port USB jest okablowany dla zasilania ze starszego typu hosta, więc źródło USB-C nigdy nie uruchamia zasilania. Użyj kabla USB-A–USB-C, zgodnie z dokumentacją Shelly.

**Typ kabla nie wyjaśnia wszystkiego — ten problem potrafi zabrać popołudnie.** Kabel, który doskonale zasila panel, może nadal nie przesyłać danych, a ekran świeci w obu przypadkach. Tutaj potrzebnych było pięć kabli. Zobacz [Podłączanie panelu do komputera](/pl/hardware/panels/shelly/#connecting-a-panel-to-a-computer) na stronie rodziny.

Pamiętaj też, że **zaciski przekaźników są nieaktywne, gdy panel działa z zasilania USB**. Przekaźniki można sprawdzić tylko wtedy, gdy panel jest zasilany z sieci przez podstawę zasilającą.
:::

<span id="installing-panel-assistant"></span>

## Instalacja Panel Assistant

[Instalator w przeglądarce](/pl/install/install-over-usb/) zakończył pracę na fabrycznym egzemplarzu przez USB bez roota: zainstalował aplikację i nadał wszystkie potrzebne uprawnienia, w tym dostępność, zapisywanie ustawień i wyświetlanie nakładek. Od tego miejsca Panel Assistant 1.0 kończy konfigurację X2i:

- **Nadaje dodatkowe uprawnienie potrzebne do pełnego wyłączenia ekranu.** Firmware Shelly utrzymuje ekran włączony, gdy panel jest zasilany, a aplikacja potrzebuje uprawnienia do zniesienia tego ograniczenia przy wyłączonym ekranie i przywrócenia go później. Panel Assistant nadaje je przy konfiguracji i ponownie po każdej aktualizacji.
- **Ustawia rozmiar obrazu i tekstu** odpowiedni dla tego ekranu, aby pulpit i własne strony panelu miały właściwą skalę od pierwszego uruchomienia.
- **Wyłącza nakładkę Shelly w rogu**, mały element sterujący Shelly, który firmware inaczej rysuje nad każdą aplikacją, dzięki czemu pulpit jest czysty. Przy widocznym pasku nawigacji i launcherze ustawionym na **<span lang="en">Auto</span>** otwórz **<span lang="en">Launcher</span>** i wybierz aplikację Shelly, jeśli pojawia się na liście aplikacji, jak na zmierzonym X2i.
- **Prowadzi przez konfigurację zbliżenia.** Kilka ruchów dłoni przed panelem uczy go rozpoznawania bliskości i wolnej przestrzeni, dzięki czemu machnięcie może wybudzić ekran.

Przed rozpoczęciem warto znać dwa szczegóły konfiguracji:

- **Łączenie z Wi-Fi odbywa się na panelu podczas instalacji.** Panel wyjęty z pudełka nie ma jeszcze sieci. Po zainstalowaniu aplikacji instalator USB otwiera przez kabel ustawienia Wi-Fi na X2i, czeka, aż tam go połączysz, a następnie przechodzi prosto do konfiguracji w tej samej karcie przeglądarki. Jeśli pominiesz ten krok, możesz połączyć się z Wi-Fi później z przycisku **Ustawienia sieci** na ekranie panelu.
- **Konfiguracja próbuje ustawić Panel Assistant jako aplikację ekranu głównego i sprawdza wynik.** W razie potrzeby wykonaj pozostałe instrukcje wyboru aplikacji. Ustawienie go jako aplikacji głównej działa bez roota i później niezawodnie zachowuje tę rolę. Mechanizm Shelly pilnujący powrotu do ekranu głównego jej nie odbiera.

<span id="screen-off-and-waking"></span>

## Wyłączanie i wybudzanie ekranu

Od Panel Assistant **1.0** aplikacja panelu całkowicie wyłącza podświetlenie X2i przez lokalne API Stargate Shelly bez roota, podczas gdy Android pozostaje aktywny. Pierwszy gest wybudzenia jest przechwytywany, aby nie sterował jednocześnie pulpitem. Starsze wydania mogły jedynie przyciemnić ekran.

**Jeśli ochrona hasłem Shelly jest włączona**, jego API ekranu wymaga uwierzytelniania Digest. Jeśli lokalne API nie może wyłączyć ekranu, aplikacja panelu próbuje limitu czasu ekranu Androida, a następnie blokady ekranu administratora urządzenia, jeśli jest dostępna. Jeśli żadna metoda nie działa, może zamiast tego przyciemnić ekran. Home Assistant może zażądać włączenia ekranu po uśpieniu Androida. W [teście firmware](#firmware-and-why-the-shipped-version-matters) ekran wrócił po usunięciu ochrony hasłem Shelly.

Sposoby wybudzania:

- **Dotyk.** Jedno dotknięcie wybudza panel; dwukrotne nie jest potrzebne.
- **Machnięcie lub podejście.** Panel Assistant obserwuje czujnik zbliżenia i wybudza panel, gdy ktoś podchodzi. Wymaga to kalibracji zbliżenia w konfiguracji.
- **Home Assistant.** Włącz ekran panelu ręcznie lub automatyzacją.

Kalibracja zbliżenia pozwala też utrzymać panel aktywny, gdy ktoś pozostaje w pobliżu. Te możliwości ustalono we wcześniejszych pomiarach; [testy rozwojowe 2.8.2](#firmware-and-why-the-shipped-version-matters) obejmują symulowane wybudzanie i odzyskiwanie przez Home Assistant, a fizyczne testy dotyku i zbliżenia wciąż pozostają do wykonania. X2i nie ma fizycznego przycisku ani ekranu blokady, które trzeba obsłużyć po wybudzeniu.

<span id="sensors"></span>

## Czujniki

Zbliżenie i światło otoczenia są udostępniane przez standardowe API czujników Androida i nie wymagają uprawnień. Panel Assistant zgłaszał odczytywanie zbliżenia przez surową ścieżkę Sensortek zamiast czujnika Androida, nazywaną w jego diagnostyce `driver_raw16`, i przedstawia je jako sygnał o zakresie wartości zamiast flagi blisko lub daleko. W obu przypadkach odczytuje je jak zwykła aplikacja, bez uprawnień uprzywilejowanych. Czujnik zbliżenia jest zarejestrowany jako wybudzający i nadal zgłasza wartości przy całkowicie wyłączonym ekranie, co umożliwia wybudzanie machnięciem. Oba elementy to urządzenia Sensortek STK3A5x pod tym samym adresem I²C.

X2i **nie ma fizycznych przycisków**. Mapa przednich przycisków F1–F4 modelu XL nie dotyczy tego modelu.

X2i **nie ma czujnika temperatury i wilgotności**, więc sam panel nie dostarcza odczytów klimatu pomieszczenia.

<span id="relays"></span>

## Przekaźniki

Podstawa zasilająca X2i udostępnia `/sys/class/strelay/relay1` i `relay2` z prawami odczytu i zapisu dla wszystkich. Zapisy bez uprawnień uprzywilejowanych słyszalnie przełączały styki na zmierzonym egzemplarzu. **Bezpośrednie sterowanie przekaźnikami przez Panel Assistant jest dostępne od aplikacji panelu 1.0.1**, używając tych plików jak zwykła aplikacja, gdy wybrany profil deklaruje ścieżkę, a działająca aplikacja może ją czytać i zapisywać. Nie dowodzi to sterowania przekaźnikami na każdym modelu Shelly.

Ta zmierzona ścieżka ma dwa warunki:

- Przekaźniki są nieaktywne przy zasilaniu panelu przez USB. Potrzebują zasilania sieciowego przez podstawę.
- Zmierzony firmware jest w trybie permissive. Aktualizacja firmware wymuszająca politykę odmawiającą dostępu może zablokować aplikację, nawet jeśli uprawnienia plików wyglądają tak samo.

Sterowanie przekaźnikami pojawia się w Home Assistant, gdy obsługują je profil panelu i uruchomiony firmware.

<span id="what-this-firmware-does-not-have"></span>

## Czego ten firmware nie ma

- **W ogóle brak Ostatnich aplikacji.** Firmware ignoruje klawisz Ostatnie, a akcja Ostatnie w ułatwieniach dostępu Androida również nic nie robi; oba przypadki sprawdzono ze zwykłą aplikacją i Ustawieniami na pierwszym planie. Przyczyna jest niżej: system zapisuje w logu brak katalogu ostatnich zadań, więc żadna ścieżka nie może zapewnić przełącznika zadań. Panel Assistant oferuje na tym panelu Wstecz i Ekran główny, bez przycisku Ostatnie.
- **Brak kamery.** Firmware deklaruje funkcje kamery bez odpowiadającego im sprzętu, a Android nie wykrywa żadnej kamery. Profil też jej nie deklaruje, więc Panel Assistant prawidłowo jej tu nie oferuje.
- **Brak roota.** Nie ma `su` ani obsługiwanej metody uzyskania roota z fabrycznej powłoki. Konfiguracja i codzienne używanie nie wymagają roota, a Panel Assistant instaluje i aktualizuje aplikację na tym panelu bez niego. Ponowne uruchamianie z aplikacji panelu nadal wymaga roota. Pasek nawigacji może otworzyć interfejs Shelly na zmierzonym firmware, jak opisano w [Instalacji Panel Assistant](#installing-panel-assistant). Android 11 lub nowszy może też dostarczać zrzuty ekranu i dotknięcia przez włączoną usługę ułatwień dostępu bez roota. Zdalne dotknięcia nadal podlegają ustawieniom bezpieczeństwa. Wbudowane przekaźniki opisano powyżej.

<span id="firmware-and-why-the-shipped-version-matters"></span>

## Firmware i znaczenie wersji fabrycznej

Zbadany egzemplarz przybył jako fabrycznie nowy z **2.5.4**, a następnie został zaktualizowany do **2.7.4**, **2.8.2** i **2.8.3**; poniższe testy pochodzą z tych wersji. Później sprawdzono go na 2.8.4 i 2.8.5, co zapisano na [stronie rodziny](/pl/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps). Zaobserwowana aktualizacja 2.7.4 zmieniła właściciela urządzenia bez przerywania działania Panel Assistant:

- Na 2.5.4 **nie ma ani właściciela urządzenia, ani administratora urządzenia**.
- **Wersja 2.7.4 instaluje launcher Shelly jako właściciela urządzenia.** Na zbadanym egzemplarzu nie odebrało to niczego Panel Assistant: pozostał ekranem głównym, działał i był online w Home Assistant, a właściciel urządzenia nie nakłada ograniczeń na inne aplikacje. Od 2.7.4 launcher Shelly jest chronionym pakietem i nie można go wyłączyć; fabryczna 2.5.4 zachowywała się inaczej, więc nie polegaj na tym.
- **Wersja 2.8.3 zachowuje tego samego właściciela urządzenia, nadal bez ograniczeń.** Pliki własności nie zmieniły się względem 2.7.4, a launcher Shelly nie blokuje instalowania innych aplikacji, używania adb ani uruchamiania usługi ułatwień dostępu. **2026-10-15** czysta instalacja kompilacji testowej Panel Assistant 1.0 przez sieciową ścieżkę Home Assistant zakończyła się na 2.8.3, a panel następnie wyświetlił pulpit Home Assistant.
- **Pakiet bezpieczeństwa 2.8.5**, pobierany osobno od standardowej aktualizacji 2.8.5, włączył autoryzację kluczy adb na testowanym X2i: adb poprosiło wtedy o zaakceptowanie klucza na ekranie. Nie opisuje to pakietu standardowego, starszego firmware ani innych modeli.

Według sprawdzenia z **2026-10-12** obie gałęzie firmware oferowały **stabilną 2.8.3**, kompilację `20261012-141904/2.8.3-48174502c`, bez wersji beta. **2026-10-13** sprawdzono jeden X2i z **2.8.3**, kompilacją `20261012-141904/2.8.3-48174502c`, z podpisaną kompilacją podczas rozwoju Panel Assistant **1.0**. Aktualizacja firmware producenta zachowała ustawienia aplikacji, wybór ekranu głównego i połączenie Home Assistant. Poniższe operacje zmierzono także na 2.8.2, kompilacji `20261008-101206/2.8.2-7bb488885`:

- **Przywracanie ustawień:** przywrócono 84 obsługiwane ustawienia, a wyciszenie dźwięku rozruchu i sieciowe ADB były jawnie niedostępne i pominięte. Nie zgłoszono błędu przywracania ani wycofania przywracania. Rzeczywiste przywracanie sprawdzono na 2.8.3 po aktualizacji producenta.
- **Aktualizacja przez Panel Assistant, tylko na 2.8.2:** zwykła aktualizacja w miejscu zakończyła się przez Home Assistant, z zaakceptowanym potwierdzeniem instalacji Androida. Aplikacja zachowała ustawienia i pozostała ekranem głównym, a Home Assistant zgłosił jej prawidłowy stan. Nie były potrzebne restart, reset ani odinstalowanie. Tej ścieżki nie zakwalifikowano na 2.8.3.
- **Jasność przy starcie i restarcie:** żądana jasność przetrwała start i restart. Po wyłączeniu ekranu przez API i symulowanym wybudzeniu jasność utrzymywała się po 5 i 30 sekundach; gdy polecenia jasności nakładały się, wygrywało najnowsze. Pierwszy symulowany gest był przechwytywany zamiast otwierać menu pulpitu pod spodem.
- **Sterowanie ekranem:** wyłączanie przez API działało przy wyłączonym uwierzytelnianiu Shelly. Przy włączonej ochronie hasłem uśpienie Androida zapewniało metodę zastępczą, a włączenie ekranu z Home Assistant odzyskiwało panel po usunięciu ochrony. Symulowane dotknięcie nie wybudziło uśpionego panelu w tym teście; fizyczne wybudzanie dotykiem przy ochronie hasłem pozostaje niezakwalifikowane.

Te testy obejmują tylko wskazane operacje; poprawki sterowania ekranem wydano w 1.0. Nie dowodzą pełnej zgodności z żadnym z tych firmware. Dotyk prawdziwym palcem oraz sparowane pomiary zbliżenia blisko/daleko i światła otoczenia wciąż wymagają kwalifikacji. Sterownik zbliżenia działał prawidłowo, ale nadal wymagał kalibracji. Podawaj wersję firmware, zgłaszając problem po aktualizacji.

W wersjach od **2.8.0** do **2.8.5** nowoczesne modele oferowały opcję **<span lang="en">Uninstall all updates</span>**, aby wrócić do fabrycznej wersji aplikacji producenta. **Firmware 2.8.6 usuwa tę opcję** i wprowadza bezwarunkową blokadę aplikacji HOME wymuszaną przez rolę Device Owner w Androidzie na wszystkich modelach WallDisplayV2 (`X2i`, `X1i`, `U1`, `D1` i `XL`). Blokada pozostaje w 2.8.7. Pierwsza generacja `WallDisplay` zawiera pustą implementację `DeviceAdminBridge`. Pozostań na X2i przy **2.8.5 lub starszym firmware** do czasu potwierdzenia zgodności wersji 2.8.6 i nowszych. Fabryczna 2.5.4 tego egzemplarza jest starsza niż 2.6.2, więc według Shelly ta operacja przywraca także ustawienia fabryczne. Najpierw zachowaj osobne kopie ustawień Panel Assistant i Shelly; żadna nie jest pełnym obrazem przywracania Androida. Zachowania Panel Assistant podczas tej operacji nie zweryfikowano. Dokładne ograniczenia opisują [uwagi o odzyskiwaniu rodziny](/pl/hardware/panels/shelly/#returning-to-the-shipped-version).

Zobacz [stronę rodziny Wall Display](/pl/hardware/panels/shelly/), aby poznać punkty końcowe OTA gałęzi `WallDisplayV2` i historię wersji firmware.

<span id="lower-level-access"></span>

## Dostęp niższego poziomu

Dla pełnego obrazu, nie dlatego, że Panel Assistant czegoś z tego potrzebuje:

- `adb reboot loader` przełącza panel w tryb Rockchip Loader, w którym można poprawnie odczytać tablicę partycji. **Pułapka odczytu przy 32 MiB:** od bezwzględnego LBA `65536` (`32.0 MiB`) odczyt zwraca wypełnienie `0xCC` mimo kodu wyjścia 0. Obraz `boot` zostaje ucięty po 7 MiB, a kopie `recovery`, `super`, `stback` i `userdata` są uszkodzone. Tą metodą nie można więc uzyskać wiarygodnych obrazów całych partycji. Weryfikuj sygnatury bajtowe i nigdy nie zapisuj `security` ani `trust` z innego egzemplarza.
- Tryb Maskrom odrzuca niepodpisany loader: ROM rozruchowy wymusza podpis.
- Bootloader zgłasza się jako bezpieczny i zablokowany. Społecznościowa metoda roota zmienia działającą partycję rozruchową, a na zbadanym tutaj egzemplarzu nie ma zweryfikowanego obrazu odzyskiwania do przywrócenia tej partycji. Panel Assistant nie stosuje takiej modyfikacji.

<span id="source"></span>

## Źródło

[Baza wiedzy Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
