---
title: Shelly Wall Display X2
description: Datos de hardware del Shelly Wall Display X2, un panel SC7731E de 6,9 pulgadas con Android 8.1, nombre en clave Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 pulgadas, 1440 × 720
support: Sin probar
root: No establecido en este modelo
webview_ships_with: 'No establecido'
webview_can_reach: 'No establecido — no hay un método verificado para actualizar el proveedor de WebView en este modelo'
released: '2025-01 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**No se ha probado ninguna unidad de este modelo.** Pregunta a Shelly cómo activar la depuración USB para tu modelo y firmware. Una vez activada, utiliza el [instalador USB](/es/install/install-over-usb/) con un cable de datos USB.

<a id="initial-debugging-access"></a>

## Acceso inicial a la depuración

El [procedimiento de desbloqueo del X2i](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) solo está confirmado en el X2i. En el X2 no se ha confirmado que sea posible instalar sin ordenador mediante ADB por red a través del puerto TCP 5555.

<a id="panel-profile"></a>

## Perfil del panel

Desde la versión 1.0.10 de la aplicación del panel, el X2 tiene su propio perfil, basado en el firmware de Shelly y sin confirmar en un panel real. La aplicación lo selecciona según el nombre en clave o el número de modelo que se indican a continuación. Si un panel solo informa del nombre de su placa, `e500_7731e`, se le asigna el perfil antiguo compartido de Shelly.

<a id="specifications"></a>

## Especificaciones

|                   |                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Número de modelo  | SAWD-2A1XX10EU1                                                                                                                   |
| Nombre en clave   | Pegasus                                                                                                                           |
| ID de dispositivo | e500_7731e_32u_o                                                                                                                  |
| SoC               | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                          |
| Pantalla          | **1440×720**, 6,9 pulgadas                                                                                                        |
| Android           | 8.1                                                                                                                               |
| ABI               | armeabi-v7a                                                                                                                       |
| Audio             | **Micrófono** y **altavoz** de 0,8 W documentados. Funciones de voz sin probar                                                    |
| Sensores          | Sensores de temperatura, humedad, luz ambiental y proximidad documentados. No se ha verificado si las aplicaciones pueden leerlos |
| Relé              | 1 salida. Consulta el [control del relé](/es/hardware/panels/shelly/#built-in-sensors-and-relay)                                  |
| Root              | No establecido                                                                                                                    |
| Canal de firmware | **WallDisplay** (antiguo)                                                                                                         |
| Lanzamiento       | Enero de 2025 (estimado)                                                                                                          |

Actualizaciones de firmware y acceso: [familia Wall Display](/es/hardware/panels/shelly/).

<a id="source"></a>

## Fuente

- [Base de conocimientos del Shelly X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Página de prensa de Shelly para CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
