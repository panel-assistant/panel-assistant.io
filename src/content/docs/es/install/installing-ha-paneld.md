---
title: Añadir un panel
description: Cómo añadir un panel desde Home Assistant, por la red o mediante un cable USB.
sourceCommit: 47e7db24fbacaf766f2c303f2d5152f90ee6afff
---

Los paneles se añaden desde Home Assistant, sin línea de comandos. Hay dos vías y ambas terminan con el panel disponible como dispositivo.

Elijas la que elijas, sigue primero [Preparar el panel](/es/install/prepare-a-panel/).

En un Sonoff NSPanel Pro nuevo, abre la aplicación eWeLink integrada en el propio panel al menos una vez antes de iniciar cualquiera de los dos instaladores.

## Por la red

Para un panel que ya está en tu red. Ve a **Configuración**, **Dispositivos y servicios**, añade **Panel Assistant** e introduce la dirección del panel. La integración comprueba qué hay en el panel, te pide que apruebes una solicitud de depuración en la propia pantalla del panel si es necesario, te pide que confirmes la instalación, instala la aplicación del panel, la inicia y solo entonces crea el dispositivo. Si el panel ya ejecuta la aplicación, la adopta en su lugar, lo que resulta más rápido.

## Por USB

Para un panel que aún está en la caja o cuyo software del fabricante dificulta el acceso por red. Conéctalo al portátil e instala desde el navegador mediante el cable USB. El navegador permanece conectado a Home Assistant, que proporciona la versión verificada; el panel no necesita ADB por red. Inicia el proceso desde **Configuración**, **Dispositivos y servicios**, **Añadir integración**, **Panel Assistant**, **Instalar mediante USB en este ordenador**; se necesita un navegador basado en Chromium. Consulta [Instalar por USB](/es/install/install-over-usb/).

Ambos instaladores también pueden solicitar una actualización verificada y compatible del motor del navegador en los paneles compatibles. Si la actualización no puede terminar, no impide la configuración ni el emparejamiento; consulta las instrucciones de recuperación en [Preparar el panel](/es/install/prepare-a-panel/).

## Qué protege el instalador

Ambas vías comprueban el panel antes de cambiar nada. La vía de red adopta una aplicación existente en lugar de reinstalarla. USB no sobrescribe una instalación existente diferente; si ya está instalada exactamente la compilación seleccionada, termina la configuración de esa compilación. El instalador por USB puede reanudar el progreso guardado para el mismo panel y la misma versión si supera las comprobaciones. Para las copias de seguridad previas a una actualización de la aplicación, consulta [Actualizaciones y recuperación](/es/manage/updates-and-recovery/).

## Qué cambia la configuración

### En el panel

Panel Assistant solo realiza estos cambios durante una instalación o actualización que inicies tú, o cuando confirmas la incidencia de Reparaciones que la completa. La comprobación periódica del panel por parte de Home Assistant, una reconexión o un reinicio solo vuelven a aplicar estos cambios para completar una instalación que hayas iniciado. Así, si reviertes un ajuste en el propio panel, se mantiene tal como lo hayas dejado hasta la próxima actualización. Las excepciones son el servicio de accesibilidad y la depuración por red en paneles con acceso root, que se describen más abajo.

- **Pantalla de inicio.** La aplicación pasa a ser la pantalla de inicio del panel. Cada instalación o actualización vuelve a establecerla como tal.
- **Permisos.** Acceso a la cámara y al micrófono si el panel los tiene, notificaciones a partir de Android 13 y permisos para modificar los ajustes del sistema, mostrarse sobre otras aplicaciones, instalar sus propias actualizaciones y cambiar los ajustes seguros. Si has desactivado un permiso, sigue desactivado.
- **Depuración por red.** Panel Assistant actualiza la aplicación mediante la depuración por red (ADB en el puerto 5555). En una instalación nueva por USB, el instalador intenta activarla. Que la depuración por red siga activa tras reiniciar depende del firmware del panel y de cómo se haya activado. A partir de la versión 1.0.5 de la aplicación del panel, un panel con acceso root deja la depuración por red en el estado definido por su firmware. Si activas el ajuste **Mantener ADB desactivado** en el propio panel (desactivado por defecto), el puerto se cierra en cuanto el panel se conecta a Home Assistant y permanece cerrado, porque Panel Assistant utiliza la conexión de la propia aplicación.
- **Administrador del dispositivo.** Tras la configuración, Panel Assistant puede dar permiso a la aplicación del panel para bloquear la pantalla. La aplicación solo necesita este permiso si el panel puede usar el bloqueo de pantalla de Android para apagar la pantalla, aunque sea como alternativa de reserva.
- **Servicio de accesibilidad.** Se activa y vuelve a activarse cada vez que se inicia la aplicación. La aplicación lo usa para lo siguiente:
  - enviar a Home Assistant las pulsaciones de los botones físicos
  - mostrar Atrás y Aplicaciones recientes en paneles sin teclas de navegación
  - hacer capturas de pantalla (a partir de Android 11) y simular toques desde la página del panel en paneles sin acceso root
  - seleccionarse a sí misma cuando Android pregunta qué aplicación debe usarse como pantalla de inicio
  - pulsar Instalar cuando Android pide confirmar una actualización de la propia aplicación
  - en un Meta Portal, cerrar al inicio la solicitud de Meta para mostrarse sobre otras aplicaciones y configurar el nombre del dispositivo
