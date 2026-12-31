---
title: Referencia de control y Home Assistant
description: Entidades y servicios de Home Assistant para automatizar un panel, las páginas del propio panel y la obsolescencia de la API REST.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatiza y supervisa un panel con sus entidades y servicios de Home Assistant. [La API REST está obsoleta](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatizar un panel desde Home Assistant

- **Reproducir audio o hacer un anuncio.** Invoca `media_player.play_media` en la entidad Reproductor multimedia con una URL o una fuente multimedia. Usa `announce: true` para que el anuncio se oiga por encima de lo que se esté reproduciendo.
- **Controlar la reproducción.** Usa `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` y `media_player.volume_mute`.
- **Ajustar el volumen.** En un panel con altavoz, usa `media_player.volume_set`. En un panel sin altavoz, usa `number.set_value` en la entidad numérica Volumen.
- **Controlar la pantalla y el panel de control.** Usa la luz Pantalla, las entidades de texto Navegar y Panel de control de inicio y el botón Recargar panel de control. Para abrir un panel de control, invoca `text.set_value` en Navegar con su ruta, por ejemplo `/lovelace/cameras`.
- **Supervisar un panel.** Observa el sensor Estado y los [sensores de diagnóstico](#diagnostic-sensors) en lugar de consultar periódicamente el panel desde un script.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Para reproducir audio en varios paneles, incluye cada entidad Reproductor multimedia en `entity_id`.

Una dirección de audio HTTPS necesita un certificado que coincida con la dirección y en el que confíe Android en el panel. Los certificados autofirmados se rechazan salvo que su autoridad de certificación (CA) esté instalada en el panel. HTTP sin cifrar funciona para fuentes de confianza de tu propia red.

Con Panel Assistant 1.1 y la app del panel 1.1, el panel también confía en el certificado de tu propia instancia de Home Assistant.

<a id="home-assistant-entities"></a>

## Entidades de Home Assistant

El panel no tiene entidades para el hardware que su perfil de dispositivo indica que no posee.

La mayoría de las entidades de configuración se crean deshabilitadas. Habilita las que quieras en la página del dispositivo del panel en Home Assistant. Puedes compartir u ocultar muchas lecturas de sensores en la página Configurar del panel.

Los ID siguientes corresponden a Home Assistant en inglés, y `<panel>` es el nombre del panel en Home Assistant. Si el panel está en un área, el nombre del área va primero. Las entidades añadidas anteriormente conservan sus ID, así que comprueba cada ID antes de usarlo.

| Entidad                                                            | Función                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Encendido, apagado y brillo de la pantalla (de `0` a `255`) con el esquema de luz JSON de Home Assistant. Según el perfil, al apagar la pantalla se apaga la retroiluminación, se suspende Android (como en el Meta Portal) o se atenúa la pantalla. Si el panel tiene PIN, patrón o contraseña, puede que haya que desbloquearlo al salir de la suspensión. Los perfiles que usan la vía `keyevent` atenúan la pantalla de estos paneles en vez de suspender Android. |
| `light.<panel>_led`                                                | LED del panel con control RGB o solo de brillo. Algunos paneles también admiten efectos.                                                                                                                                                                                                                                                                                                                                                                               |
| `light.<panel>_button_backlight`                                   | Retroiluminación de botones con ajuste de brillo, si la declara el perfil.                                                                                                                                                                                                                                                                                                                                                                                             |
| `light.<panel>_button_led_1` a `button_led_4`                      | LED de los botones, si los declara el perfil.                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `switch.<panel>_relay_1` a `relay_4`                               | Relés, si los declara el perfil.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `text.<panel>_navigate`                                            | Envía una ruta de panel de control al renderizador activo, ya sea el integrado o una app de panel de control independiente, que la recibe como enlace profundo.                                                                                                                                                                                                                                                                                                        |
| `text.<panel>_home_dashboard`                                      | Ruta que usan las acciones de retorno al panel de control.                                                                                                                                                                                                                                                                                                                                                                                                             |
| `number.<panel>_volume`                                            | Volumen de los anuncios del `0` al `100` por ciento en el canal de música de Android, solo en paneles sin altavoz.                                                                                                                                                                                                                                                                                                                                                     |
| `event.<panel>_button`                                             | Eventos de botones físicos, si está activada la captura mediante Accesibilidad de Android o el perfil declara una vía verificada para los botones.                                                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_illuminance`                                       | Luz ambiental en lux, medida por un sensor de luz estándar de Android.                                                                                                                                                                                                                                                                                                                                                                                                 |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Lecturas ambientales de un sensor que Android pone a disposición de la app.                                                                                                                                                                                                                                                                                                                                                                                            |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Sustituyen a los dos anteriores si el perfil declara un sensor ambiental integrado.                                                                                                                                                                                                                                                                                                                                                                                    |
| `binary_sensor.<panel>_proximity`                                  | Detección de presencia calibrada (cerca/lejos). El estado es desconocido hasta que la calibración del panel sea fiable.                                                                                                                                                                                                                                                                                                                                                |
| `sensor.<panel>_proximity_level`                                   | Proximidad de `0` (referencia lejana calibrada) a `100` (referencia cercana calibrada).                                                                                                                                                                                                                                                                                                                                                                                |
| `sensor.<panel>_zigbee_gateway_health`                             | Estado de la pasarela y atributos de diagnóstico con los datos sensibles ocultos, en paneles compatibles con Zigbee.                                                                                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_storage_health`                                    | Estado del almacenamiento y de SQLite, con atributos de espacio libre, crecimiento de la base de datos e integridad.                                                                                                                                                                                                                                                                                                                                                   |
| `camera.<panel>_camera`                                            | Vídeo en directo e imágenes fijas por RTSP. Desactivada por defecto. Activarla desde Home Assistant requiere aprobación en el panel, pero desactivarla no. Necesita el permiso de cámara de Android y un indicador de cámara en uso que funcione.                                                                                                                                                                                                                      |
| `button.<panel>_reload_dashboard`                                  | Recarga el renderizador integrado o reinicia la app de panel de control seleccionada.                                                                                                                                                                                                                                                                                                                                                                                  |
| `button.<panel>_reboot`                                            | Reinicia el panel si la app dispone de una vía privilegiada. Rechaza el reinicio si el panel tiene PIN, patrón o contraseña, porque la app no podría volver a iniciarse hasta que alguien lo desbloqueara.                                                                                                                                                                                                                                                             |
| `media_player.<panel>_media_player`                                | Altavoz del panel. Permite reproducir audio, hacer anuncios, pausar, reanudar y detener la reproducción, y ajustar o silenciar el volumen.                                                                                                                                                                                                                                                                                                                             |
| `sensor.<panel>_status`                                            | Estado del panel, con los valores que se indican a continuación. Incluye los atributos `reachable`, `connected`, `build`, `config_hash` y `home_assistant_state`.                                                                                                                                                                                                                                                                                                      |
| `assist_satellite.<panel>`                                         | El [asistente de voz](/es/manage/voice-assistant/) en un panel con micrófono. La entidad está deshabilitada mientras el asistente de voz está desactivado. Habilitarla con el panel conectado activa el asistente de voz. Si la deshabilitas tú, seguirá deshabilitada hasta que vuelvas a habilitarla.                                                                                                                                                                |

<a id="status-values"></a>

### Valores de estado

- `online`
- `connected`: la sesión está activa, pero la dirección guardada del panel no responde.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: sesión iniciada en otra instancia de Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: a partir de Panel Assistant 1.1, el panel no confía en el certificado de Home Assistant.

<a id="diagnostic-sensors"></a>

### Sensores de diagnóstico

Estos sensores se crean deshabilitados. Habilita el que quieras en la página del dispositivo del panel en Home Assistant. Después, selecciona el icono que aparece junto al sensor en la página Configurar del panel para compartir sus lecturas.

Entre ellos se incluyen:

- Hora del último arranque
- Uso de CPU, uso de memoria y temperatura del SoC
- Dirección IP, red Wi-Fi, intensidad de la señal Wi-Fi y cortes de Wi-Fi (24 h)

Panel Assistant 1.1, con la versión 1.1 de la aplicación del panel, añade dos más. Sus iconos aparecen en **Diagnósticos** en la página Configurar cuando se muestran los ajustes avanzados.

- **Hora de inicio de la aplicación** cambia cada vez que se inicia la aplicación del panel. Si **Hora del último arranque** no cambia, Android ha seguido funcionando.
- **Motivo del último cierre de la aplicación** requiere Android 11 o posterior. Puede mostrar **Fallo**, **Memoria insuficiente** o **No responde** y, en Android 14 o posterior, **Actualización de la aplicación**. **Desconocido** significa que falta el registro, es ambiguo o no coincide con ningún motivo conocido.

<a id="added-in-panel-assistant-11"></a>

### Novedades de Panel Assistant 1.1

Estas entidades también requieren la versión 1.1 de la app del panel.

| Entidad                                                                                                | Función                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Silenciar micrófono**                                                                                | Interruptor que se publica por defecto en paneles con micrófono. Consulta [Asistente de voz](/es/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                           |
| **Nivel de ruido de la sala**                                                                          | Sensor que se publica por defecto. Solo comunica valores mientras está activado el **Sensor de ruido de la sala**.                                                                                                                                                                                                                                                                                                            |
| **Sensor de ruido de la sala**, **Volumen de voz adaptativo**                                          | Interruptores que se crean deshabilitados.                                                                                                                                                                                                                                                                                                                                                                                    |
| **Volumen adaptativo en una habitación silenciosa**                                                    | Entidad numérica que se crea deshabilitada.                                                                                                                                                                                                                                                                                                                                                                                   |
| **Nivel de batería**, **Estado de la batería**, **Temperatura de la batería**, **Salud de la batería** | Sensores disponibles solo si hay una batería real.                                                                                                                                                                                                                                                                                                                                                                            |
| **Alimentación externa conectada**                                                                     | Sensor binario disponible solo si hay una batería real.                                                                                                                                                                                                                                                                                                                                                                       |
| **Espacio libre del panel**                                                                            | Sensor de diagnóstico del espacio libre en el almacenamiento de datos. Sus atributos muestran qué ocupa el espacio.                                                                                                                                                                                                                                                                                                           |
| **Escrito en el almacenamiento al día**                                                                | Sensor de diagnóstico que indica cuántos MiB ha escrito el panel en su almacenamiento durante las últimas 24 horas. Aparece al cabo de un día, solo en los paneles que pueden proporcionar este dato. Consulta [Escrituras en el almacenamiento del panel](/es/home-assistant/repairs/#panel-storage-writes).                                                                                                                 |
| **Identificar**                                                                                        | Botón que muestra brevemente el nombre del panel a pantalla completa y hace parpadear su LED. Toca la pantalla para detenerlo.                                                                                                                                                                                                                                                                                                |
| **Gesto**                                                                                              | Entidad de evento para los gestos cuya acción se ejecuta en Home Assistant. Consulta [Renderizador integrado](/es/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                 |
| **Proxy Bluetooth**                                                                                    | Interruptor que se crea deshabilitado y está desactivado por defecto. También aparece en la página Configurar. Reenvía los anuncios Bluetooth que recibe el panel a la integración Bluetooth de Home Assistant. A partir de 1.1.0-rc2, Home Assistant también puede conectarse a dispositivos cercanos al panel, salvo a los que requieren emparejamiento previo. Al desactivarlo o eliminar el panel, se elimina el escáner. |
| **Ocultar barras del sistema Android**                                                                 | Interruptor de configuración que se crea deshabilitado.                                                                                                                                                                                                                                                                                                                                                                       |
| **Espera por inactividad táctil**                                                                      | Entidad numérica de configuración en segundos que se crea deshabilitada.                                                                                                                                                                                                                                                                                                                                                      |
| **Captura de pantalla**, **Página actual**                                                             | A partir de 1.1.0-rc2, una cámara con una imagen de la pantalla del panel y un sensor que indica qué página del panel de control está abierta. Se crean deshabilitados. Cualquiera que pueda ver Captura de pantalla puede ver la pantalla del panel.                                                                                                                                                                         |
| **Zoom del panel de control**, **Brillo automático máximo**                                            | A partir de 1.1.0-rc2, ajustes numéricos en porcentaje que se crean deshabilitados. El ajuste de brillo requiere un sensor de luz que sirva de referencia al brillo automático.                                                                                                                                                                                                                                               |
| **Reiniciar la aplicación del panel**                                                                  | A partir de 1.1.0-rc2, un botón que se crea deshabilitado. Consulta [los requisitos](/es/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                         |

<a id="the-panels-own-pages-and-endpoints"></a>

## Páginas y puntos de acceso propios del panel

Selecciona **Visitar** en la página del dispositivo del panel en Home Assistant para abrir el panel en la barra lateral. Si Home Assistant no puede acceder al panel, **Visitar** enlaza a la dirección del propio panel.

También puedes introducir la dirección del panel en un navegador, por ejemplo `http://<panel>:8888/`. El puerto predeterminado es `8888`.

| Ruta                         | Finalidad                                                                                                                                                                                                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                          | Estado, capacidades, diagnóstico y vista previa del panel de control. La propiedad `configuration_url` del dispositivo solo apunta aquí mientras Home Assistant no puede acceder al panel.                                                                             |
| `/setup`                     | Pasos del primer inicio y del restablecimiento: identidad, conexión, renderizador, panel de control de inicio y filtro de entidades.                                                                                                                                   |
| `/configure`                 | Ajustes del renderizador y del comportamiento del panel.                                                                                                                                                                                                               |
| `/profiles`                  | En la app del panel 1.0, selección, inspección y creación de perfiles de dispositivo en YAML. En la app del panel 1.1, una solicitud directa que llega a la página devuelve `404`. En Panel Assistant 1.1, usa **Todos los paneles** → **Perfiles** en Home Assistant. |
| `/entities`                  | Aprendizaje, política y excepciones de las entidades del renderizador integrado. Devuelve `410` cuando Panel Assistant 1.1 gestiona el filtro. Usa **Todos los paneles** → **Filtro de entidades** en Home Assistant.                                                  |
| `/install`                   | Acciones de software, copia de seguridad, restauración y mantenimiento.                                                                                                                                                                                                |
| `/logs`                      | En la app del panel 1.0, registros de la app en tiempo real con los datos sensibles ocultos. En Panel Assistant 1.1, usa **Todos los paneles** → **Registros** en Home Assistant.                                                                                      |
| `/health` y `/api/v1/health` | [Informe de salud](#the-health-line) de una sola línea.                                                                                                                                                                                                                |
| `/diag` y `/api/v1/diag`     | Informe de diagnóstico en texto sin formato. Revísalo antes de compartirlo.                                                                                                                                                                                            |
| `/ui`                        | Socket que usan las páginas del propio panel. No es una interfaz para scripts y puede cambiar entre versiones.                                                                                                                                                         |

Mantén el servicio HTTP del panel en una red de confianza y no lo expongas directamente a internet. Consulta la [referencia de seguridad](/es/reference/security/).

Abre el enlace de inicio de sesión de la página Configurar en una ventana privada del navegador para evitar escribir las credenciales de Home Assistant en el panel. El proceso de inicio de sesión debe volver a la misma dirección del panel en un plazo de diez minutos.

<a id="the-health-line"></a>

### Línea de salud

| Campo                                | Significado                                                                                                                                                                                                                                                      |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` o `connection_lost`. `connection_lost` indica que se perdió la conexión sin aviso de apagado.                                                                                                               |
| `ha_reason=<reason>`                 | Siempre se envía junto con `ha`. Sus valores son `restart`, `host_reboot`, `core_update` o `unknown`.                                                                                                                                                            |
| `ha_net=<verdict>`                   | Estado medido de la conexión con Home Assistant: normal, aviso o grave. Durante los tres primeros minutos tras iniciar la app, solo se informa de `ha_net=settling`.                                                                                             |
| `ha_resp=<healthy\|warning\|severe>` | Rapidez de respuesta de Home Assistant. El estado de aviso indica que más del 5 % de las respuestas, y al menos dos, tardaron más de 250 ms. Para el estado grave se aplica la misma regla con un umbral de 1000 ms. Este campo nunca activa el aviso del panel. |
| `ha_net_p95=<ms>`                    | Percentil 95 del tiempo de ida y vuelta de los sondeos WebSocket, o `-1` si ninguno recibió respuesta.                                                                                                                                                           |
| `ha_net_n=<count>`                   | Sondeos en el intervalo de medición.                                                                                                                                                                                                                             |
| `ha_net_miss=<count>`                | Sondeos sin respuesta.                                                                                                                                                                                                                                           |
| `ha_net_age=<ms>`                    | Tiempo desde el último sondeo que recibió respuesta, o `-1` si ninguno la recibió.                                                                                                                                                                               |

Los campos `ha_net` y `ha_resp` aparecen una vez que el panel ha iniciado sesión en Home Assistant y se mantienen mientras intenta volver a conectarse. Desaparecen cuando nada en el panel necesita la conexión o cuando el panel deja de intentar conectarse.

`ha_net` usa las seis ráfagas más recientes de sondeos de eco ICMP (ping) y tiene en cuenta la latencia y la pérdida de paquetes. Si el ping no es compatible o nunca ha recibido respuesta, usa los sondeos WebSocket de los últimos cinco minutos:

- **Aviso:** más del 5 % de los sondeos sin respuesta, con al menos dos fallos.
- **Grave:** dos fallos consecutivos.

Los fallos causados por Home Assistant, como un reinicio o un servidor ocupado, no cuentan como pérdida de paquetes.

<a id="network-lines-in-the-diagnostics-report"></a>

### Líneas de red del informe de diagnóstico

| Línea                                        | Significado                                                                                                                                                                                                          |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                               | Evaluaciones de `ha_net` y `ha_resp`, sin la dirección de Home Assistant, el nombre de la red ni las muestras individuales.                                                                                          |
| `[ha-path-probe]`                            | Resultado del ping. `state=unsupported` indica que Android no permite a la app hacer ping. `state=unproven` indica que todavía no se ha recibido respuesta a ningún ping, lo que no cuenta como pérdida de paquetes. |
| `family=ipv4`, `family=ipv6` o `family=none` | Parte de `[ha-path-probe]` que indica la familia de direcciones de la conexión con Home Assistant. `none` significa que se desconoce.                                                                                |

<a id="the-rest-api-is-deprecated"></a>

## La API REST está obsoleta

La API REST de `/api/v1` está obsoleta. Si un script llama al panel mediante estas direcciones, usa en su lugar las [entidades y servicios de Home Assistant](#automating-a-panel-from-home-assistant) del panel.

| Respuesta | Campo JSON `error` | Cuándo                                   |
| --------- | ------------------ | ---------------------------------------- |
| `410`     | `gone`             | La ruta se ha retirado.                  |
| `403`     | `rest_api_off`     | El ajuste **API REST** está desactivado. |

Con la app del panel 1.1, **API REST** está desactivada por defecto una vez que Panel Assistant 1.1 gestiona el panel. Los informes de salud y diagnóstico siguen disponibles, sujetos a sus propias comprobaciones. Lo mismo ocurre con las solicitudes del propio panel y las lecturas que Panel Assistant tiene permiso para realizar.

Mientras **API REST** esté desactivada, las páginas integradas serán de solo lectura desde otros dispositivos. Haz los cambios en el propio panel o en la barra lateral de Panel Assistant.

Si no se completa la restauración de una copia de seguridad, se activa **API REST**. Si se completa, se conserva el ajuste actual. Consulta [Si no se completa una restauración](/es/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Emparejamiento y descubrimiento

El panel anuncia `_ha-paneld._tcp.local.` en tu red con su versión, capacidades, ruta y nombre descriptivo. El diagnóstico muestra un aviso si el anuncio desaparece y fallan los reintentos.
