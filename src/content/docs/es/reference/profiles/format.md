---
title: Formato y compatibilidad de perfiles
description: Resumen de los campos, valores y límites de los perfiles de panel del esquema 2, con las reglas de coincidencia y compatibilidad que aplica la app del panel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Parte del [ejemplo comunitario mínimo](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) y edita los campos que se describen a continuación. Después, comprueba el archivo en el panel que lo usará:

- **Panel Assistant 1.1 con la app del panel 1.1:** abre **Todos los paneles** → **Perfiles**. Elige el panel en **Comprobar en** y selecciona **Comprobar**.
- **App del panel 1.0:** abre la página **Perfil** del panel y selecciona **Validar YAML**.

Haz la comprobación con la versión de la app que activará el perfil. Esta página es un resumen. El esquema y el catálogo de controladores de esa versión definen todos los campos y valores permitidos. Para ver todos los pasos, consulta [Perfiles de panel en tiempo de ejecución](/es/reference/profiles/).

Si la comprobación falla, ve a la ruta del campo y a la línea que indica el error. Consulta [El YAML no se importa](/es/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Reglas de escritura

- Los nombres de campo usan `snake_case` en minúsculas. Los valores distinguen entre mayúsculas y minúsculas salvo que el campo indique lo contrario.
- Los campos que la app del panel no reconoce, las claves duplicadas, los alias y las claves recursivas son errores.
- Las etiquetas YAML no pueden crear objetos. No se admiten expresiones regulares.
- Los campos obligatorios no pueden ser null. Omite los campos opcionales cuyo valor desconozcas.
- Las cadenas, listas o mapas vacíos, el cero y `false` pueden tener un efecto distinto al de omitir el campo.

<a id="syntax-and-storage-quotas"></a>

### Cuotas de sintaxis y almacenamiento

| Ámbito                                       | Límite                                                  |
| -------------------------------------------- | ------------------------------------------------------- |
| Una revisión YAML sin procesar               | 128 KiB en UTF-8.                                       |
| Cantidad de documentos YAML                  | Exactamente uno. La entrada vacía no es válida.         |
| Alias YAML                                   | Cero.                                                   |
| Anidación                                    | Máximo 20 niveles de colecciones.                       |
| Trabajo del analizador                       | Máximo 20 000 eventos del analizador.                   |
| Cada mapa o lista                            | Máximo 512 entradas. Algunos campos admiten menos.      |
| Cada cadena                                  | Máximo 16 384 caracteres. Algunos campos admiten menos. |
| Perfiles importados en un panel              | Máximo 128 revisiones.                                  |
| Un ID de perfil importado en un panel        | Máximo 16 revisiones.                                   |
| Almacenamiento de YAML importado en un panel | Máximo 4 MiB en total.                                  |

Los tres últimos límites no se aplican a la biblioteca de Home Assistant. Para liberar espacio en un panel, consulta [El catálogo local de perfiles está lleno](/es/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Identidad y versiones

Elige un `id` que no vaya a cambiar. Si el nombre del modelo puede coincidir con otro, añade un prefijo, como en `org.example.wallpanel-x1`.

Incrementa `version` cuando cambie el perfil. Mantén `schema` en `2`. Si compartes el perfil, usa el versionado semántico:

- Parche: sin cambios en las coincidencias ni en el comportamiento.
- Versión menor: nuevas capacidades, una nueva variante de firmware compatible o una recomendación más segura.
- Versión mayor: cambios en la identidad usada para las coincidencias, los controladores o los privilegios necesarios, o cualquier otro cambio que requiera una migración.

<a id="fields"></a>

## Campos

Las claves marcadas como «Obligatorio» deben estar presentes. En los campos con `[]`, deben aparecer en cada elemento. «Opcional» sin más indica que no hay valor predeterminado. En la mayoría de los campos opcionales, null equivale a omitir la clave.

«Texto sin formato» significa una cadena que no está vacía ni contiene solo espacios en blanco y que no incluye caracteres de control C0 ni DEL.

Estos campos opcionales no pueden ser null:

- `metadata.maturity`.
- `field` y `op` de un predicado.
- `desired_state` e `importance` de un paquete.

Los enteros deben caber en un valor de 32 bits con signo. Cuando el campo use números de coma flotante, los demás números deben ser valores finitos de 32 bits.

<a id="root-fields"></a>

### Campos raíz

| Campo          | Presencia                     | Tipo y validación                                                                                                                                                                                                                                                           |
| -------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obligatorio                   | Entero. Solo se admite `2`.                                                                                                                                                                                                                                                 |
| `id`           | Obligatorio                   | Cadena de 1 a 128 caracteres con letras ASCII minúsculas o dígitos y con `.` o `-` solo en el interior. Se prohíbe `..`.                                                                                                                                                    |
| `version`      | Obligatorio                   | Exactamente tres componentes separados por puntos, cada uno `0` o de 1 a 9 dígitos sin cero inicial. Admite identificadores de versión preliminar opcionales separados por puntos y formados por letras ASCII, dígitos y `-`. No admite sufijo de metadatos de compilación. |
| `display_name` | Obligatorio                   | Cadena de 1 a 100 caracteres que no contenga solo espacios en blanco.                                                                                                                                                                                                       |
| `soc_class`    | Obligatorio                   | Etiqueta general de la familia de chips. Cadena de 1 a 100 caracteres que no contenga solo espacios en blanco.                                                                                                                                                              |
| `soc`          | Opcional                      | Mapa.                                                                                                                                                                                                                                                                       |
| `metadata`     | Obligatorio                   | Mapa.                                                                                                                                                                                                                                                                       |
| `requires`     | Obligatorio                   | Mapa.                                                                                                                                                                                                                                                                       |
| `match`        | Obligatorio                   | Mapa.                                                                                                                                                                                                                                                                       |
| `platform`     | Obligatorio                   | Mapa.                                                                                                                                                                                                                                                                       |
| `hardware`     | Obligatorio                   | Mapa.                                                                                                                                                                                                                                                                       |
| `sensors`      | Opcional, predeterminado `{}` | Mapa.                                                                                                                                                                                                                                                                       |
| `identity`     | Opcional, predeterminado `{}` | Mapa.                                                                                                                                                                                                                                                                       |
| `input`        | Opcional, predeterminado `{}` | Mapa.                                                                                                                                                                                                                                                                       |
| `cpu`          | Opcional, predeterminado `{}` | Mapa.                                                                                                                                                                                                                                                                       |
| `display`      | Opcional, predeterminado `{}` | Mapa.                                                                                                                                                                                                                                                                       |
| `provisioning` | Obligatorio                   | Mapa.                                                                                                                                                                                                                                                                       |

<a id="metadata-and-requires"></a>

### `metadata` y `requires`

| Campo                       | Presencia                        | Tipo y validación                                                                                                                                                                                                                                                                                                                                                                       |
| --------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obligatorio                      | Cadena de 1 a 100 caracteres que no contenga solo espacios en blanco.                                                                                                                                                                                                                                                                                                                   |
| `metadata.source`           | Opcional                         | URL HTTPS absoluta de hasta 500 caracteres, con host no vacío y sin componente de información de usuario.                                                                                                                                                                                                                                                                               |
| `metadata.links`            | Opcional, predeterminado `[]`    | Lista de hasta ocho enlaces solo para mostrar. Las URL y las etiquetas deben ser únicas. Ningún enlace puede repetir `metadata.source`.                                                                                                                                                                                                                                                 |
| `metadata.links[].label`    | Obligatorio                      | Cadena de 1 a 48 caracteres que no contenga solo espacios en blanco ni incluya caracteres de control o de formato Unicode.                                                                                                                                                                                                                                                              |
| `metadata.links[].url`      | Obligatorio                      | Las mismas reglas que `metadata.source`.                                                                                                                                                                                                                                                                                                                                                |
| `metadata.license`          | Obligatorio                      | Uno o más identificadores de estilo SPDX de 1 a 64 caracteres que coincidan con `[A-Za-z0-9][A-Za-z0-9.+-]*`, separados solo por `AND` u `OR`. No admite paréntesis, `WITH` ni texto libre.                                                                                                                                                                                             |
| `metadata.maturity`         | Opcional, predeterminado `draft` | `draft`, `experimental` o `verified`.                                                                                                                                                                                                                                                                                                                                                   |
| `metadata.tested_firmware`  | Opcional, predeterminado `[]`    | Lista de hasta 32 cadenas no vacías ni compuestas solo por espacios en blanco, cada una de hasta 120 caracteres.                                                                                                                                                                                                                                                                        |
| `metadata.limitations`      | Opcional, predeterminado `[]`    | Lista de hasta 32 cadenas no vacías ni compuestas solo por espacios en blanco, cada una de hasta 500 caracteres.                                                                                                                                                                                                                                                                        |
| `requires.min_core_version` | Opcional                         | Versión de hasta 64 caracteres con 1 a 4 componentes numéricos separados por puntos, de 1 a 6 dígitos cada uno. Admite un sufijo opcional de versión preliminar con componentes separados por puntos y formados por caracteres alfanuméricos ASCII o `-`. La versión de la app del panel debe ser igual o posterior, teniendo en cuenta también el orden de las versiones preliminares. |
| `requires.drivers`          | Obligatorio                      | Lista de ID de controladores del núcleo. Los ID desconocidos son errores. Un controlador no utilizado genera un aviso. Consulta la [tabla de controladores](#conditional-driver-requirements).                                                                                                                                                                                          |

Los metadatos no pueden afectar a las coincidencias, los controladores, el acceso ni el comportamiento.

### `soc`

Añade solo datos respaldados por una fuente pública o pruebas de hardware.

| Campo                          | Presencia                              | Tipo y validación                                                                                                                                       |
| ------------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obligatorio cuando está presente `soc` | Texto sin formato de 1 a 100 caracteres.                                                                                                                |
| `soc.introduced_year`          | Opcional                               | Entero de 1970 a 2100. Usa el año del SoC, no el del panel.                                                                                             |
| `soc.cpu_cores`                | Opcional, predeterminado `[]`          | Hasta ocho grupos de núcleos por arquitectura y 256 núcleos en total. Una lista vacía indica que se desconoce la distribución de los núcleos de la CPU. |
| `soc.cpu_cores[].architecture` | Obligatorio                            | Texto sin formato de 1 a 64 caracteres. Debe ser único sin distinguir entre mayúsculas y minúsculas.                                                    |
| `soc.cpu_cores[].count`        | Obligatorio                            | Entero de 1 a 128.                                                                                                                                      |

### `match`

Un perfil coincide si coincide algún grupo de `match.any`. Deben cumplirse todos los predicados (pruebas de un campo) de la lista `all` del grupo. Basta con que coincida uno de los valores de `values` de cada predicado.

Escribe los valores en minúsculas porque la app del panel primero convierte a minúsculas los datos de compilación del panel.

En un panel con la versión 1.0 que usa Generic, [Generar borrador del dispositivo](/es/reference/profiles/#starting-from-generic) registra los valores del propio panel. En Panel Assistant 1.1, abre **Todos los paneles** → **Perfiles** y elige el panel en **Herramientas del panel**. Ahí se muestran la versión del producto, el modelo y el dispositivo.

| Campo                      | Presencia                         | Tipo y validación                                                                                                                                                                                                                                                                                                                              |
| -------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obligatorio                       | Entero de 0 a 1000. Desempata tras comparar la prioridad de los grupos.                                                                                                                                                                                                                                                                        |
| `match.fallback`           | Obligatorio                       | Booleano. `true` solo es válido para el perfil `generic` incluido en la app.                                                                                                                                                                                                                                                                   |
| `match.any`                | Obligatorio                       | Lista de hasta 64 objetos de grupo. Solo el perfil Generic incluido en la app puede usar una lista vacía.                                                                                                                                                                                                                                      |
| `match.any[].priority`     | Obligatorio                       | Entero de 0 a 1000. Se compara antes que la prioridad del perfil.                                                                                                                                                                                                                                                                              |
| `match.any[].all`          | Obligatorio                       | Lista de 1 a 8 objetos de predicado.                                                                                                                                                                                                                                                                                                           |
| `match.any[].all[].field`  | Opcional, predeterminado `model`  | `model`, `device`, `product_version` o `build_display`. Las versiones 1.0.10 y posteriores de la app del panel también admiten `smatek_show_navigationbar`. La app del panel 1.1 también admite `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` y `product`. |
| `match.any[].all[].op`     | Opcional, predeterminado `equals` | `equals`, `starts_with` o `contains`. La app del panel 1.1 también admite `not_equals`. En 1.1, cada grupo necesita al menos un predicado que no use `not_equals`.                                                                                                                                                                             |
| `match.any[].all[].values` | Obligatorio                       | Lista de 1 a 32 valores de texto sin formato en minúsculas, cada uno de hasta 100 caracteres.                                                                                                                                                                                                                                                  |

Asigna al grupo de coincidencia exacta del producto una prioridad mayor que a la alternativa general. Un nombre compartido como `px30`, `rk3326`, `rk3566` o `rk3576` por sí solo no basta para justificar controles específicos de hardware.

<a id="platform-and-hardware"></a>

### `platform` y `hardware`

Muchas opciones de esta sección, como el apagado de la pantalla y los relés, también necesitan una entrada en `requires.drivers`. Consulta la [tabla de controladores](#conditional-driver-requirements).

| Campo                                    | Presencia                           | Tipo y validación                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obligatorio                         | `none`, `android` o `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `platform.app_can_su`                    | Obligatorio                         | Booleano. Debe ser `false` si `su_form` es `none`. También puede ser `false` con `android` o `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `platform.has_recents`                   | Opcional, predeterminado `true`     | Booleano.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `platform.has_native_navbar`             | Opcional                            | Booleano. Sustituye la comprobación propia de la app del panel. Omítelo para conservarla.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `platform.launcher.vendor_home_packages` | Opcional, predeterminado vacío      | Lista de hasta 8 nombres de paquetes de Android, sin duplicados. Enumera las apps de inicio del fabricante que no son cajones de apps. El botón Lanzador de la barra de navegación las omite y, si ninguna otra cumple los requisitos, abre el Lanzador del panel.                                                                                                                                                                                                                                                                    |
| `hardware.led`                           | Obligatorio                         | Mapa.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `hardware.led.mechanism`                 | Obligatorio                         | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` o `sysfs-daemon`. A partir de 1.1.0-rc2, también `sysfs`, con las rutas de los LED en `hardware.led.sysfs`. Se rechazan los mecanismos exclusivos del daemon si `platform.app_can_su` es `true`.                                                                                                                                                                                                                                                                          |
| `hardware.led.transfer`                  | Opcional, predeterminado `identity` | Curva de transferencia, como `identity`, `rk3576-four-bit`, `perceptual`, `gamma` o `points` medidos. El esquema que proporciona la app enumera los parámetros.                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.screen_off`                    | Obligatorio                         | Controlador de apagado de pantalla, como `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` o `accessibility-lock` (1.0.9 y posteriores). `vendor-rpc` también necesita `platform.launcher.vendor_service`, un mapa con la `activity` de la app del fabricante (como `com.example.app/.MainActivity`) y el `port` TCP local. Los requisitos de acceso y reactivación varían según el controlador. Consulta el esquema que proporciona la app y haz pruebas en el hardware. |
| `hardware.has_button_backlight`          | Opcional, predeterminado `false`    | Booleano. `true` activa la retroiluminación de los botones mediante el auxiliar.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.local_wake`                    | Opcional                            | Valores únicos entre `touch`, `proximity` (pasar la mano tras la calibración) y `button` (botón físico). Indican qué reactiva un panel con la pantalla totalmente a oscuras. Omítelo si lo desconoces. Una lista vacía o null indica que solo Home Assistant puede reactivarlo.                                                                                                                                                                                                                                                       |
| `hardware.zigbee_gateway_dir`            | Opcional                            | Solo `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.relay_base`                    | Opcional                            | Una de estas rutas: `/sys/class/relay`, `/sys/class/st_relay` o `/sys/class/strelay`. Las versiones 1.0.7 y posteriores de la app del panel también admiten `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                             |
| `hardware.relay_base_fallbacks`          | Opcional, predeterminado `[]`       | Lista de hasta tres rutas únicas del mismo conjunto, sin repetir `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.relay_polarity`                | Opcional, predeterminado `normal`   | App del panel 1.1 y posteriores. `normal` (1 significa encendido) o `inverted` (0 significa encendido). Un valor incorrecto invierte todos los relés.                                                                                                                                                                                                                                                                                                                                                                                 |
| `hardware.button_led_gpio_base`          | Opcional                            | Entero de 0 a 4092, el primero de cuatro GPIO.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.camera`                        | Opcional                            | Booleano. Omítelo para usar las cámaras que enumera Android. `true` propone una cámara aunque Android no enumere ninguna. `false` la oculta. La captura siempre requiere un indicador en pantalla. Con la pantalla apagada también necesita un LED encendido o la captura se detiene.                                                                                                                                                                                                                                                 |
| `hardware.microphone`                    | Opcional                            | `true` declara un micrófono probado y `false` lo oculta. Omítelo para usar el que enumera Android tras comprobar la captura.                                                                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.camera_lens_offset_px`         | Opcional                            | Entero. Distancia en píxeles de pantalla desde el borde superior del área activa hasta el centro de la lente, por encima de ese borde. Determina la posición del indicador de uso de la cámara. Omítelo si no has medido la distancia. El indicador usará entonces una posición predeterminada.                                                                                                                                                                                                                                       |
| `hardware.touch_click_gain`              | Opcional, predeterminado `0.2`      | Número de 0.05 a 1.0 que ajusta el volumen del clic al tocar la pantalla.                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

<a id="sensors-and-identity"></a>

### `sensors` e `identity`

| Campo                           | Presencia                               | Tipo y validación                                                                                                      |
| ------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Opcional                                | Texto sin formato de 1 a 100 caracteres. Declara un sensor de proximidad de Android.                                   |
| `sensors.proximity_gpio`        | Opcional                                | Entero de 0 a 4095. Requiere root.                                                                                     |
| `sensors.light_technology`      | Opcional                                | Texto sin formato de 1 a 100 caracteres. Declara un sensor de luz de Android.                                          |
| `sensors.vi530x`                | Opcional, predeterminado `false`        | Booleano. Sensor de distancia por tiempo de vuelo VI530x. Requiere el auxiliar autenticado.                            |
| `sensors.cht8305`               | Opcional, predeterminado `false`        | Booleano. Sensor de condiciones ambientales de la habitación compatible con CHT8305. Requiere el auxiliar autenticado. |
| `sensors.room_temp_offset_c`    | Opcional, predeterminado `0.0`          | Número finito de -30 a 30 °C.                                                                                          |
| `identity.manufacturer`         | Opcional                                | Texto sin formato de 1 a 100 caracteres. Se detecta si se omite.                                                       |
| `identity.model`                | Opcional                                | Texto sin formato de 1 a 100 caracteres. Se detecta si se omite.                                                       |
| `identity.model_label_strategy` | Opcional, predeterminado `display-name` | `display-name` o `nspanel-product-version`.                                                                            |

`nspanel-product-version` obtiene la variante de NSPanel y la etiqueta del firmware a partir de la versión del producto del panel.

`sensors.proximity_calibration` puede aportar valores predeterminados de calibración medidos para las fuentes activas aptas.

Se siguen aceptando cuatro claves retiradas, pero se ignoran: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` y `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` y `display`

| Campo                               | Presencia                                      | Tipo y validación                                                                                                                                                                                                                               |
| ----------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Opcional, predeterminado `[]`                  | Lista de hasta 32 objetos de asignación evdev. No se admiten pares `(sw, code)` duplicados, ni siquiera entre nodos distintos. Las asignaciones con valores de `device_name` distintos pueden compartir un par.                                 |
| `input.evdev_buttons[].node`        | Obligatorio salvo que se indique `device_name` | Cadena que coincida con `/dev/input/eventN`, donde `N` tiene de 1 a 3 dígitos.                                                                                                                                                                  |
| `input.evdev_buttons[].device_name` | Obligatorio salvo que se indique `node`        | Nombre exacto del dispositivo de entrada de Android, de hasta 128 caracteres. Las pulsaciones de teclas se reciben mediante el `AccessibilityService` de Android, sin el auxiliar. No se puede combinar con `node`, `grab: true` ni `sw: true`. |
| `input.evdev_buttons[].code`        | Obligatorio                                    | Código de entrada o de interruptor de Linux. Entero de 1 a 767.                                                                                                                                                                                 |
| `input.evdev_buttons[].grab`        | Obligatorio                                    | Booleano. true solicita `EVIOCGRAB` exclusivo.                                                                                                                                                                                                  |
| `input.evdev_buttons[].event_type`  | Obligatorio                                    | Cadena de hasta 64 caracteres que coincida con `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                                            |
| `input.evdev_buttons[].sw`          | Opcional, predeterminado `false`               | Booleano. false selecciona `EV_KEY` y true selecciona `EV_SW`.                                                                                                                                                                                  |
| `input.evdev_buttons[].release`     | Opcional, predeterminado `false`               | Booleano. true también notifica cuándo se suelta la tecla, con el valor de `event_type` seguido de `_RELEASED`.                                                                                                                                 |
| `cpu.governors`                     | Opcional                                       | Mapa cuyas únicas claves permitidas son `Performance`, `Efficiency` y `Auto`. Cada valor es el nombre de un gobernador de CPU, de 1 a 32 caracteres, que debe coincidir con `[a-z][a-z0-9_-]*`.                                                 |
| `display.physical_ppi`              | Opcional                                       | Entero de 50 a 1000.                                                                                                                                                                                                                            |

### `provisioning`

| Campo                                         | Presencia                                                          | Tipo y validación                                                                                                                                                                         |
| --------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Retirado                                                           | Se acepta y se ignora.                                                                                                                                                                    |
| `provisioning.software`                       | Opcional, predeterminado `{}`                                      | Mapa.                                                                                                                                                                                     |
| `provisioning.software.webview.artifact`      | Obligatorio cuando está presente `provisioning.software.webview`   | Un ID de la tabla siguiente.                                                                                                                                                              |
| `provisioning.software.companion.max_version` | Obligatorio cuando está presente `provisioning.software.companion` | La misma sintaxis y longitud que `requires.min_core_version`.                                                                                                                             |
| `provisioning.display.density`                | Opcional                                                           | Entero de 80 a 640 dpi o `nspanel-variant`.                                                                                                                                               |
| `provisioning.display.font_scale`             | Opcional                                                           | Número finito de 0.5 a 1.5.                                                                                                                                                               |
| `provisioning.packages`                       | Opcional, predeterminado `[]`                                      | Lista de hasta 128 objetos de paquete.                                                                                                                                                    |
| `provisioning.packages[].package`             | Obligatorio                                                        | Nombre de paquete de Android único que coincida con `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                            |
| `provisioning.packages[].desired_state`       | Opcional, predeterminado `disabled`                                | `disabled`. Indica el estado deseado. No da consentimiento para aplicarlo.                                                                                                                |
| `provisioning.packages[].importance`          | Opcional, predeterminado `optional`                                | `recommended` u `optional`. Solo cambia la presentación. Nunca se aplica el cambio de forma predeterminada.                                                                               |
| `provisioning.packages[].tags`                | Opcional, predeterminado `[]`                                      | Lista de hasta ocho etiquetas. Cada una tiene de 1 a 24 caracteres, empieza por una letra y solo admite letras ASCII minúsculas, dígitos o `-`.                                           |
| `provisioning.packages[].note`                | Opcional, predeterminado cadena vacía                              | Cadena de hasta 500 caracteres.                                                                                                                                                           |
| `provisioning.recipes`                        | Opcional, predeterminado `[]`                                      | Lista de hasta 32 recetas.                                                                                                                                                                |
| `provisioning.recipes[].id`                   | Obligatorio                                                        | ID registrado único. El esquema 2 reconoce `nspanel-pro.watchdog-e2big-repair` y `tpa10.vendor-stack-minimize`. No admite argumentos, comandos, URL ni definiciones de flujos de trabajo. |

`nspanel-variant` selecciona la densidad documentada de 86P o 120P a partir de la versión del producto del panel.

`provisioning.software.webview.artifact` admite los siguientes ID:

| ID de artefacto       | Compilación                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------ |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ABI ARM `armeabi-v7a` y `arm64-v8a`, Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a`, Android 10 o posterior.               |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a` y `arm64-v8a`, Android 10 o posterior. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ABI ARM `armeabi-v7a`, Android 10 o posterior.               |

Importar o activar un perfil no inicia una actualización. Consulta [Actualizar WebView](/es/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Requisitos condicionales de controladores

Los controladores están integrados en la app del panel. Incluye en `requires.drivers` todos los controladores que seleccionen los campos del perfil. Varios funcionan sin root.

| Condición del perfil                                                       | Controlador obligatorio     |
| -------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` y `platform.app_can_su: true`                  | `access.android-su`         |
| `platform.su_form: toolbox` y `platform.app_can_su: true`                  | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                       | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                     | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                              | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                     | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 y posteriores)                  | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                     | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                          | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                      | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                            | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                      | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                        | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                          | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 y posteriores)            | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` está presente                                | `radio.siliconlabs-host`    |
| `hardware.relay_base` está presente o `relay_base_fallbacks` no está vacío | `relay.sysfs`               |
| `hardware.button_led_gpio_base` está presente                              | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                      | `input.button-backlight`    |
| `sensors.proximity_technology` o `sensors.light_technology` está presente  | `sensor.android`            |
| `sensors.proximity_gpio` está presente                                     | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                    | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                     | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` está presente                                 | `input.evdev`               |
| `input.evdev_buttons[].device_name` está presente                          | `input.android-keys`        |
| `provisioning.software.webview` está presente                              | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Capacidades y controladores compilados

Un perfil no puede aportar:

- comandos de shell ni matrices de argumentos.
- nombres de comandos del daemon auxiliar.
- operaciones arbitrarias de lectura o escritura en el sistema de archivos.
- bibliotecas nativas, números ioctl ni cargas de bytes.
- URL de APK, hashes de firmantes ni nuevos artefactos de actualización.
- expresiones ejecutables con acceso a la red, al sistema de archivos, a procesos, a la reflexión o al reloj.
- credenciales, tokens de Home Assistant ni configuración de MQTT.

Declarar una capacidad no demuestra que funcione.

<a id="match-rules"></a>

## Reglas de coincidencia

El panel usa la primera opción aplicable de esta lista:

1. Un perfil válido que hayas elegido y fijado a una revisión exacta.
2. Un perfil incluido en la app que coincida exactamente con el producto.
3. Un perfil alternativo de compatibilidad incluido en la app.
4. Generic.

Entre los perfiles incluidos que coincidan, gana el que tenga el grupo coincidente de mayor prioridad. Si persiste el empate, decide `match.priority`. Si el empate es exacto, se usa Generic.

El panel nunca elige automáticamente un perfil importado, sea cual sea su prioridad. Debes elegirlo y sus reglas deben coincidir con el panel.

En la app del panel 1.0, guarda el perfil y selecciona **Activar** en la página **Perfil**. Alguien debe estar junto al panel. Consulta [App del panel 1.0](/es/reference/profiles/#panel-app-10).

En Panel Assistant 1.1, abre **Todos los paneles** → **Perfiles** para elegir un perfil para un panel o un tipo de panel. Al guardar allí un cambio en un perfil compartido, se actualizan automáticamente los paneles que lo usan.

<a id="compatibility-behaviour"></a>

## Comportamiento de compatibilidad

Un perfil incompatible no impide que se inicie la app del panel.

- Las revisiones del esquema 1 se pueden listar, exportar y eliminar, pero no activar.
- Si la app no reconoce un controlador o una transformación que el perfil requiere, no permite activarlo.
- El panel vuelve a comprobar sus revisiones locales tras actualizar la app.
- Si la revisión seleccionada es incompatible, el panel usa la última revisión que funcionó, un perfil incluido que coincida o Generic.
- Si falla la activación, el panel vuelve a la última revisión que funcionó.
- Si no se puede ejecutar ningún perfil específico del panel, el panel usa el archivo `generic.yaml` incluido en la app.
- Si falta ese archivo o está dañado, las páginas de gestión local siguen disponibles sin funciones de hardware.

<a id="compatibility-checklist-for-authors"></a>

## Comprobaciones de compatibilidad para autores

Antes de compartir una revisión nueva, confirma que:

- Todos los campos y todos los controladores obligatorios funcionan en la versión más antigua de la app del panel que el archivo declara compatible.
- Cada modelo y familia de firmware declarados tienen una prueba de coincidencia exacta.
- El archivo no coincide con otro producto que tenga el mismo SoC.
- Cada estrategia con nombre, como `nspanel-variant`, se ha probado justo por debajo del punto de transición, en ese punto y justo por encima.
- Cada grupo de coincidencia exacta tiene mayor prioridad que su alternativa general y se han probado las posibles colisiones con otros perfiles.
- La falta de hardware opcional o de acceso no bloquea el arranque.
- Todavía puedes volver a la revisión anterior.
