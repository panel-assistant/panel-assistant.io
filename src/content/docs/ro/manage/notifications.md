---
title: Notificări
description: Afișează notificările Home Assistant pe panou sub formă de carduri cu imagini, butoane și numărătoare inversă, cu aceleași opțiuni ca în aplicația Companion.
---

Această funcție vine odată cu Panel Assistant 1.1.

Trimite o notificare către un panou dintr-o automatizare Home Assistant. Mesajul apare peste tabloul de bord ca un card în stilul panoului, deschis la culoare peste un tablou întunecat și închis peste unul luminos. Opțiunile sunt aceleași ca în aplicația Home Assistant Companion de pe telefon. Dacă ai deja o automatizare pentru telefon, schimbă doar acțiunea de notificare pentru a o folosi și pe panou.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Card pentru o notificare urgentă despre ușa deschisă a garajului, cu butoane de închidere a ușii, de lăsare a ei deschisă și de eliminare, pe un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Card pentru o notificare urgentă despre ușa deschisă a garajului, cu butoane de închidere a ușii, de lăsare a ei deschisă și de eliminare, pe un tablou de bord luminos">

<a id="turn-it-on"></a>

## Activare

Pe pagina **Configurare** a panoului, deschide setările avansate și activează **Notificările panoului** în secțiunea **Sistem**. Tabloul de bord se reîncarcă o dată.

Fiecare panou are propria acțiune de notificare în Home Assistant. Numele ei începe cu `notify.panel_assistant_`, urmat de numele panoului și de un cod. Pentru a o găsi, deschide **Configurare → Instrumente → Actions** (sau **Configurare → Tools → Actions**, în funcție de versiunea Home Assistant) și tastează `panel_assistant`. Exemplele de mai jos folosesc `notify.panel_assistant_living_room_panel`. Înlocuiește-o cu acțiunea panoului tău.

<a id="how-a-message-appears"></a>

## Cum apare un mesaj

Fiecare mesaj ajunge în lista **Notificări** din Home Assistant, unde îl poți citi sau elimina ulterior. Lista este comună. Când elimini un mesaj, el dispare de pe toate tablourile de bord.

La fel ca pe telefon, nivelul de întrerupere stabilește cât de vizibilă este notificarea.

| Nivel                      | Pe panou                                                        |
| -------------------------- | --------------------------------------------------------------- |
| `passive` sau niciun nivel | Fără butoane, apare doar în lista Notificări                    |
| `active`                   | Un mesaj discret timp de 5 secunde sau un card dacă are imagine |
| `time-sensitive`           | Un card timp de 10 secunde                                      |
| `critical`                 | Un card cu margine roșie timp de 20 de secunde                  |

Un mesaj cu butoane apare întotdeauna ca un card care rămâne pe panou până când cineva se ocupă de el. Notificările nu aprind ecranul și nu aprind niciun LED. Cu aplicația panoului și integrarea la versiunea 1.1, panourile care acceptă sunet pentru notificări pot reda un semnal sonor încorporat pentru mesajele `time-sensitive` și `critical`. O valoare validă pentru `push.sound` poate solicita același semnal, indiferent de nivelul de întrerupere, folosind setările audio ale panoului.

**Închide** ascunde cardul și lasă mesajul în lista Notificări. **Elimină** scoate mesajul din Home Assistant. **Vezi notificările** deschide lista.

<a id="buttons"></a>

## Butoane

Adaugă până la trei butoane la fel ca în aplicația Companion. Cardul rămâne până când cineva apasă un buton sau **Elimină**, până când expiră durata `timeout` sau până când mesajul este eliminat în Home Assistant.

- Apăsarea unui buton declanșează evenimentul `mobile_app_notification_action`. Astfel, automatizările care răspund la apăsarea butoanelor de pe telefon răspund și pe panou. Mesajul este apoi eliminat, dacă nu ai setat `sticky: true`.
- **Elimină** declanșează evenimentul `mobile_app_notification_cleared`.
- Un buton cu `action: URI` deschide o pagină din Home Assistant, de exemplu `/lovelace/cameras`.
- Un mesaj nou cu același `tag` înlocuiește cardul afișat.

Pe un panou mic, dacă butoanele nu încap unul lângă altul, se așază câte două pe rând. Dacă tot nu încape mesajul, acesta se scurtează la rânduri întregi și se termină cu puncte de suspensie. Textul complet rămâne în lista Notificări.

<a id="examples"></a>

## Exemple

<a id="garage-door-left-open"></a>

### Ușa garajului a rămas deschisă

