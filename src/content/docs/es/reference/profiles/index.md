---
title: Perfiles de panel en tiempo de ejecución
description: Cómo escribir, probar y activar un perfil para un modelo de panel Android de pared.
sidebar:
  label: Resumen
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Un perfil es un archivo de texto YAML. Indica a la app del panel, ha-paneld, cómo reconocer un modelo de panel y qué controladores integrados puede usar.

- **Panel Assistant 1.1 con la app del panel 1.1:** [usa el editor de Perfiles en Home Assistant](#panel-assistant-11).
- **App del panel 1.0:** [usa la página Perfil del panel](#panel-app-10).

Para ver la versión de la app del panel, abre `http://<panel-ip>:8888/diag` y consulta la línea `ha-paneld`.

Lee primero la [lista de pruebas](/es/reference/profiles/testing/). Debe haber alguien junto al panel en cada prueba de hardware o de paquetes.

## Panel Assistant 1.1

1. En Home Assistant, abre **Todos los paneles** → **Perfiles**.
2. Empieza a preparar tu perfil. No pegues nada sobre el perfil que aparece al abrir la página, ya que podría estar en uso.
   - **Nuevo:** selecciona **Nuevo perfil** y sustituye el texto inicial por tu YAML o por un [ejemplo](#examples).
   - **Modificar uno existente:** ábrelo, selecciona **Editar una copia** y modifica la copia. Busca el ajuste que quieres cambiar en la [referencia de formato](/es/reference/profiles/format/#fields).
3. En **Comprobar en**, elige el panel y selecciona **Comprobar**. Revisa la validación y la comparación. Todavía no cambia nada.
4. Guardar un cambio en un perfil compartido puede actualizar todos los paneles que lo tienen asignado, también los que estén desconectados, en cuanto vuelvan a conectarse.

   Selecciona **Guardar perfil** para almacenarlo en Home Assistant. Debes asignar el perfil nuevo o copiado a un panel para que lo use.

5. Con alguien junto al panel, usa el botón **Probar en** que indica el nombre del panel para probar el perfil nuevo o copiado.
6. Cuando vuelva la app, comprueba la revisión en ejecución y las capacidades.

Para volver atrás, busca el panel en **Tus paneles** y elige **Automático** o el perfil que usaba antes. La opción **Volver al último perfil que funcionaba**, en **Recuperación**, permanece desactivada mientras el panel tenga un perfil que hayas elegido para él.

<a id="panel-app-10"></a>

## App del panel 1.0

1. Abre la página del dispositivo del panel en Home Assistant, selecciona **Visitar** y abre **Perfil**. También puedes usar el puerto HTTP que indica el panel, por defecto `http://<panel-ip>:8888/profiles`.
2. Si ha-paneld reconoce el panel, selecciona **Exportar** para conservar el perfil activo y luego **Bifurcar** para crear una copia editable. Si el panel usa **Generic**, sigue las instrucciones de [Empezar con Generic](#starting-from-generic).
3. Usa la [referencia de formato](/es/reference/profiles/format/) para añadir un ID estable en minúsculas, una versión y datos de procedencia y compatibilidad. Empieza con reglas de [coincidencia](#matching) exactas.
4. Usa **Importar** y **Validar YAML** para previsualizar el perfil. Revisa los problemas de validación, las etiquetas de riesgo y las diferencias con el perfil activo, incluidas las reglas de coincidencia, los controladores y las rutas de hardware.
5. Selecciona **Guardar revisión**. La revisión guardada queda inactiva y no se puede editar.
6. Con alguien junto al panel, selecciona **Activar** y confirma la revisión exacta. La app del panel se reinicia.
7. Comprueba la revisión activa, las capacidades y las entidades de Home Assistant y luego prueba **Revertir**. Si falla la activación, el panel puede volver a la última revisión que funcionaba.

<a id="starting-from-generic"></a>

## Empezar con Generic

`Generic` es el perfil que se usa cuando ha-paneld no reconoce un panel. Usa comprobaciones habituales de Android y sondeos seguros. No presupone que el panel tenga hardware específico del fabricante, como relés, botones o radios.

1. En la página **Perfil** de la versión 1.0, selecciona **Generar borrador del dispositivo**. El borrador registra la huella del panel y marca los valores desconocidos.
2. El borrador se abre en modo de solo lectura. Selecciona **Copiar borrador para editar**.
3. Añade un ID con un prefijo de autor u organización, como `org.example.wallpanel-x1`. Añade la versión, el autor, la fuente, la licencia, el nivel de madurez, el intervalo de versiones de firmware probadas y las limitaciones conocidas.
4. Define una [regla de coincidencia](/es/reference/profiles/format/#match-rules) para el modelo exacto del fabricante o la versión exacta del producto. Evita nombres de chips como `px30`, `rk3326`, `rk3566` o `rk3576`, que pueden compartir paneles sin relación entre sí.
5. Omite el hardware desconocido o márcalo como desconocido. Un nombre de archivo, un anuncio de una tienda o un controlador del kernel no demuestran que exista ese hardware.
6. Añade una capacidad cada vez, con evidencias de las [etapas de prueba](/es/reference/profiles/testing/#staged-test-sequence). Sigue los pasos 4 a 7 de [App del panel 1.0](#panel-app-10) para cada capacidad antes de añadir la siguiente.

Antes de compartir un borrador o informe, elimina los nombres y direcciones de los paneles, los datos de Home Assistant, las credenciales y el contenido del panel de control. Consulta [Privacidad y eliminación de datos sensibles](/es/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Ejemplos

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) es un punto de partida para un panel ficticio. Cambia el ID, la procedencia, la huella, el firmware probado y las limitaciones antes de comprobarlo.
- Los [perfiles incluidos](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) son ejemplos completos. No copies sus controladores privilegiados ni sus artefactos de actualización sin pruebas de hardware.
- Los [perfiles de la comunidad](/es/reference/profiles/community/) son archivos que importas tú mismo. Esa página indica qué comprobar antes de usar uno.

<a id="what-a-profile-can-do"></a>

## Qué puede hacer un perfil

Un perfil puede definir reglas de coincidencia, datos del hardware, variantes de firmware, recomendaciones de pantalla y parámetros para los controladores ya incluidos en ha-paneld.

Un perfil no puede añadir código ejecutable, comandos de shell, verbos del demonio auxiliar, ioctls del kernel, bibliotecas nativas ni protocolos de hardware nuevos.

Un perfil no concede acceso root ni instala el auxiliar root. Un controlador privilegiado sigue sin estar disponible si el acceso que necesita no funciona en el panel en ejecución.

No rootees un panel solo para cumplir los requisitos de un perfil. Los paneles de control, el emparejamiento y los controles habituales de Android funcionan sin [acceso root](/es/hardware/guides/root-access/).

<a id="matching"></a>

## Coincidencia

Una coincidencia incorrecta puede seleccionar un controlador inadecuado. Usa la regla más precisa posible:

1. un modelo del fabricante o nombre en clave exclusivo del producto;
2. un formato exacto de versión del producto o un prefijo estrictamente anclado;
3. una combinación de campos de compilación independientes;
4. un nombre genérico de chip o plataforma de referencia, solo si decides usarlo como último recurso.

Asigna a cada grupo de coincidencia exacta una prioridad mayor que a su alternativa más amplia. Primero se compara la prioridad del grupo y después la del perfil. En caso de empate entre perfiles incluidos, se usa Generic.

El panel nunca selecciona automáticamente un perfil importado o de la comunidad. En un panel independiente, actívalo tú mismo. Un panel administrado usa el perfil que tiene asignado o el perfil predeterminado compartido que le corresponde.

<a id="profile-states-on-the-panel"></a>

## Estados del perfil en el panel

| Estado                             | Significado                                                                                          |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Incluido**                       | Se distribuye con ha-paneld y es de solo lectura. Puedes exportarlo o bifurcarlo.                    |
| **Revisión local inactiva**        | Guardada en este panel, pero sin usar.                                                               |
| **Pendiente**                      | Se ha aceptado para su activación mientras se reinicia el servicio.                                  |
| **Activo**                         | El panel lo está usando.                                                                             |
| **Última revisión que funcionaba** | Selección anterior de funcionamiento probado, conservada para la recuperación y la reversión manual. |
| **Reversión automática**           | Falló la activación y se sustituyó por la última revisión que funcionaba.                            |

**Usar selección automática** hace que un panel con un perfil fijo vuelva a seleccionar entre los perfiles incluidos según las reglas de coincidencia en el siguiente reinicio controlado.

No elimines la revisión activa ni la última que funcionaba hasta disponer de otra vía de recuperación válida.

<a id="updating-an-installed-profile"></a>

## Actualizar un perfil instalado

1. Incrementa la versión del perfil cuando cambien los datos conocidos del hardware o su comportamiento.
2. Compara la actualización con la revisión activa y lee el informe de compatibilidad antes de guardar. En Panel Assistant 1.1, guardar un perfil compartido puede actualizar automáticamente los paneles que lo tienen asignado.
3. Repite las [etapas de prueba](/es/reference/profiles/testing/#staged-test-sequence) pertinentes tras cualquier cambio, por pequeño que sea, en estos elementos:
   - reglas de coincidencia, controladores privilegiados o rutas;
   - variantes de firmware, paquetes, recetas o artefactos de actualización.

ha-paneld vuelve a comprobar los perfiles instalados tras una actualización de la app. Un perfil no puede activarse si requiere una versión más reciente de la app, un controlador no disponible o un esquema no admitido.
