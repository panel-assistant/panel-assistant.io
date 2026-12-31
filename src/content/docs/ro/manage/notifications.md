---
title: 'Notificări'
description: 'Afișează notificările Home Assistant pe panou sub formă de carduri cu imagini, transmisii în direct de la camere, butoane și numărătoare inversă, folosind aceleași opțiuni ca în aplicația Companion.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ai nevoie de Panel Assistant 1.1, de versiunea 1.1 a aplicației pentru panou și de [motorul de randare încorporat](/ro/manage/built-in-renderer/).

1. Pe pagina **Configurare** a panoului, deschide setările avansate și activează **Notificări pe panou** în secțiunea Sistem.
2. În Home Assistant, deschide **Instrumente → Acțiuni** și tastează `panel_assistant`. Caută acțiunea panoului tău: numele acesteia începe cu `notify.panel_assistant_`, urmat de numele panoului și de un cod.
3. Folosește această acțiune într-o automatizare, cu mesajul și opțiunile dintr-o automatizare a aplicației Companion, dacă ai una. Opțiunile neacceptate, cum ar fi un videoclip, un atașament sau un buton de răspuns, duc la eșecul acțiunii.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Card de notificare urgentă „Ușa garajului este deschisă”, cu butoanele „Închide-o”, „Las-o deschisă” și „Ignoră”, peste un tablou de bord cu temă întunecată">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Card de notificare urgentă „Ușa garajului este deschisă”, cu butoanele „Închide-o”, „Las-o deschisă” și „Ignoră”, peste un tablou de bord cu temă luminoasă">

<a id="example-with-buttons"></a>

## Exemplu cu butoane

Înlocuiește `notify.panel_assistant_living_room_panel` cu acțiunea panoului tău. A doua automatizare închide ușa când cineva apasă pe **Închide-o**.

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

## Alege nivelul de întrerupere

Setează `interruption-level` în secțiunea `push`.

| Nivel                                    | Pe panou                                           |
| ---------------------------------------- | -------------------------------------------------- |
| `passive`, `active` sau fără nivel setat | Un card                                            |
| `time-sensitive`                         | Un card însoțit de un semnal sonor                 |
| `critical`                               | Un card cu chenar roșu, însoțit de un semnal sonor |

Doar mesajele `time-sensitive` și `critical` aprind ecranul dacă este stins. Orice alt mesaj apare dacă ecranul se aprinde înainte de expirarea intervalului `ttl`, care este de 60 de secunde dacă nu setezi altă valoare.

Cardul rămâne afișat până când cineva interacționează cu el, expiră intervalul `timeout` sau Home Assistant elimină mesajul. Pentru un mesaj obișnuit care ar trebui să dispară singur, setează `timeout`.

Notificările nu aprind niciun LED. Doar panourile care acceptă notificări sonore pot reda semnalul sonor.

<a id="show-a-live-doorbell-camera"></a>

## Afișează imagini în direct de la camera soneriei

Este necesară versiunea 1.1.0-rc2 sau o versiune ulterioară. Specifică camera prin `entity_id`, iar cardul va reda imaginile.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Card de notificare urgentă „E cineva la ușă”, suprapus peste un tablou de bord cu temă întunecată. Imaginea în direct a unui vizitator care ține un colet ocupă întregul card, pe care apar butoanele Deblochează și Elimină.">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Card de notificare urgentă „E cineva la ușă”, suprapus peste un tablou de bord cu temă luminoasă. Imaginea în direct a unui vizitator care ține un colet ocupă întregul card, pe care apar butoanele Deblochează și Elimină.">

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

Imaginile de la cameră sunt redate fără sunet timp de cel mult două minute, iar ecranul rămâne aprins în acest timp. După aceea sau dacă panoul nu poate reda imaginile, cardul afișează o imagine statică actualizată periodic, marcată cu **Nu este în direct**.

Dacă camera poate reda sunet și panoul are microfon, cardul are și un buton **Vorbește** pentru o conversație cu mâinile libere de până la 10 minute.

<a id="options"></a>

## Opțiuni

Adaugă aceste opțiuni lângă `tag` în exemplu.

| Opțiune        | Ce face                                                                                                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Adaugă până la trei butoane. Atingerea unui buton declanșează evenimentul `mobile_app_notification_action`, apoi elimină mesajul. `action: URI` deschide o pagină din Home Assistant, de exemplu `/lovelace/cameras`. |
| `sticky: true` | Păstrează mesajul după atingerea unui buton.                                                                                                                                                                          |
| `timeout: 300` | Elimină cardul după 300 de secunde, cu o numărătoare inversă pe butonul **Elimină**. Mesajul rămâne în lista Notificări.                                                                                              |
| `tag`          | Un mesaj nou cu aceeași etichetă înlocuiește cardul.                                                                                                                                                                  |
| `entity_id`    | Redă pe card imagini de la o cameră, de exemplu `camera.front_door`.                                                                                                                                                  |
| `image`        | Afișează o imagine lângă titlu, de exemplu `/api/image_proxy/image.north_camera_fox`.                                                                                                                                 |

Imaginea trebuie să fie în format JPEG sau PNG și să provină din propria instanță Home Assistant. Este ignorată dacă lățimea sau înălțimea depășește 1024 de pixeli ori dacă fișierul depășește 2 MiB.

Cardul afișează textul așa cum a fost scris, fără formatare Markdown. Textele lungi pot fi scurtate pe card, dar nu și în lista Notificări.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Elimină un mesaj

**Elimină** șterge mesajul de pe toate tablourile de bord. Dacă ai adăugat butoane, declanșează și evenimentul `mobile_app_notification_cleared`.

Este posibil ca panoul să nu fi primit un mesaj din listă cât timp a fost deconectat.
