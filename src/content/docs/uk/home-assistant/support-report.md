---
title: Як зрозуміти звіт для підтримки
description: Ознайомтеся з відомостями про збій встановлення або оновлення Panel Assistant і поділіться ними, коли звертатиметеся по допомогу.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

Якщо встановлення через мережу або оновлення застосунку панелі завершується збоєм, відкрийте відповідний пункт у розділі **«Налаштування» → «Система» → «Виправлення проблем»** у Home Assistant і виберіть **Звіт для підтримки**. Звіт зберігає точні назви та значення полів у текстовому блоці, який можна скопіювати. Він починається з `panel_assistant.version` і `panel_assistant.build`, за якими йдуть `home_assistant.version` та Repair ID у `repair.issue_id`. Збережені події наведено в `events[N]`, де `N` починається з 0.

Починаючи з Panel Assistant 1.0.7, звіт відображається в текстовому полі. Клацніть у полі, виберіть «Вибрати все», а потім «Копіювати». Копія докладно описує найновішу подію та стисло подає попередні події, зазначаючи їхній час, тип і причину, якщо ці дані є. У стислому описі також може бути цільова версія й останній рядок винятку, якщо він відрізняється від останнього рядка винятку найновішої події. Спільні значення можуть бути наведені один раз у `events[*]`. У `events.count` указано кількість подій. Якщо копія все ще завелика для одного звернення на GitHub, з найновішої події можуть спочатку вилучити найстаріші рядки журналу панелі, а потім за потреби скоротити початок трасування. Рядок `note:` повідомляє, наскільки в такий спосіб скорочено текст.

## Надішліть звіт розробнику

У тому самому записі в розділі «Виправлення проблем» також є дія **Надіслати розробнику**. Вона надсилає розробнику Panel Assistant повний звіт з усіма подіями та їхніми полями через приватний канал, де прочитати його може лише розробник. Після надсилання з’являється номер звіту, наприклад `PA-482913`. У [новому повідомленні про проблему](https://panel-assistant.io/go/report-issue) або в Discord зазначте лише цей номер і опишіть, що ви робили та що сталося на панелі. Надсилати звіт необов’язково. Номер стане в пригоді лише після того, як ви повідомите його розробнику.

Починаючи з Panel Assistant 1.0.7, деякі записи в розділі «Виправлення проблем» про збої, не пов’язані зі встановленням або оновленням, також пропонують дію **Надіслати розробнику**. Якщо в записі немає дії для надсилання звіту або жоден запис не описує проблему, відкрийте Panel Assistant у Home Assistant у розділі **«Налаштування» → «Пристрої та сервіси»**. Біля запису панелі виберіть **Налаштувати**, а потім **Надіслати звіт про цю панель**. Після підтвердження надсилання Panel Assistant додає діагностичні дані панелі та останні рядки її журналу, якщо може їх зібрати.

У Panel Assistant 1.0.7 звіт можна надіслати й зі сторінки стану панелі. На сторінці пристрою панелі в Home Assistant натисніть **Відвідати**. На картці **Можливості** натисніть **Надіслати розробнику**, а потім **Надіслати**. Якщо панель може передати звіт до Panel Assistant, його надсилає інтеграція, тож самій панелі доступ до інтернету не потрібен. Інакше панель намагається надіслати звіт напряму, для чого їй потрібен доступ до інтернету. Якщо звіт не вдалося надіслати, завантажте діагностику з тієї самої картки й додайте її до повідомлення про проблему.

Якщо [встановлення через USB](/uk/install/install-over-usb/) завершилося збоєм, натомість відкрийте відомості для підтримки в засобі встановлення.

Прочитайте скопійований звіт, перш ніж вставляти його у відкритий доступ. Він може містити адресу панелі, ідентифікатори пристроїв, відомості про випуск і трасування винятку. Видаліть усе, що не хочете розміщувати в публічному повідомленні про проблему. За можливості збережіть причину збою та супутні відомості: вони допомагають пояснити, що сталося.

Якщо ви волієте не надсилати звіт, [створіть повідомлення про проблему з інтеграцією Home Assistant](https://panel-assistant.io/go/report-issue) і вставте скопійований звіт у текст повідомлення. Додайте, що ви робили, чого очікували та що сталося на панелі. Якщо панель доступна, [завантажені з неї діагностичні дані](/uk/manage/troubleshooting/) можуть надати додатковий контекст.

## Як читати поля

- `events[N]` містить збережені події в послідовному порядку, починаючи з `events[0]`. Пізніша подія може описувати призупинення повторної спроби, а не початковий збій.
- `kind` указує, чи виникла подія під час спроби `install`, `update` або `retry_hold`. `at`, якщо це поле наявне, містить зафіксований час.
- `panel` — це відображуване ім’я або адреса панелі; `address` — мережева ціль, яку використовував Home Assistant. `entry_id` ідентифікує запис інтеграції Home Assistant. `job_id` ідентифікує спробу встановлення.
- `reason` — це збережений результат або повідомлення про помилку. Для встановлення `receipt.result_code` містить загальний підсумок, а `receipt.failure_stage` указує, який крок виконувався на момент збою. `receipt.result_subcode`, якщо це поле наявне, уточнює діагноз; його значення може змінюватися між випусками.
- `target_version` і `artifact.*` описують випуск, вибраний для оновлення. `receipt.*` містить квитанцію встановлення, зокрема відомості про ціль і кроки. `exception` — це технічне трасування; його останні рядки часто вказують на безпосередній збій.

Результат встановлення `authorization_failed` означає, що Home Assistant не зміг отримати дозвіл на роботу з панеллю. `preflight_rejected` означає, що панель не пройшла перевірки перед встановленням. `artifact_rejected` означає, що вибраний файл застосунку не було прийнято. `transport_failed` означає, що стався збій зв’язку з панеллю. `install_failed` і `launch_failed` позначають кроки встановлення та запуску застосунку. `health_check_failed` означає, що застосунок не пройшов перевірку після встановлення. `ambiguous_mutation` або `verification_required` означає, що Home Assistant не зміг достовірно підтвердити стан панелі; перевірте панель перед наступною спробою. Для оновлення або повторної спроби в `reason` натомість може відображатися описове повідомлення про помилку.

## Попросіть ШІ-асистента допомогти прочитати звіт

Скопіюйте цей запит, а потім вставте після нього переглянутий вами звіт. Асистент може пояснити наведені дані та запропонувати перевірки, але лише зі звіту він не може побачити поточний стан панелі.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
