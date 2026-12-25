---
title: Actualizaciones y recuperación
description: Cómo mantener actualizada la aplicación de un panel y qué se puede recuperar cuando algo falla.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Actualizar un panel

1. Para asegurarte de que tienes una copia de seguridad, [haz una](#make-a-backup) primero.
2. En Home Assistant, abre **Configuración → Sistema → Actualizaciones** y busca la entidad de actualización del panel.
3. Si ofrece una versión más reciente, instálala. Panel Assistant confirma que el panel ha vuelto a funcionar correctamente.

En los paneles compatibles, la actualización también puede instalar una versión compatible del WebView del sistema, que muestra tu panel de control. Si esa parte queda incompleta, pulsa **Reintentar** en la [reparación](/es/home-assistant/repairs/) de la actualización del panel. Para los demás paneles, consulta [Actualizar el WebView del sistema](/es/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Actualizaciones automáticas

Panel Assistant 1.0 solo actualiza un panel cuando se lo pides. En Panel Assistant 1.1, abre **Todos los paneles → Configuración** y busca **Actualizar los paneles automáticamente** en **Sistema**.

- **Activado:** al actualizar Panel Assistant, también se instala la versión correspondiente de la aplicación en todos los paneles, uno a uno. Si un panel está apagado, recibe la actualización cuando vuelve a encenderse.
- **Desactivado:** las actualizaciones solo se inician cuando lo pides.

La opción está activada de forma predeterminada en las instalaciones nuevas y desactivada si ya tenías paneles antes de la versión 1.1.

<a id="panels-that-need-adb"></a>

### Paneles que necesitan ADB

Algunos paneles no pueden instalar actualizaciones de la aplicación por sí mismos. Panel Assistant los actualiza mediante ADB, la conexión de depuración de Android.

Si un panel requiere autorización, Home Assistant muestra una reparación que identifica el panel. Sigue las instrucciones de la reparación y acepta la solicitud en ese panel.

Puedes [retirar la autorización](/es/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) más adelante.

<a id="a-panel-that-cannot-be-updated"></a>

### Un panel que no se puede actualizar

Si ADB deja de funcionar en un panel que lo necesita, el panel sigue funcionando con su versión actual. Cuando Home Assistant lo detecta, muestra una reparación que identifica el panel. En Panel Assistant 1.1, si el panel está conectado, esto suele ocurrir tras fallar una actualización.

Una actualización del firmware del fabricante, un restablecimiento de fábrica o una opción del fabricante que restaura el software original pueden desactivar ADB. En la mayoría de los paneles, basta con volver a activar las opciones para desarrolladores y la depuración USB para restablecer las actualizaciones. Consulta [Preparar un panel](/es/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Usa un cable USB si la reparación persiste o si el panel desactiva por sí solo la depuración por red. Esto ocurre, por ejemplo, con un Meta Portal después de un reinicio y con un Shelly Wall Display después de un restablecimiento.

En un Sonoff NSPanel Pro 120P, la conexión USB puede borrar las aplicaciones y los ajustes del panel, así que [prueba primero por red](/es/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Si el panel está conectado directamente a la red eléctrica, corta la corriente con el interruptor automático antes de retirarlo de la pared. Mantén el interruptor apagado mientras el panel esté conectado a un ordenador.
2. Conecta el panel a tu ordenador por USB.
3. Inicia el instalador USB desde Home Assistant, como se explica en [Instalar por USB](/es/install/install-over-usb/#it-starts-inside-home-assistant). No hace falta desinstalar la aplicación antes.
4. Si el panel lo pide, marca **Permitir siempre desde este ordenador** y toca **Permitir**. Espera hasta que el instalador indique que Panel Assistant puede acceder de nuevo al panel.
5. Instala la actualización del panel desde Home Assistant. Se conservan los ajustes y el historial del panel.

Si Home Assistant también muestra **Permitir actualizaciones en …**, el panel aún no ha aceptado esta instancia de Home Assistant:

1. Abre esa reparación. También puedes ir a **Configuración**, **Dispositivos y servicios**, **Panel Assistant**, seleccionar **Configurar** para el panel y elegir **Permitir actualizaciones**.
2. Cuando el panel lo pida, marca **Permitir siempre desde este ordenador** y toca **Permitir**.

<a id="what-an-update-protects"></a>

## Qué protege una actualización

Antes de actualizar la aplicación del panel desde Home Assistant, Panel Assistant intenta crear y verificar una copia de seguridad de los ajustes del panel. Si la copia de seguridad falla:

- **Panel Assistant 1.0** detiene la actualización.
- **Panel Assistant 1.1** detiene la actualización si el panel sigue ocupado. En la mayoría de los demás casos, continúa sin una copia de seguridad nueva y muestra la notificación **Error en la copia de seguridad previa a la actualización**.

Consulta [qué contienen las copias de seguridad y cómo restaurar una](/es/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Hacer una copia de seguridad

Haz una copia de seguridad antes de cualquier cambio del que no estés seguro.

1. En la barra lateral de Panel Assistant, elige el panel y abre **Instalar**.
2. En **Copia de seguridad y restauración**, elige **Descargar copia de seguridad**. Introduce una frase de contraseña para obtener un archivo `.hpb` cifrado o elige un archivo `.zip` sin cifrar. Guarda el archivo descargado.

Para usar una copia de seguridad en otro panel, consulta [Sustituir un panel averiado](/es/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Si una restauración no se completa

En Panel Assistant 1.1, si una restauración falla, se completa solo en parte o se interrumpe, se activa la opción **REST API** del panel. Así puedes seguir accediendo al panel por la red para volver a intentarlo.

Si la restauración se interrumpe, la opción se activa la próxima vez que se inicia la aplicación. Si el panel no puede guardar el cambio, el resultado de la restauración lo indica. La aplicación vuelve a intentarlo la próxima vez que se inicia.

Para desactivar la opción, abre **Configurar** en el propio panel o en su página en la barra lateral de Panel Assistant. Encontrarás **REST API** en **Sistema**, en los ajustes avanzados. No puedes cambiar esta opción desde una página abierta en otro dispositivo con la dirección del panel.

<a id="recovery"></a>

## Recuperación

- **El panel de control no se carga después de una actualización:** consulta [Solución de problemas](/es/manage/troubleshooting/).
- **Pantalla en negro, lanzador bloqueado o bucle de arranque en un panel de pared sin botones:** consulta [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** Panel Assistant nunca lo modifica. En algunos paneles con acceso root puedes [hacer una copia de seguridad del firmware y restaurarla](/es/hardware/guides/firmware-backup-and-restore/) manualmente.

:::danger
La restauración del firmware es experimental y no se ha probado en un dispositivo inutilizado. Cualquier operación en las particiones puede dejar el panel inutilizable. Lee la guía completa antes de empezar.
:::
