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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Pregunta al proveedor cómo activar la depuración USB en tu versión exacta del firmware. Pídele que confirme que el panel tiene un puerto USB de datos. Es posible que un puerto de carga no transmita datos.

Si la depuración USB está disponible, usa el [instalador USB](/es/install/install-over-usb/) con un ordenador y un cable USB de datos.

Este panel requiere la versión 1.0.5 o posterior de la aplicación del panel, que incorpora el perfil `zx-smt97`.

Estos datos sobre el panel de 9,7 pulgadas de **Electron** (ELC) proceden de [un informe de hardware de un propietario](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Acceso inicial a la depuración

- **ADB por red en el puerto TCP 5555 sin ordenador:** no establecido. Aún no se conoce ningún método.
- **Procedimiento inicial de depuración USB:** no establecido. Consulta al proveedor.
- **Root:** no establecido. Las comprobaciones de acceso root requieren una conexión ADB ya operativa.

<a id="what-the-owner-reported"></a>

## Qué informó el propietario

|                     |                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------ |
| Huella del perfil   | Modelo y dispositivo `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`             |
| SoC                 | Rockchip rk3566                                                                                  |
| Android             | 13 (API 33), compilación `userdebug`, SELinux en modo permisivo                                  |
| Panel de control    | Funciona en orientación vertical, incluida una tarjeta con vídeo de la cámara en directo         |
| Brillo y reposo     | Se pueden controlar desde Home Assistant. El botón de encendido aún no aparece en Home Assistant |
| LED RGB             | Funciona, incluidos los colores y efectos                                                        |
| Sensor de luz       | Solo proporciona niveles de luz en incrementos grandes                                           |
| Proximidad          | No hay lecturas y el panel no se activa al pasar la mano                                         |
| Altavoz y micrófono | Funcionan, incluida la detección de la palabra de activación en el propio dispositivo            |
| Relés               | **Dos**, GPIO 4 (relé 1) y GPIO 5 (relé 2) en `/dev/gpio_control`                                |

El [SMT156](/es/hardware/panels/electron/smt156/) indica los mismos valores de modelo y dispositivo. En el SMT97T, el nombre del firmware (`ro.build.display.id`) empieza por `ZX-SMT97`.

<a id="relays"></a>

## Relés

Desde la versión 1.0.5, la aplicación del panel conmuta ambos relés sin root ni un programa auxiliar. Nadie lo ha confirmado aún en un SMT97T que ejecute Panel Assistant. Los relés solo aparecen en Home Assistant si está presente la interfaz de relés del fabricante, `/dev/gpio_control`.

Por favor, [cuéntanos](https://github.com/panel-assistant/android/issues/new/choose) si ambos relés conmutan y notifican su estado.