Un card urgent cu două butoane. Primul este acțiunea principală. O a doua automatizare răspunde la aceasta închizând ușa.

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

<a id="water-leak"></a>

### Scurgere de apă

Un card critic are margine roșie. Opțiunea `sticky` păstrează cardul după apăsarea unui buton. Astfel, alegerea butonului **Silence** nu ascunde o scurgere încă nerezolvată. Butonul **Elimină** înlătură cardul.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Card critic cu margine roșie pentru o scurgere de apă, cu butoane de închidere a apei, de oprire a alarmei și de eliminare, pe un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Card critic cu margine roșie pentru o scurgere de apă, cu butoane de închidere a apei, de oprire a alarmei și de eliminare, pe un tablou de bord luminos">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Water leak'
      message: 'The sensor under the kitchen sink is wet.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Shut off water'
          - action: LEAK_SILENCE
            title: 'Silence'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Un card care dispare singur

Cu `timeout`, exprimat în secunde, butonul **Elimină** afișează timpul rămas. Când ajunge la zero, cardul dispare de pe panou, iar mesajul rămâne în lista Notificări.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Card urgent pentru o ușă de la intrare descuiată, cu un buton de încuiere și un buton de eliminare care numără invers de la 4:59, pe un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Card urgent pentru o ușă de la intrare descuiată, cu un buton de încuiere și un buton de eliminare care numără invers de la 4:59, pe un tablou de bord luminos">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Front door unlocked'
      message: 'The front door has been unlocked for 10 minutes.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Lock it'
```

<a id="a-camera-picture"></a>

### O imagine de la cameră

Imaginea apare lângă titlu, într-un chenar. În acest exemplu este o captură făcută când camera a detectat ceva.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Card de notificare despre o vulpe afară, cu o imagine a vulpii capturată de cameră lângă titlu, pe un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Card de notificare despre o vulpe afară, cu o imagine a vulpii capturată de cameră lângă titlu, pe un tablou de bord luminos">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Fox outside'
      message: 'The north camera saw a fox.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

Imaginea trebuie să provină din propria instanță Home Assistant, să aibă cel mult 1024 de pixeli pe fiecare latură și să ocupe cel mult 2 MiB. Dacă este mai mare, cum ar fi un cadru complet de la o cameră cu rezoluție ridicată, notificarea afișează doar textul. Capturile de la detectare, precum cea de mai sus, se încadrează în limite.

<a id="a-reminder-with-a-button"></a>

### Un memento cu buton

Nu este setat niciun nivel de întrerupere, ca în majoritatea automatizărilor pentru telefon, dar cardul apare pentru că are un buton. Rămâne până când apeși butonul de confirmare sau **Elimină**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Card care amintește că deșeurile se colectează mâine, cu butoane de confirmare și de eliminare, pe un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Card care amintește că deșeurile se colectează mâine, cu butoane de confirmare și de eliminare, pe un tablou de bord luminos">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Bin day tomorrow'
      message: 'Put the green bin out tonight.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Done'
```

<a id="plain-text"></a>

### Doar text

Un mesaj activ fără imagine sau butoane apare discret în partea de jos a ecranului timp de 5 secunde. Apasă-l pentru a deschide lista Notificări.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Mesaj discret în partea de jos a ecranului care anunță că rufele sunt gata, cu un buton de închidere, pe un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Mesaj discret în partea de jos a ecranului care anunță că rufele sunt gata, cu un buton de închidere, pe un tablou de bord luminos">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Laundry ready'
      message: 'The washing machine has finished.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## Pe un panou mai mare

Pe un panou de 10 inchi, cardul are același aspect și o lățime maximă de 600 de pixeli.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Card pentru o scurgere de apă pe un panou de 10 inchi, peste un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Card pentru o scurgere de apă pe un panou de 10 inchi, peste un tablou de bord luminos">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Card pentru o ușă de la intrare descuiată pe un panou de 10 inchi, peste un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Card pentru o ușă de la intrare descuiată pe un panou de 10 inchi, peste un tablou de bord luminos">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Card pentru o vulpe afară pe un panou de 10 inchi, peste un tablou de bord întunecat">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Card pentru o vulpe afară pe un panou de 10 inchi, peste un tablou de bord luminos">

<a id="what-a-panel-does-not-do"></a>

## Limitele afișării pe panou

Un mesaj poate ajunge în lista Notificări și când panoul nu este conectat. Prezența în listă nu confirmă afișarea pe panou. Textul cardului apare exact așa cum a fost scris, fără formatare Markdown. Dacă vrei ca panoul să citească mesajul cu voce tare, folosește [sinteza vocală](/ro/manage/text-to-speech/).
