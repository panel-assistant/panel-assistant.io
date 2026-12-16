---
title: Sonoff NSPanel Pro Gen2 86
description: Datos de hardware del Sonoff NSPanel Pro Gen2 86, el NSPanel Pro con dos relés que comparte plataforma Rockchip y línea de firmware con el 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 pulgadas, 480 × 480
support: Solo informe de un propietario
root: Sí, compilación userdebug con su (según un propietario)
webview_ships_with: '131.0.6778.200 en dos unidades de un propietario; no se ha establecido si viene de fábrica'
webview_can_reach: 'Sin determinar para este modelo'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dos relés)
    firmware:
      build: ns_relay_4.6.0 y ns_relay_4.7.0 (dos unidades), producto PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: El informe abarca el hardware y la proximidad. No describe el panel de control.
      - behavior: proximity
        outcome: fails
        notes: Funcionaba como sensor binario de Android con el perfil NSPanel Pro de primera generación. Cuando la versión 1.0.6 pasó ambas unidades al perfil Gen2, la calibración guardada dejó de aplicarse y no se pudo completar la configuración guiada. El valor bruto de /sys/class/st_psensor/psensor_value cambia con la distancia.
    limitations:
      - La app del panel de Sonoff quitaba el servicio de accesibilidad de Panel Assistant al iniciarse, así que el propietario mantiene deshabilitada la app de Sonoff.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Se vende como un producto nuevo y usa la misma plataforma.** El Gen2 86 es el modelo con dos relés de la [línea NSPanel Pro](/es/hardware/panels/sonoff/). Usa la misma línea de versiones de firmware que el [86P](/es/hardware/panels/sonoff/nspanel-pro-86p/), pero con Android 11 en lugar de 8.1. Desde la versión 1.0.5 de la app del panel, tiene su propio perfil NSPanel Pro Gen2, que reconoce el producto `PX30_Android11` de Gen2 y controla sus dos relés. El propietario fxsml tiene Panel Assistant 1.0.6 instalado en dos unidades Gen2 y nos facilitó los datos que siguen. Gracias, fxsml. Si tu Gen2 se comporta de otra forma, puedes ayudarnos con un [informe de error o de soporte](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff comercializa el NSPanel Pro Gen2 86 como un nuevo panel para la caja de pared europea de 86 mm, en negro (NSPanel86PB-Relay) y blanco (NSPanel86PW-Relay). Respecto al 86P, conserva la plataforma y cambia el hardware que la acompaña: dos relés, una radio Zigbee más reciente y la variante RK3326-S del chip Rockchip. Consulta primero la [página de la familia](/es/hardware/panels/sonoff/), que documenta desde el acceso root y las actualizaciones de WebView hasta la pasarela Zigbee. Conviene informar de cualquier diferencia que detectes en un Gen2.

<a id="also-sold-as"></a>

## Acceso inicial de depuración

El firmware internacional examinado (de `4.8.0` a `4.9.6`) usa el mismo procedimiento de eWeLink para activar el modo desarrollador que los [86P y 120P originales con firmware 4.x](/es/hardware/panels/sonoff/#gaining-adb-and-root-access). Al activar el modo desarrollador, se habilitan **ADB por red en el puerto TCP 5555** y la depuración por USB. El ajuste se guarda en `vendor_storage` de Rockchip y vuelve a aplicarse en cada reinicio.

La verificación en hardware real sigue limitada a los informes de propietarios sobre las versiones `4.6.0` y `4.7.0`. El comportamiento de las versiones de `4.8.0` a `4.9.6` se ha comprobado mediante el análisis del firmware, sin pruebas en un dispositivo. Si el panel se bloquea, consulta [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

## También se vende como

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type.

| Característica | Datos                                                                                                                                                |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3326-S**, 4× Cortex-A35 hasta 1,5 GHz, Mali-G31 (según el fabricante)                                                                   |
| Pantalla       | **Cuadrada de 480×480**, 3,95 pulgadas (según el fabricante)                                                                                         |
| RAM            | 2 GB (según el fabricante)                                                                                                                           |
| Almacenamiento | 32 GB eMMC (según el fabricante)                                                                                                                     |
| Android        | **11** (API 30), compilación `userdebug` con `su`, SELinux en modo permisivo (según un propietario)                                                  |
| Relés          | **Dos**, 5 A por canal y 10 A de carga resistiva total (según el fabricante). El perfil Gen2 los controla desde la versión 1.0.5 de la app del panel |
| Radios         | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, frente al MG21 del 86P), Wi-Fi de doble banda y Bluetooth LE                                             |
| Sensores       | Luz y proximidad, altavoz y micrófono (según el fabricante)                                                                                          |
| Fuente         | [Página del producto de Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)            |

<a id="reported-by-an-owner"></a>

## Datos aportados por un propietario

En [android #227](https://github.com/panel-assistant/android/issues/227), fxsml aportó estos datos de dos unidades Gen2 86 con relés, una con firmware `ns_relay_4.6.0` y otra con `ns_relay_4.7.0`. Los datos coinciden en ambas unidades y difieren del [NSPanel Pro original](/es/hardware/panels/sonoff/) en varios puntos.

| Característica      | Gen2 86 (ambas unidades)                                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Firmware            | `ns_relay_4.6.0` y `ns_relay_4.7.0`                                                                               |
| Android             | 11 (API 30), `userdebug`, `su` disponible, SELinux en modo permisivo                                              |
| Producto            | `PX30_Android11`                                                                                                  |
| Luz y proximidad    | `2-0048`: `ls_stk3acx` y `ps_stk3acx` (Sensortek). Los paneles originales usan `2-0046` `stk3a5x`                 |
| Táctil              | `1-002e`: `chsc_cap_touch`                                                                                        |
| Señal de proximidad | Valor binario 0 o 1 a través del sensor de Android. Valor bruto variable en `/sys/class/st_psensor/psensor_value` |
| WebView del sistema | Versión 131.0.6778.200 instalada. No se ha establecido si viene de fábrica o se instaló como actualización        |

El valor de referencia de proximidad difiere entre las dos unidades, igual que en los paneles originales, así que solo importa la variación respecto al valor en reposo. En la unidad con 4.7.0, el valor bruto fue de unos 5.780 sin nadie delante, de unos 7.950 con alguien de pie a la distancia habitual de uso y de entre 28.000 y 36.000 con una mano a unos 10 cm.

Con la versión 1.0.6 no se pudo completar la configuración guiada de proximidad en ninguna de las dos unidades tras pasar del perfil NSPanel Pro de primera generación al perfil Gen2. La versión 1.0.7 de la app del panel incluye la revisión 1.0.2 del perfil Gen2, que declara el micrófono y los sensores de luz y proximidad. La app también puede reutilizar una calibración de proximidad compatible que se haya guardado para el mismo sensor con el perfil anterior. El informe sobre las dos unidades es anterior a estos cambios.

<a id="what-carries-over-from-the-86p"></a>

## Qué se mantiene del 86P

Sonoff distribuye el firmware del Gen2 y de los paneles originales en una sola línea de versiones. La versión 4.7.0 abarca ambos. <span lang="en">Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so installation, the dashboard, screen control and the shared NSPanel Pro behaviour work as on the 86P, and an owner has confirmed this on a Gen2.</span> Desde la versión 1.0.5, el Gen2 tiene su propio perfil, que añade los relés. La versión de Android, el chip de los sensores y el controlador táctil difieren de los del 86P, como se indica arriba.
