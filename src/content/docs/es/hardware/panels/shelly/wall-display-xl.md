---
title: Shelly Wall Display XL
description: Datos de hardware del Shelly Wall Display XL, un panel RK3566 de 10,1 pulgadas con Android 11 y nombre en clave Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 pulgadas
support: Sin probar
root: No establecido en este modelo
webview_ships_with: 'Google WebView 131.0.6778.105 en el firmware del propietario que envió el informe'
webview_can_reach: 'No establecido — aún no se han verificado el firmante de la versión instalada ni la vía de actualización'
released: '2025-09 (est.)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Mantén el firmware en la versión 2.8.5 o anterior]
**No actualices todavía al firmware 2.8.6 ni a versiones posteriores.** Las versiones 2.8.6 y 2.8.7 sustituyen la pantalla de inicio que elegiste por la de Shelly. Esto ocurre cada vez que se ejecuta la aplicación de Shelly o cambia la aplicación de inicio.

No puedes deshacer la actualización desde el menú Ajustes de Shelly porque ha desaparecido la opción **Desinstalar todas las actualizaciones**. Consulta el [aviso sobre el firmware](/es/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Instalar Panel Assistant

<a id="initial-debugging-access"></a>

### Acceso inicial a la depuración

La instalación requiere depuración USB y aún no se ha confirmado cómo activarla en el XL. Tampoco se ha confirmado que se pueda usar ADB por red en el puerto TCP 5555 sin ordenador.

1. Pregunta a Shelly cómo activar la depuración USB en tu modelo y versión de firmware. El [procedimiento del X2i](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), un panel Shelly más pequeño, solo está confirmado en ese modelo.
2. Cuando funcione la depuración USB mediante una conexión de datos USB, utiliza el [instalador USB](/es/install/install-over-usb/).

<a id="what-to-expect"></a>

## Qué puedes esperar

Nadie ha confirmado todavía que las acciones de los botones, la activación por proximidad o la conmutación del relé funcionen en un XL.

- **Botones y activación por proximidad:** la aplicación del panel admite estas funciones desde la versión 1.0.1. Requieren el [servicio de accesibilidad](/es/install/installing-ha-paneld/#on-the-panel), que la aplicación activa al iniciarse.
- **Relé (el interruptor integrado):** requiere la versión 1.1 de la aplicación del panel. La aplicación solo ofrece esta función si puede leer y escribir el archivo del relé sin root. El relé no funciona mientras el panel se alimenta por USB.
- **Pantalla:** en el [X2i se ha comprobado](/es/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) que la pantalla se puede apagar por completo sin root y que hay botones Atrás e Inicio, pero no Recientes. Esto no se ha comprobado en un XL.
- **Reinicio:** no se ha confirmado que se pueda reiniciar el panel desde Panel Assistant sin root ni una aplicación auxiliar con privilegios.
- **Navegador integrado de Shelly para Home Assistant:** tuvo [problemas de visualización](https://github.com/home-assistant/frontend/issues/28755) con el frontend de Home Assistant 2025.12 y una versión preliminar de 2026.1. Una aplicación que utilizaba el WebView del sistema mostraba el contenido correctamente.

<a id="specifications"></a>

## Especificaciones

[Base de conocimientos de Shelly](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                   |                                                                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC               | Rockchip **RK3566**, Cortex-A55                                                                                                                                 |
| Pantalla          | 10,1 pulgadas, 1280×800                                                                                                                                         |
| Android           | 11                                                                                                                                                              |
| ABI               | arm64-v8a                                                                                                                                                       |
| WebView           | Google WebView 131.0.6778.105 en el firmware indicado en el informe                                                                                             |
| Canal de firmware | **WallDisplayV2**, con la AppStore integrada                                                                                                                    |
| Audio             | La documentación indica **cuatro micrófonos** y dos **altavoces** de 2 W. No consta ninguna prueba de voz                                                       |
| Sensores          | Luz y proximidad para la activación                                                                                                                             |
| Relé              | 1 salida                                                                                                                                                        |
| Root              | No establecido                                                                                                                                                  |
| Lanzamiento       | [Lanzamiento en Europa alrededor del 10 de septiembre de 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Hardware según los propietarios

Datos de [diagnósticos y capturas de eventos de entrada de un propietario](https://github.com/panel-assistant/android/issues/165). El panel se identifica como **Shelly Blake**.

| Dispositivo de entrada | Eventos registrados | Qué se ha confirmado                                                 |
| ---------------------- | ------------------- | -------------------------------------------------------------------- |
| `adc-keys`             | `KEY_F1`–`KEY_F4`   | Cuatro botones frontales, de arriba abajo                            |
| `rk805 pwrkey`         | `KEY_F10`           | Botón de encendido de la pantalla                                    |
| `gpio_keys`            | `KEY_F5`, `KEY_F6`  | Eventos de movimiento. Se deduce que F5 indica cercanía y F6 lejanía |

- **Sensor de luz:** proporciona lecturas sin necesidad de permisos.
- **Sensor de proximidad:** aparece en la lista y no requiere permisos. No se han confirmado las lecturas calibradas ni el comportamiento de la activación por proximidad.
- **Archivo de datos sin procesar del sensor de proximidad:** no se encontró `/sys/class/st_psensor/psensor_value`.
- **Archivo del relé:** `/sys/class/strelay/relay1`, con lógica invertida (`0` lo activa).
