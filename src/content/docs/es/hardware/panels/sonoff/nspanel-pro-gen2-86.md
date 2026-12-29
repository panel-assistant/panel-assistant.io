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
webview_ships_with: '131.0.6778.200 en el firmware 4.10.0 (según un propietario)'
webview_can_reach: '155.0.8059.39 con adb install (según un propietario)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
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
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Acceso inicial para depuración

1. Activa el **modo desarrollador de eWeLink** en la app eWeLink del teléfono, no en el panel. Sigue los [pasos para el firmware 1.3.2 y posteriores](/es/hardware/panels/sonoff/#gaining-adb-and-root-access), ya que no está documentada la ubicación del puerto USB del Gen2.
2. Así se habilitan **ADB por red en el puerto TCP 5555** y la depuración por USB. Ambos vuelven a activarse tras cada reinicio.
3. [Instala la app por red](/es/install/installing-ha-paneld/#over-the-network).

Este procedimiento de depuración se confirmó mediante el análisis del firmware internacional de `4.8.0` a `4.9.6`, sin probarlo en un panel. Las únicas comprobaciones de este procedimiento en paneles reales proceden de informes de propietarios sobre las versiones `4.6.0` y `4.7.0`. Si el panel se bloquea, consulta [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Qué funciona

- **Instalación:** un propietario indicó que, antes de la versión 1.0.5 de la app del panel, la instalación se completó sin problemas y la app funcionaba. Un propietario también tiene la versión 1.0.6 instalada en dos paneles.
- **Relés:** la versión 1.0.5 o posterior de la app del panel de Panel Assistant reconoce el Gen2 y controla ambos relés. Aparecen como `switch.<panel>_relay_1` y `_relay_2`.
- **Zigbee:** la app del panel no permite controlar Zigbee en el Gen2. Se pierde el [interruptor del router Zigbee](/es/hardware/panels/sonoff/#zigbee-gateway) del 86P, que permite ampliar una red Zigbee.
- **Proximidad (activación al acercarte):** usa la versión 1.0.7 o posterior de la app del panel y ejecuta la [configuración guiada](/es/manage/adaptive-proximity/#guided-setup). Esa versión añade los sensores de luz y proximidad al perfil Gen2 y puede reutilizar una calibración compatible guardada.
- **Proximidad en la versión 1.0.6:** un propietario no pudo completar la configuración en dos paneles tras pasar del perfil de primera generación al perfil Gen2. Ningún informe de propietario recogido aquí abarca la versión 1.0.7.

Si tu Gen2 se comporta de otra forma, envía un [informe de error o de soporte](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Especificaciones

Se vende para la caja de pared europea de 86 mm como NSPanel Pro Gen2 en negro (NSPanel86PB-Relay) y blanco (NSPanel86PW-Relay). El modelo anterior, el 86P, usa Android 8.1.

|                |                                                                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3326-S**, 4× Cortex-A35 hasta 1,5 GHz, Mali-G31 (según el fabricante)                                                                      |
| Pantalla       | **Cuadrada de 480×480**, 3,95 pulgadas (según el fabricante)                                                                                            |
| RAM            | 2 GB (según el fabricante)                                                                                                                              |
| Almacenamiento | 32 GB eMMC (según el fabricante)                                                                                                                        |
| Android        | **11** (API 30), compilación `userdebug` con `su`, SELinux en modo permisivo (según un propietario)                                                     |
| Relés          | **Dos**, 5 A por canal y 10 A de carga resistiva total (según el fabricante)                                                                            |
| Radios         | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, frente al MG21 del [86P](/es/hardware/panels/sonoff/nspanel-pro-86p/)), Wi-Fi de doble banda y Bluetooth LE |
| Audio          | **Micrófono** y **altavoz** (según el fabricante). El micrófono superó la prueba de voz en las dos unidades de un propietario                           |
| Sensores       | Luz y proximidad (según el fabricante)                                                                                                                  |
| Fuente         | [Página del producto de Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)               |

<a id="reported-by-an-owner"></a>

## Datos aportados por un propietario

En [android #227](https://github.com/panel-assistant/android/issues/227), fxsml aportó estos datos de dos unidades.

|                                                                | Gen2 86 (ambas unidades)                                                                                          |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Firmware                                                       | `ns_relay_4.6.0` en una y `ns_relay_4.7.0` en la otra                                                             |
| Producto                                                       | `PX30_Android11`                                                                                                  |
| Luz y proximidad                                               | `2-0048`: `ls_stk3acx` y `ps_stk3acx` (Sensortek)                                                                 |
| Táctil                                                         | `1-002e`: `chsc_cap_touch`                                                                                        |
| Señal de proximidad                                            | Valor binario 0 o 1 a través del sensor de Android. Valor bruto variable en `/sys/class/st_psensor/psensor_value` |
| [WebView del sistema](/es/hardware/guides/update-the-webview/) | Versión 131.0.6778.200 instalada                                                                                  |

El valor de proximidad en reposo difiere entre las unidades, así que solo importa la variación respecto al valor en reposo.

Otro propietario, pete1, [indica en el foro de eWeLink](https://forum.ewelink.cc/t/209666) que el firmware `4.10.0` incluye WebView 131.0.6778.200. Lo sustituyó por la versión 155.0.8059.39 mediante `adb install` y la aplicación Home Assistant dejó de cerrarse inesperadamente.
