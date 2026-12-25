---
title: Jak to działa
description: Co Panel Assistant umieszcza na panelu, a co zostaje w Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant składa się z dwóch części: integracji w Home Assistant i aplikacji na każdym panelu. Integracja instaluje aplikację za ciebie. Na początek postępuj zgodnie z instrukcjami w sekcji [Pierwsze kroki](/pl/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## W Home Assistant: integracja

W Home Assistant w wersji 2026.11 lub nowszej zainstaluj integrację z Marketplace. W wersjach od 2026.8.3 do 2026.10 [użyj HACS](/pl/home-assistant/custom-integration/).

Podaj integracji adres sieciowy nowego panelu albo podłącz panel do laptopa. Integracja sprawdzi panel, zainstaluje aplikację, uruchomi ją, a następnie utworzy urządzenie.

Jeśli na panelu aplikacja już działa, integracja doda panel bez ponownej instalacji aplikacji.

Każdy panel pojawia się jako urządzenie z własnym stanem i diagnostyką. Administratorzy mogą też otworzyć interfejs WWW danego panelu z paska bocznego Panel Assistant.

<a id="on-the-panel-the-app"></a>

## Na panelu: aplikacja

- **Wyświetla twój istniejący pulpit nawigacyjny Home Assistant.** Podczas konfiguracji może pojawić się opcja filtrowania encji. Po jej włączeniu aplikacja prosi tylko o encje, których używa pulpit. Na tanim panelu to w dużej mierze decyduje o tym, czy występują opóźnienia.
- **Obsługuje sprzęt panelu.** Ekran, diody LED, przyciski, przekaźniki i czujniki, w które wyposażony jest twój model, pojawiają się w Home Assistant jako encje. Jeśli jakiejś funkcji brakuje, aplikacja ją pomija lub oznacza jako niedostępną i podaje przyczynę.
- **Obsługuje ekran główny.** Aplikacja zastępuje ekran główny producenta, który [procedura usuwania](/pl/manage/removal-risks/#what-removal-does) próbuje przywrócić. Na panelu bez przycisków dodaje nawigację ekranową. Udostępnia też w twojej sieci stronę stanu panelu.
- **Sama przywraca prawidłowe działanie**, gdy coś pójdzie nie tak.

Niektóre modele mają własny [profil sprzętowy](/pl/reference/profiles/). To zwykły plik tekstowy, który możesz edytować w przeglądarce.

[Zgodny panel](/pl/install/supported-panels/#what-a-panel-needs) bez własnego profilu uruchamia się z profilem Generic. Obejmuje on pulpit nawigacyjny, jasność, dźwięk, nawigację i standardowe czujniki systemu Android, takie jak czujniki światła i zbliżeniowe. Diody LED, przyciski i przekaźniki wymagają profilu dla twojego modelu. Możesz [poprosić o taki profil lub napisać go samodzielnie](/pl/install/supported-panels/#every-other-android-panel).

Na niektórych stronach tej witryny aplikacja występuje pod nazwą ha-paneld. To ta sama aplikacja, więc nie musisz instalować niczego więcej.

<a id="where-the-pieces-live"></a>

## Gdzie znaleźć integrację i aplikację

[Integracja](https://github.com/panel-assistant/ha-integration) i [aplikacja](https://github.com/panel-assistant/android) są bezpłatne, mają otwarty kod źródłowy i nie zawierają kodu producentów paneli.

<a id="what-it-is-not"></a>

## Czym to nie jest

Panel Assistant jest przeznaczony do dedykowanych paneli ściennych zasilanych z sieci elektrycznej. Działa też na tabletach i telefonach, ale nie został zaprojektowany z myślą o nich. Uruchamia pulpity nawigacyjne, które już masz, i nie tworzy nowych.

Panel Assistant nie jest jeszcze ukończony, a zakres obsługi sprzętu zależy od modelu. Sprawdź swój model w sekcji [Czy mój panel jest obsługiwany?](/pl/install/supported-panels/)
