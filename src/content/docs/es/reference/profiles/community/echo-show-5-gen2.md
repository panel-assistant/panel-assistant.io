---
title: Echo Show 5 Gen 2 (LineageOS)
description: Notas sobre las evidencias del perfil comunitario para el Amazon Echo Show 5 Gen 2 de un colaborador, reflasheado con LineageOS 18.1.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

:::caution
Este perfil comunitario solo se puede usar mediante importación y se basa en el informe de diagnóstico de un colaborador en GitHub [#28](https://github.com/panel-assistant/android/issues/28). Describe la configuración del dispositivo de ese colaborador tras instalar la imagen de LineageOS 18.1. El perfil no describe el dispositivo tal como se vende. Fire OS de fábrica no puede ejecutar ha-paneld. El proyecto no incluye, selecciona automáticamente ni valida este perfil.
:::

El dispositivo de 2021 descrito en el informe es una pantalla inteligente de 5,5 pulgadas cuyo firmware reflasheado identifica el hardware con el nombre en clave de dispositivo `cronos` y el modelo `Amzn Echo Show 5 (2nd Generation)`. El perfil comunitario exige ambos valores observados en el mismo grupo de coincidencia; solo puede ampliarse después de que otro diagnóstico demuestre que existe una variante real del firmware.

|                                     |                                                                                                                       |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Huella de identificación del perfil | dispositivo `cronos` más modelo `Amzn Echo Show 5 (2nd Generation)`                                                   |
| SoC                                 | MediaTek MT8163, cuatro núcleos                                                                                       |
| Android                             | LineageOS 18.1 / Android 11 (API 30), userdebug                                                                       |
| ABI                                 | armeabi-v7a (espacio de usuario de 32 bits)                                                                           |
| Pantalla                            | 960×480 a 195 dpi, 5,5 pulgadas                                                                                       |
| RAM / almacenamiento                | 1 GB / 8 GB                                                                                                           |
| Acceso root                         | `su` al estilo de Android accesible para las aplicaciones en la única compilación de LineageOS descrita en el informe |
| Sensores                            | se informa de detección de luz ambiental; no se informa de ningún sensor de proximidad de Android                     |
| LED / relés / Zigbee                | no se informa de ninguno                                                                                              |
| WebView del sistema                 | se informa de LineageOS WebView 146                                                                                   |

## Alcance del perfil

El perfil [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) selecciona únicamente mecanismos de Android ya existentes y compilados: el apagado habitual de la pantalla basado en el brillo, la detección de luz ambiental de Android y la forma de `su` al estilo de Android descrita en el informe. No declara ningún comportamiento para LED RGB, relés, radio, botones físicos, regulador de CPU ni densidad.

La declaración de acceso root registra lo observado en una sola imagen y no concede permisos. Tras la activación y el reinicio, el controlador en ejecución debe comprobar si la vía de acceso root funciona en el sistema activo. Si la vía no existe o está bloqueada, sigue sin estar disponible y eso no demuestra que el perfil sea compatible con otra imagen de firmware instalada.

## Limitaciones

- El desbloqueo, el reflasheado, la recuperación y el mantenimiento de la imagen comunitaria de LineageOS quedan fuera del proyecto ha-paneld. Aquí no se proporcionan instrucciones de instalación ni imágenes de recuperación.
- El perfil no describe el Echo Show 5 de primera generación ni ninguna generación del Echo Show 8.
- El nodo `/sys/class/leds/lcd-backlight` mencionado en el informe no demuestra que exista un mecanismo compatible para ajustar directamente la retroiluminación del hardware. El control de la pantalla sigue usando el mecanismo habitual de ajuste del brillo de Android.
- El brillo mínimo de 10 indicado en el informe coincide con el umbral mínimo general de ha-paneld para que la pantalla nunca quede en negro y no establece un límite del hardware.

Usa el [procedimiento del catálogo comunitario](/es/reference/profiles/community/) para importar y validar el YAML. Revisa un informe de diagnóstico reciente generado en el panel y confirma cada capacidad esperada después del reinicio antes de confiar en su funcionamiento sin supervisión.
