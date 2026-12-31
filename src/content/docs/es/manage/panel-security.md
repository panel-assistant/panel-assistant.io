---
title: Cuenta del panel y seguridad de red
description: Elige la cuenta de Home Assistant que utiliza tu panel y planifica su acceso a la red.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Para que el panel pueda mostrar paneles de control sin acceder a la configuración de Home Assistant, inicia sesión en él con un usuario sin permisos de administrador. [Crea primero ese usuario](https://www.home-assistant.io/docs/configuration/user-configuration/) si hace falta. Ocultar un elemento de la barra lateral no restringe el acceso a él.

<a id="change-the-panels-sign-in"></a>

## Cambiar la cuenta con la que inicia sesión el panel

1. En Home Assistant, abre **Panel Assistant**, selecciona el panel y abre su pestaña **Configurar**.
2. En **Conexión con Home Assistant**, elige **Volver a conectar** y **Copiar enlace**.
3. Abre el enlace en una ventana privada del navegador.
4. Inicia sesión con la cuenta existente de Home Assistant que quieras usar en el panel. Deja que el navegador vuelva al panel.
5. Si en **Configuración → Sistema → Reparaciones** aparece **Confirmar el usuario de Home Assistant de &lt;panel&gt;**, elige **Revisar y confirmar**. Envía el formulario solo si figura el usuario que elegiste.

Si tu navegador no puede acceder al panel, conéctate a la red del panel. Si el panel no está conectado a Home Assistant, inicia sesión en su propia pantalla. Abre **Configurar** y luego **Conexión con Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Qué cuenta utiliza un panel nuevo

Un panel nuevo normalmente empieza a usar la cuenta de Home Assistant con la que has iniciado sesión en tu ordenador, con los permisos de esa cuenta. Las instalaciones por USB y los paneles que usan HTTP mantienen la sesión iniciada con la cuenta utilizada durante la configuración. Los paneles ya instalados conservan su cuenta hasta que la cambies.

Un panel nuevo puede pasar a usar la cuenta compartida de Panel Assistant, de uso exclusivo en la red local y sin permisos de administrador, si se cumplen todas estas condiciones:

- haces la instalación por red con Panel Assistant 1.1 y una aplicación del panel compatible;
- configuras el panel con una cuenta de administrador de Home Assistant;
- el panel se conecta a Home Assistant mediante HTTPS de confianza.

<a id="give-the-panel-its-own-dashboard"></a>

## Asignar al panel su propio panel de control

Home Assistant guarda un panel de control y un tema predeterminados para cada usuario. Si el panel tiene su propio usuario, puedes cambiarlos sin afectar a tu teléfono.

Con el [renderizador integrado](/es/manage/built-in-renderer/), también puedes configurar estas opciones para este panel en su pestaña **Configurar**:

- **Panel de control de inicio**: selecciona un panel de control o elige **Automático** para usar el predeterminado del usuario del panel.
- **Tema del panel de control**: elige **Claro**, **Oscuro** o **Seguir Home Assistant**. Si un tema solo tiene un modo, [conserva ese modo](/es/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Colocar el panel en una red independiente

Un panel puede utilizar una VLAN sin acceso a internet si tu cortafuegos sigue permitiendo que:

- el panel y Home Assistant se comuniquen entre sí;
- un navegador de tu red acceda al panel para iniciar sesión;
- Home Assistant acceda al origen de las actualizaciones.

La referencia de seguridad enumera los [puertos que puede abrir el panel](/es/reference/security/#what-the-panel-opens).

Con estos permisos de acceso, Panel Assistant puede enviar actualizaciones de la aplicación del panel y, en los paneles compatibles, de WebView.

El panel necesita acceso a internet para descargar WebView durante la primera instalación por red o cuando Home Assistant [no puede suministrarlo](/es/hardware/guides/update-the-webview/).

Una red independiente no reduce los permisos de la cuenta del panel. La interfaz web del panel y los controles habituales presuponen una [red local de confianza](/es/reference/security/).
