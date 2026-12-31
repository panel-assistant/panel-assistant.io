---
title: Instalar por USB
description: Instala la aplicación del panel desde el navegador con un cable USB antes de colocar el panel en la pared.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Instala la aplicación del panel desde el navegador con un cable USB. No necesitas activar la depuración por red (ADB) en el panel.

Si el panel está conectado directamente a la red eléctrica, baja el interruptor automático correspondiente antes de retirarlo de la pared. Déjalo bajado mientras el panel esté conectado a un ordenador.

En un Sonoff NSPanel Pro 120P, el uso del USB puede borrar las aplicaciones y los ajustes del panel, así que [prueba primero por red](/es/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Qué necesitas

- La [integración de Panel Assistant](/es/home-assistant/custom-integration/) y una cuenta de administrador de Home Assistant.
- Chrome, Edge u otro navegador basado en Chromium. Firefox y Safari no funcionan.
- Un cable USB que transmita datos. Algunos cables solo suministran alimentación.
- La [**Depuración USB** activada](/es/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) en las opciones para desarrolladores del panel.
- Acceso al puerto USB, que puede estar dentro de la carcasa. Consulta la [página de hardware](/es/hardware/) de tu modelo o pregunta al vendedor. Si esa página indica que el acceso por USB no está verificado, pide instrucciones al proveedor antes de instalar la aplicación.

<a id="it-starts-inside-home-assistant"></a>

## Todo empieza dentro de Home Assistant

1. Si el panel está conectado directamente a la red eléctrica, comprueba que el interruptor automático esté bajado. Conecta el panel al ordenador donde se ejecuta el navegador, no al servidor de Home Assistant.
2. En Home Assistant, ve a **Configuración**, **Dispositivos y servicios**, **Añadir integración** y elige **Panel Assistant**.
3. Elige **Instalar mediante USB en este ordenador** y después **Abrir el instalador USB**.
4. Conserva la versión recomendada y pulsa **Continuar**.
5. Se abre una ventana nueva. Mantén la ventana abierta, el cable conectado y Home Assistant accesible hasta que el instalador indique que la instalación ha terminado.
6. Pulsa **Buscar mi panel** y selecciona el panel en la lista.
7. Si el panel pide permiso para la depuración USB, marca **Permitir siempre desde este ordenador** y aprueba la solicitud.
8. Confirma la instalación cuando se te solicite.
9. Si el panel no está conectado a una red Wi-Fi, elige tu red en el instalador. Si el instalador abre los ajustes de Wi-Fi del panel, conéctate desde allí. Puedes omitir este paso y conectarte más tarde, pero necesitas la conexión para completar la configuración.

Cuando el ordenador y el panel están en la misma red, el instalador abre automáticamente el asistente de configuración del panel. Si el instalador se detiene o indica que el panel tiene una sesión iniciada en otro Home Assistant, sigue sus instrucciones. Si te lo pide, termina la configuración en la pantalla del panel.

<a id="if-something-goes-wrong"></a>

## Si algo sale mal

- **El panel no aparece en la lista:** comprueba que la depuración USB esté activada y prueba con otro cable. Vuelve a pulsar **Buscar mi panel**.
  - En Windows, la falta de un controlador USB también puede impedir que el panel aparezca en la lista. Los equipos Mac y Linux normalmente no necesitan uno.
- **El cable se ha desconectado:** vuelve a conectarlo y espera a que arranque el panel. Si se te pide que vuelvas a intentarlo, pulsa **Volver a intentar** y luego **Buscar mi panel**.
- **La ventana del instalador se ha cerrado:** vuelve a abrirla desde Home Assistant en el mismo navegador y elige la misma versión. Si el instalador supera las comprobaciones, reanuda la instalación desde el punto guardado.

<a id="afterwards"></a>

## Después

Si omitiste la conexión Wi-Fi, abre **Ajustes de red** en la pantalla del panel o la aplicación Ajustes del propio panel. Conéctalo a tu red desde allí.

Si el panel no aparece en Home Assistant al terminar la configuración, vuelve a elegir **Añadir integración** y **Panel Assistant**. Después elige **Añadir un panel de tu red** e introduce la [dirección del panel](/es/install/installing-ha-paneld/#over-the-network).

Puedes volver a ejecutar el instalador USB en un panel que ya tiene la aplicación, pero no la actualizará. Para actualizarla, consulta [Actualizaciones y recuperación](/es/manage/updates-and-recovery/).
