---
title: Sunworld YC-SM55P
description: Notas sobre las evidencias del perfil de la comunidad para el Sunworld YC-SM55P de 5,5 pulgadas de un colaborador, con placa Portworld P76S01.
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
Este es un perfil de la comunidad disponible únicamente mediante importación, basado en el informe de diagnóstico de un colaborador y en una imagen de firmware del fabricante proporcionada a través de GitHub [#129](https://github.com/panel-assistant/android/issues/129). El proyecto no lo incluye, no lo selecciona automáticamente ni lo ha validado.
:::

El panel descrito en el informe se vende como Sunworld YC-SM55P de 5,5 pulgadas y utiliza la placa Portworld YC-P76S01. Ejecuta Android 14 en un Rockchip RK3576S y su propietario obtuvo acceso root con Magisk. La imagen del fabricante aportada confirma la placa y el hardware de pantalla, control táctil y teclas sin depender únicamente del sistema Android en ejecución. La misma familia de placas P76S01 también se vende en el **YC-SM08P** de 8 pulgadas (`P76S01-…-SM08P-…`, también comercializado como Wiren Board «Wall panel 8 inches Portworld», ALLNET «Touch Display Tablet 8 Zoll» y herry-24 «Android Panel 8 Zoll POR-Serie»). Comparte la identidad de compilación `rk3576s_u`, un espacio de usuario exclusivamente `arm64-v8a` de 64 bits, una lista de proveedores de WebView limitada a `com.google.android.webview` y la entrada de movimiento activa en bajo `/sys/ex_ctl/human`.

|                                     |                                                                                                                                                                                                                      |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Huella del perfil                   | modelo `rk3576s_u`, dispositivo `rk3576s_u` y versión del producto `1.0.0` (en Panel Assistant 1.1, el perfil incluido `sunworld-p76s01` coincide con `P76S01-*`)                                                    |
| Variantes                           | `YC-SM55P` de 5,5 pulgadas (`P76S01-…-55P-…`) y `YC-SM08P` de 8 pulgadas (`P76S01-…-SM08P-…`)                                                                                                                        |
| SoC                                 | Rockchip RK3576S, cuatro núcleos Cortex-A72 más cuatro Cortex-A53                                                                                                                                                    |
| Android                             | Android 14 (API 34), userdebug                                                                                                                                                                                       |
| Firmware indicado en el informe     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                                                                    |
| Imagen del fabricante inspeccionada | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                                                        |
| Pantalla                            | 720×1280, 5,5 pulgadas; densidad lógica de 240 dpi en el panel descrito en el informe                                                                                                                                |
| RAM / almacenamiento                | 3,8 GB / 62,5 GB en el panel descrito en el informe                                                                                                                                                                  |
| Acceso root                         | Magisk instalado por el propietario; según el informe, estaban activos tanto `su` de tipo Android, accesible para las aplicaciones, como el asistente de acceso root de ha-paneld                                    |
| Control táctil / teclas             | Control táctil capacitivo CHSC y teclas de volumen estándar de Android                                                                                                                                               |
| Entrada de movimiento de personas   | `/sys/ex_ctl/human` (activa en bajo: `"0"` = movimiento detectado, `"1"` = sin movimiento. Las lecturas sin procesar terminan en `\n\0`, con un byte NUL que debe eliminarse junto con los espacios en blanco ASCII) |
| LED                                 | Sin LED RGB en el panel. El LED de actividad de eMMC del firmware no es una luz del panel destinada al usuario y se deja sin modificar                                                                               |
| Apagado de pantalla                 | `brightness-zero`; la retroiluminación PWM está confirmada, pero no se ha probado ningún método que corte realmente la alimentación del panel                                                                        |

## Por qué solo está disponible mediante importación

El firmware se identifica como `rk3576s_u` con la versión del producto `1.0.0`. Son valores genéricos de compilación de Rockchip, en lugar de una huella única del producto comercial, por lo que incluir este perfil supondría el riesgo de seleccionarlo en otro panel P76S01. La importación manual deja esa elección en manos de un propietario que puede confirmar el producto que tiene delante. En Panel Assistant 1.1, el perfil incluido `sunworld-p76s01` coincide con el prefijo `P76S01-` del identificador visible de compilación, específico de la placa, tanto en `YC-SM55P` como en `YC-SM08P`.

El perfil no declara una densidad física de pantalla de forma deliberada. La ficha comercial indica una diagonal de 5,5 pulgadas, pero las dimensiones del panel en el firmware parecen ser datos genéricos de la placa, en lugar de una medición fiable del producto terminado.

## Hardware pendiente de confirmar

La imagen del fabricante contiene entradas en el árbol de dispositivos para un AHT20 de temperatura y humedad, un EM3071x de luz y proximidad y una cámara GC2145. También aparecen entradas coincidentes en los buses I2C en funcionamiento, pero un nodo del árbol de dispositivos no demuestra que un componente esté instalado, sea accesible desde Android o pueda utilizarse con ha-paneld. La persona que aportó el informe afirma que el producto terminado no tiene cámara ni sensor de proximidad, por lo que este borrador no declara ninguno de esos dispositivos opcionales.

El firmware también incluye la utilidad `com.portworld.humansensor` (`BodyInductionService`) de Portworld, que consulta `/sys/ex_ctl/human` cada 2 segundos y suspende la pantalla 30 segundos después de que deje de detectarse movimiento cuando `persist.sys.humansensor.switch=true`. Las pruebas en un `YC-SM08P` real confirman que `/sys/ex_ctl/human` devuelve `"0\n\0"` (movimiento detectado) o `"1\n\0"` (sin movimiento), con señal activa en bajo y un byte NUL final (`0x00`). En Panel Assistant 1.1, la aplicación del panel elimina ese byte junto con los espacios en blanco ASCII. Mantén `persist.sys.humansensor.switch=false` o deshabilita `com.portworld.humansensor` cuando Panel Assistant controle la activación y la suspensión de la pantalla.

## Primera activación

Sigue el [procedimiento del catálogo de la comunidad](/es/reference/profiles/community/) correspondiente a tu versión instalada para comprobar y probar [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Debe haber alguien junto al panel que pueda verlo y tocarlo. Cuando vuelva la app del panel:

1. Confirma que el perfil en ejecución sea `Unofficial Sunworld YC-SM55P (P76S01)` en la revisión que has probado. Verifica que la app no haya restaurado el perfil anterior.
2. Comprueba el brillo, el apagado de pantalla y la activación al tocar tanto desde la interfaz del panel como desde Home Assistant.
3. Comprueba las teclas de volumen, la reproducción de audio y el micrófono si la unidad comercial incluye uno.
4. Registra si hay datos físicamente disponibles de luz ambiental, proximidad, temperatura, humedad o cámara. Una entrada de dispositivo en el bus I2C no demuestra que esté instalado.
5. Mientras todavía haya alguien junto al panel, verifica y prueba la recuperación antes de confiar en el perfil sin supervisión. En la app del panel 1.0 publicada, utiliza **<span lang="en">Rollback</span>** en la pestaña **<span lang="en">Profile</span>** cuando esté disponible. En las compilaciones de desarrollo de Panel Assistant 1.1 con una app del panel compatible, elige el panel de prueba en **<span lang="en">Panel tools</span>** y comprueba **<span lang="en">Recovery</span>**. Una asignación central o una política de perfil predeterminado puede anular o impedir la recuperación.

Añade una compilación de firmware a `tested_firmware` solo después de probar la revisión exacta en esa compilación y registrar el resultado. Declara un dispositivo opcional únicamente cuando una prueba en vivo confirme que está instalado y es utilizable.
