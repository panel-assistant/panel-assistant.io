---
title: Cuenta del panel y seguridad de red
description: Elige la cuenta de Home Assistant que utiliza tu panel y planifica su acceso a la red.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

## ¿Qué cuenta de Home Assistant utiliza el panel?

Cuando añades un panel nuevo desde Panel Assistant, el inicio de sesión en el navegador normalmente comienza con la cuenta de Home Assistant con la que ya has iniciado sesión en tu ordenador. Esa cuenta puede cargar paneles de control y comunicarse con Home Assistant según sus permisos.

En una primera instalación por red con Panel Assistant 1.1 y una aplicación del panel compatible, el panel puede pasar a usar la cuenta compartida de Panel Assistant, que es solo para uso en la red local. Para ello, debes configurar el panel como administrador de Home Assistant y el panel debe conectarse a Home Assistant mediante HTTPS de confianza. Panel Assistant crea ese usuario sin permisos de administrador cuando hace falta. Las instalaciones por USB y los paneles que usan HTTP conservan la sesión de la configuración inicial. Los paneles ya instalados conservan su sesión actual hasta que decidas cambiarla. Puedes usar otro usuario que ya exista y que no sea administrador si quieres acceder a los paneles de control sin tener acceso a la configuración de Home Assistant.

Home Assistant también guarda un panel de control y un tema predeterminados para cada usuario. Un usuario del panel puede tener un panel de control de pared y una apariencia propios sin cambiar las opciones de tu teléfono u ordenador. El renderizador integrado utiliza ese panel de control predeterminado cuando **Panel de control de inicio** está en **Automático**. Un panel de control elegido en la configuración del panel tiene prioridad. En **Tema del panel de control**, puedes elegir **Seguir Home Assistant**, **Claro** u **Oscuro** para este panel sin cambiar el modo claro u oscuro guardado en el perfil de Home Assistant. Un tema de Home Assistant elegido por su nombre que solo tenga un modo sigue usando su propio modo.

Puedes asignar al usuario del panel sus propios elementos de la barra lateral y su orden, idioma, zona horaria y formatos de números, fecha y hora en **Home Assistant → Perfil de usuario → General**. Las preferencias de la barra lateral importan cuando esta es visible; el renderizador integrado oculta la barra lateral acoplada en el primer inicio. Ocultar un elemento de la barra lateral no restringe el acceso a él. Consulta la [guía del perfil de usuario de Home Assistant](https://www.home-assistant.io/docs/configuration/user-configuration/) para estos ajustes de la cuenta.

### Cambiar la sesión del panel

En Home Assistant, abre **Panel Assistant**, selecciona el panel y abre su pestaña **Configurar**. En **Inicio de sesión en el navegador**, elige **Volver a conectar** y **Copiar enlace**. Abre ese enlace en una ventana privada del navegador, inicia sesión en Home Assistant como el usuario existente que quieres que utilice el panel y deja que el navegador vuelva al panel. Una ventana privada ayuda cuando tu navegador habitual ya tiene iniciada la sesión como administrador. También puedes abrir **Configurar** directamente en el panel e iniciar allí el inicio de sesión en el navegador. Si Home Assistant informa entonces de una discrepancia del usuario del panel en **Configuración → Reparaciones**, confirma que el nuevo usuario indicado es el que has elegido.

El navegador debe poder acceder tanto a Home Assistant como a la dirección local del panel para completar el inicio de sesión. El panel también debe poder acceder a Home Assistant. Si has abierto Configurar de forma remota a través de Home Assistant, pero tu navegador no puede acceder a la dirección local del panel, completa el inicio de sesión conectado a la red del panel o directamente en el panel.

## Colocar el panel en una red independiente

Un panel puede utilizar una VLAN sin acceso a internet si tu cortafuegos sigue permitiendo que el panel y Home Assistant se comuniquen entre sí y que un navegador de tu red acceda al panel cuando alguien necesite iniciar sesión. El panel utiliza la dirección local de Home Assistant para el inicio de sesión y para su panel de control. Home Assistant también necesita acceder al panel para la gestión y las actualizaciones.

Panel Assistant puede obtener una actualización verificada de la aplicación del panel en el equipo de Home Assistant y enviarla al panel por la red local. Home Assistant sigue necesitando acceso al origen de las actualizaciones. En los paneles compatibles, Panel Assistant también puede obtener una actualización verificada de WebView y enviarla por la conexión autenticada del panel, incluso durante una actualización de la aplicación del panel. Esa vía funciona sin que el panel tenga acceso a internet. Si Home Assistant no puede suministrar el archivo de WebView, el panel intenta descargarlo directamente. Durante una primera instalación por red, el paso gestionado de WebView también realiza la descarga directamente en el panel. Esas descargas directas requieren que el panel tenga acceso a internet. Planifica también la [vía de actualización de WebView](/es/hardware/guides/update-the-webview/) que admita tu panel.

La separación de redes limita qué dispositivos pueden acceder a la interfaz web y la API del panel. No reduce los permisos de una cuenta de Home Assistant que ya tenga iniciada la sesión en el panel. Si el panel utiliza una cuenta de administrador, esa sesión sigue siendo de administrador incluso en una VLAN aislada. Elige la cuenta y las reglas del cortafuegos según lo que consideres de confianza en la pared y en la red local.

La interfaz web del panel y los controles habituales presuponen una red local de confianza. La [referencia de seguridad](/es/reference/security/) describe el modelo de confianza.
