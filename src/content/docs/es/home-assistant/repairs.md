---
title: 'Reparaciones'
description: 'Cómo resolver cada aviso de reparación de Panel Assistant en Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Abre **Ajustes → Sistema → Reparaciones** en Home Assistant y elige el mensaje de Panel Assistant. **Más información** abre la sección correspondiente más abajo. Si no la hay, sigue las instrucciones del aviso de reparación.

Si ningún aviso de reparación explica el problema, consulta [Solución de problemas](/es/manage/troubleshooting/).

<a id="quitar-panel-assistant-de-panel"></a>

<a id="remove-panel-assistant-from-panel"></a>

## Eliminar Panel Assistant de &lt;panel&gt;

Nada cambiará en el panel hasta que confirmes.

- **Para conservar la aplicación:** elige **Conservar Panel Assistant**.
- **Para eliminarla:** elige **Eliminar Panel Assistant**, lee [qué implica eliminarla y cómo volver a instalarla](/es/manage/removal-risks/) y selecciona **Enviar**.

Si la eliminación se completa correctamente, también se elimina el panel de Home Assistant. Si el aviso de reparación te pide que autorices a Home Assistant en el panel, hazlo y vuelve a confirmar la eliminación.

<a id="panel-app-too-old"></a>

## La aplicación del panel es demasiado antigua

Abre **Ajustes → Sistema → Actualizaciones** en Home Assistant, instala la actualización de la aplicación para este panel y espera a que vuelva a conectarse. Si no se ofrece ninguna actualización, sigue la [guía para paneles que no se pueden actualizar](/es/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). No instales una versión anterior a modo de prueba.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## El panel sigue usando la aplicación antigua

Panel Assistant 1.0 y versiones posteriores no pueden migrar automáticamente la aplicación antigua ha-paneld. Al sustituirla, el panel pasa a ser un dispositivo nuevo en Home Assistant y su historial empieza de cero.

1. En la interfaz web de la aplicación antigua, abre **Instalar** y usa **Exportar ajustes**. En versiones anteriores a 0.9.5, usa **Exportar paquete** en **Configurar**.

   Guarda el archivo antes de eliminar la aplicación. De forma predeterminada, no incluye contraseñas ni tokens, así que anota los que vayas a necesitar de nuevo.

