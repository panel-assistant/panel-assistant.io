---
title: Wpływ na czas uruchamiania
description: Ile czasu Panel Assistant dodaje do uruchamiania Home Assistant, jak ograniczono ten czas i jak go zmierzono.
sourceCommit: ec50b43619228092bc96b7b7df20595761b2a78c
---

Home Assistant zgłasza gotowość dopiero wtedy, gdy wszystkie integracje zakończą inicjalizację. Na tej stronie podano, ile tego czasu zajmuje inicjalizacja Panel Assistant 1.1 według pomiarów i co pozwala ograniczyć opóźnienie.

## Ile czasu to zajmuje

| Panele | Wszystkie panele odpowiadają | Wyłączone panele | Panele przyjmują połączenie, ale nie odpowiadają |
| ------ | ---------------------------- | ---------------- | ------------------------------------------------ |
| 1      | 0.3 s                        | 0.1 s            | 2.6 s (11.7 s w 1.0)                             |
| 10     | 0.3 s                        | 0.1 s            | 2.6 s (11.7 s w 1.0)                             |
| 30     | 0.4 s                        | 0.2 s            | 2.6 s (11.7 s w 1.0)                             |

Każda wartość to całkowity czas inicjalizacji Panel Assistant podany przez Home Assistant, obliczony jako mediana z trzech uruchomień nowej instalacji. Około 0,14 s zajmują wspólne operacje wykonywane raz, niezależnie od liczby paneli. Pozostały czas zależy od najwolniejszego panelu, ponieważ panele są inicjalizowane równolegle. W przypadku paneli, które odpowiadają, niemal cały ten czas zajmuje oczekiwanie na odpowiedź samego panelu. Dodawanie paneli prawie go więc nie wydłuża. Inicjalizacja trzydziestu paneli trwała o 0,06 s dłużej niż jednego.

W tych samych pomiarach żadna z operacji wykonywanych przez Panel Assistant podczas inicjalizacji nie zajmowała pętli zdarzeń Home Assistant jednorazowo dłużej niż 0,03 s. Dzięki temu inne integracje uruchamiane w tym samym czasie nie muszą czekać.

W dużej produkcyjnej instalacji Home Assistant, z około 200 integracjami i dziesięcioma panelami, Home Assistant odnotował 8,3 s dla kompilacji deweloperskiej Panel Assistant 1.1 sprzed tych usprawnień. Podczas tego uruchomienia jeden z paneli sam się restartował. W ciągu 29 ponownych uruchomień w tygodniu Panel Assistant raz przekroczył próg ostrzeżenia Home Assistant wynoszący 10 sekund.

## Jak ograniczono czas uruchamiania

- **Dane paneli są odczytywane równolegle.** Pierwsze odczyty stanu działania i stanu aktualizacji wszystkich paneli odbywają się w tym samym czasie. Oba odczyty dla danego panelu również przebiegają równolegle.
- **Panel, który nie odpowiada, może opóźnić start tylko przez określony czas.** Inicjalizacja czeka najwyżej 2,5 s na pierwszą odpowiedź panelu. To około dwa razy więcej niż najdłuższy zmierzony czas oczekiwania na pierwszą odpowiedź rzeczywistego panelu z hosta Home Assistant. W wersji 1.0 panel, który przyjął połączenie i w ogóle nie odpowiedział, opóźniał uruchomienie Home Assistant o 11,7 s. Odczyt trwa dalej w tle, a encje panelu aktualizują się, gdy tylko panel odpowie.
- **Połączony panel jest od razu widoczny jako dostępny.** Jeśli panel nawiąże połączenie z Home Assistant, gdy integracja nadal czeka na pierwszy odczyt, od razu jest oznaczany jako połączony.
- **Sprawdzanie wydań nie opóźnia startu.** Wyszukiwanie nowych wydań odbywa się w tle, poza inicjalizacją.
- **Test pilnuje tego zachowania.** Zestaw testów Panel Assistant inicjalizuje 30 paneli. Test kończy się niepowodzeniem, jeśli panel, który w ogóle nie odpowiada, wstrzyma inicjalizację lub jeśli jej czas osiągnie 10 sekund, przy których Home Assistant ostrzega o powolnej inicjalizacji. Test obejmuje zarówno panele odpowiadające, jak i takie, które nie odpowiadają.

Przy każdym uruchomieniu Home Assistant Panel Assistant zapisuje jeden wiersz na poziomie info w dzienniku. Zawiera on czas inicjalizacji integracji, liczbę paneli, najwolniejszy panel i liczbę paneli, które nie odpowiedziały w wyznaczonym czasie. Home Assistant domyślnie ukrywa wpisy na poziomie info. Aby zobaczyć ten wiersz, dodaj poniższe ustawienie do pliku `configuration.yaml`.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

## Jak przeprowadzono pomiary

- **Środowisko produkcyjne, tylko odczyt.** Czasy inicjalizacji podane przez Home Assistant odczytano przez jego interfejs API WebSocket (`integration/setup_info`). Zebrano też dziennik Home Assistant Core z 29 ponownych uruchomień w ciągu tygodnia i zmierzono z hosta Home Assistant czas odpowiedzi lokalnego interfejsu API każdego panelu, po trzy razy dla każdego.
- **Środowisko deweloperskie.** Nową instalację Home Assistant w tej samej wersji co w zestawie testów uruchomiono po trzy razy z 1, 10 i 30 wpisami Panel Assistant, używając symulowanych paneli na tej samej maszynie. Symulowane panele odpowiadały po czasie zmierzonym z hosta produkcyjnego, odrzucały połączenie (panel wyłączony) lub przyjmowały je i w ogóle nie odpowiadały (panel zawieszony). Niewielka dodatkowa integracja rejestrowała etapy inicjalizacji Panel Assistant, opóźnienia pętli zdarzeń i każde żądanie odebrane przez symulowane panele. Uruchomienie w trybie debugowania zgłaszało każde wywołanie zwrotne pętli zdarzeń, które trwało ponad 0,02 s.
- **Importy.** Wczytanie kodu Panel Assistant zajmuje około 0,45 s. Większość tego czasu zajmuje biblioteka strumieniowego przesyłania dźwięku używana przez funkcje głosowe. Home Assistant wczytuje kod w wątku roboczym poza pętlą zdarzeń. Nadal odbywa się to podczas inicjalizacji. Home Assistant przyjmuje połączenia paneli, zanim zakończy uruchamianie, a panel, który połączy się przed uruchomieniem serwera obsługującego funkcje głosowe, nie ma w ramach tego połączenia dostępu do strumienia głosowego.
