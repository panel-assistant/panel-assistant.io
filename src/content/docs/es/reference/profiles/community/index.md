---
title: Perfiles de panel de la comunidad
description: Perfiles de la comunidad para paneles que la aplicación no incluye, cómo importarlos de forma segura y cómo habilitar una cámara que el perfil no declara.
sidebar:
  label: Resumen
  order: 0
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Este catálogo contiene perfiles aportados por la comunidad que no se incluyen en ha-paneld. Que un perfil aparezca aquí no significa que ha-paneld funcione en el hardware comercial indicado tal como se vende. Cada perfil puede describir un flasheo concreto, una modificación del firmware o una única instalación comunicada, en lugar del software original del fabricante.

Los perfiles de la comunidad no participan en la selección automática de perfiles incluidos en la app del panel. Descarga el archivo YAML individual y revisa su procedencia, el firmware probado y sus limitaciones. Sigue los pasos de tu versión.

Antes de guardar, verifica que el resultado de la comprobación o la vista previa indique que todos los predicados de un grupo completo de coincidencia concuerdan con los datos inmutables del dispositivo. Una coincidencia de nombre por sí sola no basta. La activación nativa comprueba estrictamente esa identidad y rechaza las tomas inseguras de control exclusivo de la entrada táctil, pero no comprueba de antemano todas las vías privilegiadas reales. Tras el reinicio controlado, los controladores de cada capacidad comprueban sus interfaces y permisos al inicializarse o utilizarse; las capacidades no disponibles siguen sin estarlo y el estado de salud del arranque determina si el candidato permanece activo o se revierte. Nunca consideres una comprobación, importación o activación correcta como prueba de que todas las capacidades declaradas funcionan.

## Probar un perfil de la comunidad con seguridad

**Versión publicada 1.0 de la app del panel**

1. Abre la página del dispositivo del panel en Home Assistant, selecciona **Visitar** y abre **Perfil**. Exporta la revisión activa y haz una copia de seguridad completa y actualizada del panel. Si te conectas directamente, usa el puerto HTTP que indica el panel (`http://<panel-ip>:8888/profiles` con el puerto predeterminado).
2. Descarga y revisa el YAML. Confirma que sus supuestos sobre el firmware exacto y las modificaciones describen el panel que tienes delante.
3. Usa **Importar** y **Validar YAML** en la página **Perfil**. No continúes si la coincidencia de identidad es incompleta, falta un controlador compilado necesario o se indica una asignación insegura de las entradas. La validación no demuestra que se disponga de los permisos necesarios en el hardware en ejecución.
4. Usa **Guardar revisión** para almacenar una revisión local inactiva. Guardarla deja intacto el perfil en ejecución.
5. Pruébala y usa **Activar** solo cuando alguien pueda ver y tocar el panel, siguiendo la [lista de comprobaciones de perfiles](/es/reference/profiles/testing/). La activación queda vinculada al ID, la revisión y el hash de contenido exactos del perfil.
6. Tras reiniciar, revisa qué capacidades están disponibles y confirma la revisión activa, los controles esperados y las entidades de Home Assistant. Una vía no disponible debe seguir figurando como tal. Prueba **Revertir** antes de confiar en el perfil sin supervisión. Si fallan las comprobaciones de arranque, el panel puede volver automáticamente a la última revisión que funcionaba.

En la página independiente de la versión 1.0, **Usar selección automática** devuelve el panel a la selección entre los perfiles incluidos o a Generic.

**Compilaciones de desarrollo de Panel Assistant 1.1 con una app del panel compatible**

1. Haz una copia de seguridad completa y actualizada del panel y conserva el YAML exacto de la revisión activa y de la candidata. En Home Assistant, abre **Todos los paneles** → **Perfiles**. Elige el panel de destino en **Comprobar en**, pega el YAML revisado en el editor y selecciona **Comprobar**. Antes de guardar, aplica las mismas comprobaciones de identidad, compatibilidad y entradas.
2. Selecciona **Guardar perfil** para almacenar un perfil independiente en la biblioteca. Si editas un perfil compartido, guardarlo puede actualizar los paneles que lo tienen asignado.
3. Con alguien presente físicamente, usa el botón **Probar en** que indica el nombre del panel de prueba. Cuando vuelva la app, confirma la revisión en ejecución, las capacidades y las entidades.
4. En **Herramientas del panel**, elige el panel y abre **Recuperación**. Una asignación central o una política predeterminada puede prevalecer sobre la recuperación o impedirla. Con alguien aún junto al panel, confirma que dispones de una vía de recuperación y pruébala antes de confiar en el perfil sin supervisión.

## Habilitar la cámara en un panel cuyo perfil no la declara

La cámara se ofrece en cualquier panel que tenga una: una cámara que el perfil declare con `hardware.camera`, o una que Android enumere en un panel cuyo perfil no diga nada. Por tanto, una placa con cámara funcional normalmente no necesita ninguna entrada en el perfil y el grupo Cámara aparece en **Configurar** sin editar YAML.

