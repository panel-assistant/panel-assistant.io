---
title: Arquitectura de los perfiles de dispositivo
description: Cómo la app del panel resuelve un perfil inmutable para cada ejecución del servicio, identifica paneles y separa los datos de hardware de los controladores compilados.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Cada panel compatible tiene un perfil canónico que declara todo lo que ha-paneld hace específicamente para ese hardware. Los módulos funcionales genéricos utilizan el perfil resuelto en vez de incorporar rutas y peculiaridades en el código. Así hay una sola respuesta a la pregunta «¿qué hace ha-paneld para este panel?».

Los perfiles son documentos YAML con versiones que se cargan en tiempo de ejecución. ha-paneld incluye perfiles integrados e inmutables para el hardware que mantiene el proyecto. Los administradores pueden inspeccionar, copiar, importar y activar revisiones locales sin recompilar la aplicación Android. Ambas fuentes pasan por el mismo analizador, validador, mecanismo de coincidencias y catálogo de controladores compilados. El YAML cargado en tiempo de ejecución reúne los datos de hardware de un panel y los separa del ciclo de publicación de la aplicación. Los controladores compilados implementan cada función.

Para crear perfiles, consulta [Perfiles de panel en tiempo de ejecución](/es/reference/profiles/). Para el modelo de documento, consulta [Formato y compatibilidad de los perfiles](/es/reference/profiles/format/).

<a id="profile-versus-driver"></a>

## Perfil y controlador

Un perfil describe el hardware y selecciona los mecanismos. Un controlador implementa un mecanismo.

- **Perfil**. Identidad del panel, reglas de huella, estrategias con nombre para el firmware y el modelo, capacidades candidatas, parámetros tipados de los controladores, metadatos de pantalla, sensores y SoC, enlaces de referencia inertes, recomendaciones de actualización y orientación sobre el acceso.
- **Controlador**. Código compilado que comprueba o utiliza una API de Android, un nodo de dispositivo, una clase de sysfs, un comando del servicio auxiliar u otro mecanismo acotado.

Esta separación establece un límite de seguridad y mantenimiento. Un perfil importado solo puede seleccionar controladores que el núcleo en ejecución ya conoce. No puede contener código ejecutable, comandos de shell, verbos del servicio auxiliar, bibliotecas nativas, datos de ioctl ni un protocolo nuevo. Los enlaces HTTPS de producto y referencia solo se muestran. Nunca se consultan ni se interpretan como datos de aprovisionamiento. Un mecanismo nuevo sigue requiriendo que se implemente y se publique en ha-paneld por el procedimiento habitual. Una vez que esté en el catálogo, otros paneles podrán seleccionarlo mediante YAML.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Un perfil resuelto por cada ejecución del servicio

El servicio en primer plano resuelve un perfil al arrancar y proporciona el mismo resultado inmutable a los sensores, los controladores de hardware, la interfaz HTTP y las entidades de Panel Assistant. Por tanto, activar un perfil requiere reiniciar el servicio. Cambiar algunos campos en caliente haría que los controladores de larga duración, los escuchadores de evdev y las entidades de Home Assistant discreparan sobre el panel.

La activación nativa en el panel, tal como se realiza desde la página independiente **Perfil** de la versión publicada 1.0, sigue este orden.

1. Analizar y validar el YAML no confiable sin cambiar el estado en ejecución.
2. Mostrar el hash exacto del candidato, los resultados de compatibilidad y coincidencia, los riesgos y las diferencias respecto a la revisión activa.
3. Guardar una revisión inmutable e inactiva. Guardar o importar por sí solo nunca cambia la selección.
4. Cuando se solicita la activación explícita, registrar la revisión exacta y la generación deseadas, devolver la respuesta HTTP y reiniciar el servicio.
5. Resolver y construir todos los controladores a partir de esa revisión.
6. Dar la activación por correcta solo cuando el arranque alcanza el punto de verificación requerido.
7. Si falla la resolución o el arranque, o el servicio no llega a iniciarse, seleccionar la última revisión que funcionó y reiniciar de forma conservadora.

En el paso 4, la respuesta HTTP se devuelve _antes_ de reiniciar. Así, quien hizo la solicitud recibe el resultado antes de que se cierre la conexión.

