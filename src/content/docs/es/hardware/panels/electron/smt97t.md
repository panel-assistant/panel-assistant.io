---
title: SMT97T
description: Datos de hardware del Electron SMT97T, un panel de pared de 9,7 pulgadas con Rockchip rk3566, dos relés y un LED RGB controlado directamente desde la aplicación. Se identifica por la cadena de compilación ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 pulgadas
support: Solo informe de un propietario
root: No establecido
webview_ships_with: 'No establecido'
webview_can_reach: 'No establecido'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 53c8966159b3e9eee8eec90c6d78d71c64701e29
---

:::note
Esta página y el perfil `zx-smt97` de la aplicación del panel se basan en [el informe de hardware de un propietario](https://github.com/panel-assistant/ha-integration/issues/37). El perfil se incluye a partir de la versión 1.0.5 de la aplicación del panel. La compatibilidad con los relés se basa en la descripción del propietario de la interfaz de relés del fabricante y aún no se ha confirmado en una unidad que ejecute Panel Assistant.
:::

El SMT97T es un panel de pared de 9,7 pulgadas de **Electron** (ELC) con Android 13. Al igual que el [SMT156](/es/hardware/panels/electron/smt156/), notifica exactamente el mismo valor, `rk3566_t`, tanto para el modelo como para el dispositivo. La aplicación del panel distingue los dos por la cadena de compilación del firmware, `ro.build.display.id`, que en el SMT97T empieza por `ZX-SMT97`.

## Acceso inicial de depuración

**ADB por red en el puerto TCP 5555 sin ordenador: no establecido.** El informe del propietario no indica cómo se activa la depuración por primera vez en un panel nuevo.

**Tampoco se ha establecido el procedimiento inicial de depuración USB.** Pide al proveedor las instrucciones de depuración para tu firmware exacto y que confirme si el panel tiene un puerto USB de datos. Si admite la depuración USB, usa el [instalador USB](/es/install/install-over-usb/).

Las comprobaciones root requieren una conexión ADB ya operativa. El acceso root y el acceso inicial de depuración son cuestiones distintas.

## Qué informó el propietario

|                     |                                                                                                                                                                            |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Huella del perfil   | Modelo y dispositivo `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                                                       |
| SoC                 | Rockchip rk3566                                                                                                                                                            |
| Android             | 13 (API 33), compilación `userdebug`, SELinux en modo permisivo                                                                                                            |
| Panel de control    | Funciona en orientación vertical, incluida una tarjeta con vídeo de la cámara en directo                                                                                   |
| Brillo y reposo     | Se pueden controlar desde Home Assistant. Las pulsaciones del botón físico de encendido aún no se comunican a Home Assistant                                               |
| LED RGB             | Funciona, incluidos los colores y efectos                                                                                                                                  |
| Sensor de luz       | Solo proporciona niveles de luz en incrementos grandes                                                                                                                     |
| Proximidad          | No hay lecturas y el panel no se activa al pasar la mano                                                                                                                   |
| Altavoz y micrófono | Funcionan, incluida la detección de la palabra de activación en el propio dispositivo                                                                                      |
| Relés               | **Dos**, GPIO 4 y 5 en el nodo `/dev/gpio_control` del fabricante, al que puede acceder una aplicación normal. La aplicación del panel los controla desde la versión 1.0.5 |

## Relés

En el [NSPanel Pro Gen2](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/) los relés se exponen como una clase de sysfs. En el SMT97T, la aplicación del fabricante los conmuta mediante una llamada ioctl en `/dev/gpio_control` que recibe el número de GPIO como argumento. El relé 1 corresponde a GPIO 4 y el relé 2 corresponde a GPIO 5. El nodo permite la lectura y la escritura a cualquier usuario, por lo que la aplicación del panel lo controla con su propio código nativo, sin root ni un programa auxiliar. Los relés solo aparecen en Home Assistant si existe ese nodo. El perfil SMT97 solo se puede seleccionar en el hardware correspondiente.

Si tienes un SMT97T, nos ayuda que envíes un [informe de error o un informe de soporte](https://github.com/panel-assistant/android/issues/new/choose), sobre todo si confirma que ambos relés conmutan y notifican su estado.
