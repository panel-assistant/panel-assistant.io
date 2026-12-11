---
title: Powiadomienia
description: 'Wyświetlanie powiadomień Home Assistant na panelu w postaci kart z obrazami, przyciskami i odliczaniem, using the same options as the Companion app.'
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Ta funkcja jest dostępna w Panel Assistant 1.1.

Wyślij powiadomienie z automatyzacji Home Assistant na panel. Pojawi się nad pulpitem jako karta w stylu panelu, jasna na ciemnym pulpicie i ciemna na jasnym. <span lang="en">The options are the ones the Home Assistant Companion app uses on a phone, so an automation you already wrote for your phone works on a panel by changing only the notify action.</span>

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Karta pilnego powiadomienia „Otwarta brama garażowa” z przyciskami „Zamknij bramę”, „Zostaw otwartą” i „Usuń” nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Karta pilnego powiadomienia „Otwarta brama garażowa” z przyciskami „Zamknij bramę”, „Zostaw otwartą” i „Usuń” nad jasnym pulpitem">

<a id="turn-it-on"></a>

## Włączanie powiadomień

Na stronie **Konfiguracja** panelu otwórz ustawienia zaawansowane i w sekcji System włącz **Powiadomienia na panelu**. Pulpit przeładuje się raz.

Każdy panel ma własną akcję powiadomień w Home Assistant. Jej nazwa zaczyna się od `notify.panel_assistant_`, po czym następują nazwa panelu i kod. Aby ją znaleźć, otwórz **Narzędzia → Akcje** (w starszej wersji interfejsu karta nosi nazwę **Actions**) i wpisz `panel_assistant`. W poniższych przykładach występuje `notify.panel_assistant_living_room_panel`. Wstaw w to miejsce akcję swojego panelu.

<a id="how-a-message-appears"></a>

## Wyświetlanie wiadomości

Każda wiadomość trafia na listę **Powiadomienia** w Home Assistant, gdzie można ją później przeczytać lub odrzucić. Lista jest wspólna. Odrzucenie wiadomości usuwa ją ze wszystkich pulpitów.

Tak jak na telefonie, poziom przerwania decyduje o sposobie zwrócenia uwagi na wiadomość.

| Poziom                     | Na panelu                                                              |
| -------------------------- | ---------------------------------------------------------------------- |
| `passive` lub brak poziomu | Bez przycisków pojawia się tylko na liście powiadomień                  |
| `active`                   | Mały komunikat przez 5 sekund lub karta, jeśli wiadomość zawiera obraz |
| `time-sensitive`           | Karta przez 10 sekund                                                  |
| `critical`                 | Karta z czerwoną obwódką przez 20 sekund                               |

Wiadomość z przyciskami zawsze wyświetla się jako karta i pozostaje na panelu, dopóki ktoś na nią nie zareaguje. Powiadomienia nie wybudzają ekranu ani nie zapalają diody LED. Gdy zarówno aplikacja panelu, jak i integracja są w wersji 1.1, panele obsługujące dźwięk powiadomień mogą odtwarzać wbudowany sygnał dźwiękowy przy wiadomościach o poziomie `time-sensitive` lub `critical`. Prawidłowa wartość `push.sound` pozwala zażądać tego samego sygnału przy dowolnym poziomie przerwania, zgodnie z ustawieniami dźwięku panelu.

**Zamknij** chowa kartę i pozostawia wiadomość na liście powiadomień. **Usuń** usuwa wiadomość z Home Assistant. **Pokaż powiadomienia** otwiera listę.

<a id="buttons"></a>

## Przyciski

Dodaj maksymalnie trzy przyciski, tak jak w aplikacji Companion. <span lang="en">The card then stays until someone taps a button or Dismiss, its `timeout` passes, or the message is removed from Home Assistant.</span>

- Dotknięcie przycisku wywołuje zdarzenie `mobile_app_notification_action`, więc automatyzacje reagujące na przyciski w telefonie reagują również na przyciski na panelu. Wiadomość zostanie następnie usunięta, chyba że ustawisz `sticky: true`.
- Przycisk **Usuń** wywołuje `mobile_app_notification_cleared`.
- Przycisk z `action: URI` otwiera stronę twojego Home Assistant, na przykład `/lovelace/cameras`.
- Nowa wiadomość z tym samym `tag` zastępuje wyświetlaną kartę.

Jeśli przyciski nie mieszczą się obok siebie na małym panelu, układają się po dwa w rzędzie. Jeśli nadal brakuje miejsca na całą wiadomość, zostają tylko pełne wiersze zakończone wielokropkiem. Cały tekst pozostaje na liście powiadomień.

<a id="examples"></a>

## Przykłady

<a id="garage-door-left-open"></a>

### Otwarta brama garażowa

Karta z poziomem `time-sensitive` i dwoma przyciskami. Pierwszy przycisk uruchamia główną akcję. Druga automatyzacja reaguje na niego, zamykając bramę.

```yaml
automation:
  - alias: 'Otwarty garaż'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Otwarta brama garażowa'
          message: 'Brama garażowa jest otwarta od 15 minut.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Zamknij bramę'
              - action: LEAVE_GARAGE
                title: 'Zostaw otwartą'

  - alias: 'Zamknij garaż z panelu'
    triggers:
      - trigger: event
        event_type: mobile_app_notification_action
        event_data:
          action: CLOSE_GARAGE
    actions:
      - action: cover.close_cover
        target:
          entity_id: cover.garage_door
```

