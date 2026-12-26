---
title: Jasność adaptacyjna
description: Pozwól panelowi nauczyć się warunków oświetlenia w pomieszczeniu i samodzielnie ustawiać jasność ekranu, bez automatyzacji w Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jasność adaptacyjna uczy się typowych warunków oświetlenia wokół panelu i dostosowuje do nich jasność ekranu. Domyślnie jest wyłączona.

<a id="turn-it-on"></a>

## Włącz jasność adaptacyjną

1. Na stronie urządzenia panelu w Home Assistant wybierz **Odwiedź**, a następnie otwórz zakładkę **Konfiguracja**.
2. Znajdź kartę **Wyświetlacz**. Jeśli nie ma na niej pola **Źródło światła otoczenia**, wybierz **Zaawansowane** u góry strony.
3. Pozostaw pole **Źródło światła otoczenia** puste, aby używać własnego czujnika światła panelu. Jeśli panel nie ma takiego czujnika, czujnik się nie nadaje lub inny jest lepiej umiejscowiony, wybierz encję natężenia oświetlenia innego czujnika z Home Assistant.
4. Włącz opcję **Automatyczna jasność**.

Bez działającego źródła danych o oświetleniu jasność adaptacyjna jest niedostępna. Zmiana jasności ekranu nie wymaga uprawnień root, ale możliwość odczytu własnego czujnika światła panelu może zależeć od modelu.

![Zakładka Konfiguracja w interfejsie internetowym panelu, z kartą Wyświetlacz pokazującą Źródło światła otoczenia, Automatyczną jasność, Poziom minimalny, Poziom maksymalny, Czułość oraz wykres uczenia się dobowego wzorca oświetlenia otoczenia](/screenshots/ui-configure-dark.png)

Panel uczy się typowych warunków oświetlenia dla każdej pory dnia na podstawie odczytów z maksymalnie siedmiu dni. Jeśli korzysta z encji Home Assistant, może zacząć od zapisanej historii tej encji z maksymalnie siedmiu dni.

<a id="tune-it"></a>

## Dostosuj ustawienia

Te zaawansowane ustawienia pojawiają się po włączeniu opcji **Automatyczna jasność**. Jeśli ich nie widzisz, wybierz **Zaawansowane** u góry strony.

- **Poziom minimalny** określa najniższą jasność, jaką może wybrać sterowanie automatyczne, w zakresie od 4% do 99%. Podnieś go, jeśli ekran jest zbyt ciemny.
- **Poziom maksymalny** wyznacza górną granicę automatycznej jasności w zakresie od 5% do 100%, powyżej wybranego minimum. Obniż go, jeśli ekran jest zbyt jasny.
- **Czułość**, domyślnie 50%, określa, jak silnie ekran reaguje na utrzymujące się lub gwałtowne odchylenie od typowego oświetlenia. Zmniejsz ją, jeśli po włączeniu lampy jasność ekranu gwałtownie się zmienia. Przy 0% ekran korzysta wyłącznie z wyuczonego wzorca.

Żaden z tych poziomów nie ogranicza jasności ustawianej ręcznie. W początkowej fazie uczenia ekran dostosowuje jasność do zmierzonego oświetlenia niezależnie od ustawienia **Czułość**.

Siedmiodniowy wykres pokazuje zaobserwowany zakres, wyuczony poziom bazowy i proponowany poziom.

<a id="change-brightness-by-hand"></a>

## Zmień jasność ręcznie

Po ręcznej zmianie jasności sterowanie automatyczne ma początkowo niewielki wpływ i stopniowo odzyskuje pełną kontrolę w ciągu czterech godzin. Aby od razu przywrócić pełną kontrolę, w zakładce **Konfiguracja** wybierz **Przywróć pełne sterowanie automatyczne**.

<a id="start-learning-again"></a>

## Rozpocznij uczenie od nowa

Po przeniesieniu panelu wybierz **Wyczyść historię uczenia** obok opcji **Przywróć pełne sterowanie automatyczne**. Zrób to samo, gdy ostatni tydzień nie odzwierciedla już warunków w pomieszczeniu.

Po potwierdzeniu panel usunie historię oświetlenia z siedmiu dni dla bieżącego źródła danych o oświetleniu, lokalizacji i strefy czasowej. Wybrane źródło i ustawienie **Automatyczna jasność** pozostaną bez zmian.

Po zmianie źródła danych o oświetleniu panel zaczyna zapisywać osobną historię. To samo dzieje się po istotnej zmianie lokalizacji lub strefy czasowej w Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Sterowanie przez Home Assistant

Jeśli panel udostępnia encję `switch.<panel>_auto_brightness`, włącza ona i wyłącza jasność adaptacyjną. Zmiana `light.<panel>_screen` jest traktowana jak zmiana ręczna.
