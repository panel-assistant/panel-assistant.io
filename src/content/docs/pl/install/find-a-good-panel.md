---
title: Który panel kupić
description: Co sprawdzić przed zakupem panelu ściennego i na których panelach Panel Assistant działa z fabrycznym firmware.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Szukaj panelu ściennego z Androidem 8.0 lub nowszym na ARM i możliwością włączenia debugowania.** Niektóre inteligentne wyświetlacze znanych marek mają blokadę.

<a id="check-before-you-buy"></a>

## Co sprawdzić przed zakupem

1. **Poszukaj panelu na stronie [Czy mój panel jest obsługiwany?](/pl/install/supported-panels/)** pod dowolną z jego nazw. Na stronie sprzętu sprawdź, z jakim firmware testowano panel. Późniejsza aktualizacja może zmienić to, na co panel pozwala.
   - Na panelach z sekcji **Wymagają Androida przygotowanego przez właściciela** nie można zainstalować Panel Assistant na fabrycznym firmware.
2. **Sprawdź, czy w ofercie podano Androida 8.0 lub nowszego na ARM.**
3. **Jeśli panelu nie ma na liście, zapytaj sprzedawcę o debugowanie.** Czy w wersji firmware dostarczanej z panelem można włączyć debugowanie przez USB lub sieć (ADB)?
   - Sama obecność opcji programisty w ustawieniach nie wystarczy. Producent może nadal ograniczać debugowanie.
4. **Sprawdź puszkę instalacyjną.** Rozmiary puszek, np. 86 mm i 120 mm, różnią się w zależności od kraju. Sprawdź, czy tył panelu zmieści się w twojej puszce.
5. **Sprawdź zasilanie.** Jeden model może występować w wersjach zasilanych z sieci, przez Ethernet (PoE) lub niskim napięciem.
6. **Jeśli chcesz przełączać obciążenie, sprawdź dopuszczalne obciążenie przekaźników.** Dla [NSPanel Pro Gen2 86](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/) producent podaje 5 A na przekaźnik i 10 A łącznie przy obciążeniu rezystancyjnym.
   - Przy innych rodzajach obciążenia dopuszczalny prąd może być niższy. Przekaźniki wymagają zasilania panelu z sieci.
7. **Dobierz panel do pulpitu nawigacyjnego.** Mały kwadratowy ekran sprawdzi się przy kilku elementach sterujących. Przy rozbudowanym pulpicie ograniczeniem jest 2 GB RAM.

