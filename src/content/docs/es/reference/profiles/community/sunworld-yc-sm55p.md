---
title: Sunworld YC-SM55P
description: Notas sobre las evidencias del perfil de la comunidad para el Sunworld YC-SM55P de 5,5 pulgadas de un colaborador, con placa Portworld P76S01.
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
Este es un perfil de la comunidad disponible únicamente mediante importación, basado en el informe de diagnóstico de un colaborador y en una imagen de firmware del fabricante proporcionada a través de GitHub [#129](https://github.com/panel-assistant/android/issues/129). El proyecto no lo incluye, no lo selecciona automáticamente ni lo ha validado.
:::

El panel descrito en el informe se vende como Sunworld YC-SM55P de 5,5 pulgadas y utiliza la placa Portworld YC-P76S01. Ejecuta Android 14 en un Rockchip RK3576S y su propietario obtuvo acceso root con Magisk. La imagen del fabricante aportada confirma la placa y el hardware de pantalla, control táctil y teclas sin depender únicamente del sistema Android en ejecución.

|                                     |                                                                                                                                                                                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Huella del perfil                   | modelo `rk3576s_u`, dispositivo `rk3576s_u` y versión del producto `1.0.0`                                                                                                        |
| SoC                                 | Rockchip RK3576S, cuatro núcleos Cortex-A72 más cuatro Cortex-A53                                                                                                                 |
| Android                             | Android 14 (API 34), userdebug                                                                                                                                                    |
| Firmware indicado en el informe     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                                 |
| Imagen del fabricante inspeccionada | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                     |
| Pantalla                            | 720×1280, 5,5 pulgadas; densidad lógica de 240 dpi en el panel descrito en el informe                                                                                             |
| RAM / almacenamiento                | 3,8 GB / 62,5 GB en el panel descrito en el informe                                                                                                                               |
| Acceso root                         | Magisk instalado por el propietario; según el informe, estaban activos tanto `su` de tipo Android, accesible para las aplicaciones, como el asistente de acceso root de ha-paneld |
| Control táctil / teclas             | Control táctil capacitivo CHSC y teclas de volumen estándar de Android                                                                                                            |
| LED                                 | Sin LED RGB en el panel. El LED de actividad de eMMC del firmware no es una luz del panel destinada al usuario y se deja sin modificar                                            |
| Apagado de pantalla                 | `brightness-zero`; la retroiluminación PWM está confirmada, pero no se ha probado ningún método que corte realmente la alimentación del panel                                     |

## Por qué solo está disponible mediante importación

El firmware se identifica como `rk3576s_u` con la versión del producto `1.0.0`. Son valores genéricos de compilación de Rockchip, en lugar de una huella única del producto comercial, por lo que incluir este perfil supondría el riesgo de seleccionarlo en otro panel P76S01. La importación manual deja esa elección en manos de un propietario que puede confirmar el producto que tiene delante.

El perfil no declara una densidad física de pantalla de forma deliberada. La ficha comercial indica una diagonal de 5,5 pulgadas, pero las dimensiones del panel en el firmware parecen ser datos genéricos de la placa, en lugar de una medición fiable del producto terminado.

## Hardware pendiente de confirmar

La imagen del fabricante contiene entradas en el árbol de dispositivos para un AHT20 de temperatura y humedad, un EM3071x de luz y proximidad, y una cámara GC2145. También aparecen entradas coincidentes en los buses I2C en funcionamiento, pero un nodo del árbol de dispositivos no demuestra que un componente esté instalado, sea accesible desde Android o pueda utilizarse con ha-paneld. La persona que aportó el informe afirma que el producto terminado no tiene cámara ni sensor de proximidad, por lo que el primer perfil deja deshabilitados todos estos dispositivos opcionales.

El firmware también incluye utilidades de Portworld para el inicio durante el arranque y el sensor de presencia humana. Esta revisión no las deshabilita porque aún no se han comprobado su finalidad y su efecto en este producto concreto.

## Primera activación

Sigue el [procedimiento del catálogo de la comunidad](/es/reference/profiles/community/) para importar [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml), validarlo y activarlo mientras alguien pueda ver y tocar el panel. Después del reinicio:

1. Confirma que la página Perfil muestre `Unofficial Sunworld YC-SM55P (P76S01)` como activo y que no vuelva a Generic.
2. Comprueba el brillo, el apagado de pantalla y la activación al tocar tanto desde la interfaz del panel como desde Home Assistant.
3. Comprueba las teclas de volumen, la reproducción de audio y el micrófono si la unidad comercial incluye uno.
4. Registra si hay datos físicamente disponibles de luz ambiental, proximidad, temperatura, humedad o cámara; no lo deduzcas únicamente de la lista I2C.
5. Prueba **Revertir** antes de confiar en el perfil para un funcionamiento sin supervisión.

El resultado de la primera activación puede permitir trasladar el firmware confirmado a `tested_firmware` y sustituir estas omisiones por precaución por declaraciones de hardware respaldadas por una prueba en el dispositivo real.