La app del panel mantiene disponible la administración local si falla un perfil. Si no se puede usar ningún perfil específico instalado para el panel, ha-paneld normalmente resuelve el perfil integrado de respaldo `generic.yaml`. Si ese perfil integrado falta o está dañado, un contrato de emergencia sin capacidades mantiene disponible la administración local sin dar por supuesto que el hardware sea compatible.

Con las versiones de desarrollo compatibles de Panel Assistant 1.1, Home Assistant aloja la biblioteca de perfiles administrados. **Comprobar** permite previsualizar el YAML sin guardar en el panel elegido. **Guardar perfil** almacena una revisión en la biblioteca y puede actualizar la revisión que siguen los paneles asignados. Una excepción para un panel tiene prioridad sobre el ajuste predeterminado compartido del tipo. La entrega sigue pasando por la validación del panel y la activación que requiere reiniciar. **Recuperación** es independiente de la biblioteca, y una asignación central o una política predeterminada puede prevalecer sobre una acción de recuperación o impedirla.

<a id="sources-and-immutability"></a>

## Origen de las revisiones e inmutabilidad

Las revisiones integradas se incluyen en el APK y no se pueden editar ni eliminar. Al editar una se crea una copia local completa, de modo que el archivo local no depende de ningún estado modificable oculto en la copia integrada. Los archivos integrados están en el repositorio de ha-paneld, en [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

En el panel, las revisiones importadas se guardan por ID de perfil estable y por el SHA-256 en minúsculas del YAML exacto. Los tokens de vista previa vinculan la importación nativa a los bytes inspeccionados. Las generaciones del catálogo nativo impiden que una operación desactualizada seleccione otra revisión después de que otro administrador cambie el catálogo.

El panel resuelve una revisión fijada expresamente o una coincidencia automática. Guardar una revisión inactiva en el panel no cambia la selección.

<a id="matching"></a>

## Coincidencia

La coincidencia automática es una operación pura limitada a datos inmutables de la compilación: el modelo y el dispositivo de compilación de Android, la propiedad de versión del producto del fabricante y el identificador visible de la compilación de Android (`ro.build.display.id`, que en el YAML del perfil se compara como `build_display`). No sondea sysfs ni ejecuta comandos privilegiados.

Las identidades exactas de producto de los perfiles integrados se evalúan antes que las alternativas integradas de plataforma de referencia, como `px30`, `rk3326`, `rk3566` y `rk3576`, porque fabricantes distintos pueden usar el mismo SoC. El mecanismo de resolución compara primero la prioridad más alta de los grupos coincidentes y después la del perfil. Si los mejores candidatos empatan en ambos niveles, se selecciona por seguridad el perfil integrado Generic, o el contrato de emergencia sin capacidades si ese recurso no está disponible. Estas dos prioridades permiten incluir en un perfil tanto una identidad exacta como una alternativa de compatibilidad de menor prioridad, sin que la regla más amplia tenga preferencia sobre la regla exacta de otro producto. Las reglas de coincidencia locales y comunitarias solo sirven como evidencia en la vista previa y nunca intervienen en la selección automática. Una revisión local solo puede sustituir a la detección integrada mediante activación explícita. Una vez fijada, el panel conserva esa revisión exacta aunque más adelante se importe otra.

El mecanismo de resolución sigue este orden.

1. Usa la revisión que se haya fijado explícitamente, si existe.
2. En caso contrario, lee los datos inmutables de la compilación y reúne los perfiles integrados cuya identidad exacta de producto o alternativa de plataforma coinciden.
3. Ordena los candidatos por la prioridad más alta de los grupos coincidentes y, después, por la prioridad del perfil.
4. Recurre al perfil integrado `generic.yaml` si no hay coincidencias o los mejores candidatos empatan exactamente.
5. Recurre al contrato de emergencia sin capacidades si el perfil integrado Generic falta o no es válido.

Ante cualquier incertidumbre se desciende a Generic y después al contrato de emergencia, sin suponer qué hardware hay.

Las estrategias con nombre del núcleo pueden derivar un pequeño conjunto de valores acotados a partir de esos mismos datos, como una variante de producto que cambia la etiqueta de modelo local o la densidad recomendada. El esquema no admite scripts de uso general, expresiones arbitrarias ni secciones de modificaciones condicionales. Los perfiles pueden incluir una calibración de proximidad medida, con observaciones sin objetos cerca y con objetos próximos, además de un patrón validado de gesto con la mano. El sistema sigue comprobando la fuente en ejecución antes de usarla.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Qué se comprueba en tiempo de ejecución

Un perfil declara **capacidades candidatas y peculiaridades**. El controlador funcional sigue comprobando el hardware en tiempo de ejecución si la plataforma ofrece una forma fiable de hacerlo. El perfil indica dónde o cómo buscar y la comprobación determina si la interfaz existe y es accesible.

Algunos datos no se pueden detectar de forma genérica y deben declararse en el perfil: el modelo de SoC y la clase de núcleos de la CPU, un nodo específico para la retroiluminación de los botones, una asignación de botones evdev, el comportamiento de un sensor con un firmware concreto, la densidad física en ppp o el ID de un artefacto de actualización del núcleo que se sabe que funciona. La URL, la versión y el hash del firmante del artefacto se mantienen compilados en el núcleo. El YAML no los proporciona. Al compartir un perfil, esos datos deben estar respaldados por evidencia y ser compatibles.

- **Generic es conservador.** Se pueden observar los sensores estándar de Android, los reguladores de frecuencia de CPU disponibles y otras vías seguras. Los relés, los botones evdev, las radios del fabricante, los chips de climatización, los artefactos de actualización y las rutas privilegiadas siguen ausentes hasta que los declara un perfil revisado.
- **Declarar una capacidad no concede permisos.** Un controlador que requiere root no está disponible si fallan las comprobaciones de `su` o del servicio auxiliar en ejecución.
- **Si una capacidad falla, se reduce la funcionalidad.** La interfaz y los diagnósticos distinguen una declaración de la disponibilidad real y de la ausencia de una vía de acceso con los permisos necesarios.
- **Un perfil nunca amplía el protocolo del servicio auxiliar.** Los comandos de root y del servicio auxiliar siguen compilados, autenticados, limitados a una lista de permitidos y acotados con independencia del YAML.

<a id="generic-passive-draft"></a>

## Borrador pasivo de Generic

Un panel no reconocido puede exportar un borrador basado solo en evidencia pasiva. Para generarlo se leen la huella inmutable y observaciones acotadas de Android. No se debe escribir en el hardware, cambiar ajustes, ejecutar `su`, invocar el servicio auxiliar ni realizar sondeos activos exploratorios.

El borrador contiene deliberadamente valores desconocidos o marcados como TODO. Su finalidad es proporcionar a los autores de la comunidad un punto de partida seguro y reproducible, sin convertir nombres de archivo y afirmaciones comerciales en capacidades confirmadas. Consulta [Empezar con Generic](/es/reference/profiles/#empezar-con-generic).

<a id="schema-and-compatibility"></a>

## Esquema y compatibilidad

El descriptor del esquema de perfiles y el catálogo de controladores son contratos tipados que mantiene el sistema en ejecución y que se usan para validar. La página independiente **Perfil** de la versión 1.0 ofrece esta información. En el editor de desarrollo 1.1, el panel seleccionado proporciona su esquema y valida el YAML. Los campos normales desconocidos no superan la validación, los ID de controladores y recetas requeridos deben existir en el núcleo en ejecución y el esquema 2 es el único formato de documento admitido. Las revisiones del esquema 1 ya guardadas en el panel aún se pueden identificar, exportar y eliminar, pero no se pueden activar ni usar para revertir.

La versión de contenido del perfil es independiente del esquema del documento. Los perfiles instalados se vuelven a validar tras actualizar la aplicación. Una revisión local incompatible no puede sustituir a un perfil activo que funciona correctamente.

<a id="risks-highlighted-before-import"></a>

## Riesgos que se señalan antes de importar

La validación distingue los comportamientos con consecuencias importantes de los metadatos ordinarios. La vista previa señala las rutas controladas por root, las escrituras en relés o GPIO, las lecturas y las capturas exclusivas de evdev, las solicitudes recomendadas de deshabilitación de paquetes, los metadatos de artefactos WebView antiguos y cualquier perfil local que sustituya una coincidencia integrada. Estas indicaciones sirven para revisar, sin conceder permisos. La activación sigue requiriendo que se confirme una revisión exacta y cada controlador conserva sus propias comprobaciones en ejecución y su validación de parámetros.

:::note
Consulta la [postura de seguridad](/es/reference/security/) para conocer los límites de confianza en ejecución de la importación de perfiles, el servicio auxiliar root, `su` y la interfaz HTTP de la red local.
:::
