---
title: Wyścig
description: Dwa identyczne panele ścienne, ten sam pulpit i te same dotknięcia w tej samej chwili. Na jednym działa aplikacja Home Assistant Companion korzystająca z silnika WWW w oprogramowaniu układowym paneli, a na drugim Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant obsłużył siedem dotknięć w czasie mniej więcej o połowę krótszym niż aplikacja Home Assistant Companion. W teście użyto dwóch paneli Sonoff NSPanel Pro 86. Gdy na Twoim panelu będzie już działać Panel Assistant, możesz zmierzyć jego wydajność zgodnie z instrukcjami na stronie [Wydajność](/pl/manage/performance/).

<a id="rendering"></a>

## Renderowanie

![Film A: pierwszy panel z aplikacją Companion, drugi z Panel Assistant, oba startują w tej samej chwili](/screenshots/drag-race-film-a.gif)

Siedem dotknięć to trzy zmiany strony, powrót do strony głównej i trzy dotknięcia karty światła. Każdy film pokazuje środkowy wynik z trzech przebiegów.

|                                                 | Aplikacja Companion, silnik WWW z oprogramowania układowego | Panel Assistant, własny silnik WWW |
| ----------------------------------------------- | ----------------------------------------------------------- | ---------------------------------- |
| Siedem dotknięć, mediana trzech przebiegów      | 11,7 s                                                      | 6,4 s                              |
| Siedem dotknięć po zamianie ról paneli          | 14,3 s                                                      | 6,1 s                              |
| Wykorzystanie procesora przez procesy rysujące  | od 1,3 do 1,5 rdzenia                                       | od 0,4 do 0,6 rdzenia              |
| Liczba klatek na sekundę w bezczynności pulpitu | 5 klatek na sekundę                                         | 59 klatek na sekundę               |
| Encje śledzone przez stronę                     | 4 118                                                       | 54                                 |

W Panel Assistant był włączony [filtr encji](/pl/manage/performance/), więc strona śledziła tylko te encje, które wyświetlała. Różniły się też silniki WWW i mechanizmy renderowania pulpitu, więc czasy pozwalają porównać całe konfiguracje, a nie tylko aplikacje.

Przed nagraniem drugiego filmu panele zamieniły się rolami.

![Film B: po zamianie ról drugi panel z aplikacją Companion, pierwszy z Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Pierwsze dotknięcie

Gdy panel reaguje powoli, myślisz, że nie udało Ci się trafić, i dotykasz ekranu ponownie. Panel rejestruje oba dotknięcia, więc światło się włącza i zaraz gaśnie. We wszystkich trzech ujęciach Panel Assistant już po 0,3 s od jednego dotknięcia pokazał, że światło jest włączone.

![Podwójne dotknięcie: na obu panelach użytkownik dotyka tego samego światła i powtarza dotknięcie, jeśli po sekundzie panel nie reaguje](/screenshots/drag-race-double-press.gif)

Na obu panelach dotykamy tego samego światła. Jeśli po sekundzie nic się nie zmieni, dotykamy go ponownie, łącznie do trzech razy.

| Czas do wyświetlenia informacji o włączeniu światła | Aplikacja Companion                                                                            | Panel Assistant             |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------- |
| Ujęcie z filmu                                      | 15,2 s, po trzech dotknięciach                                                                 | 0,3 s, po jednym dotknięciu |
| Kolejne ujęcie                                      | 7 s, po jednym dotknięciu                                                                      | 0,3 s, po jednym dotknięciu |
| Kolejne ujęcie                                      | Po trzech dotknięciach nadal brak wskazania, że światło jest włączone, strona wciąż się ładuje | 0,3 s, po jednym dotknięciu |

<a id="how-it-was-measured"></a>

## Jak to zmierzono

- **Data:** 25 października 2026 r.
- **Panele:** dwa Sonoff NSPanel Pro 86 z czterordzeniowym procesorem Rockchip PX30 i ekranem 480 na 480.
- **Home Assistant:** jeden system produkcyjny z około 4 100 encjami i około 20 zmianami stanu na sekundę.
- **Pulpit:** dwie kopie różniące się tylko światłem sterowanym przez jedną z kart.
- **Aplikacja Companion:** wersja 2026.6.5 korzystająca z silnika WWW w oprogramowaniu układowym, Chromium 107.
- **Panel Assistant:** zgodny silnik WWW, Chromium 138.
- **Pomiar czasu:** od równoczesnego dotknięcia obu paneli do chwili, gdy obraz na ekranie przestaje się zmieniać.
- **Pominięto:** kartę muzyki pobierającą teksty piosenek z internetu oraz stronę z obrazem na żywo z kamery.