- **Motor del navegador.** En los paneles que lo necesitan, una instalación o actualización puede actualizar WebView de Android, el motor que muestra tu panel de control, como se explica arriba.
- **Tamaño de visualización y del texto.** Se ajusta una sola vez en los modelos que lo necesitan.
- **Meta Portal.** Se desactiva el salvapantallas de Meta. El centro de control de Meta deja de mostrar sobre otras aplicaciones su barra para deslizar hacia arriba. Se desactiva el verificador de paquetes de Android para que la aplicación pueda actualizarse por sí sola. Este último cambio afecta a la seguridad. El Portal deja de comprobar si Meta ha firmado las aplicaciones nuevas antes de instalarlas.
- **Shelly Wall Display.** El lanzador de Shelly deja de mostrar su elemento superpuesto en la esquina sobre otras aplicaciones.

Hay dos acciones automáticas. Cuando se reinicia un panel con acceso root, Home Assistant vuelve a iniciar el asistente root de la aplicación si se ha detenido. Este asistente se encarga de la depuración por red. Cada vez que un Shelly Wall Display vuelve a conectarse, Home Assistant comprueba el panel mediante la depuración por red. Si el firmware de Shelly ha detenido la aplicación, Home Assistant pulsa Inicio una vez para volver a mostrarla.

La primera vez que se inicia, la aplicación también silencia el tono de llamada y las notificaciones, lo que elimina el sonido de arranque, y pone el tiempo de espera de la pantalla de Android en el valor máximo para que el firmware no atenúe la pantalla. Puedes desactivar ambos cambios en los ajustes de la aplicación.

Para deshacer la configuración, selecciona **Quitar de este panel** en las opciones de Panel Assistant para el panel. Se restauran la pantalla de inicio, el tamaño de visualización y del texto y los ajustes del fabricante que se cambiaron. La depuración por red y el motor del navegador actualizado se mantienen como están.

### En tu red y en internet

- **Dispositivos que anuncian la depuración por red.** Cada dispositivo Android que la anuncia se ofrece como panel en el que puedes instalar la aplicación.
- **Paneles conocidos por otras aplicaciones.** Los paneles que Fully Kiosk, Shelly, ESPHome o la aplicación Companion ya conocen solo se buscan al abrir el asistente para añadir un panel. El asistente comprueba brevemente sus puertos de depuración por red y de la aplicación.
  - En **Panel Assistant 1.1** también puedes activar _Buscarlos después de que se inicie Home Assistant_. En la barra lateral, abre **Todos los paneles** y ve a **Ajustes**, en _Paneles conocidos por otras aplicaciones_. La opción viene desactivada. Si la activas, Panel Assistant hace la misma comprobación una sola vez en segundo plano.
    - Espera al menos 15 minutos desde el inicio de Home Assistant y solo hace la comprobación cuando Home Assistant está inactivo. Si sigue ocupado durante la hora siguiente a esos 15 minutos, omite la comprobación hasta que Home Assistant vuelva a iniciarse.
    - Comprueba cuatro dispositivos a la vez, con un máximo de siete segundos por dispositivo.
    - Nunca contacta con una dirección que ya hayas añadido.
    - Muestra cada panel que encuentra en **Descubiertos** y se detiene si Home Assistant se para o si desactivas la opción.
- **En internet.** La página del instalador USB se carga desde install.panel-assistant.io. Cada seis horas, Home Assistant consulta panel-assistant.io para comprobar si hay nuevas versiones de la aplicación del panel. Si esa lista no está disponible, consulta GitHub. Las actualizaciones de WebView se descargan de panel-assistant.io.

## Después de instalar

El panel aparece como dispositivo con un sensor de estado y diagnósticos, y en la página de Panel Assistant de la barra lateral. Después terminas la configuración en el asistente del propio panel, donde le das un nombre y eliges su panel de control. Hasta terminar, la pantalla del panel muestra un código QR y un botón **Configurar**, para que también puedas hacerlo desde un teléfono o desde el propio panel. Para cambiar el panel de control más adelante, abre la página del dispositivo del panel en Home Assistant y selecciona **Visitar**. Si abres directamente la dirección del panel, utiliza el puerto HTTP que indique; el predeterminado es 8888.

Continúa con [Conectar un panel](/es/home-assistant/connect-a-panel/).