2. Lee [cómo puede afectar la eliminación al panel](/es/manage/removal-risks/) antes de cambiar la pantalla de inicio. Mantén ADB por red habilitado en el puerto **5555** para que Panel Assistant pueda instalar la nueva aplicación.

   No reinicies el panel entre la eliminación de la aplicación antigua y la instalación de la nueva. Algunas pantallas de inicio no permiten abrir los ajustes de Android. Es el caso de los paneles Shelly Wall Display y de los Sonoff NSPanel Pro con firmware anterior a 4.0.0.

   Necesitas acceder a los ajustes de Android si el panel no está en Panel Assistant o si la versión de la aplicación antigua es anterior a 0.9.8. Comprueba ahora que puedes [abrir los ajustes de Android desde la aplicación antigua](/es/manage/removal-risks/#opening-android-settings-from-ha-paneld). Si no puedes, detente aquí y sigue usando la aplicación antigua.

   Si usaste la aplicación antigua para deshabilitar las aplicaciones del fabricante, abre su página **Instalar** y usa **Restaurar la pantalla de inicio**. En versiones anteriores a 0.9.8, selecciona **Volver a habilitar** junto a cada aplicación en **Paquetes del fabricante** (en **Configurar** en versiones anteriores a 0.9.5).

3. Elimina la aplicación antigua. Si el panel está en Panel Assistant y tiene la versión 0.9.8 o posterior de la aplicación antigua, abre el menú **Configurar** del panel en Home Assistant.

   Elige **Quitar de este panel** y selecciona **Enviar**. Esto desinstala la aplicación antigua y elimina el panel de Home Assistant.

   En caso contrario, o si la eliminación se interrumpe por un error que no puedes resolver, abre los ajustes de Android desde la aplicación antigua. En Aplicaciones, elige primero otra aplicación de inicio como predeterminada. Después, abre ha-paneld y elige **Desinstalar**.

   Si no puedes abrir los ajustes de Android o no hay otra aplicación de inicio que puedas elegir, no desinstales la aplicación antigua. Sigue usándola. No restablezcas el panel.

4. Elimina cualquier entrada de este panel que aún quede en Panel Assistant. Después, [añade el panel](/es/install/installing-ha-paneld/) con la versión actual de Panel Assistant. Cuando te pida una versión, elige la más reciente de la serie 1.0. La versión 1.1.0-rc2 de la aplicación y las posteriores no pueden importar los ajustes de la aplicación antigua.

   Completa los pasos de la página de configuración del panel a la que lleva el enlace, vuelve a Home Assistant y selecciona **Enviar**.

5. En la interfaz web de la nueva aplicación, abre **Instalar**, elige **Importar ajustes…** y selecciona el archivo que exportaste. Revisa los cambios antes de aplicarlos.

   Los ajustes de MQTT no se transfieren. Los valores predeterminados de la aplicación antigua pueden sustituir a los de la nueva, así que revisa el asistente de voz y el filtro de entidades en **Configurar**.

6. Abre **Configurar → Conexión con Home Assistant** y usa **Volver a conectar** junto a **Inicio de sesión en el navegador**. La importación puede borrar parte de los datos de inicio de sesión.

   Comprueba que el panel de control se carga y que el panel aparece conectado en Home Assistant. Después, actualiza las automatizaciones que usan las entidades antiguas.

<a id="panel-permissions"></a>

## Permisos del panel

Algunas funciones del panel no estarán disponibles hasta que Android conceda los permisos necesarios. El panel de control sigue funcionando.

1. En el panel, abre Ajustes de Android → Aplicaciones → Panel Assistant. Concede los permisos de cámara, micrófono y notificaciones que aparezcan en la lista.
2. En Acceso especial de aplicaciones, permite Modificar ajustes del sistema y Mostrar sobre otras aplicaciones.
3. Habilita Panel Assistant en Accesibilidad.
4. Vuelve al aviso de reparación y selecciona **Enviar**.

El permiso de cámara es necesario mientras la cámara esté activada. El permiso de micrófono es necesario mientras esté activada la cámara o la función de voz.

<a id="finish-setting-up"></a>

## Finalizar la configuración

1. Asegúrate de que el panel esté encendido y conectado. Completa el asistente de configuración si es necesario.
2. Espera a que termine cualquier instalación o actualización en curso en ese panel.
3. Abre el aviso de reparación, elige **Finalizar la configuración ahora** si aparece la opción y selecciona **Enviar**.
4. Autoriza a Home Assistant en el panel si te lo pide. Si Android solicita acceso de administrador del dispositivo, confírmalo para que la aplicación pueda bloquear la pantalla.

Si sigue fallando, corrige el problema indicado en **Resultado de la comprobación** en el aviso de reparación y vuelve a intentarlo.

Para dejar el panel como está, elige **No volver a preguntar** si aparece la opción. La próxima vez que inicies una instalación o actualización en ese panel, se volverá a ejecutar el paso de configuración.

<a id="panel-proximity-setup"></a>

## Configuración del sensor de proximidad del panel

El panel no puede activarse al pasar la mano hasta que se configure el sensor de proximidad. Los paneles que admiten la activación táctil siguen activándose al tocarlos.

1. Abre la página **Configurar** de este panel, ve a **Presencia y activación** y elige **Configurar la proximidad en el panel**.
2. Ponte delante del panel y sigue sus instrucciones.

Si no quieres usar esta función o no se puede completar la configuración, desactiva **Activar al pasar la mano** o selecciona **Ignorar** en el aviso de reparación.

La suspensión automática puede requerir la misma configuración si **Presencia** está en modo **Automático**, **Manual** o **Híbrido**. La suspensión automática se pausa hasta que se calibre el sensor. En algunos paneles, los modos **Automático** e **Híbrido** pueden aprender de tus toques en la pantalla.

<a id="dashboard-unfiltered"></a>

## Panel de control sin filtrar

El panel está cargando todas las entidades de Home Assistant en lugar de cargar solo las que usa su panel de control.

1. Abre este panel en la barra lateral de Panel Assistant y luego **Entidades** para ver a qué está esperando.
2. Decide allí qué hacer con las reglas marcadas que requieran tu intervención.
3. Si Home Assistant rechazó el inicio de sesión, vuelve a iniciar sesión desde **Configurar**.
4. Si Panel Assistant ofrece una versión más reciente del motor del navegador para el panel, instálala.

A continuación, el panel vuelve a mostrar el panel de control filtrado y el aviso de reparación desaparece automáticamente.

<a id="voice-microphone-silent"></a>

## El micrófono del asistente de voz solo capta silencio o ruido de fondo constante

El panel no está a la escucha de la palabra de activación porque la comprobación del micrófono solo registró silencio o ruido de fondo constante.

1. Abre este panel en la barra lateral de Panel Assistant y luego **Configurar → Asistente de voz**.
2. Desactiva el asistente de voz y vuelve a activarlo para repetir la comprobación.
3. Si sigue fallando, cambia **Fuente de audio**, un ajuste avanzado de la misma tarjeta.

El aviso de reparación desaparece cuando la comprobación se completa correctamente. También desaparece si desactivas la función de voz.

<a id="voice-microphone-no-audio"></a>

## No se recibe audio del micrófono del asistente de voz

El panel no está a la escucha de la palabra de activación porque no se recibió audio durante la comprobación del micrófono. Sigue los pasos de [El micrófono del asistente de voz solo capta silencio o ruido de fondo constante](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## No se recibe audio del micrófono del asistente de voz (detalle del error)

No se recibió audio durante la comprobación del micrófono y el aviso de reparación muestra el error que comunicó el panel. Sigue los pasos de [El micrófono del asistente de voz solo capta silencio o ruido de fondo constante](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Se ha conservado la palabra de activación

Este panel tiene su propio modelo con el mismo ID de palabra de activación, por lo que no usa el modelo compartido. Si eso es lo que querías, déjalo como está.

Para usar el modelo compartido, abre el panel en Panel Assistant y selecciona **Configurar** y luego **Palabras de activación**. En 1.1, muestra primero los ajustes avanzados de la tarjeta **Voz**.

Importa allí el manifiesto .json y el archivo .tflite correspondientes al modelo compartido. Esto sustituye la copia compartida y puede actualizar otros paneles.

Si en su lugar el panel muestra **Cambiar en todos los paneles**, sigue las instrucciones para [sustituir una palabra de activación compartida](/es/manage/custom-wake-words/#replacing-a-shared-wake-word). Necesitas ambos archivos y un nombre nuevo para ellos. Si no tienes los archivos, déjalo como está.

<a id="wake-word-refused"></a>

## Palabra de activación rechazada

Este panel ha rechazado la palabra de activación compartida. Sus demás palabras de activación siguen funcionando.

1. Usa el motivo indicado en la reparación para corregir el modelo microWakeWord o volver a entrenarlo.
2. Abre este panel en Panel Assistant y selecciona **Configurar** y luego **Palabras de activación**.
3. En 1.1, muestra primero los ajustes avanzados de la tarjeta **Voz**. Importa el manifiesto .json y el archivo .tflite correspondientes. Esto sustituye la copia compartida y puede actualizar otros paneles.
4. Selecciona la palabra de activación si quieres que el panel la detecte.

Si en su lugar el panel muestra **Cambiar en todos los paneles**, sigue las instrucciones para [sustituir una palabra de activación compartida](/es/manage/custom-wake-words/#replacing-a-shared-wake-word) con los archivos corregidos. Conserva la palabra de activación anterior hasta que funcione la nueva, ya que al eliminarla se quita de todos los paneles.

<a id="volume-number-removed"></a>

## Entidad numérica de volumen eliminada

El reproductor multimedia del panel ahora controla el volumen y ya no existe una entidad numérica independiente para el volumen.

1. Abre Automatizaciones o Scripts y busca los elementos que figuran en la reparación.
2. Sustituye las acciones number.set_value de la entidad numérica eliminada por acciones media_player.volume_set para el reproductor multimedia del panel.
3. Establece volume_level entre 0 y 1, por ejemplo, 0.5 para el 50 %.
4. Actualiza las demás referencias a la antigua entidad numérica, guarda los cambios y comprueba que cada una funcione. Después, ignora la reparación.

<a id="restart-required"></a>

## Reinicio necesario

Home Assistant sigue ejecutando la versión anterior de Panel Assistant. Abre la reparación y selecciona **Enviar** cuando quieras reiniciar Home Assistant.

<a id="panel-user-mismatch"></a>

## El usuario del panel no coincide

Un usuario que ha iniciado sesión en Home Assistant ha solicitado conectarse como este panel. Selecciona **Enviar** solo si configuraste el usuario indicado en la reparación para este panel. Si no esperabas la solicitud, cierra el cuadro de diálogo e ignora la reparación.

Si el panel ya tiene otra cuenta, al confirmar se dejará de aceptar esa cuenta.

<a id="no-update-route"></a>

## No hay ninguna vía de actualización disponible

Sigue [la guía para paneles que no se pueden actualizar](/es/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Restablece el acceso de depuración o vuelve a conectar el panel por USB solo cuando lo indique la guía.

El panel sigue funcionando con la versión actual de la aplicación.

<a id="merged-panel-identity"></a>

## Identidad de panel fusionada

Varios paneles comunican la misma identidad, por lo que Home Assistant no puede distinguirlos.

1. Actualiza la aplicación en todos los paneles afectados para que cada uno comunique su propia identidad.
2. Elimina el dispositivo fusionado en Home Assistant. Esto también elimina sus controles, sensores, historial de almacenamiento y grabaciones de activación, pero no la aplicación del panel ni su configuración.
3. Vuelve a añadir cada panel por separado.
4. Revisa las entidades que haya deshabilitado una versión anterior. No se restauran automáticamente.

<a id="installer-failure"></a>

## Error del instalador

Abre el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead) de la reparación, corrige la causa indicada y selecciona **Volver a intentarlo**.

Hasta que sepas qué hay instalado, no inicies otra instalación automática, no desinstales nada ni restablezcas el panel. Consulta la sección sobre [recuperación de la instalación](/es/manage/troubleshooting/#a-network-install-stopped-partway).

**Borrar error** elimina el informe y no modifica el panel.

<a id="installer-failure-authorization-failed"></a>

## Error del instalador: fallo de autorización

La instalación se detuvo antes de que se modificara nada en el panel. Vuelve a añadir el panel con la misma dirección y autoriza a Home Assistant en el panel si te lo solicita. Si esto falla, envía un [informe de soporte](/es/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Error del instalador: comprobación previa no superada

La aplicación no se instaló porque el panel no superó una comprobación. Corrige el problema indicado en el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead). Comprueba que el panel y la versión siguen siendo los que quieres y selecciona **Volver a intentarlo**.

<a id="installer-failure-artifact-rejected"></a>

## Error del instalador: paquete de instalación rechazado

La aplicación no se instaló porque no se pudo verificar o preparar la versión. Corrige el problema indicado en el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead) y vuelve a intentarlo desde la reparación.

<a id="installer-failure-transport-failed"></a>

## Error del instalador: fallo de transporte

Home Assistant no pudo completar la transferencia o la instalación de la aplicación. Restablece la conexión del panel y selecciona **Volver a intentarlo**. Panel Assistant comprueba el panel antes de continuar.

<a id="installer-failure-install-failed"></a>

## Error del instalador: fallo de instalación

Android rechazó la instalación. Corrige el error de Android indicado en el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead) y selecciona **Volver a intentarlo**.

<a id="installer-failure-launch-failed"></a>

## Error del instalador: fallo de inicio

La aplicación está instalada, pero no se inició. Abre Panel Assistant desde la lista de aplicaciones del panel y selecciona **Volver a intentarlo**. Si no se abre, lee el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Error del instalador: fallo de la comprobación de estado

Home Assistant no recibió respuesta de la aplicación en el puerto TCP 8888.

1. Comprueba que el panel esté encendido y conectado a su red habitual y abre Panel Assistant en él.
2. Comprueba en el router que la dirección del panel coincida con la que introdujiste en Home Assistant.
3. Si coincide, configura el cortafuegos o las reglas de red para permitir que Home Assistant acceda al panel por el puerto TCP 8888.
4. Vuelve a añadir el panel con su dirección actual.
5. Si la reparación sigue apareciendo después, selecciona **Borrar error**.

<a id="installer-failure-ambiguous-mutation"></a>

## Error del instalador: se desconoce si hubo cambios

Panel Assistant no puede determinar si el intento fallido modificó el panel. No desinstales la aplicación, no borres sus datos ni restablezcas el panel para quitar el mensaje.

Lee el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead) de la reparación.

Si Panel Assistant está instalado en el panel y se abre, selecciona **Volver a intentarlo**. De lo contrario, [pide ayuda](/es/manage/troubleshooting/#the-install-may-have-changed-the-panel) antes de volver a intentarlo.

<a id="installer-failure-verification-required"></a>

## Error del instalador: verificación necesaria

Panel Assistant debe comprobar el panel antes de instalar nada más.

No desinstales la aplicación, no borres sus datos ni restablezcas el panel para quitar el mensaje. Lee el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead).

Si Panel Assistant está instalado en el panel y se abre, selecciona **Volver a intentarlo**. De lo contrario, [pide ayuda](/es/manage/troubleshooting/#the-install-may-have-changed-the-panel) antes de volver a intentarlo.

<a id="installer-failure-update"></a>

## Error del instalador: actualización

Home Assistant no pudo confirmar que se completara la actualización. Es posible que la aplicación ya esté actualizada y que su motor de navegación (WebView) aún no lo esté. Mientras tengas dudas, no desinstales la aplicación ni restablezcas el panel.

1. Si la reparación ofrece la opción **Permitir actualizaciones**, úsala para autorizar a Home Assistant en el panel.
2. Lee el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead) y corrige el problema de conexión o instalación que se indica.
3. Selecciona **Volver a intentarlo**. Si solo queda por actualizar el motor de navegación y se ha confirmado la versión de la aplicación, esta no se vuelve a instalar.

Si no se puede actualizar el motor de navegación, consulta la [guía de WebView](/es/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Error del instalador: reintento en pausa

Una comprobación de seguridad o un error inesperado ha puesto en pausa el reintento. Mientras tengas dudas sobre qué hay instalado, no reinstales ni desinstales nada ni restablezcas el panel.

Corrige la causa indicada en el [informe de soporte](/es/home-assistant/support-report/#copy-the-report-instead). Comprueba que el panel y la versión siguen siendo los que quieres y selecciona **Volver a intentarlo**.

<a id="panel-address-unreachable"></a>

## No se puede acceder a la dirección del panel

Home Assistant aún puede controlar el panel, pero la dirección guardada del panel ha dejado de responder. Vuelve a conectar el panel a tu red o [vuelve a añadir el mismo panel](/es/install/installing-ha-paneld/) con su dirección actual. No apruebes otro panel en esa dirección.

<a id="panel-address-unverified"></a>

## Dirección del panel sin verificar

Home Assistant aún puede controlar el panel, pero no ha podido verificar su dirección. Vuelve a conectar el panel a tu red o [vuelve a añadir el mismo panel](/es/install/installing-ha-paneld/) con su dirección actual. No apruebes otro panel en esa dirección.

<a id="panel-identity-mismatch"></a>

## La identidad del panel no coincide

Es posible que otro panel u otra instalación esté respondiendo en la dirección de este panel, por lo que se rechazan su estado y sus controles.

Comprueba el panel y su dirección. Si el panel ha cambiado de dirección, vuelve a añadirlo con su dirección actual. Nunca apruebes una identidad distinta solo porque usa la dirección anterior.

<a id="panel-link-shared"></a>

## Vínculo compartido del panel

Panel Assistant no puede determinar a qué entrada existente corresponde un panel reinstalado. Conserva las entradas de los paneles que sigues usando. Elimina solo las entradas que ya no uses o añade el panel reinstalado por separado.

<a id="panel-identity-confirmation"></a>

## Confirmación de la identidad del panel

Panel Assistant no ha podido asociar los paneles con identidades nuevas a sus configuraciones existentes. Comprueba el nombre y la dirección de cada panel de la lista. Selecciona **Enviar** solo si cada panel de la lista corresponde a su configuración existente.

<a id="installer-failure-adb-authorization"></a>

## Fallo del instalador: autorización de ADB

1. Elige **Permitir actualizaciones** en la reparación y selecciona **Enviar**.
2. En el panel indicado, marca **Permitir siempre desde este ordenador** y toca **Permitir**.
3. Vuelve a la reparación y elige **Volver a intentarlo**.

<a id="adb-update-authorization"></a>

## Autorización de actualizaciones mediante ADB

Home Assistant no puede actualizar este panel hasta que el panel lo autorice. Abre la reparación y selecciona **Enviar**. En el panel indicado, marca **Permitir siempre desde este ordenador** y toca **Permitir**.

<a id="home-assistant-certificate"></a>

## Certificado de Home Assistant

El panel ha iniciado sesión, pero no puede verificar el certificado de su dirección de Home Assistant. La recuperación del certificado requiere Panel Assistant 1.1 y una aplicación de panel compatible con esta función.

1. Si la reparación indica que la recuperación está en curso, dale tiempo al panel para que vuelva a conectarse.
2. De lo contrario, comprueba que la dirección configurada en el panel apunte a tu instancia de Home Assistant.
3. Comprueba que el certificado esté vigente y cubra esa dirección.
4. Si un proxy inverso presenta el certificado, configura el proxy con un certificado en el que el panel ya confíe. También puedes usar una dirección de Home Assistant con un certificado de confianza.

Algunos paneles pueden volver a habilitar el acceso gestionado a ADB por red para recuperar el certificado tras cinco minutos sin conexión. Vuelven a deshabilitarlo al reconectarse.

<a id="local-https-for-new-panels"></a>

### HTTPS local para paneles nuevos

Si Home Assistant usa HTTP sin cifrar, puedes añadir una dirección HTTPS independiente para los paneles nuevos. Para ello necesitas Panel Assistant 1.1.0-rc2 o posterior y una aplicación de panel compatible con esta función.

1. En Home Assistant, abre **Ajustes → Dispositivos y servicios → Panel Assistant** y selecciona **Configurar** en cualquier panel.
2. Selecciona **HTTPS local**, activa **Activar HTTPS local para los paneles nuevos** y selecciona **Enviar**.

La dirección usa el puerto TCP 8124 en la dirección IP privada detectada para Home Assistant. El puerto HTTP actual, los clientes existentes y los paneles configurados se mantienen sin cambios.

Completa el inicio de sesión en un panel nuevo para que pueda usar la dirección y el certificado.

<a id="panel-storage-low"></a>

## Poco espacio de almacenamiento en el panel

El panel sigue funcionando, pero puede que no haya espacio para la próxima actualización de la aplicación.

1. Reinicia el panel y desbloquéalo si te lo pide.
2. Si la reparación sigue apareciendo diez minutos después, desinstala las aplicaciones que no uses desde los ajustes de Android del panel.

Conserva Panel Assistant y sus datos en el panel. Borrar los datos de la aplicación elimina su configuración y su vinculación.

<a id="another-home-assistant"></a>

## Otra instancia de Home Assistant

Este panel está configurado para otra instancia de Home Assistant. Añadirlo aquí no cambia el servidor ni la cuenta que tiene guardados.

Si el panel debe seguir en el otro servidor, deja su configuración como está e ignora esta reparación. Para conectarlo aquí en su lugar:

1. En la propia pantalla del panel, abre **Configurar** y luego **Conexión con Home Assistant**.
2. Introduce la dirección de esta instancia de Home Assistant y guarda los cambios.
3. Vuelve a conectarte e inicia sesión con la cuenta que quieres que use el panel.

<a id="entity-filter-not-converged"></a>

## Filtro de entidades sin sincronizar

El panel lleva al menos 30 minutos sin aceptar la misma actualización del filtro de entidades. Su panel de control sigue usando el conjunto de entidades anterior. Esta reparación está disponible a partir de Panel Assistant 1.1.

Si falta algo en el panel de control o hay información desactualizada, reinicia el panel. Desbloquéalo si te lo pide. La reparación desaparece cuando el panel acepta la actualización.

<a id="entity-filter-analysis-unavailable"></a>

## Análisis del filtro de entidades no disponible

Panel Assistant no ha podido leer o analizar un panel de control. Comprueba que el panel de control se abra en Home Assistant. Si el estado persiste, busca errores de Panel Assistant en **Ajustes → Sistema → Registros**.

Este estado está disponible a partir de Panel Assistant 1.1.

<a id="panel-storage-writes"></a>

## Escrituras en el almacenamiento del panel

El panel sigue funcionando. Últimamente ha escrito tantos datos en su almacenamiento que este podría desgastarse antes de tiempo. La reparación muestra cuántos datos escribe al día y el límite de este panel.

1. Instala todas las actualizaciones de la aplicación que Home Assistant ofrezca para este panel. Las versiones más recientes de la aplicación escriben menos datos.
2. En los ajustes de Android del panel, desinstala las aplicaciones que no uses. Conserva Panel Assistant y sus datos en el panel.
3. Si la reparación sigue apareciendo al cabo de una semana, ábrela, elige **Consultar al desarrollador**, deja seleccionada la opción **Automático** y selecciona **Enviar**.

Un solo día de mucha actividad, por ejemplo al actualizar una aplicación, normalmente no activa esta reparación. Para que se active, la media de un periodo de tres a siete días debe ser alta. La reparación desaparece por sí sola cuando baja la media. Esto puede tardar varios días.

Para comprobar antes si un cambio ha ayudado, consulta **Escrito en el almacenamiento al día** en la página del dispositivo del panel. Este valor abarca el último día.

Esta reparación está disponible a partir de Panel Assistant 1.1.

<a id="home-screen-kept"></a>

## Se conserva la pantalla de inicio

Android conserva su propio lanzador como pantalla de inicio en este panel. Panel Assistant sigue funcionando y la configuración ha finalizado. Selecciona **Ignorar**.

<a id="root-access-lost"></a>

## Se ha perdido el acceso root

Reinicia el panel para recuperar el acceso root. Si el panel no tiene bloqueo de pantalla, Home Assistant puede reiniciarlo desde la reparación. En caso contrario, reinícialo manualmente y desbloquéalo.
