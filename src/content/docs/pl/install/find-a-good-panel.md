---
title: Jak znaleźć dobry panel
description: Poradnik zakupowy dla osób, które nie mają jeszcze panelu ściennego. Sprawdź, dlaczego panel mało znanego producenta często jest lepszym zakupem niż inteligentny wyświetlacz znanej marki, które obawy są uzasadnione i co sprawdzić przed zapłatą.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Panel, który sprawia najmniej kłopotu na co dzień, często pochodzi od producenta, o którym nigdy nie było ci dane słyszeć.** Opis w ofercie jest skąpy, panel sprzedaje się pod kilkoma markami i zwykle nie ma do niego dokumentacji. Jest jednak przeznaczony do montażu na ścianie i często działa na zwykłym Androidzie z dostępnym debugowaniem, którego instalator Panel Assistant potrzebuje do pracy.

Z inteligentnym wyświetlaczem znanej marki jest odwrotnie. Sprzęt jest solidny, ale oprogramowanie ma utrzymać go w ekosystemie producenta. Niektóre urządzenia dają się odblokować pod pewnymi warunkami. Na innych w ogóle nie da się uruchomić Panel Assistant z fabrycznym firmware.

<a id="two-kinds-of-panel"></a>

## Dwa rodzaje paneli

|                     | Panel mało znanego producenta                                                                                                                                                                                                                      | Inteligentny wyświetlacz znanej marki                                                                                                                                                                                                                                                                |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Przed zakupem       | Informacji jest niewiele. Na naszych [stronach sprzętu](/pl/hardware/) opisujemy, co jest w środku każdego znanego nam panelu i pod jakimi [innymi nazwami](/pl/install/supported-panels/#obsługa-paneli-i-relacje-użytkowników) jest sprzedawany. | Dużo informacji od producenta i z recenzji.                                                                                                                                                                                                                                                          |
| Instalacja          | Na większości paneli ze strony [Wybór panelu](/pl/install/supported-panels/) można zainstalować Panel Assistant z fabrycznym firmware.                                                                                                             | [Aqara Panel Hub S1 Plus](/pl/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/pl/hardware/panels/amazon/echo-show-5-gen2/) z Fire OS oraz [Lenovo ThinkSmart View](/pl/hardware/panels/lenovo/thinksmart-view/) mają fabryczną blokadę i wymagają Androida przygotowanego przez właściciela. |
| Warunki             | Po instalacji producent nie stawia żadnych warunków.                                                                                                                                                                                               | Na [Meta Portal](/pl/hardware/panels/meta/) można zainstalować Panel Assistant, ale tylko z kontem Meta, na którym trzeba pozostać zalogowanym. Połączenie do debugowania znika przy każdym ponownym uruchomieniu.                                                                                   |
| Przeznaczenie       | Na ścianę, z montażem w puszce instalacyjnej. Niektóre modele mają przekaźniki, diody LED, przyciski i czujniki klimatyczne.                                                                                                                       | Na stół, z asystentem producenta i rozmowami wideo.                                                                                                                                                                                                                                                  |
| Silnik przeglądarki | W chwili dostawy często jest już przestarzały. Na wielu modelach [można go zaktualizować](/pl/hardware/guides/update-the-webview/).                                                                                                                | Zależy od tego, na co pozwala producent. W modelu Portal 10" (2. generacja) jest to Chromium 138, które nie otrzymuje już poprawek bezpieczeństwa.                                                                                                                                                   |
| Gdzie kupić         | Nowy, od sprzedawców na platformach handlowych.                                                                                                                                                                                                    | Często tylko z drugiej ręki. Meta zakończyła sprzedaż Portala w 2022 roku.                                                                                                                                                                                                                           |

<a id="panels-that-run-on-their-own-firmware"></a>

## Panele działające z fabrycznym firmware

Panel Assistant działał na każdym z tych paneli z oryginalnym oprogramowaniem producenta. Podział zależy od tego, czy strona sprzętu opisuje pierwszy krok, czyli włączenie debugowania. Poziomy obsługi odpowiadają tym ze [stron sprzętu](/pl/hardware/#panele).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Konfiguracja z fabrycznym firmware, z opisem kroków

| Panel                                                                                                                        | Obsługa                         | Co najpierw sprawdzić                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/pl/hardware/panels/sonoff/nspanel-pro-86p/) i [120P](/pl/hardware/panels/sonoff/nspanel-pro-120p/) | Pełna                           | Od wersji firmware 1.4 w ustawieniach nie ma trybu programisty. [Tabela wersji](/pl/hardware/panels/sonoff/#osobliwości-firmware-według-wersji) pokazuje, na co pozwala każda wersja.                      |
| [Tuya TPA10](/pl/hardware/panels/tuya/tpa10/)                                                                                | Pełna                           | Zarówno dostęp do debugowania, jak i silnik przeglądarki zależą od wersji firmware. Na stronie sprzętu są wersje zgłoszone przez właścicieli.                                                              |
| [Shelly Wall Display X2i](/pl/hardware/panels/shelly/wall-display-x2i/)                                                      | Pełna                           | Możliwość odblokowania trybu programisty [zależy od firmware](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                      |
| [Meta Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/)                                                   | Wstępna                         | Trzeba pozostać zalogowanym na koncie Meta i przy każdym ponownym uruchomieniu jeszcze raz włączyć debugowanie. Przeczytaj sekcję [Przed zakupem](/pl/hardware/panels/meta/portal-10-gen2/#przed-zakupem). |
| [Smatek S9E](/pl/hardware/panels/smatek/s9e/)                                                                                | Przetestowany przez społeczność | Debugowanie sieciowe na porcie 5555 jest aktywne przy rozruchu w obu sprawdzonych kompilacjach. Sprawdź, którą wersję zasilania kupujesz (sieciową czy PoE/DC).                                            |
| [Electron WF2489T](/pl/hardware/panels/electron/wf2489t/), sprzedawany też jako Apolosign WF2489T i ZHICAI SMT1019           | Przetestowany przez społeczność | W fabrycznej V1.0A dostępne są standardowe opcje programisty Androida 14. W V2.0 dostawcy debugowanie przez USB i port 5555 działa od rozruchu. Kompilacje fabryczna i dostawcy różnią się dostępem root.  |
| [Sunworld YC-SM55P](/pl/hardware/panels/sunworld/yc-sm55p/)                                                                  | Przetestowany przez społeczność | Debugowanie przez USB i port 5555 działa od rozruchu w sprawdzonej kompilacji Androida 14. W ofertach są też wersje z Androidem 11 lub 13. Sprawdź, którą wersję kupujesz.                                 |
| [Sonoff NSPanel Pro Gen2 86](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                | Tylko relacja właściciela       | W sprawdzonym firmware 4.8.0–4.9.6 obowiązuje ta sama procedura trybu programisty eWeLink. Relacje z działającego sprzętu nadal dotyczą dwóch egzemplarzy właściciela z firmware 4.6.0 i 4.7.0.            |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Działają, ale pierwszy krok nie jest jeszcze opisany

Zapytaj sprzedawcę, jak włączyć debugowanie USB w oprogramowaniu fabrycznym panelu i sprawdź, czy port USB przesyła dane.

| Panel                                                                                                 | Obsługa                         | Co najpierw sprawdzić                                                                   |
| ----------------------------------------------------------------------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------- |
| [Electron WF1589T](/pl/hardware/panels/electron/wf1589t/)                                             | Pełna                           | Jak włączyć debugowanie. Wszystkie dalsze kroki są opisane.                             |
| [Electron SMT156](/pl/hardware/panels/electron/smt156/)                                               | Przetestowany przez społeczność | Jak włączyć debugowanie.                                                                |
| [Portworld YC-SM10P](/pl/hardware/panels/portworld/yc-sm10p/), sprzedawany też jako Sunworld YC-SM10P | Przetestowany przez społeczność | Pod tą nazwą sprzedaje się dwie wersje. Zgłoszenia dotyczą tej z RK3566 i Androidem 11. |
| [Electron SMT97T](/pl/hardware/panels/electron/smt97t/)                                               | Tylko relacja właściciela       | Relacja jednego właściciela.                                                            |

<a id="where-you-live"></a>

## Gdzie mieszkasz

Trzy rzeczy zależą od tego, gdzie mieszkasz.

- **Puszka instalacyjna.** Rozmiary puszek różnią się w zależności od kraju. [Sonoff NSPanel Pro](/pl/hardware/panels/sonoff/) jest sprzedawany jako 86P i 120P. Nazwy odpowiadają puszkom 86 mm i 120 mm. [NSPanel Pro Gen2 86](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/) jest przeznaczony do unijnej puszki 86 mm. Sprawdź, czy tył panelu zmieści się w twojej puszce.
- **Zasilanie i przekaźniki.** Jeden model może występować w wersjach zasilanych z sieci, przez Ethernet (PoE) lub niskim napięciem. [Smatek S9E](/pl/hardware/panels/smatek/s9e/) jest sprzedawany w wersji na AC 100–240 V oraz jako S9PE-NZ z zasilaniem PoE lub DC 9–24 V. Sprawdź parametry przekaźników pod kątem obciążenia, którym chcesz sterować. Dla NSPanel Pro Gen2 86 producent podaje 5 A na przekaźnik i 10 A łącznie przy obciążeniu rezystancyjnym. Przy innych rodzajach obciążenia dopuszczalny prąd może być niższy. Przekaźniki wymagają zasilania panelu z sieci. W [Shelly Wall Display X2i](/pl/hardware/panels/shelly/wall-display-x2i/) nie działają przy zasilaniu z USB.
- **Nazwa w ofercie.** [Aqara Panel Hub S1 Plus](/pl/hardware/panels/aqara/panel-hub-s1-plus/) ma jeden identyfikator modelu dla Europy, USA, Australii i Korei, a inny dla Chin. [Tuya T6E](/pl/hardware/panels/tuya/t6e/) jest również sprzedawany przez Smatek, Zemismart, Avatto i MOES. Na stronie [Wybór panelu](/pl/install/supported-panels/) znajdziesz wszystkie znane nam nazwy. Każda prowadzi do tej samej strony danego sprzętu.

<a id="what-about-a-tablet"></a>

## A może tablet?

Nadal odradzamy wieszanie tabletu na ścianie. Trzeba do niego doprowadzić kabel zasilający, który trudno ukryć. Akumulator będzie podłączony do zasilania przez lata, a akumulator litowy może stwarzać zagrożenie pożarowe. Stary tablet wydaje się tani, ale często nie dostaje już aktualizacji zabezpieczeń i nie radzi sobie ze współczesnym pulpitem nawigacyjnym. Panel ścienny mieści się w puszce, jest zasilany ze ściany, nie ma akumulatora do ładowania i wygląda estetycznie.

<a id="the-fears-honestly"></a>

## Które obawy są uzasadnione?

Większość niepokojących historii sprowadza się do kilku problemów. Niektóre są realne, ale większość już rozwiązano.

<a id="real-so-check-before-you-buy"></a>

### Rzeczywiste problemy do sprawdzenia przed zakupem

- **Niektóre 4-calowe panele Tuya tylko wyglądają jak wersje z Androidem, ale działają pod Linuksem.** Oferty „4-inch Tuya Smart Control Panel” mieszają panele z Androidem 8.1 i Rockchip PX30 (takie jak [Tuya T6E](/pl/hardware/panels/tuya/t6e/), [Smatek S6E](/pl/hardware/panels/smatek/s6e/) oraz Sznaner 86M, FX i F7, z 1–2 GB RAM i 8 GB eMMC) z identycznie wyglądającymi seriami `TPP01-Z` i Smatek `P6EL` z Linuksem na Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). Panel Assistant działa tylko na panelach PX30 z Androidem 8.1. Urządzenia `TPP01-Z` z RK3308 i Linuksem nie obsługują aplikacji Android. Przed zamówieniem potwierdź w konkretnej ofercie Androida 8.1, PX30 oraz co najmniej 1 GB RAM i 8 GB pamięci.
- **Terminale sprzedażowe wyglądają jak dobry wybór, ale rokują najgorzej.** Terminal kasowy lub do składania zamówień (EPOS) może przypominać elegancki panel ścienny. To jednak niemal na pewno najbardziej zablokowane urządzenia z Androidem dostępne w sprzedaży i najmniej prawdopodobne jest, że uruchomią Panel Assistant.
- **Część paneli ma blokadę.** Niektóre trafiają do sprzedaży z wyłączonym debugowaniem i bez opcji jego włączenia. Na stronie Wybór panelu znajdziesz je w sekcji [Wymagają Androida przygotowanego przez właściciela](/pl/install/supported-panels/). Na ich fabrycznym firmware nie można zainstalować Panel Assistant. Najłatwiej trafić na blokadę w urządzeniach przeznaczonych do innych zadań, takich jak [Lenovo ThinkSmart View](/pl/hardware/panels/lenovo/thinksmart-view/) do sal konferencyjnych.
- **Dostęp zależy od firmware.** [Niektóre wersje firmware Sonoff NSPanel Pro](/pl/hardware/panels/sonoff/) ukrywają przełącznik debugowania, a w Shelly Wall Display X2i [możliwość odblokowania zależy od firmware](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Na każdej stronie sprzętu podano, na jakim firmware sprawdzono panel.
- **Producent może później zmienić zasady.** Aktualizacja może zmienić to, na co pozwala panel. Na stronie NSPanel Pro znajdziesz [informacje o każdej wersji firmware](/pl/hardware/panels/sonoff/#osobliwości-firmware-według-wersji). Meta nie publikuje sposobu cofnięcia aktualizacji Portala, dlatego na [jego stronie](/pl/hardware/panels/meta/portal-10-gen2/#przed-zakupem) sugerujemy odrzucenie pobierania aktualizacji podczas konfiguracji.
- **Nie każdy silnik przeglądarki da się zaktualizować.** W modelu Portal 10" (2. generacja) silnik może zaktualizować tylko Meta. W listopadzie 2026 r. firma podniosła jego wersję do Chromium 138. W panelach z Androidem 8 i 9 ostatnią dostępną wersją jest Chromium 138, która nie otrzymuje już poprawek bezpieczeństwa. Nowszy Android daje więcej możliwości.
- **W małych panelach ograniczeniem jest pamięć.** Przy 2 GB RAM rozbudowany pulpit nawigacyjny ma ograniczone możliwości. [Porównanie wydajności](/pl/hardware/#performance-comparison) zestawia panel podstawowy, średniej klasy i z wyższej półki.

<a id="mostly-solved"></a>

### W większości rozwiązane

- **„Pusty pulpit” albo „przeglądarka nie jest obsługiwana”.** Zwykle winny jest przestarzały systemowy WebView. Panel Assistant może zainstalować sprawdzony WebView podczas konfiguracji na obsługiwanych panelach. Pozostałe przypadki opisuje [Aktualizacja systemowego WebView](/pl/hardware/guides/update-the-webview/).
- **„Nie ma mojego modelu na żadnej liście”.** Niewymieniony panel również uruchomi Panel Assistant, jeśli spełnia [wymagania](/pl/install/supported-panels/#czego-potrzebuje-panel). Potrzebuje Androida 8.0 lub nowszego na ARM i dostępu do debugowania. Profil Generic obsługuje pulpit nawigacyjny, jasność i wyłączanie ekranu, dźwięk oraz standardowe czujniki.
- **„Nikt nie opisuje tych paneli”.** Robimy to na [stronach sprzętu](/pl/hardware/). Znajdziesz tam wnętrze każdego panelu, źródła informacji i wszystkie nazwy, pod którymi jest sprzedawany.
- **„Trzeba będzie zrootować panel”.** Instalacja wymaga dostępu do debugowania Androida przez USB lub sieć, bez konieczności uzyskania roota. Root jest potrzebny tylko do kilku dodatkowych funkcji na niektórych modelach. Na każdej stronie sprzętu podano, które to funkcje.
- **„Panel potrzebuje stałego adresu w mojej sieci”.** Nie trzeba go ustawiać. Panel Assistant odnajduje panel również po zmianie adresu.

<a id="check-before-you-buy"></a>

## Co sprawdzić przed zakupem

1. **Android 8.0 lub nowszy na ARM.** Wersja Androida jest zwykle podana w ofercie. W przypadku 4-calowych paneli Tuya (`T6E`, `S6E`, `86M`) sprawdź także PX30, 1–2 GB RAM i 8 GB pamięci, żeby nie otrzymać identycznie wyglądającego `TPP01-Z` z RK3308 i Linuksem.
2. **Poszukaj dowolnej nazwy modelu na stronie [Wybór panelu](/pl/install/supported-panels/).** Jeśli go znajdziesz, przeczytaj stronę sprzętu i sprawdź, z jakim firmware go testowano. Jeśli należy do grupy wymagającej Androida przygotowanego przez właściciela, Panel Assistant nie zainstaluje się z fabrycznym firmware.
3. **Jeśli nie ma go na liście**, zapytaj sprzedawcę, czy na dostarczanym z panelem firmware można włączyć debugowanie USB lub debugowanie sieciowe (ADB). Sama obecność opcji programisty w ustawieniach nie wystarczy. Producent może ograniczyć połączenie do debugowania używane przez instalator.
4. **Sprawdź wymiary i zasilanie.** Zwróć uwagę na rozmiar puszki instalacyjnej, rodzaj zasilania (sieć, PoE lub DC) oraz dopuszczalne obciążenie przekaźnika, jeśli ma on czymś sterować.
5. **Dobierz panel do pulpitu nawigacyjnego.** Mały kwadratowy ekran sprawdzi się przy kilku elementach sterujących. Ekran 10 cali z większą ilością RAM nadaje się do pełnego pulpitu nawigacyjnego.
6. **Kupujesz używany wyświetlacz znanej marki?** Najpierw sprawdź na stronie sprzętu, jakie warunki stawia producent. Na przykład w przypadku Meta Portal trzeba pozostać zalogowanym na koncie Meta.

Kiedy panel dotrze, [Przygotowanie panelu](/pl/install/prepare-a-panel/) przeprowadzi cię przez dwie rzeczy do sprawdzenia przed jego dodaniem.
