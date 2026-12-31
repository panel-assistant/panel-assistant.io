---
title: 'Notificaciones'
description: 'Muestra las notificaciones de Home Assistant en un panel en forma de tarjetas con imágenes, vídeo en directo de cámaras, botones y una cuenta atrás, con las mismas opciones que la aplicación Companion.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Se necesitan Panel Assistant 1.1, la versión 1.1 de la aplicación del panel y el [motor de renderizado integrado](/es/manage/built-in-renderer/).

1. En la página **Configurar** del panel, abre los ajustes avanzados y activa **Notificaciones del panel** en la sección Sistema.
2. En Home Assistant, abre **Herramientas → Acciones** y escribe `panel_assistant`. Busca la acción de tu panel: `notify.panel_assistant_` seguido del nombre del panel y un código.
3. Usa esa acción en una automatización con el mensaje y las opciones de una automatización de la aplicación Companion, si tienes una. Las opciones no compatibles, como un vídeo, un archivo adjunto o un botón de respuesta, hacen que la acción falle.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Tarjeta de notificación urgente «Puerta del garaje abierta» con los botones «Cerrar», «Dejar abierta» y «Descartar» sobre un panel de control oscuro">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Tarjeta de notificación urgente «Puerta del garaje abierta» con los botones «Cerrar», «Dejar abierta» y «Descartar» sobre un panel de control claro">

<a id="example-with-buttons"></a>

## Ejemplo con botones

Sustituye `notify.panel_assistant_living_room_panel` por la acción de tu panel. La segunda automatización cierra la puerta cuando alguien pulsa **Cerrar**.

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

## Elige el nivel de interrupción

Configura `interruption-level` dentro de `push`.

| Nivel                                 | En el panel                                  |
| ------------------------------------- | -------------------------------------------- |
| `passive`, `active` o sin especificar | Una tarjeta                                  |
| `time-sensitive`                      | Una tarjeta con un aviso sonoro              |
| `critical`                            | Una tarjeta con borde rojo y un aviso sonoro |

Solo los mensajes `time-sensitive` y `critical` encienden la pantalla si está apagada. Los demás mensajes se muestran si la pantalla se enciende antes de que venza su `ttl`, que es de 60 segundos salvo que especifiques otro valor.

La tarjeta permanece visible hasta que alguien atienda la notificación, venza su `timeout` o Home Assistant retire el mensaje. Para que un mensaje cotidiano desaparezca por sí solo, configura `timeout`.

Las notificaciones no encienden ningún LED. Solo los paneles compatibles con el audio de las notificaciones pueden reproducir el aviso sonoro.

<a id="show-a-live-doorbell-camera"></a>

## Mostrar la imagen en directo de la cámara del timbre

Se necesita la versión 1.1.0-rc2 o posterior. Indica la cámara con `entity_id` y la tarjeta reproducirá el vídeo.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Tarjeta de notificación urgente «Hay alguien en la puerta» sobre un panel de control oscuro. La imagen en directo de la cámara ocupa toda la tarjeta y muestra a un visitante que sostiene un paquete. La tarjeta incluye los botones Desbloquear y Descartar">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Tarjeta de notificación urgente «Hay alguien en la puerta» sobre un panel de control claro. La imagen en directo de la cámara ocupa toda la tarjeta y muestra a un visitante que sostiene un paquete. La tarjeta incluye los botones Desbloquear y Descartar">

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

El vídeo de la cámara se reproduce sin sonido durante un máximo de dos minutos y la pantalla permanece encendida durante la reproducción. Pasado ese tiempo, o si el panel no puede reproducir el vídeo, la tarjeta muestra una imagen fija que se actualiza periódicamente y lleva la etiqueta **Sin vídeo en directo**.

Si la cámara puede reproducir sonido y el panel tiene micrófono, la tarjeta también incluye el botón **Hablar** para mantener una conversación en modo manos libres de hasta 10 minutos.

<a id="options"></a>

## Opciones

Añade estas opciones junto a `tag` en el ejemplo.

| Opción         | Función                                                                                                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Añade hasta tres botones. Al tocar uno, se dispara el evento `mobile_app_notification_action` y luego se elimina el mensaje. `action: URI` abre una página de Home Assistant, como `/lovelace/cameras`. |
| `sticky: true` | Conserva el mensaje tras tocar un botón.                                                                                                                                                                |
| `timeout: 300` | Retira la tarjeta al cabo de 300 segundos, con una cuenta atrás en **Descartar**. El mensaje permanece en la lista de Notificaciones.                                                                   |
| `tag`          | Un mensaje nuevo con la misma etiqueta sustituye a la tarjeta.                                                                                                                                          |
| `entity_id`    | Reproduce en la tarjeta el vídeo de una cámara, como `camera.front_door`.                                                                                                                               |
| `image`        | Muestra una imagen junto al título, como `/api/image_proxy/image.north_camera_fox`.                                                                                                                     |

La imagen debe ser un archivo JPEG o PNG de tu propia instancia de Home Assistant. Se omite si supera los 1024 píxeles de ancho o de alto, o si ocupa más de 2 MiB.

La tarjeta muestra el texto tal como se ha escrito, sin aplicar formato Markdown. Los textos largos pueden aparecer recortados en la tarjeta, pero no en la lista de Notificaciones.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Descartar un mensaje

**Descartar** elimina el mensaje de todos los paneles de control. Si añadiste botones, también genera el evento `mobile_app_notification_cleared`.

Es posible que el panel no haya recibido algún mensaje de la lista mientras estaba sin conexión.