Hay tres motivos por los que puede seguir ausente; la tarjeta Cámara de **Configurar** indica cuál se aplica en lugar de desaparecer:

- **El perfil la suprime.** `hardware.camera: false` es un tercer estado deliberado, distinto de omitir la clave: indica que el dispositivo enumerado no es una cámara ambiental utilizable, como una entrada de captura HDMI. Elimina la línea o ponla en `true` para ofrecer la cámara.
- **Android no enumeró ninguna cámara.** Si el panel tiene una, declara `hardware.camera: true` en su perfil. Una declaración tiene prioridad sobre una enumeración vacía, así que también resuelve el caso en que el servicio de cámara existe pero la enumeración es poco fiable.
- **La enumeración todavía no ha respondido.** Esto no es una afirmación sobre el hardware. Espera unos segundos y vuelve a cargar Configurar; no hay que editar nada.

Declarar una cámara que la placa no expone es seguro. Una comprobación ligera en tiempo de ejecución lee la lista de identificadores de cámara de Android para informar de las capacidades; una cámara declarada sigue ofreciéndose y una placa sin cámara rechaza la apertura con un fallo clasificado `no_camera_id` cuya acción indica que el perfil es incorrecto. No desestabiliza el panel.

La opción lleva consigo un requisito. La cámara no funciona si el panel no puede indicar a quienes están en la habitación que está abierta; con la pantalla apagada, eso requiere una vía de indicación fuera de la pantalla. Para capturar con la pantalla apagada, proporciona una vía funcional de indicación LED. Con la pantalla encendida, el indicador en pantalla puede cumplir el requisito sin LED. Establece `hardware.camera_lens_offset_px` para que el indicador quede bajo la lente en lugar de a su lado.

El resto del comportamiento de la cámara no cambia: permanece apagada hasta que se habilite, el interruptor nunca se propone como opción predeterminada y encenderla mediante la entidad de cámara de Home Assistant requiere aprobación en la propia pantalla del panel. El ajuste Cámara de Configurar es una vía independiente de configuración del propietario.

## Catálogo

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (y `community-amazon-echo-show-lineageos18.yaml` en 1.1.0+ para `checkers`, `cronos`, `crown` y `rook`): borradores para LineageOS 18.1 instalado por el propietario en unidades MT8163 de Echo Show 5 / 8 y Echo Spot. Fire OS de fábrica no es compatible. El borrador enlazado de `cronos` para 1.0 usa `brightness-zero` para apagar la pantalla y es anterior a las comprobaciones de LineageOS de 1.1.0; en 1.1.0+, ambos borradores requieren `ro.product.system.device` más una identidad de compilación de LineageOS (por lo que Fire OS de fábrica nunca coincide), cambian el apagado a `KEYCODE_SLEEP` porque la retroiluminación de clase LED de MediaTek no tiene `bl_power`, y mantienen el interruptor del obturador de privacidad de la cámara en solo lectura. El desbloqueo, el flasheo y el mantenimiento de la ROM quedan fuera del ámbito del proyecto. Consulta las [notas de evidencias específicas del perfil](/es/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): un borrador para LineageOS 15.1 (Android 8.1) instalado por el propietario en el Lenovo ThinkSmart View. El borrador `0.3.0` enlazado comprueba `lenovo starview` / `starfire` y selecciona la suspensión de Android con `KEYCODE_SLEEP` porque el brillo cero sigue visiblemente iluminado; la revisión de perfil `0.4.0` (para la aplicación del panel 1.1.0+) añade la comprobación `ro.lineage.device=starfire`, por lo que el firmware Lenovo de fábrica nunca coincide. Recoge que el toque no reactiva el panel, pero un botón de volumen sí, e incluye la confirmación del colaborador de que Home Assistant puede atenuarlo, apagarlo por completo y reactivarlo. Consulta las [notas de evidencias específicas del perfil](/es/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): un borrador para el Sunworld YC-SM55P de 5.5 pulgadas de un colaborador, con placa Portworld P76S01. El perfil registra la identidad RK3576S respaldada por el firmware y vías de control Android conservadoras, pero deja desactivados los sensores opcionales y la cámara hasta realizar pruebas físicas. Su identidad de compilación Rockchip genérica no es segura para selección automática. Consulta las [notas de evidencia específicas del perfil](/es/reference/profiles/community/sunworld-yc-sm55p/).

Para conocer el formato, el límite de confianza y los requisitos de contribución, consulta la [guía de perfiles en tiempo de ejecución](/es/reference/profiles/), la [referencia de formato](/es/reference/profiles/format/), la [lista de pruebas](/es/reference/profiles/testing/) y la [guía para compartir](/es/reference/profiles/sharing/).
