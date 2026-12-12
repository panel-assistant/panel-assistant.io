---
title: Perfiles de panel en tiempo de ejecución
description: Cómo describen los perfiles un modelo de panel Android de pared y cómo escribirlos, probarlos y activarlos.
sidebar:
  label: Resumen
  order: 0
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Los perfiles describen lo especial de un modelo de panel Android de pared: cómo lo reconoce ha-paneld, qué controladores de hardware compilados puede usar, las características conocidas de pantalla y sensores y las variantes dependientes del firmware. Son archivos YAML legibles que puedes inspeccionar, exportar, editar, importar y activar desde una instalación de ha-paneld en marcha, sin recompilar la app Android.

Esta es la guía práctica de creación. Consulta la [referencia de formato y compatibilidad](/es/reference/profiles/format/) para el modelo documental, [pruebas y resolución de problemas](/es/reference/profiles/testing/) antes de activar controles de hardware y la [guía para compartir y contribuir](/es/reference/profiles/sharing/) antes de publicar. Hay un catálogo claramente separado de [perfiles de la comunidad](/es/reference/profiles/community/): se importan manualmente y no son soporte incluido.

Los perfiles incluidos con la app están en el repositorio de ha-paneld, en [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Página Perfil del panel en la versión 1.0, con el YAML de una revisión incluida en el editor, distintivos de revisión de recomendaciones de desactivación de paquetes, rutas root y metadatos de artefactos WebView, y los datos observados del dispositivo debajo](/screenshots/ui-profile-dark.png)

## Qué puede hacer un perfil

Un perfil puede seleccionar controladores y transformaciones ya incluidos en ha-paneld y aportar sus parámetros tipados. Puede describir datos del hardware, reglas de coincidencia, variantes de firmware, recomendaciones de pantalla, capacidades candidatas y el nivel de autoridad de Android que puede ser útil.

No puede añadir código ejecutable, comandos de shell, verbos del demonio auxiliar, ioctls del kernel, bibliotecas nativas ni protocolos de hardware nuevos. Si un panel necesita un mecanismo que no figure en el editor o la referencia de formato, primero debe implementarse y revisarse en ha-paneld. Este límite mantiene inspeccionable un YAML intercambiado e impide que se convierta en un script root arbitrario.

