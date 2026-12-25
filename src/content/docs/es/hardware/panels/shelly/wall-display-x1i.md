---
title: Shelly Wall Display X1i
description: Datos de hardware del Shelly Wall Display X1i, un panel RK3326-S de 4 pulgadas con Android 11, nombre en clave Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 pulgadas, 720 × 720
support: Sin probar
root: No establecido en este modelo
webview_ships_with: 'No establecido'
webview_can_reach: 'No establecido — no se ha verificado ningún método para actualizar el proveedor en este modelo'
released: '2026-07 (est.)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Mantén el firmware en la versión 2.8.5 o anterior]
**No actualices todavía al firmware 2.8.6 ni a versiones posteriores.**

Las versiones 2.8.6 y 2.8.7 sustituyen Panel Assistant por la pantalla de inicio de Shelly. Esto ocurre cada vez que se ejecuta el lanzador de Shelly o cambia la aplicación de inicio. También eliminan la opción **Desinstalar todas las actualizaciones**, por lo que no puedes volver a una versión anterior desde los ajustes de Shelly.

Consulta [Firmware actual y compatibilidad](/es/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**No se ha probado ninguna unidad de este modelo.**

<a id="initial-debugging-access"></a>

## Acceso inicial a la depuración

No se ha verificado cómo activar la depuración USB en el X1i.

1. Pregunta a Shelly cómo activar la depuración USB en tu modelo y versión de firmware. El [procedimiento de desbloqueo del X2i](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) solo está confirmado en el X2i.
2. Cuando funcionen la depuración USB y la conexión de datos USB, utiliza el [instalador USB](/es/install/install-over-usb/).

**ADB por red en el puerto TCP 5555 sin ordenador: no establecido.**

<a id="what-to-expect"></a>

## Qué esperar

Desde la versión 1.0.10 de la aplicación del panel, el X1i tiene un perfil propio basado en el [X2i](/es/hardware/panels/shelly/wall-display-x2i/). Nada de lo siguiente se ha confirmado en un X1i:

- La pantalla puede apagarse por completo sin root.
- Atrás e Inicio funcionan. No hay botón de Recientes.
- Hay hasta dos relés (salidas conmutadas) disponibles cuando la aplicación puede leer y escribir los archivos de los relés sin root. En caso contrario, utiliza la [integración de Shelly de Home Assistant](/es/hardware/panels/shelly/#built-in-sensors-and-relay).

## Hardware

|                              |                                                                                                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nombre en clave del firmware | **Cally**                                                                                                                                            |
| SoC                          | Rockchip **RK3326-S**, Cortex-A35                                                                                                                    |
| Pantalla                     | **Cuadrada de 720×720**, 4 pulgadas                                                                                                                  |
| Android                      | 11                                                                                                                                                   |
| ABI                          | arm64-v8a                                                                                                                                            |
| Canal de firmware            | **WallDisplayV2**, con la AppStore integrada                                                                                                         |
| Audio                        | **Micrófono** y **altavoz** de 1 W documentados. No se ha probado la voz                                                                             |
| Sensores                     | Luz ambiental y proximidad documentadas. No se ha verificado si las aplicaciones pueden leer estos sensores. Sin sensor de temperatura ni de humedad |
| Relé                         | Base intercambiable: 1 salida de serie, base opcional de 2 salidas                                                                                   |
| Root                         | No establecido                                                                                                                                       |

<a id="source"></a>

## Fuente

[Base de conocimientos del Shelly Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
