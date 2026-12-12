---
title: Notificações
description: Mostrar notificações do Home Assistant num painel, em cartões com imagens, botões e contagem decrescente, usando as opções da aplicação Companion.
---

Esta funcionalidade está disponível no Panel Assistant 1.1.

Quando uma automatização do Home Assistant envia uma notificação para um painel, esta aparece sobre o painel de controlo num cartão com o estilo do próprio painel. O cartão é claro sobre um painel de controlo escuro e escuro sobre um painel de controlo claro. As opções são as mesmas que a aplicação Home Assistant Companion usa no telemóvel. Para aproveitar uma automatização que já usa no telemóvel, basta mudar a ação de notificação.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Cartão de notificação urgente «Garage door open» com os botões «Close it», «Leave open» e «Dismiss», sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Cartão de notificação urgente «Garage door open» com os botões «Close it», «Leave open» e «Dismiss», sobre um painel de controlo claro">

<a id="turn-it-on"></a>

## Ativar as notificações

Na página **Configurar** (**Configure**) do painel, abra as definições avançadas e ative **Notificações do painel** (**Panel notifications**) na secção **Sistema** (**System**). O painel de controlo é recarregado uma vez.

Cada painel tem a sua própria ação de notificação no Home Assistant. O nome começa por `notify.panel_assistant_`, seguido do nome do painel e de um código. Para a encontrar, abra **Configuração → Ferramentas → Ações** e escreva `panel_assistant`. Os exemplos abaixo usam `notify.panel_assistant_living_room_panel`. Substitua-a pela ação do seu painel.

<a id="how-a-message-appears"></a>

## Como a mensagem é apresentada

Cada mensagem entra na lista **Notificações** (**Notifications**) do Home Assistant, onde a pode ler ou dispensar mais tarde. A lista é partilhada. Quando dispensa uma mensagem, esta desaparece de todos os painéis de controlo.

Tal como no telemóvel, o nível de interrupção determina o destaque da mensagem.

| Nível                  | No painel                                                         |
| ---------------------- | ----------------------------------------------------------------- |
| `passive` ou sem nível | Se não tiver botões, só aparece na lista de notificações          |
| `active`               | Um aviso pequeno durante 5 segundos, ou um cartão se tiver imagem |
| `time-sensitive`       | Um cartão durante 10 segundos                                     |
| `critical`             | Um cartão com rebordo vermelho durante 20 segundos                |

Uma mensagem com botões aparece sempre num cartão e mantém-se no painel até alguém interagir com o cartão. As notificações não ligam o ecrã nem acendem um LED. Com a versão 1.1 da aplicação do painel e da integração, os painéis que suportam áudio de notificações podem tocar um sinal sonoro integrado para mensagens `time-sensitive` e `critical`. Um valor válido de `push.sound` pode pedir o mesmo sinal em qualquer nível de interrupção. O sinal usa as definições de áudio do próprio painel.

**Fechar** (**Close**) recolhe o cartão e mantém a mensagem na lista de notificações. **Dispensar** (**Dismiss**) remove a mensagem do Home Assistant. **Ver notificações** (**View notifications**) abre a lista.

<a id="buttons"></a>

## Botões

Adicione até três botões da mesma forma que na aplicação Companion. O cartão mantém-se até alguém tocar num botão ou em **Dispensar**, expirar o tempo definido em `timeout` ou a mensagem ser removida do Home Assistant.

- Um toque emite o evento `mobile_app_notification_action`, por isso as automatizações que respondem aos botões do telemóvel também respondem aos do painel. A mensagem é removida de seguida, exceto se definir `sticky: true`.
- **Dispensar** emite o evento `mobile_app_notification_cleared`.
- Um botão com `action: URI` abre uma página do seu Home Assistant, como `/lovelace/cameras`.
- Uma nova mensagem com o mesmo `tag` substitui o cartão que está visível.

Se os botões não couberem lado a lado num painel pequeno, ficam dois por linha. Se, mesmo assim, o texto não couber, é cortado no fim de uma linha e recebe reticências. O texto completo continua disponível na lista de notificações.

