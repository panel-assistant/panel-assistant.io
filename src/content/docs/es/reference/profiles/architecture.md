---
title: Arquitectura de los perfiles de dispositivo
description: Cómo elige un perfil la app del panel, qué puede y qué no puede hacer un perfil y qué ocurre si falla.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Para crear, probar o modificar un perfil, consulta [Perfiles de panel en tiempo de ejecución](/es/reference/profiles/).

Un perfil es un archivo YAML con datos sobre un tipo de panel. Cada panel usa un solo perfil a la vez. La app lo elige en este orden:

1. La revisión exacta del perfil elegida para el panel. Es lo que se conoce como perfil fijado.
2. El perfil integrado que mejor coincide con el panel.
3. El perfil integrado `generic.yaml` si no hay coincidencias o los mejores candidatos empatan exactamente.
4. Un modo de emergencia sin funciones de hardware si `generic.yaml` falta o no es válido. Aún puedes administrar el panel de forma local.

Si el panel usa un perfil incorrecto o uno nuevo funciona mal, elige otro:

- **Panel Assistant 1.1 con la app del panel 1.1:** en Home Assistant, abre **Todos los paneles** → **Perfiles**. Busca el panel en **Tus paneles** y elige **Automático** u [otro perfil](/es/reference/profiles/#panel-assistant-11).
- **App del panel 1.0:** abre la [página **Perfil**](/es/reference/profiles/#panel-app-10) del panel, elige otro perfil y selecciona **Activar**. **Revertir** restaura el perfil anterior que funcionaba.

<a id="before-you-save-or-activate"></a>

## Antes de guardar o activar

En Panel Assistant 1.1, **Comprobar** muestra los problemas de validación y las diferencias respecto al perfil activo del panel seleccionado. No avisa de los ajustes de riesgo que se indican a continuación. Búscalos en el YAML antes de guardar, ya que al guardar se pueden actualizar los paneles que siguen ese perfil:

- rutas controladas por root;
- escrituras en relés o GPIO;
- lecturas y capturas exclusivas de evdev;
- intents recomendados para deshabilitar paquetes;
- metadatos de artefactos antiguos de WebView;
- un perfil local que reutiliza el ID de un perfil integrado.

La vista previa de la página **Perfil** de la versión 1.0 sí señala estos riesgos.

<a id="profile-versus-driver"></a>

## Perfil y controlador

- **Perfil**: contiene la identidad del panel, las reglas de coincidencia, las estrategias con nombre, las posibles capacidades, los ajustes de los controladores y [otros campos](/es/reference/profiles/format/).
- **Controlador**: código integrado en la app que comprueba o acciona un mecanismo de hardware.

Un perfil solo puede seleccionar controladores que ya estén en la app en ejecución. No puede contener código, scripts, expresiones, parches condicionales, comandos de shell, verbos del servicio auxiliar, bibliotecas nativas, datos de ioctl ni un protocolo nuevo. Para usar un mecanismo nuevo, primero hay que incorporarlo a una versión de la app.

En la página **Perfil** de la versión 1.0, **Validar YAML** indica si la app carece de algún controlador. En el editor de la versión 1.1, el panel seleccionado valida el YAML.

Los enlaces de producto y referencia usan HTTPS y solo se muestran. La app nunca accede a ellos.

<a id="activation"></a>

## Activación

Al cambiar de perfil se reinicia el servicio de la app. En la página **Perfil** de la versión 1.0:

1. La app valida el YAML sin alterar el funcionamiento del panel.
2. Muestra el hash de la revisión candidata, la compatibilidad, el resultado de la coincidencia, los riesgos y las diferencias respecto a la revisión activa.
3. Al guardar o importar se almacena una revisión inactiva que no se puede editar.
4. Cuando activas esa revisión exacta, la app registra tu elección y reinicia el servicio.
5. La app solo da la activación por correcta cuando el arranque alcanza el punto de verificación requerido.
6. Si no se puede cargar el perfil o falla el arranque, la app selecciona la última revisión que funcionó y se reinicia.

### Panel Assistant 1.1

Con la app del panel 1.1, Home Assistant aloja la biblioteca de perfiles:

- **Guardar perfil** almacena una revisión en la biblioteca y puede actualizar los paneles asignados a ese perfil.
- El perfil configurado para un panel tiene prioridad sobre el predeterminado para su tipo.
- El panel sigue validando el perfil y se reinicia para activarlo.
- **Recuperación** es independiente de la biblioteca. Una asignación central o un perfil predeterminado pueden prevalecer sobre una acción de recuperación o impedirla.

<a id="sources"></a>

## Fuentes

Los [perfiles integrados](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) se incluyen en el APK y no se pueden editar ni eliminar. Al editar uno se crea una copia local.

El panel guarda cada revisión importada por el ID del perfil y el SHA-256 en minúsculas de su YAML exacto. Al importar en el panel solo se guarda el YAML exacto que viste en la vista previa.

<a id="matching"></a>

## Coincidencia

Para buscar coincidencias, la app lee el modelo y el dispositivo de la compilación de Android, la versión del producto del fabricante y el identificador visible de la compilación. `ro.build.display.id` corresponde a `build_display` en el YAML. La app del panel 1.1 añade más datos, como la placa, el hardware y la marca del fabricante original (OEM). Consulta la [lista completa](/es/reference/profiles/format/#match).

Varias placas indican `px30_evb`, por lo que la versión 1.1 también comprueba los paquetes instalados, ciertos archivos del sistema y el tamaño y la densidad de la pantalla. La búsqueda de coincidencias no escribe en el hardware ni ejecuta comandos privilegiados.

Las coincidencias exactas de producto tienen prioridad sobre las alternativas integradas de plataforma, como `px30`, `rk3326`, `rk3566` y `rk3576`. La app compara primero la prioridad más alta de los grupos coincidentes y después la del perfil.

Debes activar o asignar los perfiles locales y de la comunidad. El panel rechaza los perfiles cuyas reglas no coinciden con él. En la versión 1.1 puede aceptar un perfil integrado para otro modelo, así que comprueba primero el modelo. Si el panel tiene un perfil fijado, conserva esa revisión exacta aunque importes una posterior.

Las estrategias con nombre integradas en la app pueden establecer algunos valores a partir de estos datos, como la etiqueta del modelo o la densidad.

<a id="live-checks"></a>

## Comprobaciones en tiempo de ejecución

Cuando Android ofrece una forma fiable de comprobarlo, el controlador confirma que el hardware está presente y es accesible.

- **Generic es conservador.** Por ejemplo, puede usar los sensores estándar de Android y los reguladores de frecuencia de CPU disponibles. Excluye los relés, los botones evdev, las radios del fabricante, los chips de climatización y los artefactos de actualización.
- **Generic puede usar root.** Si el panel ofrece el `su` estándar de Android, Generic intenta usarlo para acciones como hacer capturas de pantalla y ajustar la velocidad de la CPU.
- **Un perfil no concede acceso root.** Un controlador que requiere root no está disponible si fallan las comprobaciones de `su` o del servicio auxiliar en tiempo de ejecución.
- **Se informa de las funciones que faltan.** La interfaz y los diagnósticos muestran qué funciona y cuándo falta acceso.

Algunos datos no se pueden detectar y deben figurar en el perfil:

- el modelo de SoC y la clase de núcleos de la CPU;
- un nodo independiente para la retroiluminación de los botones;
- la asignación de botones evdev;
- el comportamiento de los sensores específico del firmware;
- la densidad física de la pantalla en píxeles por pulgada (PPI);
- el ID de un artefacto de actualización que se sabe que funciona. Su URL, su versión y el hash del firmante están integrados en la app.

Un perfil también puede incluir una calibración de proximidad basada en mediciones. La app comprueba el sensor en tiempo de ejecución antes de usarla.

<a id="generic-passive-draft"></a>

## Borrador pasivo de Generic

En la página **Perfil** de la versión 1.0 de un panel que usa Generic, **Generar borrador del dispositivo** crea un perfil inicial. No escribe en el hardware ni lo sondea activamente. Tampoco cambia ajustes, ejecuta `su` ni llama al servicio auxiliar.

Los valores desconocidos aparecen marcados. Consulta [Empezar con Generic](/es/reference/profiles/#starting-from-generic).

El editor de Panel Assistant 1.1 no tiene ese botón. Empieza con el [ejemplo mínimo de la comunidad](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Esquema y compatibilidad

- El esquema 2 es el único formato admitido. Las revisiones guardadas del esquema 1 se pueden identificar, exportar y eliminar, pero no se pueden activar ni usar para revertir cambios.
- Los campos desconocidos no superan la validación. Los ID de controladores y recetas requeridos deben existir en la app en ejecución.
- La app vuelve a validar los perfiles instalados tras actualizarse. Una revisión local incompatible no puede sustituir a un perfil activo que funciona correctamente.

Para obtener información sobre root, el servicio auxiliar y el acceso a la red, consulta la [postura de seguridad](/es/reference/security/).
