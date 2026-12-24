---
title: Instalar por USB
description: Poner en marcha un panel nuevo desde el navegador mediante un cable USB, antes de colocarlo en la pared.
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

La vía USB sirve para un panel que aún está en la caja o cuyo software del fabricante dificulta el acceso por red. Conecta el panel al ordenador que estás utilizando y el navegador instala la aplicación directamente por el cable. El panel no necesita ADB por red. El navegador debe permanecer conectado a Home Assistant, que proporciona la versión verificada. La mayoría de la gente lo utiliza una sola vez, antes de montar el panel.

## Todo empieza dentro de Home Assistant

Un administrador inicia el instalador USB desde Home Assistant: ve a **Configuración**, **Dispositivos y servicios**, **Añadir integración**, elige **Panel Assistant** y después **Instalar mediante USB en este ordenador**. El enlace **Añadir panel** de la página de Panel Assistant en la barra lateral abre la misma elección. Home Assistant verifica la versión y se la entrega al instalador, que se abre en su propia ventana segura. Por eso no hay un botón de instalación en este sitio: la página que realiza el trabajo solo acepta una versión de tu propio Home Assistant, para que no llegue al panel nada que Home Assistant no haya verificado.

## Qué necesitas

- La [integración](/es/home-assistant/custom-integration/) instalada y una cuenta de administrador.
- Un navegador basado en Chromium, como Chrome o Edge. Firefox y Safari no pueden comunicarse con dispositivos USB.
- Un cable USB de datos que conecte el panel al ordenador donde se ejecuta ese navegador. No lo conectes al servidor de Home Assistant.
- Acceso al puerto USB del panel. En un panel de pared puede estar en la parte trasera o dentro de la carcasa. Consulta primero la [página de hardware](/es/hardware/) de tu modelo. Si no indica dónde está el puerto, pregunta al vendedor. Si el panel está conectado directamente a la red eléctrica, baja el interruptor automático correspondiente antes de retirarlo de la pared y déjalo bajado mientras el panel esté conectado a un ordenador.
- Depuración USB activada en las opciones para desarrolladores del panel. Si muestra una solicitud de autorización al conectar, alguien debe aceptarla en el panel; algunos paneles nunca la solicitan. Las [páginas de hardware](/es/hardware/) indican los procedimientos de depuración conocidos e identifican los modelos cuyo acceso USB inicial sigue sin verificarse.

## Qué ocurre

1. Selecciona **Abrir el instalador USB**. En la página que se abre, conserva la versión recomendada y pulsa **Continuar**. Home Assistant ofrece las versiones compatibles más recientes que puede verificar. Las versiones de prueba se identifican y se ofrecen cuando la integración en ejecución lo permite.
2. El instalador se abre en una ventana nueva y verifica la versión. Pulsa **Buscar mi panel** y selecciona el panel en la lista del navegador.
3. Si el panel pide permiso para la depuración USB, marca **Permitir siempre desde este ordenador** y aprueba la solicitud en su pantalla. Algunos paneles no lo piden y el instalador continúa directamente.
4. Para una instalación nueva, confirma antes de que se copie o instale la aplicación. Si ya está instalada exactamente la compilación seleccionada, Continuar termina su configuración. Si ya está instalada otra compilación de la aplicación, el instalador vuelve a conectarla a Panel Assistant activando ADB por red cuando sea necesario; no instala ninguna actualización.
5. Mantén el cable conectado y la ventana del instalador abierta hasta que indique que la instalación ha terminado. Si el panel aún no está conectado al Wi-Fi, el instalador abre los ajustes de Wi-Fi en el panel a través de USB y espera mientras lo conectas allí, y después continúa con la configuración en la misma pestaña en cuanto el panel obtiene una dirección en tu red. También puedes omitir ese paso y conectar el Wi-Fi más tarde desde la pantalla del panel. Cuando el ordenador está en la misma red, el instalador abre automáticamente el asistente de configuración del panel; si te pide que termines en la pantalla del panel o indica que el panel tiene una sesión iniciada en otro Home Assistant, sigue las instrucciones que muestra.

Si el panel no aparece en la lista del navegador, comprueba que la depuración USB esté activada y prueba con otro cable. Algunos cables alimentan el panel, pero no transmiten datos. En Windows, la falta de un controlador USB también puede impedir que el panel aparezca en la lista. Los equipos Mac y Linux normalmente no necesitan un controlador adicional.

Si el cable se desconecta durante la instalación, vuelve a conectarlo y espera a que arranque el panel. Si el mensaje de error te pide que vuelvas a intentarlo, pulsa **Volver a intentar** y luego **Buscar mi panel**. Si la ventana del instalador se cerró, vuelve a abrirla desde Home Assistant en el mismo navegador y elige la misma versión. El instalador por USB puede reanudar el progreso guardado para el mismo panel y la misma versión si supera las comprobaciones. Si el instalador se detiene, sigue las instrucciones en pantalla.

## Después

El panel ya ejecuta la aplicación. Si omitiste la conexión al Wi-Fi durante la instalación, usa **Ajustes de red** en la pantalla del panel (o la propia aplicación Ajustes del panel) para unirlo a tu red: tanto el asistente de configuración como la conexión a Home Assistant lo necesitan. Si el panel no aparece en Home Assistant al terminar la configuración, ve a **Configuración**, **Dispositivos y servicios**, **Añadir integración**, elige **Panel Assistant**, después **Añadir un panel de tu red**, e introduce su dirección. El instalador USB no actualiza un panel que ya tiene la aplicación; para eso consulta [Actualizaciones y recuperación](/es/manage/updates-and-recovery/).
