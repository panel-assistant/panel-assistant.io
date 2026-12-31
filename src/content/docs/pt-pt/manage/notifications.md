---
title: 'Notificações'
description: 'Apresente as notificações do Home Assistant num painel sob a forma de cartões com imagens, transmissões em direto de câmaras, botões e uma contagem decrescente, com as mesmas opções da aplicação Companion.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Esta funcionalidade requer o Panel Assistant 1.1, a versão 1.1 da aplicação do painel e o [motor de renderização integrado](/pt-pt/manage/built-in-renderer/).

1. Na página **Configurar** do painel, abra as definições avançadas e ative **Notificações do painel** na secção Sistema.
2. No Home Assistant, abra **Ferramentas → Ações** e escreva `panel_assistant`. Procure a ação do seu painel: `notify.panel_assistant_` seguido do nome do painel e de um código.
3. Use essa ação numa automatização. Se já tiver uma automatização da aplicação Companion, use a mensagem e as opções dessa automatização. As opções não suportadas, como um vídeo, um anexo ou um botão de resposta, fazem com que a ação falhe.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Cartão de notificação urgente «Porta da garagem aberta», com os botões Fechar, Deixar aberta e Ignorar, sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Cartão de notificação urgente «Porta da garagem aberta», com os botões Fechar, Deixar aberta e Ignorar, sobre um painel de controlo claro">

<a id="example-with-buttons"></a>

## Exemplo com botões

Substitua `notify.panel_assistant_living_room_panel` pela ação do seu painel. A segunda automatização fecha a porta quando alguém toca em **Fechar**.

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

## Escolher o nível de interrupção

Defina `interruption-level` em `push`.

| Nível                                        | No painel                                         |
| -------------------------------------------- | ------------------------------------------------- |
| `passive`, `active` ou nenhum nível definido | Um cartão                                         |
| `time-sensitive`                             | Um cartão com um aviso sonoro                     |
| `critical`                                   | Um cartão com contorno vermelho e um aviso sonoro |

Só as mensagens `time-sensitive` e `critical` acendem o ecrã quando está apagado. As restantes mensagens aparecem se o ecrã se acender dentro do prazo definido em `ttl`, que é de 60 segundos por predefinição.

O cartão permanece visível até alguém interagir com ele, terminar o prazo definido em `timeout` ou o Home Assistant remover a mensagem. Para que uma mensagem de rotina desapareça automaticamente, defina `timeout`.

As notificações não acendem nenhum LED. Só os painéis que suportam áudio de notificações podem emitir o aviso sonoro.

<a id="show-a-live-doorbell-camera"></a>

## Mostrar imagens em direto da câmara da campainha

Requer a versão 1.1.0-rc2 ou posterior. Indique a câmara em `entity_id` e o cartão reproduz o vídeo.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Cartão de notificação urgente «Está alguém à porta», com uma imagem em direto de um visitante com uma encomenda na mão a ocupar todo o cartão e os botões Destrancar e Ignorar, sobre um painel de controlo escuro">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Cartão de notificação urgente «Está alguém à porta», com uma imagem em direto de um visitante com uma encomenda na mão a ocupar todo o cartão e os botões Destrancar e Ignorar, sobre um painel de controlo claro">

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

O vídeo da câmara é reproduzido sem som durante, no máximo, dois minutos e o ecrã permanece ligado durante a reprodução. Depois desse período, ou se o painel não conseguir reproduzir o vídeo, o cartão mostra uma imagem estática que se atualiza periodicamente, com a indicação **Sem transmissão em direto**.

Se a câmara conseguir reproduzir som e o painel tiver um microfone, o cartão também apresenta um botão **Falar** para uma conversa em modo mãos-livres de até 10 minutos.

<a id="options"></a>

## Opções

Coloque estas opções junto de `tag` no exemplo.

| Opção          | Função                                                                                                                                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Adiciona até três botões. Um toque num botão desencadeia o evento `mobile_app_notification_action` e, em seguida, remove a mensagem. `action: URI` abre uma página do Home Assistant, como `/lovelace/cameras`. |
| `sticky: true` | Mantém a mensagem após um toque num botão.                                                                                                                                                                      |
| `timeout: 300` | Remove o cartão ao fim de 300 segundos, com uma contagem decrescente no botão **Ignorar**. A mensagem permanece na lista de Notificações.                                                                       |
| `tag`          | Uma nova mensagem com a mesma etiqueta substitui o cartão.                                                                                                                                                      |
| `entity_id`    | Reproduz no cartão o vídeo de uma câmara, como `camera.front_door`.                                                                                                                                             |
| `image`        | Mostra uma imagem junto ao título, como `/api/image_proxy/image.north_camera_fox`.                                                                                                                              |

A imagem tem de estar em formato JPEG ou PNG e provir da sua própria instalação do Home Assistant. A imagem é ignorada se tiver mais de 1024 píxeis de largura ou de altura ou se exceder 2 MiB.

O cartão mostra o texto tal como foi escrito, sem formatação Markdown. Os textos longos podem ser encurtados no cartão, mas não na lista de Notificações.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Dispensar uma mensagem

**Dispensar** remove a mensagem de todos os painéis de controlo. Se tiver adicionado botões, também aciona o evento `mobile_app_notification_cleared`.

O painel pode não ter recebido uma mensagem da lista enquanto esteve sem ligação.
