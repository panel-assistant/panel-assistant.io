---
title: Smatek S9E
description: Conecta un Smatek S9E, un panel empotrado de 10,1 pulgadas con Rockchip RK3566, dos relés de red eléctrica, cuatro botones iluminados, Zigbee, Ethernet y RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 pulgadas, 1920 × 1200
support: Probado por la comunidad
root: Relés, LED de los botones, proximidad (según un propietario, su funciona desde la app)
webview_ships_with: 'Chromium 83 en el firmware de 2024-07; 131 en el de 2025-12'
webview_can_reach: 'No se ha determinado. Root y userdebug por sí solos no confirman que funcione un reemplazo'
released: 'no antes de 2021 (est., SoC RK3566)'
sold_as_note: 'Versión Zigbee (Tuya) con dos relés de red eléctrica, CA 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Versión Android sin pasarela Zigbee: RS485, cuatro botones, CA 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Como el S9E-NZ, con alimentación por Ethernet (PoE) o CC 9-24 V en vez de la red eléctrica'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Acceso inicial de depuración

1. Conecta el panel por Wi-Fi o Ethernet.
2. Consulta su dirección IP en los Ajustes de Android.
3. En [Panel Assistant](/es/install/installing-ha-paneld/#over-the-network), elige **Añadir un panel a tu red** e introduce esa dirección sin indicar el puerto.

Las versiones de firmware 1.0.2 y 1.1.0 activan ADB por red en el puerto TCP 5555 automáticamente en cada arranque. Panel Assistant prueba ese puerto por su cuenta.

Si falla la conexión por red, prueba por USB. No se ha confirmado que funcione en un S9E real y no se ha documentado la ubicación del puerto USB.

1. Abre **Ajustes → Información de la tablet** y toca **Número de compilación** siete veces.
2. Activa **Sistema → Opciones para desarrolladores → Depuración por USB**.
3. Desconecta el panel de la red eléctrica antes de conectar un ordenador. No se ha documentado si el panel puede alimentarse solo por USB.
4. Conecta un cable de datos y sigue las instrucciones del [instalador por USB](/es/install/install-over-usb/).

Si el panel deja de responder, consulta [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Qué funciona en Home Assistant

Un propietario ha conmutado los relés y los LED de los botones desde Home Assistant con el firmware 1.1.0. Un propietario también indica que funcionan el sensor de luz y la señal de proximidad sin procesar.

El perfil S9E de la app es experimental y no se ha confirmado la compatibilidad con todas las unidades S9E ni con todas las versiones de firmware.

Los relés conmutan **cargas de red eléctrica**. Pruébalos en tu S9E antes de depender de ellos. No se ha verificado su funcionamiento en un panel real con la versión 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Control                                | En Home Assistant                                                                          |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| Relés                                  | `switch.<panel>_relay_1` y `_relay_2`                                                      |
| Botones F1 a F4                        | `event.<panel>_button`: de `KEYCODE_F1` a `KEYCODE_F4`, cada uno con un evento `_RELEASED` |
| LED de los botones                     | De `light.<panel>_button_led_1` a `_button_led_4`, encendidos o apagados                   |
| Proximidad                             | `binary_sensor.<panel>_proximity` y `sensor.<panel>_proximity_level`                       |
| Luz                                    | `sensor.<panel>_illuminance`                                                               |
| Temperatura y humedad de la habitación | `sensor.<panel>_room_temperature` y `_room_humidity`, leídas por el auxiliar root          |
| Apagado de pantalla                    | Se apaga la retroiluminación y Android sigue encendido                                     |

- Todo lo anterior, salvo el sensor de luz, usa acceso root.
- Los botones requieren la versión 1.0.0 o posterior de la app del panel.
- Para usar la proximidad, primero debes completar la [configuración guiada](/es/manage/adaptive-proximity/#guided-setup).
- La app no expone el LED RGB de estado, el motor de vibración ni los LED de actividad Ethernet.

## Hardware

|                      |                                                                                                                            |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| SoC                  | Rockchip **RK3566** (cuatro núcleos Cortex-A55)                                                                            |
| RAM y almacenamiento | **2 GB** de RAM, **16 GB** de eMMC                                                                                         |
| Pantalla             | **10,1 pulgadas**, **1920×1200**, multitáctil                                                                              |
| Android              | 11                                                                                                                         |
| Conectividad         | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485**                                                                 |
| Sensores             | Proximidad por **radar**, **luz** ambiental, **temperatura y humedad**                                                     |
| Audio                | **Cuatro micrófonos** y dos **altavoces** de 2 W. No consta ninguna prueba de voz                                          |
| Root                 | Según un propietario, `su` funciona desde la app con el firmware 1.1.0. No se ha verificado en otras versiones de firmware |

Las especificaciones proceden de la ficha del producto de Smatek.

<a id="dashboard-looks-broken"></a>

## El panel de control se ve mal

Comprueba WebView, que se encarga de mostrar el panel de control. El firmware 1.0.2 incluye Chromium 83 y el 1.1.0 incluye Chromium 131. No se ha verificado ningún reemplazo en este modelo. Consulta [Actualizar WebView del sistema](/es/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## También se vende como

Smatek S9, S9E-NZ (sin pasarela Zigbee), S9PE y S9PE-NZ (PoE). Android muestra `Build.MODEL` como `S9` y `Build.DEVICE` como `rk3566_r`.

<a id="firmware-versions"></a>

## Versiones de firmware

No se encontraron notas de versión del fabricante para estas dos versiones de firmware. Para consultar la tuya, ejecuta `adb shell getprop ro.product.version`.

| Imagen                             | `ro.product.version` | Compilación                  | Clase de relé         |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Ambas imágenes incluyen el mismo controlador de relés y una función que restaura el estado de los relés al encender el panel. Ninguno de los dos se ha probado en un panel real con la versión 1.0.2. La app busca ambos nombres de clase de relé.

Los enlaces de descarga originales de Smatek ya no funcionan. Pide una copia al soporte técnico de Smatek o [al propietario que compartió las imágenes](https://github.com/panel-assistant/android/issues/3).

:::caution
El firmware 1.1.0 puede borrar el contenido del panel. Borra `/data` si quedan menos de 100 MB libres en esa partición y el arranque no termina en 180 segundos.
:::

El firmware 1.0.2 activa la recuperación tras cinco arranques interrumpidos. La versión 1.1.0 elimina ese mecanismo. En ninguna de las dos versiones se ha documentado una combinación de botones de encendido y volumen para la recuperación. Lee [Copia y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes) antes de trabajar con particiones.

<a id="sources"></a>

## Fuentes

- [Informe sobre el Smatek S9E en GitHub](https://github.com/panel-assistant/android/issues/3): las dos imágenes de firmware.
- [Funcionamiento de los relés y los LED de los botones con el firmware 1.1.0](https://github.com/panel-assistant/android/issues/93) y [proximidad mediante GPIO 18](https://github.com/panel-assistant/android/issues/5): informes de propietarios.
- [seaky/nspanel_pro_tools_apk, incidencia 98, «Añadir compatibilidad con Smatek S9E»](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): vías de control.
- [Comunidad de Home Assistant: «Panel táctil Smatek S9E»](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Página del producto Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Variante Smatek S9E-NZ con alimentación de red eléctrica](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Variante PoE Smatek S9PE-NZ](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Ficha técnica del Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
