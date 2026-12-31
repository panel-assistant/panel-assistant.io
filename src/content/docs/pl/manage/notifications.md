---
title: 'Powiadomienia'
description: 'Wyświetlaj powiadomienia z Home Assistant na panelu w formie kart ze zdjęciami, obrazem na żywo z kamer, przyciskami i odliczaniem, korzystając z tych samych opcji co w aplikacji Companion.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Wymaga to Panel Assistant 1.1, aplikacji panelu w wersji 1.1 oraz [wbudowanego mechanizmu renderowania](/pl/manage/built-in-renderer/).

1. Na stronie **Konfiguruj** panelu otwórz ustawienia zaawansowane i w sekcji System włącz **Powiadomienia na panelu**.
2. W Home Assistant otwórz **Narzędzia → Akcje** i wpisz `panel_assistant`. Znajdź akcję swojego panelu. Jej nazwa zaczyna się od `notify.panel_assistant_`, po czym następują nazwa panelu i kod.
3. Użyj tej akcji w automatyzacji. Jeśli masz już automatyzację dla aplikacji Companion, użyj wiadomości i opcji z tej automatyzacji. Nieobsługiwane opcje, takie jak film, załącznik lub przycisk odpowiedzi, spowodują niepowodzenie akcji.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Karta pilnego powiadomienia „Brama garażowa jest otwarta” z przyciskami „Zamknij”, „Pozostaw otwartą” i „Odrzuć” na tle ciemnego pulpitu">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Karta pilnego powiadomienia „Brama garażowa jest otwarta” z przyciskami „Zamknij”, „Pozostaw otwartą” i „Odrzuć” na tle jasnego pulpitu">

<a id="example-with-buttons"></a>

## Przykład z przyciskami

Zastąp `notify.panel_assistant_living_room_panel` akcją swojego panelu. Druga automatyzacja zamyka bramę, gdy ktoś dotknie przycisku **Zamknij**.

```yaml
automation:
  - alias: 'Garage left open'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Garage door open'
          message: 'The garage door has been open for 15 minutes.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Close it'
              - action: LEAVE_GARAGE
                title: 'Leave open'

  - alias: 'Close the garage from the panel'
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

<a id="choose-how-much-it-interrupts"></a>

## Wybierz, jak bardzo powiadomienie ma przyciągać uwagę

Ustaw `interruption-level` w sekcji `push`.

| Poziom                                  | Na panelu                                    |
| --------------------------------------- | -------------------------------------------- |
| `passive`, `active` lub brak ustawienia | Karta                                        |
| `time-sensitive`                        | Karta z sygnałem dźwiękowym                  |
| `critical`                              | Karta z czerwoną ramką i sygnałem dźwiękowym |

Tylko wiadomości `time-sensitive` i `critical` wybudzają wygaszony ekran. Każda inna wiadomość pojawi się, jeśli ekran włączy się przed upływem czasu `ttl` tej wiadomości. Domyślnie wynosi on 60 sekund.

Karta pozostaje widoczna, dopóki ktoś nie zareaguje na powiadomienie, nie upłynie czas `timeout` lub Home Assistant nie usunie wiadomości. Jeśli zwykła wiadomość ma zniknąć samoczynnie, ustaw `timeout`.

Powiadomienia nie zapalają diody LED. Tylko panele obsługujące dźwięk powiadomień mogą odtworzyć sygnał dźwiękowy.

<a id="show-a-live-doorbell-camera"></a>

## Pokaż obraz na żywo z kamery dzwonka do drzwi

Wymaga wersji 1.1.0-rc2 lub nowszej. Wskaż kamerę za pomocą `entity_id`, a karta odtworzy obraz z tej kamery.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Karta pilnego powiadomienia „Ktoś jest pod drzwiami” na tle ciemnego pulpitu. Kartę wypełnia obraz na żywo z kamery, na którym widać osobę trzymającą paczkę. Na karcie są przyciski „Odblokuj” i „Odrzuć”.">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Karta pilnego powiadomienia „Ktoś jest pod drzwiami” na tle jasnego pulpitu. Kartę wypełnia obraz na żywo z kamery, na którym widać osobę trzymającą paczkę. Na karcie są przyciski „Odblokuj” i „Odrzuć”.">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Someone is at the door'
      message: 'The doorbell rang.'
      data:
        entity_id: camera.front_door
        tag: doorbell
        timeout: 180
        push:
          interruption-level: time-sensitive
        actions:
          - action: UNLOCK_DOOR
            title: 'Unlock'
```

Obraz z kamery jest odtwarzany bez dźwięku przez maksymalnie dwie minuty. W tym czasie ekran pozostaje włączony. Po upływie dwóch minut lub gdy panel nie może odtworzyć obrazu, na karcie pojawia się odświeżane zdjęcie z oznaczeniem **Nie na żywo**.

Jeśli kamera może odtwarzać dźwięk, a panel ma mikrofon, na karcie jest też przycisk **Rozmawiaj**, który umożliwia rozmowę w trybie głośnomówiącym przez maksymalnie 10 minut.

<a id="options"></a>

## Opcje

Dodaj te opcje obok `tag` w przykładzie.

| Opcja          | Działanie                                                                                                                                                                                                         |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Dodaje maksymalnie trzy przyciski. Dotknięcie przycisku wywołuje zdarzenie `mobile_app_notification_action`, a następnie usuwa wiadomość. `action: URI` otwiera stronę w Home Assistant, np. `/lovelace/cameras`. |
| `sticky: true` | Zachowuje wiadomość po dotknięciu przycisku.                                                                                                                                                                      |
| `timeout: 300` | Usuwa kartę po 300 sekundach. Na przycisku **Odrzuć** widać odliczanie. Wiadomość pozostaje na liście Powiadomienia.                                                                                              |
| `tag`          | Nowa wiadomość z tym samym tagiem zastępuje kartę.                                                                                                                                                                |
| `entity_id`    | Odtwarza na karcie obraz z kamery, np. `camera.front_door`.                                                                                                                                                       |
| `image`        | Wyświetla obraz obok tytułu, np. `/api/image_proxy/image.north_camera_fox`.                                                                                                                                       |

Obraz musi być w formacie JPEG lub PNG i pochodzić z Twojej instancji Home Assistant. Jest pomijany, jeśli jego szerokość lub wysokość przekracza 1024 piksele lub jeśli plik ma więcej niż 2 MiB.

Karta wyświetla tekst w oryginalnej postaci, bez formatowania Markdown. Długi tekst może zostać skrócony na karcie, ale nie na liście Powiadomienia.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Zamykanie wiadomości

Przycisk **Zamknij** usuwa wiadomość ze wszystkich pulpitów. Jeśli do wiadomości dodano przyciski, wywołuje też zdarzenie `mobile_app_notification_cleared`.

Gdy panel był offline, mógł nie odebrać wiadomości widocznej na liście.
