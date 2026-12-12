---
title: Сповіщення
description: 'Показ сповіщень Home Assistant на панелі як карток із зображеннями, кнопками та зворотним відліком, using the same options as the Companion app.'
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Ця функція доступна в Panel Assistant 1.1.

Надішліть сповіщення з автоматизації Home Assistant на панель. Воно з’явиться поверх інформаційної панелі як картка в її стилі, світла на темному тлі й темна на світлому. <span lang="en">The options are the ones the Home Assistant Companion app uses on a phone, so an automation you already wrote for your phone works on a panel by changing only the notify action.</span>

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Картка термінового сповіщення «Відчинені ворота гаража» з кнопками «Зачинити ворота», «Залишити відчиненими» та «Видалити» поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Картка термінового сповіщення «Відчинені ворота гаража» з кнопками «Зачинити ворота», «Залишити відчиненими» та «Видалити» поверх світлої інформаційної панелі">

<a id="turn-it-on"></a>

## Увімкнення сповіщень

На сторінці **Налаштування** відкрийте розширені налаштування та ввімкніть **Сповіщення на панелі** в розділі «Система». Інформаційна панель перезавантажиться один раз.

Кожна панель має власну дію сповіщень у Home Assistant. Її назва починається з `notify.panel_assistant_`, після чого йдуть назва панелі й код. Щоб знайти її, відкрийте **Інструменти → Дії** та введіть `panel_assistant`. У прикладах нижче використано `notify.panel_assistant_living_room_panel`. Замініть її дією своєї панелі.

<a id="how-a-message-appears"></a>

## Показ повідомлень

Кожне повідомлення потрапляє до списку **Сповіщення** в Home Assistant, де його можна пізніше прочитати або відхилити. Список спільний для всіх інформаційних панелей. Якщо відхилити повідомлення, воно зникне з усіх панелей.

Як і на телефоні, спосіб привернення уваги до повідомлення визначає рівень переривання.

| Рівень                  | На панелі                                                     |
| ----------------------- | ------------------------------------------------------------- |
| `passive` або без рівня | Без кнопок з’являється лише в списку сповіщень                |
| `active`                | Невелике сповіщення на 5 секунд або картка, якщо є зображення |
| `time-sensitive`        | Картка на 10 секунд                                           |
| `critical`              | Картка з червоною рамкою на 20 секунд                         |

Повідомлення з кнопками завжди відображається як картка й залишається на панелі, доки хтось не відреагує на нього. Сповіщення не вмикають екран і не засвічують світлодіод. Якщо застосунок панелі й інтеграція мають версію 1.1, панелі з підтримкою звуку сповіщень можуть відтворювати вбудований звуковий сигнал для повідомлень із рівнем `time-sensitive` або `critical`. Допустиме значення `push.sound` дає змогу запросити той самий сигнал за будь-якого рівня переривання. Сигнал відтворюється за налаштуваннями звуку самої панелі.

**Закрити** ховає картку й залишає повідомлення в списку сповіщень. **Видалити** видаляє повідомлення з Home Assistant. **Переглянути сповіщення** відкриває список.

<a id="buttons"></a>

## Кнопки

Додайте до трьох кнопок так само, як у застосунку Companion. <span lang="en">The card then stays until someone taps a button or Dismiss, its `timeout` passes, or the message is removed from Home Assistant.</span>

- Натискання кнопки породжує подію `mobile_app_notification_action`, тож автоматизації, які реагують на кнопки на телефоні, реагують і на кнопки на панелі. Після цього повідомлення видаляється, якщо не задано `sticky: true`.
- Кнопка **Видалити** породжує подію `mobile_app_notification_cleared`.
- Кнопка з `action: URI` відкриває сторінку вашого Home Assistant, наприклад `/lovelace/cameras`.
- Нове повідомлення з тим самим `tag` замінює поточну картку.

Якщо на малій панелі кнопки не вміщаються в один ряд, їх розташовано по дві в ряду. Якщо повідомлення все одно не вміщається, залишаються лише повні рядки з трикрапкою в кінці. Повний текст зберігається в списку сповіщень.

<a id="examples"></a>

## Приклади

<a id="garage-door-left-open"></a>

### Відчинені ворота гаража

Картка з рівнем `time-sensitive` і двома кнопками. Перша кнопка відповідає основній дії. Друга автоматизація реагує на неї й зачиняє ворота.

