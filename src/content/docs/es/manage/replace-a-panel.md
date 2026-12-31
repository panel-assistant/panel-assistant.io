---
title: Sustituir un panel averiado
description: Sustituye un panel de pared que ha dejado de funcionar y conserva los ID de entidad, el historial y la mayoría de las automatizaciones.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

El panel nuevo puede usar los ID de entidad del antiguo. Así conservarás tus paneles de control, la mayoría de las automatizaciones y el historial.

:::caution
No elimines todavía el panel antiguo. En Panel Assistant 1.0, al eliminarlo también se eliminan sus copias de seguridad.
:::

¿No sabes si se ha averiado? Prueba primero a [recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Sustituir el panel antiguo por el nuevo

A partir de Panel Assistant 1.1.0-rc2, el nuevo panel puede heredar el nombre, el área, las entidades, el historial y las automatizaciones del antiguo.

1. Apaga el panel antiguo. Si está conectado directamente a la red eléctrica, corta la corriente con el interruptor automático antes de cambiar los paneles.
2. Espera a que el panel antiguo aparezca como no disponible en Home Assistant.
3. [Añade el nuevo panel](/es/install/installing-ha-paneld/) a través de la red. En **¿Este panel sustituye a otro?**, elige el panel antiguo y confirma.
4. En la barra lateral de Panel Assistant, abre **Todos los paneles** y luego **Copias de seguridad**. En la tarjeta del panel, restaura una copia de seguridad anterior al cambio. El [paso 6](#6-restore-the-settings) indica cuándo omitir este paso.

Si Home Assistant no te hace esa pregunta o si instalas por USB, sigue en su lugar las secciones numeradas que aparecen a continuación.

<a id="1-write-down-its-details"></a>

## 1. Anota los datos del panel

En la página del dispositivo del panel antiguo en Home Assistant, anota:

- su nombre, su área y los ID de entidad que usas, que encontrarás en los ajustes de cada entidad
- las automatizaciones, los scripts y las escenas que aparecen en esa página
- las entidades que renombraste, ocultaste o habilitaste, los relés que se muestran como luz, cerradura o ventilador y los ayudantes

¿Ya lo has eliminado? Edita las automatizaciones, los scripts y las tarjetas de los paneles de control para encontrar sus ID de entidad. Anota cuáles muestran un dispositivo desconocido.

<a id="2-save-its-last-backup"></a>

## 2. Guarda su última copia de seguridad

En Panel Assistant 1.1, omite este paso. Las copias de seguridad se conservan durante 30 días después de eliminar el panel.

En la versión 1.0, copia la carpeta `panel_assistant/backups` de la carpeta de configuración de Home Assistant a tu ordenador. Puedes hacerlo con una aplicación para compartir archivos disponible en **Ajustes**, **Aplicaciones**. Mantén la copia en privado, ya que contiene datos de inicio de sesión.

¿No tienes una copia de seguridad? Puedes volver a configurar los ajustes a mano.

<a id="3-delete-the-old-panel"></a>

## 3. Elimina el panel antiguo

Ve a **Ajustes**, **Dispositivos y servicios**, **Panel Assistant**. Abre el menú de tres puntos del panel antiguo y elige **Eliminar**.

<a id="4-add-the-new-panel"></a>

## 4. Añade el panel nuevo

Si el panel está conectado directamente a la red eléctrica, corta la corriente con el interruptor automático antes de sustituirlo. Después, [añade el panel nuevo](/es/install/installing-ha-paneld/). En el asistente de configuración:

- **Nombre descriptivo:** usa el nombre que aparece en los ID de entidad antiguos. En `sensor.hallway_wall_panel_temperature`, el área es Hallway y el nombre es Wall Panel.
- **Área:** elige el área anterior solo si aparece delante del nombre completo en los ID antiguos. En `sensor.porch_panel_temperature`, el nombre es Porch Panel y no hay área. En caso contrario, deja este campo vacío tanto aquí como en la ventana final de Home Assistant y asigna el área después del paso 6.

<a id="5-check-the-entity-ids"></a>

## 5. Comprueba los ID de entidad

Si no coinciden con los que anotaste, abre la página del dispositivo del panel nuevo:

1. Asigna el área si falta, salvo que en el paso 4 se indicara que la dejaras vacía.
2. Abre el menú de tres puntos y elige **Volver a crear los ID de entidad**. Verás los ID nuevos antes de que se haga ningún cambio.
3. Si así recuperas más ID antiguos, elige **Actualizar**. Si no, elige **Cancelar**.
4. Cambia los ID que aún no coincidan en los ajustes de cada entidad.

<a id="6-restore-the-settings"></a>

## 6. Restaura los ajustes

Omite este paso si el panel nuevo es de otro modelo y elegiste a mano el perfil de hardware del antiguo.

- **1.1:** en la barra lateral de Panel Assistant, abre **Todos los paneles**, **Copias de seguridad**. En la tarjeta del panel nuevo, elige **Restaurar desde otro panel**. Si no aparece esa opción o el panel antiguo, configura los ajustes a mano.
- **1.0:** elige el panel nuevo en la barra lateral de Panel Assistant y luego **Instalar**. En **Copia de seguridad y restauración**, elige el archivo más reciente cuya vista previa muestre el panel antiguo y luego **Restaurar este paquete ahora**.

<a id="7-redo-the-rest"></a>

## 7. Vuelve a configurar el resto

Al eliminar el panel antiguo, Home Assistant también elimina:

- los nombres, iconos y etiquetas que asignaste a sus entidades y los ajustes que determinan cuáles están ocultas o habilitadas
- tu selección de lo que puede usar Assist, así que comprueba que no se haya vuelto a exponer nada privado
- la configuración de los relés que se muestran como luz, cerradura o ventilador y algunos ayudantes

Las automatizaciones y los scripts que usan el panel como dispositivo también dejan de funcionar, algunos **sin previo aviso**. Abre cada uno, elige el panel nuevo y guarda los cambios.
