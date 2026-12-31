---
title: Початок роботи
description: За лічені хвилини налаштуйте з нуля настінну панель на Android для відображення інформаційної панелі Home Assistant. Home Assistant проведе вас через кожен крок.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Вам потрібні Home Assistant 2026.8.3 або новіший і настінна панель із процесором ARM, Android 8.0 або новішим і доступом до налагодження. Спочатку перевірте свою модель у [посібнику з вибору панелі](/uk/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Встановіть інтеграцію

- **2026.11 або новіша версія:** відкрийте **Налаштування**, потім **Маркетплейс** і встановіть Panel Assistant. Якщо з’явиться запит на перезапуск, виконайте його.
- **Від 2026.8.3 до 2026.10:** [встановіть інтеграцію через HACS](/uk/home-assistant/custom-integration/), потім перезапустіть Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Увімкніть налагодження

1. На більшості панелей відкрийте **Налаштування**, потім **Про пристрій** і сім разів торкніться пункту **Номер збірки**.
2. У **Налаштуваннях** відкрийте **Параметри розробника**.
3. Для підключення через USB увімкніть **Налагодження через USB**. Для встановлення через мережу натомість увімкніть **мережевий ADB на TCP-порту 5555**.
4. На новій панелі Sonoff NSPanel Pro перед встановленням хоча б раз відкрийте вбудований застосунок eWeLink.

Не кожна панель має перемикач мережевого ADB, тож пошукайте інший спосіб на [сторінці обладнання](/uk/hardware/) для своєї моделі. Якщо доступу через мережу немає, скористайтеся USB, попередньо переконавшись, що ваша модель підтримує налагодження через USB і має USB-порт для передавання даних. Див. [Підготовка панелі](/uk/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Додайте панель

У Home Assistant відкрийте **Налаштування**, потім **Пристрої та сервіси**, натисніть **Додати інтеграцію** й виберіть **Panel Assistant**.

<a id="over-usb"></a>

### Через USB

Нову панель можна налаштувати ще до монтажу на стіні. Якщо панель підключена до електромережі, вимкніть автоматичний вимикач, перш ніж знімати її зі стіни. Не вмикайте його, поки панель підключена до комп’ютера.

Скористайтеся комп’ютером із Chrome, Edge або іншим браузером на основі Chromium і USB-кабелем для передавання даних. На Sonoff NSPanel Pro 120P встановлення через USB може стерти застосунки й налаштування панелі, тож [спочатку спробуйте встановити через мережу](/uk/hardware/panels/sonoff/#gaining-adb-and-root-access).

До або після встановлення підключіть панель до Wi-Fi у її застосунку «Налаштування». Докладніше див. у розділі [Встановлення через USB](/uk/install/install-over-usb/).

Виберіть **Встановити за допомогою USB на цьому комп’ютері**, потім **Відкрити USB-інсталятор**. Залиште рекомендовану версію й натисніть **Продовжити**.

<div class="pa-steps" role="region" aria-label="Покрокова інструкція зі встановлення через USB" tabindex="0">
<figure>
<figcaption><span>1</span> Виберіть «Встановити за допомогою USB»</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Крок «Налаштувати панель» у Home Assistant з варіантами «Додати панель у вашій мережі» або «Встановити за допомогою USB на цьому комп’ютері»">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Крок «Налаштувати панель» у Home Assistant з варіантами «Додати панель у вашій мережі» або «Встановити за допомогою USB на цьому комп’ютері»">
</figure>
<figure>
<figcaption><span>2</span> Підключіть панель, натисніть «Знайти мою панель» і виберіть панель зі списку браузера</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB-інсталятор просить підключити панель і натиснути «Знайти мою панель»">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB-інсталятор просить підключити панель і натиснути «Знайти мою панель»">
</figure>
<figure>
<figcaption><span>3</span> Дозвольте налагодження на панелі, якщо з’явиться запит</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-інсталятор чекає, поки ви натиснете «Дозволити» на екрані панелі">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-інсталятор чекає, поки ви натиснете «Дозволити» на екрані панелі">
</figure>
<figure>
<figcaption><span>4</span> Натисніть «Встановити»</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-інсталятор готовий до встановлення й показує єдину кнопку «Встановити»">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-інсталятор готовий до встановлення й показує єдину кнопку «Встановити»">
</figure>
<figure>
<figcaption><span>5</span> Готово</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-інсталятор підтверджує встановлення й відкриває налаштування панелі">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-інсталятор підтверджує встановлення й відкриває налаштування панелі">
</figure>
</div>

<a id="on-your-network"></a>

### У вашій мережі

Скористайтеся цим способом, якщо панель уже висить на стіні. Підключіть її до своєї мережі в застосунку «Налаштування» на панелі. Знайдіть її адресу там, якщо вона відображається, або в списку підключених пристроїв на маршрутизаторі.

<div class="pa-steps" role="region" aria-label="Додавання панелі у вашій мережі, крок за кроком" tabindex="0">
<figure>
<figcaption><span>1</span> Виберіть «Додати панель у вашій мережі»</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Крок «Налаштувати панель» у Home Assistant з варіантами «Додати панель у вашій мережі» або «Встановити за допомогою USB на цьому комп’ютері»">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Крок «Налаштувати панель» у Home Assistant з варіантами «Додати панель у вашій мережі» або «Встановити за допомогою USB на цьому комп’ютері»">
</figure>
<figure>
<figcaption><span>2</span> Вкажіть адресу панелі</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Крок «Додати панель» із введеною IP-адресою панелі">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Крок «Додати панель» із введеною IP-адресою панелі">
</figure>
<figure>
<figcaption><span>3</span> Виберіть версію, якщо з’явиться запит</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Крок «Виберіть версію» з найновішою версією угорі списку">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Крок «Виберіть версію» з найновішою версією угорі списку">
</figure>
<figure>
<figcaption><span>4</span> Дозвольте налагодження, якщо з’явиться запит</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant чекає, поки ви позначите «Завжди дозволяти з цього комп’ютера» й натиснете «Дозволити» на панелі. Далі встановлення продовжиться автоматично">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant чекає, поки ви позначите «Завжди дозволяти з цього комп’ютера» й натиснете «Дозволити» на панелі. Далі встановлення продовжиться автоматично">
</figure>
</div>

Якщо панель запитує, чи дозволити налагодження, позначте **Завжди дозволяти з цього комп’ютера** й натисніть **Дозволити**. Потім підтвердьте встановлення.

<a id="4-finish-the-setup-wizard"></a>

## 4. Завершіть налаштування в майстрі

Після встановлення через мережу завершіть налаштування на панелі або відкрийте посилання для налаштування, яке пропонує Home Assistant. Відкрийте посилання в браузері на пристрої в тій самій мережі, що й панель. Якщо Home Assistant просить перевірити ще раз, завершіть налаштування, а потім виберіть у ньому **Надіслати**.

Після встановлення через USB виконайте вказівки у вікні інсталятора.

Для підключення панель використовує той обліковий запис Home Assistant, у який ви ввійдете. Якщо в браузері ви вже ввійшли у свій обліковий запис, панель може використати його. Щоб панель мала власний обліковий запис, увійдіть у нього замість свого.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Майстер налаштування панелі, крок за кроком" tabindex="0">
<figure>
<figcaption><span>1</span> Назвіть панель</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="Крок «Назвіть цю панель» із полями для ідентифікатора панелі та зрозумілої назви й прикладами ідентифікаторів сутностей">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="Крок «Назвіть цю панель» із полями для ідентифікатора панелі та зрозумілої назви й прикладами ідентифікаторів сутностей">
</figure>
<figure>
<figcaption><span>2</span> Увійдіть до Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Майстер пропонує в цьому браузері або на панелі ввійти в обліковий запис Home Assistant, який панель має використовувати для підключення">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Майстер пропонує в цьому браузері або на панелі ввійти в обліковий запис Home Assistant, який панель має використовувати для підключення">
</figure>
<figure>
<figcaption><span>3</span> Виберіть інформаційну панель і приміщення</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="У майстрі для панелі вибрано інформаційну панель і приміщення Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="У майстрі для панелі вибрано інформаційну панель і приміщення Home Assistant">
</figure>
<figure>
<figcaption><span>4</span> Увімкніть фільтр сутностей, якщо з’явиться запит</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Майстер рекомендує фільтр сутностей для цієї панелі й показує кількість сутностей у Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Майстер рекомендує фільтр сутностей для цієї панелі й показує кількість сутностей у Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Все готово</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Майстер підтверджує, що панель налаштовано, і показує інформаційну панель">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Майстер підтверджує, що панель налаштовано, і показує інформаційну панель">
</figure>
</div>

Якщо майстер попереджає про проблему з рушієм браузера панелі, дотримуйтесь вказівок у [посібнику з WebView](/uk/hardware/guides/update-the-webview/). Ви можете завершити роботу майстра, але Home Assistant зачекає, доки панель зможе показати вашу інформаційну панель.