Kiedy panel dotrze, [przygotuj go](/pl/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Panele działające z fabrycznym firmware

Panel Assistant działał na każdym z tych paneli. Na stronie sprzętu znajdziesz opis [poziomów obsługi](/pl/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Konfiguracja na fabrycznym firmware krok po kroku

| Panel                                                                                                                        | Obsługa                         | Co najpierw sprawdzić                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/pl/hardware/panels/sonoff/nspanel-pro-86p/) i [120P](/pl/hardware/panels/sonoff/nspanel-pro-120p/) | Pełna                           | Spróbuj włączyć tryb programisty w aplikacji eWeLink na telefonie. Jeśli go nie ma, do wykonania [alternatywnych kroków](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access) potrzebujesz komputera i kabla USB. |
| [Tuya TPA10](/pl/hardware/panels/tuya/tpa10/)                                                                                | Pełna                           | Zarówno dostęp do debugowania, jak i silnik przeglądarki zależą od wersji firmware. Na stronie sprzętu znajdziesz zgłoszone wersje.                                                                                   |
| [Shelly Wall Display X2i](/pl/hardware/panels/shelly/wall-display-x2i/)                                                      | Pełna                           | Możliwość odblokowania trybu programisty [zależy od firmware](/pl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Przekaźniki nie działają przy zasilaniu z USB.                                  |
| [Meta Portal 10" (2. generacja)](/pl/hardware/panels/meta/portal-10-gen2/)                                                   | Wstępna                         | Przeczytaj poniższe ostrzeżenie dotyczące Meta Portal.                                                                                                                                                                |
| [Smatek S9E](/pl/hardware/panels/smatek/s9e/)                                                                                | Przetestowany przez społeczność | Debugowanie sieciowe na porcie 5555 jest aktywne przy rozruchu w obu sprawdzonych kompilacjach. Sprawdź, którą wersję zasilania kupujesz (sieciową czy PoE/DC).                                                       |
| [Electron WF2489T](/pl/hardware/panels/electron/wf2489t/), sprzedawany też jako Apolosign WF2489T i ZHICAI SMT1019           | Przetestowany przez społeczność | W fabrycznej wersji V1.0A dostępne są opcje programisty Androida 14. W wersji V2.0 od dostawcy debugowanie przez USB i port 5555 działa od rozruchu. Kompilacje różnią się dostępem do roota.                         |
| [Sunworld YC-SM55P](/pl/hardware/panels/sunworld/yc-sm55p/)                                                                  | Przetestowany przez społeczność | Debugowanie przez USB i port 5555 działa od rozruchu w sprawdzonej kompilacji Androida 14. W ofertach są też wersje z Androidem 11 lub 13. Sprawdź, którą wersję kupujesz.                                            |
| [Sonoff NSPanel Pro Gen2 86](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                | Tylko relacje właścicieli       | W sprawdzonych wersjach firmware 4.8.0–4.9.6 tryb programisty w eWeLink włącza się tak samo. Relacje z użytkowania dotyczą dwóch egzemplarzy z firmware 4.6.0 i 4.7.0.                                                |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Działają, ale pierwszy krok nie jest jeszcze opisany

Zapytaj sprzedawcę, jak włączyć debugowanie USB w fabrycznym firmware panelu i czy port USB przesyła dane.

| Panel                                                                                                 | Obsługa                         | Co najpierw sprawdzić                                                                   |
| ----------------------------------------------------------------------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------- |
| [Electron WF1589T](/pl/hardware/panels/electron/wf1589t/)                                             | Pełna                           | Jak włączyć debugowanie. Wszystkie dalsze kroki są opisane.                             |
| [Electron SMT156](/pl/hardware/panels/electron/smt156/)                                               | Przetestowany przez społeczność | Jak włączyć debugowanie.                                                                |
| [Portworld YC-SM10P](/pl/hardware/panels/portworld/yc-sm10p/), sprzedawany też jako Sunworld YC-SM10P | Przetestowany przez społeczność | Pod tą nazwą sprzedaje się dwie wersje. Zgłoszenia dotyczą tej z RK3566 i Androidem 11. |
| [Electron SMT97T](/pl/hardware/panels/electron/smt97t/)                                               | Tylko relacja właściciela       | Relacja jednego właściciela.                                                            |

<a id="think-twice-about-these"></a>

## Dobrze przemyśl zakup tych urządzeń

- **4-calowe panele Tuya.** Identycznie wyglądające wersje z Linuksem nie obsługują aplikacji na Androida. Sprawdź, czy w konkretnej ofercie podano Androida 8.1 lub nowszego, PX30 oraz co najmniej 1 GB RAM i 8 GB pamięci wewnętrznej.
  - Do modeli z Androidem należą [Tuya T6E](/pl/hardware/panels/tuya/t6e/), [Smatek S6E](/pl/hardware/panels/smatek/s6e/) i Sznaner 86M. Na żadnym z nich nie potwierdzono jeszcze działania Panel Assistant.
  - Unikaj modeli `TPP01-Z` i Smatek `P6EL` z Linuksem (RK3308, 256 MB RAM, 256 MB pamięci wewnętrznej).
- **Inteligentne wyświetlacze z blokadą.** [Aqara Panel Hub S1 Plus](/pl/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/pl/hardware/panels/amazon/echo-show-5-gen2/) z Fire OS oraz [Lenovo ThinkSmart View](/pl/hardware/panels/lenovo/thinksmart-view/) wymagają Androida przygotowanego przez właściciela.
- **Na [Meta Portal](/pl/hardware/panels/meta/) trzeba pozostać zalogowanym na koncie Meta.** Debugowanie wyłącza się przy każdym ponownym uruchomieniu. Ustawienie **Nie wyłączaj ADB przez USB** w aplikacji na panelu może ponownie włączyć debugowanie przez USB, ale nie przez sieć.
  - Meta nie podaje, jak cofnąć aktualizację, dlatego w miarę możliwości [odrzuć pobieranie aktualizacji podczas konfiguracji](/pl/hardware/panels/meta/portal-10-gen2/#enabling-adb).
- **Terminale kasowe (EPOS).** Mogą wyglądać jak panele ścienne, ale niemal na pewno mają blokady. Szanse na uruchomienie na nich Panel Assistant są najmniejsze.
- **Panele z Androidem 8 i 9.** Ostatnia dostępna wersja silnika przeglądarki to Chromium 138, które nie otrzymuje już poprawek bezpieczeństwa. Portal 10" (2. generacja) również korzysta z Chromium 138 i tylko Meta może je zaktualizować.
- **Tablety.** Odradzamy wieszanie tabletu na ścianie. Akumulator litowy podłączony do zasilania przez lata może stwarzać zagrożenie pożarowe.

<a id="common-worries"></a>

## Częste obawy

- **Pusty pulpit lub komunikat „Przeglądarka nie jest obsługiwana”** — zwykle winny jest przestarzały systemowy WebView. Panel Assistant może zainstalować sprawdzony WebView podczas konfiguracji na obsługiwanych panelach. Na wielu innych modelach możesz [zaktualizować go samodzielnie](/pl/hardware/guides/update-the-webview/).
- **Modelu nie ma na liście.** Panel Assistant będzie na nim działać, jeśli panel spełnia [wymagania](/pl/install/supported-panels/#what-a-panel-needs).
- **Root.** Instalacja nie wymaga roota. Na niektórych modelach jest on potrzebny do [kilku dodatkowych funkcji](/pl/hardware/guides/root-access/).
