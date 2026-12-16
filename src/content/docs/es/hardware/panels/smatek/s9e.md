---
title: Smatek S9E
description: Datos del Smatek S9E, panel empotrado Rockchip RK3566 de 10,1 pulgadas con dos relés de red eléctrica, cuatro botones con retroiluminación LED, proximidad por radar, Zigbee, Ethernet y RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 pulgadas, 1920 × 1200
support: Probado por la comunidad
root: Relés, LED de botones, proximidad (su de la app comunicado como operativo)
webview: Chromium 83 en 2024-07; 131 en 2025-12
released: 'no antes de 2021 (estimado, SoC RK3566)'
sold_as_note: 'Versión Zigbee (Tuya) con dos relés de red eléctrica, CA 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Versión Android sin gateway Zigbee: RS485, cuatro botones, CA 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Como S9E-NZ, alimentado por Ethernet (PoE) o CC 9-24 V en vez de red eléctrica'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
webview_ships_with: 'Chromium 83 en el firmware de 2024-07; 131 en el de 2025-12'
webview_can_reach: 'No se ha determinado; root y userdebug por sí solos no verifican un sustituto'
---

No se encontraron notas de versión del fabricante para las dos versiones documentadas aquí. Su comparación se basa en esas imágenes.

:::note
Las especificaciones proceden del anuncio de Smatek. Las vías de control proceden de [seaky/nspanel_pro_tools_apk, incidencia 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), del hilo de la comunidad Home Assistant y de informes de propietarios. Un propietario conmutó los relés y los LED de los botones desde Home Assistant con firmware 1.1.0 ([incidencia 93](https://github.com/panel-assistant/android/issues/93)). El perfil S9E incluido es experimental. Las imágenes de firmware y los informes de propietarios confirman vías concretas en el firmware indicado abajo; no establecen soporte completo para todas las unidades S9E.
:::

Panel empotrado RK3566 de 10,1 pulgadas y **1920×1200**, misma familia SoC que TPA10, con **dos relés de red eléctrica**, cuatro botones con LED, proximidad por radar y **Zigbee, Ethernet y RS485**.

## Acceso inicial de depuración

Las dos compilaciones de fábrica examinadas (`S9_Android_1.0.2` / `20240712` y `S9_Android_1.1.0` / `20251202`) traen Android 11 estándar (`Launcher3QuickStep` y Ajustes de serie, sin bloqueo en un modo quiosco del fabricante) y activan **ADB por red en el puerto TCP 5555 automáticamente en cada arranque**. Conecta el panel por Wi-Fi o Ethernet, consulta su dirección IP en los Ajustes de Android e introduce `<ip>:5555` en Panel Assistant.

Si prefieres usar USB, también funciona el procedimiento estándar de Android 11. Ve a **Ajustes → Información de la tablet → Número de compilación**, toca siete veces el número de compilación y ve a **Sistema → Opciones para desarrolladores → Depuración por USB**. Usa un cable USB de datos y el [instalador por USB](/es/install/install-over-usb/). El acceso root y la activación inicial de la depuración son cuestiones distintas. Si el panel se bloquea, consulta [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

## También se vende como

Smatek S9E, Smatek S9, S9E-NZ (sin gateway Zigbee), S9PE, S9PE-NZ (PoE), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 y S9_Android_1.1.0.

:::tip
Los **relés conmutan cargas de red eléctrica** (sysfs root, funcionamiento comunicado por un propietario con firmware 1.1.0). El [perfil S9E](#buttons-f1-to-f4-keyevents-app-direct) incluido captura los cuatro botones **F1 a F4** mediante el auxiliar root. Comprueba WebView primero: el firmware de 2024-07 incluye **Chromium 83**.
:::

|                      |                                                                                                                                                                                                                                                                 |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                  | Rockchip **RK3566** (cuatro Cortex-A55), misma familia que TPA10                                                                                                                                                                                                |
| RAM y almacenamiento | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                    |
| Pantalla             | **10,1 pulgadas**, **1920×1200**, multitáctil                                                                                                                                                                                                                   |
| Android              | 11                                                                                                                                                                                                                                                              |
| Conectividad         | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485** (también hay **S9PE** PoE)                                                                                                                                                                           |
| Sensores             | Proximidad por **radar**, **luz** ambiental, **temperatura y humedad**                                                                                                                                                                                          |
| Entradas             | **4 botones físicos** con LED individuales                                                                                                                                                                                                                      |
| Relés                | **2 relés de red eléctrica** integrados                                                                                                                                                                                                                         |
| Root                 | La app del fabricante contiene una vía de comandos root (`execRootCmd`). Un propietario comunica que `su` funcionó desde la zona aislada de la app con firmware 1.1.0. El acceso root desde la app y la vía del auxiliar no se han verificado en otro firmware. |
| Lanzamiento          | Sin fecha segura; RK3566 llegó al mercado hacia 2021, mejor límite inferior encontrado ([datos RK3566, CNX Software, diciembre de 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/))                |

:::danger
Los controles siguientes escriben en **sysfs como root** y los relés conmutan **cargas de red eléctrica**. Un propietario informa de que los relés y los LED de los botones funcionan en 1.1.0. La inspección de las imágenes de fábrica confirma que 1.0.2 y 1.1.0 comparten el mismo controlador `st_relay`/`st-relay-timer` de Linux 4.19.232 en `boot.img` y que U-Boot restaura al encender el estado `ralaysave` de `vendor_storage` en `uboot.img`. El funcionamiento de 1.0.2 en hardware real sigue sin verificarse, así que compruébalo en tu S9E antes de depender de él.
:::

:::tip
El firmware antiguo incluye **Chromium 83**. El firmware de 2025-12 incluye Chromium 131. No se ha verificado ningún reemplazo de WebView en este modelo. Root y una compilación userdebug por sí solos no prueban la compatibilidad de un reemplazo. Consulta [Actualizar WebView del sistema](/es/hardware/guides/update-the-webview/).
:::

:::tip
El S9E tiene cuatro botones de función frontales y ninguna combinación documentada de encendido y volumen para la recuperación. ADB por red en el puerto TCP 5555 se activa al arrancar tanto en 1.0.2 como en 1.1.0. **U-Boot en 1.1.0 elimina el mecanismo de recuperación `smatekrepair`/`user_reboot_count` de 5 arranques interrumpidos** (presente en U-Boot de 1.0.2). Además, 1.1.0 añade `storage_detection.sh`, que activa un borrado de `/data` en recuperación si quedan menos de 100 MB libres en `/data` y el arranque no termina en 180 s. Consulta [Copia y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes) antes de trabajar con particiones.
:::

## Versiones de firmware

Se analizaron dos imágenes originales: OTA `.zip` por bloques en formato de particiones dinámicas AOSP. Descomprime `.new.dat.br` con `brotli -d`, extrae super con `lpunpack` y busca en `build.prop` e init `.rc` con `strings`. Ambas declaran `Build.MODEL` **`S9`**, `Build.DEVICE` **`rk3566_r`** y Android 11; el código de versión está en **`ro.product.version`**:

| Imagen                             | `ro.product.version` | Compilación                  | Clase de relé         |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**La clase sysfs del relé cambió entre las dos imágenes de firmware documentadas.** La imagen 1.0.2 usa `/sys/class/st_relay` y la 1.1.0 usa `/sys/class/strelay`. Esta última también aparece en [un informe de un propietario](https://github.com/panel-assistant/android/issues/3). La app prueba ambos nombres y utiliza el que exponga el panel. Consulta [Relés](#relés-clase-strelay-o-st_relay-root).
:::

El informante compartió ambas desde Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) y `S9_1920x1200_20251202_Android_US` (**1.1.0**). Los enlaces originales `docs.smatek.store:10001` ya no responden; pide copia al soporte Smatek o al informante.

Ambas imágenes tienen una versión de producto con prefijo S9. El perfil incluido usa ese prefijo como una de sus reglas de coincidencia. Que un perfil coincida no verifica las vías de hardware en otro firmware.

## Relés: clase `strelay` o `st_relay` (root)

La app expone `switch.<panel>_relay1` y `switch.<panel>_relay2` solo si existe la clase sysfs del relé.

:::note
**El nombre de la clase depende del firmware** ([Versiones de firmware](#versiones-de-firmware)): `st_relay` en la imagen 1.0.2 documentada y `strelay` en la imagen 1.1.0 documentada. La inspección de las imágenes de fábrica confirma que ambas versiones comparten el mismo controlador `st_relay`/`st-relay-timer` de Linux 4.19.232 en `boot.img` y que U-Boot restaura al encender el estado `ralaysave` de `vendor_storage` en `uboot.img`. La app prueba **ambos** nombres. El funcionamiento de 1.0.2 en hardware real sigue sin verificarse.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<a id="botones-keyevents-f1-a-f4-directos-a-la-app"></a>

## Botones: `F1` a `F4` mediante el auxiliar root

Con el perfil S9E experimental incluido en la app del panel 1.0.8 y en la app de desarrollo 1.1, el auxiliar root lee las cuatro teclas mediante evdev. Home Assistant recibe `KEYCODE_F1` a `KEYCODE_F4` en `event.<panel>_button`, con un evento `_RELEASED` correspondiente al soltar cada tecla. El perfil captura las teclas en exclusiva para evitar comunicar cada pulsación dos veces mediante la accesibilidad de Android.

## LED: retroiluminación GPIO por botón

Cada botón tiene LED en `/sys/class/gpio/gpio<16+keycode>/value`: GPIO **147 a 150** para F1 a F4. Son monocromos, encendidos o apagados. La app expone `light.<panel>_button_led1` a `light.<panel>_button_led4` mediante `su`, contados desde `hardware.button_led_gpio_base` del perfil. **No** están en `/sys/class/leds`, que solo tiene `mmc2::` de la tarjeta SD: son GPIO directos.

:::note
**Análisis del firmware:** init solo exporta **`gpio113`**. **gpio147 a gpio150 no se exportan al arrancar**: sus nodos `/sys/class/gpio/gpioNNN/value` no existen hasta exportarlos. La app exporta cada pin bajo demanda y lo configura como salida antes de escribir; por eso funcionan.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
También hay **LED RGB de estado** (`led_r`, `led_g`, `led_b`), **motor de vibración** y **LED de actividad Ethernet**. La app no expone ninguno.
:::

## Sensores: la proximidad viene de GPIO 18, no de `SensorManager`

:::caution
Hay un sensor de proximidad registrado en `SensorManager` con `Proximity=yes · Binary · 0/1 cm`. En el S9E del informante no entregó eventos, mientras que el sensor de luz funcionó (unos 46 lx). El informante confirmó la proximidad mediante `gpio18`. [Informe posterior](https://github.com/panel-assistant/android/issues/5).
:::

El perfil S9E de la app lee la proximidad de GPIO 18 mediante el auxiliar root.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

El perfil S9E declara `sensors.proximity_gpio: 18`. El auxiliar root mantiene abierto el descriptor de valor y transmite los cambios de inmediato cuando el kernel admite flancos GPIO. Si no, vuelve a comprobar el mismo descriptor dos veces por segundo. La pérdida del descriptor se comunica explícitamente, por lo que Home Assistant muestra el sensor como no disponible hasta que el flujo recuperado del auxiliar aporta su valor actual. La señal usa la misma configuración guiada y calibración guardada que los sensores Android. La presencia calibrada y la salida de gestos quedan disponibles tras completar la configuración correctamente. Un informante confirmó que GPIO 18 lee **0 lejos, 1 cerca**, y la configuración guiada mide los extremos. La luz ambiental usa `SensorManager`. En el perfil incluido, la temperatura y la humedad de la habitación utilizan la vía directa del sensor I²C del auxiliar root.

## Resumen del acceso

- **Relés:** `switch.<panel>_relay1` y `switch.<panel>_relay2` mediante sysfs root; prueba `strelay` y `st_relay`.
- **Botones:** `event.<panel>_button` con `KEYCODE_F1` a `KEYCODE_F4` y eventos `_RELEASED` correspondientes mediante el auxiliar root.
- **LED de botones:** `light.<panel>_button_led1` a `light.<panel>_button_led4` por `su` (GPIO 147 a 150, exportados bajo demanda).
- **Proximidad:** `binary_sensor.<panel>_proximity` calibrado y `sensor.<panel>_proximity_level` normalizado desde el flujo de eventos `gpio18` que mantiene abierto el auxiliar root.
- **Luz:** `sensor.<panel>_illuminance` mediante `SensorManager`, cuyo funcionamiento se ha comunicado.
- **Temperatura y humedad de la habitación:** leídas por el auxiliar root mediante la vía I²C directa definida en el perfil.
- **Apagado de pantalla:** el perfil incluido selecciona `su-blpower` para apagar la retroiluminación y dejar Android interactivo. La app prueba primero el auxiliar root y puede usar `su` desde la app si el auxiliar no responde.

## Fuentes

- [Informe Smatek S9E en GitHub](https://github.com/panel-assistant/android/issues/3): `/diag`, cadenas de detección, proximidad `SensorManager`, cambio `st_relay` a `strelay` y dos imágenes.
- Firmware original Smatek compartido por el informante: 1.0.2 (20240712) y 1.1.0 (20251202), imágenes analizadas. Los enlaces `docs.smatek.store:10001` ya no responden.
- [seaky/nspanel_pro_tools_apk, incidencia 98, «Add Smatek S9E Support»](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): relé (`st_relay`), botones (131 a 134), LED (GPIO 147 a 150) y proximidad (GPIO 18).
- [Comunidad Home Assistant: «Smatek S9E Touch Panel»](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView, scripts GPIO 18 e integración.
- [Producto Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/) y [variante PoE S9PE-NZ](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/): SoC, RAM, almacenamiento, pantalla, sensores y conectividad.
- [Ficha Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): escaneo solo de imágenes, sin texto extraíble, pero ficha original.