<a id="examples"></a>

## Exemplos

<a id="garage-door-left-open"></a>

### Porta da garagem deixada aberta

Um cartão de notificação urgente com dois botões. O primeiro executa a ação principal. Uma segunda automatização responde-lhe e fecha a porta.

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

### Fuga de água

Um cartão crítico tem um rebordo vermelho. Com `sticky`, continua visível depois de tocar num botão. Assim, tocar em **Silence** não esconde uma fuga que ainda não foi resolvida. O botão **Dispensar** remove a notificação.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Cartão de notificação crítica «Water leak», com rebordo vermelho e os botões «Shut off water», «Silence» e «Dismiss», sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Cartão de notificação crítica «Water leak», com rebordo vermelho e os botões «Shut off water», «Silence» e «Dismiss», sobre um painel de controlo claro">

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

### Um cartão que desaparece sozinho

Com `timeout`, em segundos, o botão **Dispensar** mostra a contagem decrescente do tempo que resta ao cartão. Quando chega a zero, o cartão desaparece do painel e a mensagem fica na lista de notificações.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Cartão de notificação urgente «Front door unlocked», com o botão «Lock it» e o botão «Dismiss» em contagem decrescente a partir de 4:59, sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Cartão de notificação urgente «Front door unlocked», com o botão «Lock it» e o botão «Dismiss» em contagem decrescente a partir de 4:59, sobre um painel de controlo claro">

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

### Uma imagem da câmara

A imagem aparece num mosaico junto ao título. Neste exemplo, é uma imagem captada pela câmara no momento da deteção.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Cartão de notificação «Fox outside», com uma imagem da raposa captada pela câmara ao lado do título, sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Cartão de notificação «Fox outside», com uma imagem da raposa captada pela câmara ao lado do título, sobre um painel de controlo claro">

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

A imagem tem de vir do seu Home Assistant e pode ter, no máximo, 1024 píxeis de cada lado e 2 MiB. Se for maior, como acontece com uma imagem completa de uma câmara de alta resolução, aparece só o texto. As imagens de deteção, como a do exemplo, cabem nestes limites.

<a id="a-reminder-with-a-button"></a>

### Um lembrete com um botão

Tal como na maioria das automatizações do telemóvel, este exemplo não define um nível de interrupção. O cartão aparece porque tem um botão e mantém-se até alguém tocar em **Done** ou em **Dispensar**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Cartão de notificação «Bin day tomorrow», com os botões «Done» e «Dismiss», sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Cartão de notificação «Bin day tomorrow», com os botões «Done» e «Dismiss», sobre um painel de controlo claro">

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

### Só texto

Uma mensagem de nível `active` sem imagem nem botões aparece como um aviso pequeno na parte inferior do ecrã durante 5 segundos. Toque no aviso para abrir a lista de notificações.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Pequeno aviso «Laundry ready» na parte inferior do ecrã, com um botão para fechar, sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Pequeno aviso «Laundry ready» na parte inferior do ecrã, com um botão para fechar, sobre um painel de controlo claro">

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

## Num painel maior

Num painel de 10 polegadas, o cartão tem o mesmo aspeto e cresce até um máximo de 600 píxeis de largura.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Cartão «Water leak» num painel de 10 polegadas, sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Cartão «Water leak» num painel de 10 polegadas, sobre um painel de controlo claro">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Cartão «Front door unlocked» num painel de 10 polegadas, sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Cartão «Front door unlocked» num painel de 10 polegadas, sobre um painel de controlo claro">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Cartão «Fox outside» num painel de 10 polegadas, sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Cartão «Fox outside» num painel de 10 polegadas, sobre um painel de controlo claro">

<a id="what-a-panel-does-not-do"></a>

## Limites das notificações no painel

Uma mensagem pode entrar na lista de notificações quando o painel está offline, sem que tenha sido apresentada no painel. O cartão apresenta o texto tal como foi escrito, sem interpretar Markdown. Para o painel ler uma mensagem em voz alta, use a [síntese de voz](/pt-pt/manage/text-to-speech/).