<a id="water-leak"></a>

### Wyciek wody

Karta krytyczna ma czerwoną obwódkę. Opcja `sticky` pozostawia kartę po naciśnięciu przycisku. Dzięki temu **Wycisz** nie ukrywa informacji o wycieku, którym jeszcze się nie zajęto. **Usuń** usuwa powiadomienie.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Karta krytycznego powiadomienia „Wyciek wody” z czerwoną obwódką i przyciskami „Odetnij dopływ wody”, „Wycisz” i „Usuń” nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Karta krytycznego powiadomienia „Wyciek wody” z czerwoną obwódką i przyciskami „Odetnij dopływ wody”, „Wycisz” i „Usuń” nad jasnym pulpitem">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Wyciek wody'
      message: 'Czujnik pod zlewem kuchennym jest mokry.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Odetnij dopływ wody'
          - action: LEAK_SILENCE
            title: 'Wycisz'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Karta, która znika po upływie czasu

Parametr `timeout` ustala czas w sekundach. Przycisk **Usuń** odlicza, ile czasu pozostało do zniknięcia karty. Przy zerze karta znika z panelu, a wiadomość pozostaje na liście powiadomień.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Karta pilnego powiadomienia „Niezaryglowane drzwi wejściowe” z przyciskiem „Zarygluj drzwi” i odliczaniem od 4:59 na przycisku „Usuń” nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Karta pilnego powiadomienia „Niezaryglowane drzwi wejściowe” z przyciskiem „Zarygluj drzwi” i odliczaniem od 4:59 na przycisku „Usuń” nad jasnym pulpitem">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Niezaryglowane drzwi wejściowe'
      message: 'Drzwi wejściowe są odblokowane od 10 minut.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Zarygluj drzwi'
```

<a id="a-camera-picture"></a>

### Obraz z kamery

Obraz jest wyświetlany jako kafelek obok tytułu. W tym przykładzie pochodzi z kamery, która zrobiła zdjęcie po wykryciu obiektu.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Karta powiadomienia „Lis na zewnątrz” ze zdjęciem lisa z kamery obok tytułu nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Karta powiadomienia „Lis na zewnątrz” ze zdjęciem lisa z kamery obok tytułu nad jasnym pulpitem">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Lis na zewnątrz'
      message: 'Północna kamera wykryła lisa.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

Obraz musi pochodzić z twojej instalacji Home Assistant, mieć maksymalnie 1024 piksele na każdym boku i zajmować najwyżej 2 MiB. Jeśli obraz jest większy, na przykład gdy to pełna klatka z kamery o wysokiej rozdzielczości, wyświetli się sam tekst. Obrazy z wykrycia obiektu, takie jak powyższy, mieszczą się w limicie.

<a id="a-reminder-with-a-button"></a>

### Przypomnienie z przyciskiem

Tak jak w większości automatyzacji na telefon, nie ustawiono poziomu przerwania. Karta wyświetla się, ponieważ zawiera przycisk. Pozostaje widoczna do naciśnięcia przycisku **Gotowe** lub **Usuń**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Karta powiadomienia „Jutro odbiór odpadów” z przyciskami „Gotowe” i „Usuń” nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Karta powiadomienia „Jutro odbiór odpadów” z przyciskami „Gotowe” i „Usuń” nad jasnym pulpitem">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Jutro odbiór odpadów'
      message: 'Wystaw dziś wieczorem zielony pojemnik.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Gotowe'
```

<a id="plain-text"></a>

### Sam tekst

Wiadomość `active` bez obrazu i przycisków pojawia się jako mały komunikat na dole ekranu przez 5 sekund. Dotknij go, aby otworzyć listę powiadomień.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Mały komunikat „Pranie gotowe” z przyciskiem zamykania na dole ekranu nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Mały komunikat „Pranie gotowe” z przyciskiem zamykania na dole ekranu nad jasnym pulpitem">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Pranie gotowe'
      message: 'Pralka zakończyła pranie.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## Na większym panelu

Na 10-calowym panelu karta wygląda tak samo, a jej szerokość dochodzi do 600 pikseli.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Karta „Wyciek wody” na 10-calowym panelu nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Karta „Wyciek wody” na 10-calowym panelu nad jasnym pulpitem">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Karta „Niezaryglowane drzwi wejściowe” na 10-calowym panelu nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Karta „Niezaryglowane drzwi wejściowe” na 10-calowym panelu nad jasnym pulpitem">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Karta „Lis na zewnątrz” na 10-calowym panelu nad ciemnym pulpitem">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Karta „Lis na zewnątrz” na 10-calowym panelu nad jasnym pulpitem">

<a id="what-a-panel-does-not-do"></a>

## Ograniczenia na panelu

Wiadomość może trafić na listę powiadomień, gdy panel jest offline. Sama obecność na liście nie oznacza, że wiadomość wyświetliła się na panelu. Tekst na karcie wyświetla się w zapisanej postaci, bez formatowania Markdown. <span lang="en">To have a panel speak a message, use [text-to-speech](/pl/manage/text-to-speech/).</span>
