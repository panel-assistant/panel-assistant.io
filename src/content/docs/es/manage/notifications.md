---
title: Notificaciones
description: Muestra las notificaciones de Home Assistant en un panel como tarjetas con imágenes, botones y una cuenta atrás, using the same options as the Companion app.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Esta función llega con Panel Assistant 1.1.

Envía una notificación desde una automatización de Home Assistant y aparecerá sobre el panel de control en una tarjeta que sigue el diseño del panel: clara sobre un fondo oscuro y oscura sobre un fondo claro. <span lang="en">The options are the ones the Home Assistant Companion app uses on a phone, so an automation you already wrote for your phone works on a panel by changing only the notify action.</span>

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Tarjeta de notificación urgente «Puerta del garaje abierta», con los botones «Cerrar puerta», «Dejar abierta» y «Descartar», sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Tarjeta de notificación urgente «Puerta del garaje abierta», con los botones «Cerrar puerta», «Dejar abierta» y «Descartar», sobre un panel de control claro">

<a id="turn-it-on"></a>

## Activar las notificaciones

En la página **Configurar** del panel, abre los ajustes avanzados y activa **Notificaciones del panel** en la sección Sistema. El panel de control se recarga una vez.

Cada panel tiene su propia acción de notificación en Home Assistant. Su nombre empieza por `notify.panel_assistant_`, seguido del nombre del panel y un código. Para encontrarla, abre **Herramientas → Acciones** y escribe `panel_assistant`. Los ejemplos de abajo usan `notify.panel_assistant_living_room_panel`. Sustitúyela por la acción de tu panel.

<a id="how-a-message-appears"></a>

## Cómo aparece un mensaje

Todos los mensajes se añaden a la lista **Notificaciones** de Home Assistant, donde puedes leerlos o descartarlos más tarde. La lista es compartida. Al descartar un mensaje, desaparece de todos los paneles de control.

El nivel de interrupción determina cuánto destaca un mensaje, igual que en un teléfono.

| Nivel                 | En el panel                                                              |
| --------------------- | ------------------------------------------------------------------------ |
| `passive` o sin nivel | Sin botones, solo aparece en la lista de notificaciones                  |
| `active`              | Un aviso pequeño durante 5 segundos, o una tarjeta si incluye una imagen |
| `time-sensitive`      | Una tarjeta durante 10 segundos                                          |
| `critical`            | Una tarjeta con borde rojo durante 20 segundos                           |

Los mensajes con botones siempre se muestran como tarjetas y permanecen en el panel hasta que alguien los atiende. Las notificaciones no encienden la pantalla ni ningún LED. Con la versión 1.1 de la app del panel y de la integración, los paneles compatibles con el audio de notificaciones pueden reproducir un tono integrado para los mensajes de nivel `time-sensitive` y `critical`. Un valor válido de `push.sound` puede solicitar el mismo tono en cualquier nivel de interrupción, con los ajustes de audio del propio panel.

**Cerrar** oculta la tarjeta y deja el mensaje en la lista de notificaciones. **Descartar** elimina el mensaje de Home Assistant. **Ver notificaciones** abre la lista.

<a id="buttons"></a>

## Botones

Añade hasta tres botones del mismo modo que en la aplicación Companion. <span lang="en">The card then stays until someone taps a button or Dismiss, its `timeout` passes, or the message is removed from Home Assistant.</span>

- Al tocar un botón se emite el evento `mobile_app_notification_action`. Así, las automatizaciones que responden a los botones del teléfono también responden a los del panel. Después se elimina el mensaje, a menos que hayas definido `sticky: true`.
- Descartar emite `mobile_app_notification_cleared`.
- Un botón con `action: URI` abre una página de tu Home Assistant, como `/lovelace/cameras`.
- Un mensaje nuevo con el mismo `tag` sustituye la tarjeta que se muestra.

En un panel pequeño, cuando los botones no caben en una sola fila, se colocan dos por fila. Si el mensaje sigue sin caber, el texto se recorta en líneas completas y termina con puntos suspensivos. El texto completo queda en la lista de notificaciones.

<a id="examples"></a>

## Ejemplos

<a id="garage-door-left-open"></a>

### Puerta del garaje abierta

Una tarjeta de nivel `time-sensitive` con dos botones. El primero es la acción principal y una segunda automatización responde cerrando la puerta.

