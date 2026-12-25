---
title: Perfiles de panel de la comunidad
description: Importa un perfil de la comunidad, sobre todo para paneles sin un perfil incluido, o habilita una cámara que el perfil no declara.
sidebar:
  label: Resumen
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Busca tu panel en el [catálogo](#catalogue), descarga su archivo YAML y sigue los pasos de tu versión. Si no aparece, puedes [crear un perfil](/es/reference/profiles/).

La app del panel nunca selecciona estos perfiles automáticamente. Un perfil puede describir un panel modificado o una única instalación comunicada por un usuario. Que aparezca en el catálogo no significa que la app del panel, ha-paneld, funcione en el panel tal como se vende.

<a id="trying-a-community-profile-safely"></a>

## Probar un perfil de la comunidad con seguridad

Hazlo solo mientras alguien pueda ver y tocar el panel. Sigue la [lista de comprobaciones para probar perfiles](/es/reference/profiles/testing/).

Lee el YAML antes de importarlo. El firmware, las modificaciones y todas las reglas de un [grupo de coincidencia](/es/reference/profiles/format/#match) completo deben coincidir con tu panel.

Para ver los valores de tu panel, abre `http://<panel-ip>:8888/diag`. Al final de `Device` aparecen el modelo y, a continuación, el dispositivo entre corchetes. `Firmware` corresponde a `build_display` y `ha-paneld` indica la versión de la app. Para consultar un valor que figura en el catálogo con el nombre `ro.…`, ejecuta `adb shell getprop` seguido de ese nombre.

<a id="released-panel-app-10"></a>

### Versión publicada 1.0 de la app del panel

1. En Home Assistant, abre la página del dispositivo del panel, selecciona **Visitar** y abre **Perfil**. También puedes abrir `http://<panel-ip>:8888/profiles` (puerto predeterminado).
2. Exporta la revisión activa y [haz una copia de seguridad completa del panel](/es/manage/updates-and-recovery/#make-a-backup).
3. Selecciona **Importar** y luego **Validar YAML**. No continúes si la coincidencia de identidad es incompleta, falta un controlador necesario o se indica una asignación insegura de las entradas.
4. Selecciona **Guardar revisión**.
5. Selecciona **Activar**. La app del panel se reinicia.
6. Comprueba la revisión activa y prueba los controles y las entidades de Home Assistant. Que la activación se complete correctamente no demuestra que todos funcionen.
7. Prueba **Revertir** antes de dejar el panel sin supervisión. Si la app no se inicia correctamente, puede volver por sí sola al último perfil que funcionaba.

**Usar selección automática** devuelve el panel a su perfil incluido o a Generic si ninguno coincide.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 con la versión 1.1 de la app del panel

1. [Haz una copia de seguridad completa del panel](/es/manage/updates-and-recovery/#make-a-backup).

   En Home Assistant, abre **Todos los paneles** → **Perfiles** y luego el perfil activo. Copia todo su texto y guárdalo junto con el nuevo YAML.

2. Selecciona **Nuevo perfil** y sustituye el texto del editor por el nuevo YAML.
3. Elige el panel en **Comprobar en** y selecciona **Comprobar**. No continúes si falta un controlador necesario o se indica una asignación insegura de las entradas.

   **Comprobar** no te avisa si el perfil es para otro hardware, así que compara tú mismo las reglas de coincidencia.

4. Selecciona **Guardar perfil**. Si editas un perfil compartido, puedes actualizar todos los paneles que lo tienen asignado.
5. Usa el botón **Probar en** que indica el nombre de tu panel. La app del panel se reinicia.
6. Comprueba la revisión en ejecución y prueba los controles y las entidades de Home Assistant. Que la activación se complete correctamente no demuestra que todos funcionen.
7. Prueba a volver a la configuración anterior antes de dejar el panel sin supervisión. En **Tus paneles**, elige **Automático** o el perfil anterior del panel.

En ambas versiones, si la pantalla se queda a oscuras o deja de responder, sigue [estos pasos de recuperación](/es/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Habilitar la cámara en un panel cuyo perfil no la declara

La mayoría de los paneles con una cámara funcional no necesitan cambios en el perfil. Si no se ofrece la cámara, abre la página del dispositivo del panel en Home Assistant, selecciona **Visitar** y luego **Configurar**. La tarjeta Cámara indica uno de estos motivos:

- **El perfil la suprime.** `hardware.camera: false` indica que el dispositivo no sirve como cámara para la habitación, como ocurre con una capturadora HDMI. Para ofrecer la cámara, elimina la línea o cambia el valor a `true`.
- **Android no encontró ninguna cámara.** Si el panel tiene una, establece `hardware.camera: true` en su perfil.
- **Android aún no ha respondido.** Espera unos segundos y vuelve a cargar **Configurar**.

Para cambiar el perfil, edita una copia y úsala en el panel. Sigue los [pasos para 1.1](/es/reference/profiles/#panel-assistant-11) o los [pasos para 1.0](/es/reference/profiles/#panel-app-10). La [referencia de formato](/es/reference/profiles/format/#platform-and-hardware) explica `hardware.camera`.

Si declaras una cámara que el panel no tiene, al intentar abrirla se produce el error `no_camera_id`. Con la pantalla apagada, la cámara solo funciona si el panel tiene un indicador LED que funcione.

La cámara permanece apagada hasta que la habilites. Si la enciendes mediante su entidad de Home Assistant, se te pedirá aprobación en la pantalla del panel.

<a id="catalogue"></a>

## Catálogo

Todos estos perfiles son borradores. Los archivos sin enlace propio están en [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) y requieren Panel Assistant 1.1 con la versión 1.1 de la app del panel.

Aquí no se tratan el desbloqueo, el flasheo ni el mantenimiento de la ROM.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 y Echo Spot

Para unidades con MT8163 y LineageOS 18.1 instalado por el propietario. Fire OS de fábrica no es compatible. Busca el nombre en clave de tu modelo en la [tabla de modelos](/es/hardware/panels/amazon/echo-show-5-gen2/#models) y lee las [notas sobre las pruebas del perfil](/es/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` y `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

El borrador enlazado de `cronos` requiere la versión 1.1 de la app del panel. En 1.0, usa la [versión para 1.0 del borrador de `cronos`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), que apaga la pantalla con `brightness-zero`.

La versión para 1.0 no comprueba si el sistema es LineageOS y requiere acceso root para las aplicaciones. Solo coincide con el nombre de modelo exacto de Android `AMZN Echo Show 5 (2nd Generation)`.

En Panel Assistant 1.1, los tres borradores:

- requieren `ro.product.system.device` y una identidad de compilación de LineageOS;
- funcionan sin root mediante `AccessibilityService` de Android, sin usar `su` desde la aplicación;
- apagan la pantalla con `brightness-zero` de forma predeterminada;
- suponen que `rook` no tiene sensor de proximidad. Su `OPT3001` solo detecta la luz ambiental;
- mantienen el interruptor del obturador de privacidad de la cámara de los Show 5/8 en modo de solo lectura.

El borrador enlazado de `cronos` también establece `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 y S1 Pro

Para unidades preparadas por el propietario. Las unidades de fábrica no tienen ningún ajuste de ADB accesible para el propietario. Para prepararlas se necesita FEL (S1) o MediaTek BROM/fastboot (S1 Pro).

|                      | MagicPad S1                             | MagicPad S1 Pro                                    |
| -------------------- | --------------------------------------- | -------------------------------------------------- |
| Archivo              | `community-aqara-magicpad-s1.yaml`      | `community-aqara-magicpad-s1-pro.yaml`             |
| Modelo               | `lumi.controller.a4acn1`                | `lumi.controller.acn002` / `AIP10A`                |
| Procesador           | Allwinner R311                          | MediaTek MT8788                                    |
| Android              | 8.1                                     | 9                                                  |
| ABI                  | Solo `armeabi-v7a`                      | `arm64-v8a` + `armeabi-v7a`                        |
| Sensor de proximidad | `Si1151` con `TYPE_PROXIMITY` invertido | `STK3x1x`/`EPL2219` con `TYPE_PROXIMITY` invertido |
| Radio                | UART `EFR32MG21` en `/dev/ttyS2`        | Sin radio Zigbee                                   |
| Relés                | Ninguno                                 | Ninguno                                            |

### JBL Link View

- `community-jbl-link-view.yaml`: unidades `opal` preparadas por el propietario con Android Things 8.1 (`OIMK.211005.001`).
- Requiere que `ro.oem.product.brand` sea `jbl`, sin distinguir entre mayúsculas y minúsculas, por lo que nunca coincide con un Lenovo Smart Display 8/10.
- Apaga la pantalla con `brightness-zero`.
- Mantén habilitado `com.google.android.things.sparrow.oem`. Consulta las [notas sobre las pruebas del perfil](/es/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: unidades `CD-24502F` (`Helios`) preparadas por el propietario con Android 10 Go de fábrica.
- Está pensado para usar un lanzador o el modo quiosco sin root con `armeabi-v7a` de 32 bits. Consulta las [notas sobre las pruebas del perfil](/es/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 y 10

- `community-lenovo-smart-display-8-10.yaml`: unidades 8 (`amber`) y 10 (`blueberry`) preparadas por el propietario con Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: solo para unidades 7 (`ivy`) preparadas por el propietario con `OIMC`. No coincide con el sistema `ivy-aosp81` de la comunidad.
- Contrasta el número de modelo y el firmware de tu panel con las [notas sobre las pruebas del perfil](/es/reference/profiles/community/lenovo-smart-display/).
- Ambos perfiles solo admiten `armeabi-v7a` de 32 bits y apagan la pantalla con `brightness-zero`.
- Mantén habilitado `com.google.android.things.sparrow.oem`.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) es para unidades con LineageOS 15.1 (Android 8.1) instalado por el propietario. Coincide con `lenovo starview` / `starfire`.

- Apaga la pantalla con `KEYCODE_SLEEP`.
- Tocar la pantalla no reactiva el panel, pero pulsar un botón de volumen sí.
- El colaborador confirmó que desde Home Assistant se puede atenuar el brillo, apagar la pantalla y reactivar el panel. Consulta los [pasos de configuración](/es/reference/profiles/community/lenovo-thinksmart-view/).

El borrador enlazado (`0.4.1`) necesita la versión 1.1 de la app del panel y requiere `ro.lineage.device=starfire`. En 1.0, usa el [borrador `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) es para la versión del [Portworld YC-SM10P](/es/hardware/panels/portworld/yc-sm10p/) con RK3566 y Android 11. Requiere acceso root para las aplicaciones. Usa el mismo archivo en 1.0 y 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) es para KonstaKANG LineageOS (Android 16) con una pantalla táctil comprada por separado. Solo podrás reactivar la pantalla con un toque tras añadir un archivo de configuración de entrada de Android para esa pantalla. Usa el mismo archivo en 1.0 y 1.1.

### Sunworld YC-SM55P

Prueba primero el perfil incluido `sunworld-p76s01`. Desde la versión 1.0.10 de la app del panel, coincide con el prefijo `P76S01-` del identificador visible de compilación tanto del YC-SM55P como del YC-SM08P. En 1.1 también lee el sensor de movimiento si el panel lo incorpora.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) se basa en el YC-SM55P de 5,5 pulgadas de un colaborador, con un RK3576S.

- Usa la placa Portworld P76S01, también presente en el YC-SM08P de 8 pulgadas y en sus variantes de marca Wiren Board, ALLNET y herry-24.
- Los sensores opcionales y la cámara permanecen deshabilitados hasta que se prueben en un panel real. Consulta las [notas sobre las pruebas del perfil](/es/reference/profiles/community/sunworld-yc-sm55p/).
- El borrador enlazado requiere la versión 1.1 de la app del panel. En 1.0, usa la [revisión `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