Los perfiles tampoco otorgan autoridad. Un controlador privilegiado sigue sin estar disponible si no funciona su vía de acceso en vivo. Consulta [Autoridad: Android estándar y vías privilegiadas](#autoridad-android-estándar-y-vías-privilegiadas).

## Inicio rápido sin entorno de desarrollo

Necesitas una instalación de ha-paneld con perfiles y un navegador. No necesitas Android Studio, Gradle, el SDK de Android ni una copia del repositorio.

**Versión publicada 1.0 de la app del panel.** Usa la página independiente **Perfil** del panel.

1. Abre la página de dispositivo del panel en Home Assistant, selecciona **Visitar** y abre **Perfil**. Para conectar directamente, usa el puerto HTTP que declara el panel (`http://<panel-ip>:8888/profiles` con el predeterminado).
2. Si ha-paneld ya reconoce el panel, usa **Exportar** para conservar la revisión activa exacta. Los perfiles incluidos son inmutables. **Bifurcar** crea una copia local autónoma para editarla.
3. Si el panel usa **Generic**, selecciona **Generar borrador del dispositivo**. El borrador incluye la huella y marca de forma explícita los valores desconocidos o pendientes (TODO). No presupone hardware que requiera privilegios ni ejecuta sondeos activos.
4. Asigna un ID estable en minúsculas y una versión, completa la procedencia y compatibilidad y empieza con reglas exactas. Usa el [ejemplo siguiente](#ejemplos) y la [referencia de formato](/es/reference/profiles/format/).
5. Usa **Importar** y **Validar YAML** para previsualizar el candidato. Revisa la huella, las rutas de controladores y hardware, los cambios en las entidades de Home Assistant y los permisos necesarios.
6. Selecciona **Guardar revisión** para almacenar una revisión local inmutable e inactiva.
7. Sigue la [lista de pruebas](/es/reference/profiles/testing/). Asegúrate de que haya alguien físicamente presente para los cambios de pantalla, entrada, LED, relé, paquetes u otros comportamientos privilegiados. **Activar** exige confirmar la revisión exacta y reinicia la app del panel.
8. Tras reiniciar, confirma la revisión activa, las capacidades y las entidades de Home Assistant que esperabas y prueba **Revertir**. Si falla la activación, el panel puede volver a la última revisión que funcionaba.

**Compilaciones de desarrollo de Panel Assistant 1.1 con una app del panel compatible.** En Home Assistant, abre **Todos los paneles** → **Perfiles**. La app del panel compatible con 1.1 muestra indicaciones en la página integrada cuando se usa con integraciones anteriores.

1. Pega el YAML en el editor. Elige el panel de destino en **Comprobar en** y selecciona **Comprobar**. Antes de guardar, revisa la validación y la comparación que devuelve el panel. Esta comprobación deja intactos tanto la biblioteca como el panel en ejecución.
2. Selecciona **Guardar perfil** para almacenar la revisión en Home Assistant. Hay que asignar un perfil independiente nuevo para que el panel lo use. Guardar una actualización de un perfil compartido puede actualizar automáticamente los paneles que lo tienen asignado, incluso los que estaban desconectados cuando vuelvan a conectarse.
3. Con alguien físicamente presente, usa el botón **Probar en** que indica el nombre del panel seleccionado para probar un perfil independiente. Cuando vuelva la app, comprueba la revisión en ejecución y las capacidades. Elige el panel en **Herramientas del panel** y abre **Recuperación** para ver las acciones disponibles. Una asignación central o una política predeterminada puede prevalecer sobre una acción de recuperación o impedirla.

Conserva el YAML exportado como fuente intercambiable, junto con su procedencia y los resultados de las pruebas de hardware por etapas.

## Ejemplos

[`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) usa el esquema público de perfiles. Es material didáctico, no una afirmación de que exista ese hardware ficticio. Es un punto de partida conservador con Android estándar que no activa protocolos de fabricante, rutas root/auxiliar, relés, entrada evdev, artefactos de actualización, estados deseados de paquetes ni recetas de aprovisionamiento.

Cambia el ID, la procedencia, la huella exacta, el firmware probado y las limitaciones antes de comprobarlo en un panel real. Para probarlo, guárdalo como revisión inactiva en la página **Perfil** de la versión 1.0 o como perfil independiente en el editor de desarrollo **Perfiles** de la versión 1.1. Una coincidencia por sí sola no asigna un perfil de la comunidad.

Como ejemplos completos de producción, exporta un perfil incluido e inmutable desde un panel o lee los [YAML incluidos](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Usan el mismo esquema, pero pueden seleccionar controladores privilegiados compilados y artefactos controlados por el núcleo que no debes copiar sin pruebas de hardware.

## Ciclo de vida del perfil

ha-paneld trata el contenido como revisiones inmutables en vez de un objeto de ajustes activo editable. El ciclo de vida que se describe a continuación corresponde al catálogo nativo y al estado de arranque del panel, incluido el flujo independiente de la versión publicada 1.0.

- **Incluido**: incluido con ha-paneld e inmutable. Puede exportarse o bifurcarse.
- **Local inactive revision**: importado o creado, validado y guardado en este panel, pero sin uso por los controladores activos.
- **Pending**: la revisión exacta fue aceptada para activarse y el servicio se está reiniciando.
- **Activo**: revisión que construyó los sensores, controladores de hardware, modelo de capacidades de la interfaz y superficie de descubrimiento de Home Assistant actuales.
- **Last-known-good**: selección anterior probada, conservada para recuperación y reversión manual tras completar el inicio de una revisión nueva.
- **Auto-rolled-back**: candidato cuya activación falló y que fue sustituido automáticamente por la última revisión conocida como correcta.

Al guardar se vincula una revisión inmutable al YAML exacto de su vista previa de validación. La activación y la eliminación también comprueban la generación del catálogo; si otro navegador o administrador ha modificado el catálogo, esas operaciones basadas en un estado obsoleto se rechazan. Actualiza la página y vuelve a comparar antes de actuar sobre el nuevo estado.

Borrar una revisión local inactiva no cambia el panel activo. No retires una revisión activa o last-known-good hasta disponer de otra vía de recuperación válida.

**Usar selección automática** devuelve un panel fijado a la coincidencia de huellas de los perfiles incluidos en el siguiente reinicio controlado. Las revisiones importadas y comunitarias nunca participan en esa elección automática; solo están disponibles para activación explícita y fijada.

## Empezar con Generic

`Generic` es la alternativa conservadora para un panel desconocido. Usa comprobaciones normales de capacidades Android y sondeos seguros en ejecución, pero deliberadamente no inventa hardware del fabricante, botones evdev, relés, radios, chips de climatización, artefactos de actualización ni acciones sobre paquetes.

Por eso es el punto de partida adecuado para crear perfiles comunitarios:

1. En la página **Perfil** de la versión publicada 1.0, usa **Generar borrador del dispositivo** para obtener los datos exactos del modelo de compilación, el dispositivo de compilación y la versión del producto disponibles para ha-paneld, además de determinadas observaciones pasivas. Revisa el informe pasivo independiente, de alcance limitado y depurado de datos sensibles, antes de compartir tus evidencias.
2. Revisa y elimina datos sensibles antes de compartir. El informe se diseña para soporte, pero el autor sigue siendo responsable de retirar nombres y direcciones de panel, datos de Home Assistant, credenciales y contenido del panel de control.
3. Añade primero identidad y procedencia. Usa un ID estable en minúsculas con prefijo de autor u organización, como `org.example.wallpanel-x1`, una versión inicial, autor/fuente/licencia, madurez, intervalo de firmware probado y limitaciones conocidas.
4. Añade reglas de huella estrechas y exactas. Un modelo del fabricante o prefijo de versión suele ser más seguro que un alias amplio de SoC como `px30`, `rk3326`, `rk3566` o `rk3576`, compartido por paneles no relacionados.
5. Omite las capacidades desconocidas o márcalas explícitamente como desconocidas. Un nombre de archivo, anuncio comercial o controlador del kernel compilado en el firmware no demuestra que exista hardware real ni que una app Android pueda acceder a él.
6. Añade una capacidad respaldada por pruebas cada vez; valida, compara y prueba antes de continuar.

El borrador es deliberadamente pasivo y de solo lectura. No conviertas comandos exploratorios ni experimentos root puntuales en campos del perfil. Si hace falta un nuevo sondeo activo o controlador, propón una implementación acotada de ha-paneld con validación y pruebas propias.

## Identificar un panel con seguridad

La coincidencia es una decisión de seguridad, no solo comodidad. Una coincidencia incorrecta puede seleccionar un controlador inadecuado o atribuir capacidades de otro producto con la misma placa de referencia.

Prefiere la identidad exacta en este orden:

1. modelo del fabricante o nombre de dispositivo único del producto;
2. formato exacto de versión del producto o prefijo estrictamente anclado;
3. combinación de campos de compilación independientes;
4. alias amplio de SoC/plataforma de referencia solo como alternativa deliberada de compatibilidad.

Asigna a cada grupo exacto una prioridad de rama mayor que a su alternativa amplia. ha-paneld compara primero la prioridad del grupo coincidente y después la del perfil; un empate exacto entre perfiles incluidos falla de forma segura a Generic. Las prioridades reproducen un orden deliberado, pero no sustituyen una huella precisa.

Las revisiones comunitarias e importadas nunca participan en la selección automática nativa del panel, aunque la coincidencia sea exacta. La coincidencia ayuda al administrador a evaluar el archivo. En el flujo independiente, solo la activación explícita fija la revisión local y el hash exactos. Un panel administrado sigue el perfil de la biblioteca que tiene asignado o el ajuste predeterminado compartido que le corresponde.

Usa un campo de estrategia con nombre controlado por el núcleo para una diferencia admitida dentro de una familia, como una etiqueta de producto o regla de densidad. El formato no incluye un lenguaje general de expresiones ni parches arbitrarios de variantes. La escala, polaridad y comportamiento binario o de rango de proximidad quedan fuera de las estrategias del perfil. Un perfil puede incluir una calibración medida en `sensors.proximity_calibration`, sujeta a las comprobaciones que el sistema hace sobre la fuente en ejecución. Usa perfiles separados si las estrategias disponibles no describen una diferencia real de adquisición, controlador, límite de privilegios o recuperación.

## Autoridad: Android estándar y vías privilegiadas

Los perfiles describen mecanismos candidatos; los sondeos en vivo deciden si el panel activo puede usarlos.

### Android estándar

Empieza aquí. Mostrar el panel de control, emparejar Panel Assistant y usar sensores, brillo, audio, navegación e interfaz web normales de Android no requiere root. Un perfil nuevo debe demostrar identidad y comportamiento Android estándar antes de añadir un controlador privilegiado.

### Root del fabricante o auxiliar de ha-paneld

Un controlador compilado puede necesitar una vía `su` operativa del fabricante o el auxiliar root instalado por separado. Declarar el requisito no crea la vía, instala el auxiliar ni amplía su lista permitida. El auxiliar solo acepta comandos compilados y acotados y autentica al interlocutor; un perfil aporta parámetros validados, nunca texto de comandos.

No recomiendes rootear un dispositivo suministrado sin root solo para satisfacer un perfil. Documenta honestamente las funciones reducidas. Consulta [Acceso root](/es/hardware/guides/root-access/) para el hardware.

## Actualizar un perfil instalado

Las versiones del contenido y del esquema resuelven problemas distintos. Incrementa la versión del perfil cuando cambien el conocimiento del hardware o el comportamiento. La del esquema solo cambia cuando ha-paneld cambia el lenguaje documental.

Antes de guardar, compara con la revisión activa y lee el informe de compatibilidad. Si es un perfil compartido en el editor de desarrollo 1.1, comprueba el cambio antes de guardarlo, porque los paneles asignados pueden adoptar la nueva revisión automáticamente. Una actualización de ha-paneld vuelve a validar los perfiles instalados antes de usarlos. Un archivo que requiere un núcleo más reciente, un controlador no disponible o un esquema futuro no admitido no se puede activar.

Trata un cambio de coincidencias, controlador privilegiado, ruta, variante de firmware, estado deseado de paquetes, receta o artefacto de actualización controlado por el núcleo como significativo para el comportamiento aunque el diff YAML sea pequeño. Repite las pruebas pertinentes e incrementa la versión.

## Próximos pasos

- [Formato y compatibilidad de perfiles](/es/reference/profiles/format/)
- [Pruebas y resolución de problemas](/es/reference/profiles/testing/)
- [Compartir y contribuir perfiles](/es/reference/profiles/sharing/)
- [Arquitectura de perfiles de dispositivo](/es/reference/profiles/architecture/)
- [Postura de seguridad](/es/reference/security/)
- [Hardware de paneles](/es/hardware/)