```yaml
automation:
  - alias: 'Garaje abierto'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Puerta del garaje abierta'
          message: 'La puerta del garaje lleva abierta 15 minutos.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Cerrar puerta'
              - action: LEAVE_GARAGE
                title: 'Dejar abierta'

  - alias: 'Cerrar el garaje desde el panel'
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

### Fuga de agua

Una tarjeta crítica tiene un borde rojo. `sticky` la mantiene visible después de tocar un botón, así que **Silenciar** no oculta una fuga pendiente de resolver. **Descartar** la elimina.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Tarjeta de notificación crítica «Fuga de agua», con borde rojo y los botones «Cortar el agua», «Silenciar» y «Descartar», sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Tarjeta de notificación crítica «Fuga de agua», con borde rojo y los botones «Cortar el agua», «Silenciar» y «Descartar», sobre un panel de control claro">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Fuga de agua'
      message: 'El sensor bajo el fregadero de la cocina está mojado.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Cortar el agua'
          - action: LEAK_SILENCE
            title: 'Silenciar'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Una tarjeta que se cierra sola

Con `timeout`, en segundos, el botón **Descartar** muestra el tiempo que le queda a la tarjeta. Cuando llega a cero, la tarjeta desaparece del panel y el mensaje permanece en la lista de notificaciones.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Tarjeta de notificación urgente «Puerta de entrada sin cerrar con llave», con un botón «Cerrar con llave» y un botón «Descartar» que cuenta hacia atrás desde 4:59, sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Tarjeta de notificación urgente «Puerta de entrada sin cerrar con llave», con un botón «Cerrar con llave» y un botón «Descartar» que cuenta hacia atrás desde 4:59, sobre un panel de control claro">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Puerta de entrada sin cerrar con llave'
      message: 'La puerta de entrada lleva 10 minutos sin cerrar con llave.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Cerrar con llave'
```

<a id="a-camera-picture"></a>

### Una imagen de cámara

La imagen aparece en un recuadro junto al título. En este ejemplo es una captura de una detección de la cámara.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Tarjeta de notificación «Un zorro fuera», con una imagen de cámara del zorro junto al título, sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Tarjeta de notificación «Un zorro fuera», con una imagen de cámara del zorro junto al título, sobre un panel de control claro">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Un zorro fuera'
      message: 'La cámara del norte ha detectado un zorro.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

La imagen debe proceder de tu propio Home Assistant y no superar los 1024 píxeles por lado ni los 2 MiB. Si es mayor, como una imagen completa de una cámara de alta resolución, se omite y solo aparece el texto. Las capturas de detección como la del ejemplo sí caben.

<a id="a-reminder-with-a-button"></a>

### Un recordatorio con un botón

No se define ningún nivel de interrupción, como en la mayoría de las automatizaciones para el móvil. La tarjeta aparece porque incluye un botón y permanece hasta que se pulsa **Hecho** o **Descartar**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Tarjeta de notificación «Mañana recogen la basura», con los botones «Hecho» y «Descartar», sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Tarjeta de notificación «Mañana recogen la basura», con los botones «Hecho» y «Descartar», sobre un panel de control claro">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Mañana recogen la basura'
      message: 'Saca el cubo verde esta noche.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Hecho'
```

<a id="plain-text"></a>

### Texto sin formato

Un mensaje activo sin imagen ni botones aparece como un aviso pequeño en la parte inferior de la pantalla durante 5 segundos. Tócalo para abrir la lista de notificaciones.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Aviso pequeño «Lavadora lista» en la parte inferior de la pantalla, con un botón para cerrarlo, sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Aviso pequeño «Lavadora lista» en la parte inferior de la pantalla, con un botón para cerrarlo, sobre un panel de control claro">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Lavadora lista'
      message: 'La lavadora ha terminado.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## En un panel más grande

En un panel de 10 pulgadas, la tarjeta conserva su diseño y alcanza un máximo de 600 píxeles de ancho.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Tarjeta «Fuga de agua» en un panel de 10 pulgadas, sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Tarjeta «Fuga de agua» en un panel de 10 pulgadas, sobre un panel de control claro">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Tarjeta «Puerta de entrada sin cerrar con llave» en un panel de 10 pulgadas, sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Tarjeta «Puerta de entrada sin cerrar con llave» en un panel de 10 pulgadas, sobre un panel de control claro">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Tarjeta «Un zorro fuera» en un panel de 10 pulgadas, sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Tarjeta «Un zorro fuera» en un panel de 10 pulgadas, sobre un panel de control claro">

<a id="what-a-panel-does-not-do"></a>

## Límites en el panel

Un mensaje puede aparecer en la lista de notificaciones mientras el panel está desconectado, aunque no se haya mostrado en el panel. El texto de la tarjeta se muestra tal como está escrito, sin formato Markdown. <span lang="en">To have a panel speak a message, use [text-to-speech](/es/manage/text-to-speech/).</span>
