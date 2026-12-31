---
title: Añadir un panel
description: Cómo añadir un panel desde Home Assistant, por la red o mediante un cable USB.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

¿Vas a sustituir un panel averiado? Lee primero [Sustituir un panel averiado](/es/manage/replace-a-panel/).

Primero, [prepara el panel](/es/install/prepare-a-panel/). En un Sonoff NSPanel Pro nuevo, abre también la aplicación eWeLink integrada en el propio panel al menos una vez.

Si el panel aún está en la caja o el software del fabricante dificulta el acceso por red, [instala por USB](/es/install/install-over-usb/).

<a id="over-the-network"></a>

## Por la red

1. En Home Assistant, ve a **Configuración**, **Dispositivos y servicios** y añade **Panel Assistant**.
2. Introduce la dirección del panel. La encontrarás en la lista de dispositivos conectados de tu router.
3. Si el panel te pide permiso para depurar, marca **Permitir siempre desde este ordenador** y pulsa **Permitir**.
4. Confirma la instalación en Home Assistant.
5. Completa el asistente de configuración en la pantalla del panel o escanea su código QR para terminar desde un teléfono. En este paso, le das un nombre al panel y eliges su panel de control.

A continuación, Home Assistant añade el panel como dispositivo.

Si Panel Assistant indica que el panel aún usa la aplicación antigua, [sustitúyela primero](/es/home-assistant/repairs/#old-app-needs-090). Si la instalación se detiene a mitad del proceso, consulta [Solución de problemas](/es/manage/troubleshooting/#a-network-install-stopped-partway).

Después, [conecta el panel](/es/home-assistant/connect-a-panel/) para usar su hardware en Home Assistant.

<a id="what-setup-changes"></a>

## Qué cambios se hacen durante la configuración

<a id="on-the-panel"></a>

### En el panel

Panel Assistant solo realiza cambios durante una instalación o actualización, o cuando confirmas una reparación para completarla. A partir de la versión 1.1, las actualizaciones pueden ser [automáticas](/es/manage/updates-and-recovery/#automatic-updates).

Si reviertes un ajuste, se mantiene tal como lo hayas dejado hasta la próxima actualización. Las excepciones son el servicio de accesibilidad y la depuración por red en paneles con acceso root, que se describen más abajo.

- **Pantalla de inicio.** Cada instalación o actualización establece la aplicación como pantalla de inicio del panel, a menos que hayas elegido otra aplicación de panel de control.
- **Permisos.** Si has desactivado un permiso, sigue desactivado. La aplicación obtiene:
  - acceso a la cámara y al micrófono si el panel los tiene. La [transmisión de vídeo de la cámara](/es/reference/security/#what-the-panel-opens) está desactivada por defecto
  - permiso para enviar notificaciones a partir de Android 13
  - permisos para modificar los ajustes del sistema, mostrarse sobre otras aplicaciones, instalar sus propias actualizaciones y cambiar los ajustes seguros
- **Asistente de voz.** En muchos paneles con micrófono, está activado al principio y escucha la palabra de activación. Para detenerlo, desactiva [**Asistente de voz**](/es/manage/voice-assistant/#turn-it-on) en la tarjeta **Voz** de la página **Configurar** del panel.
- **Depuración por red.** Panel Assistant actualiza la aplicación mediante ADB en el puerto 5555. En una instalación nueva por USB, el instalador intenta activar la depuración por red. En algunos paneles no se mantiene activa tras reiniciar.
  - A partir de la versión 1.0.5 de la aplicación del panel, un panel con acceso root deja la depuración por red en el estado definido por su firmware.
  - En los paneles compatibles con acceso root, puedes activar **Mantener ADB desactivado** en los ajustes del propio panel. Esta opción cierra el puerto mientras el panel está conectado a Home Assistant. Panel Assistant utiliza entonces la conexión de la propia aplicación.
- **Administrador del dispositivo.** Si el bloqueo de pantalla de Android permite apagar la pantalla, la aplicación puede recibir permiso para bloquearla.
- **Servicio de accesibilidad.** La aplicación lo activa cada vez que se inicia y, si lo desactivas, suele volver a activarlo en cuestión de segundos. Lo usa para:
  - enviar a Home Assistant las pulsaciones de los botones físicos
  - mostrar Atrás y Aplicaciones recientes en paneles sin teclas de navegación
  - hacer capturas de pantalla (a partir de Android 11) y simular toques desde la página del panel en paneles sin acceso root
  - seleccionarse a sí misma cuando Android pregunta qué aplicación debe usarse como pantalla de inicio
  - pulsar Instalar cuando Android pide confirmar una actualización de la propia aplicación
  - en un Meta Portal, cerrar al inicio la solicitud de Meta para mostrarse sobre otras aplicaciones y configurar el nombre del dispositivo
- **Motor del navegador.** En los paneles compatibles que lo necesitan, se puede actualizar WebView de Android, el motor que muestra tu panel de control. Si la actualización falla, [puedes completar la configuración de todos modos](/es/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Tamaño de visualización y del texto.** Se ajusta una sola vez en los modelos que lo necesitan.
- **Tiempo de espera de la pantalla.** Se establece en el valor máximo en el primer inicio. Para evitarlo, desactiva **Evitar la atenuación por inactividad** en los ajustes de la aplicación.
- **Sonido de arranque.** En un panel con acceso root, la aplicación silencia el tono de llamada y las notificaciones en el primer inicio. Para evitarlo, desactiva **Silenciar el sonido de arranque**.
- **Meta Portal.**
  - Se desactiva el salvapantallas de Meta.
  - El centro de control de Meta deja de mostrar sobre otras aplicaciones su barra para deslizar hacia arriba.
  - Panel Assistant intenta desactivar el verificador de paquetes de Android para que la aplicación pueda actualizarse por sí sola. Si lo consigue, el Portal deja de comprobar si Meta ha firmado las aplicaciones nuevas antes de instalarlas.
- **Shelly Wall Display.** El lanzador de Shelly deja de superponer su elemento de la esquina a otras aplicaciones.

Home Assistant también actúa por su cuenta:

- Cuando se reinicia un panel con acceso root, vuelve a iniciar el asistente root de la aplicación si se ha detenido.
- Si el firmware de Shelly detiene la aplicación en un Wall Display X2i, vuelve a abrirla pulsando Inicio mediante la depuración por red.

Antes de deshacer la configuración, lee [Antes de quitar ha-paneld](/es/manage/removal-risks/). Al quitar la aplicación, también se eliminan sus ajustes. En algunos paneles ya no hay forma de volver a los ajustes de Android.

Después, abre el menú **Configurar** del panel en Home Assistant y elige **Quitar de este panel**. Panel Assistant intenta restaurar la pantalla de inicio, el tamaño de visualización y del texto y los ajustes del fabricante que cambió.

Al quitar la aplicación, no se desactiva la depuración por red. A partir de 1.1.0-rc2, también se revierte cualquier actualización del motor del navegador instalada con la versión 1.1.0-rc2 o posterior de la aplicación del panel. Las demás se conservan.

<a id="on-your-network-and-online"></a>

### En tu red y en internet

- **Dispositivos que se anuncian.** Cualquier dispositivo Android que anuncie la depuración por red se ofrece como panel. Lo mismo ocurre con cualquier Shelly Wall Display que se anuncie.
- **Paneles conocidos por otras aplicaciones.** Al abrir Añadir panel, se buscan los paneles que Fully Kiosk, Shelly, ESPHome o la aplicación Companion ya conocen. Se comprueban brevemente los puertos de depuración por red y de la aplicación de esos paneles.
- **Comprobación en segundo plano.** A partir de la versión 1.1, esta comprobación también se ejecuta una vez transcurridos al menos 15 minutos desde el inicio de Home Assistant, salvo que siga ocupado. Los paneles que encuentra aparecen en Descubiertos.
  - Para desactivarla, abre **Todos los paneles** en la barra lateral y ve a **Ajustes**. En _Paneles conocidos por otras aplicaciones_, desactiva _Buscarlos después de que se inicie Home Assistant_.
- **En internet.**
  - La página del instalador USB se carga desde install.panel-assistant.io.
  - Cada seis horas, Home Assistant consulta panel-assistant.io para comprobar si hay nuevas versiones de la aplicación. Si la consulta falla, consulta GitHub.
  - Las actualizaciones de WebView se descargan de panel-assistant.io.