```yaml
automation:
  - alias: 'Ворота гаража залишилися відчиненими'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Відчинені ворота гаража'
          message: 'Ворота гаража відчинені вже 15 хвилин.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Зачинити ворота'
              - action: LEAVE_GARAGE
                title: 'Залишити відчиненими'

  - alias: 'Зачинити ворота гаража з панелі'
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

### Витік води

Критична картка має червону рамку. Параметр `sticky` залишає картку після натискання кнопки. Тож **Вимкнути звук** не приховує повідомлення про витік, з яким ще не розібралися. **Видалити** видаляє повідомлення.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Картка критичного сповіщення «Витік води» з червоною рамкою та кнопками «Перекрити воду», «Вимкнути звук» і «Видалити» поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Картка критичного сповіщення «Витік води» з червоною рамкою та кнопками «Перекрити воду», «Вимкнути звук» і «Видалити» поверх світлої інформаційної панелі">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Витік води'
      message: 'Датчик під кухонною мийкою намок.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Перекрити воду'
          - action: LEAK_SILENCE
            title: 'Вимкнути звук'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Картка, яка зникає сама

Параметр `timeout` задає час у секундах. Кнопка **Видалити** відлічує час до зникнення картки. Коли відлік доходить до нуля, картка зникає з панелі, а повідомлення залишається в списку сповіщень.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Картка термінового сповіщення «Вхідні двері не замкнені» з кнопкою «Замкнути двері» та відліком від 4:59 на кнопці «Видалити» поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Картка термінового сповіщення «Вхідні двері не замкнені» з кнопкою «Замкнути двері» та відліком від 4:59 на кнопці «Видалити» поверх світлої інформаційної панелі">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Вхідні двері не замкнені'
      message: 'Вхідні двері не замкнені вже 10 хвилин.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Замкнути двері'
```

<a id="a-camera-picture"></a>

### Зображення з камери

Зображення відображається плиткою біля заголовка. У цьому прикладі камера зробила знімок після виявлення об’єкта.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Картка сповіщення «Лис надворі» зі знімком лиса з камери біля заголовка поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Картка сповіщення «Лис надворі» зі знімком лиса з камери біля заголовка поверх світлої інформаційної панелі">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Лис надворі'
      message: 'Північна камера помітила лиса.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

Зображення має походити з вашого Home Assistant, мати не більше ніж 1024 пікселі з кожного боку й займати не більше ніж 2 МіБ. Більше зображення, наприклад повний кадр із камери високої роздільної здатності, пропускається. Тоді відображається лише текст. Знімки виявлених об’єктів, як у прикладі вище, вкладаються в ці обмеження.

<a id="a-reminder-with-a-button"></a>

### Нагадування з кнопкою

Рівень переривання не задано, як і в більшості автоматизацій для телефона. Картка все одно з’являється, бо має кнопку. Вона залишається до натискання **Готово** або **Видалити**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Картка сповіщення «Завтра вивезення сміття» з кнопками «Готово» й «Видалити» поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Картка сповіщення «Завтра вивезення сміття» з кнопками «Готово» й «Видалити» поверх світлої інформаційної панелі">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Завтра вивезення сміття'
      message: 'Виставте зелений контейнер сьогодні ввечері.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Готово'
```

<a id="plain-text"></a>

### Лише текст

Повідомлення з рівнем `active` без зображення чи кнопок з’являється як невелике сповіщення внизу екрана на 5 секунд. Торкніться його, щоб відкрити список сповіщень.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Невелике сповіщення «Прання завершено» з кнопкою закриття внизу екрана поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Невелике сповіщення «Прання завершено» з кнопкою закриття внизу екрана поверх світлої інформаційної панелі">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Прання завершено'
      message: 'Пральна машина закінчила прання.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## На більшій панелі

На 10-дюймовій панелі картка має той самий вигляд і завширшки сягає щонайбільше 600 пікселів.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Картка «Витік води» на 10-дюймовій панелі поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Картка «Витік води» на 10-дюймовій панелі поверх світлої інформаційної панелі">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Картка «Вхідні двері не замкнені» на 10-дюймовій панелі поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Картка «Вхідні двері не замкнені» на 10-дюймовій панелі поверх світлої інформаційної панелі">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Картка «Лис надворі» на 10-дюймовій панелі поверх темної інформаційної панелі">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Картка «Лис надворі» на 10-дюймовій панелі поверх світлої інформаційної панелі">

<a id="what-a-panel-does-not-do"></a>

## Обмеження на панелі

Повідомлення може потрапити до списку сповіщень, поки панель не в мережі. Сама наявність у списку не означає, що воно відобразилося на панелі. Текст картки показується як записано, без форматування Markdown. <span lang="en">To have a panel speak a message, use [text-to-speech](/uk/manage/text-to-speech/).</span>
