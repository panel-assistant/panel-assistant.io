---
title: Solución de problemas
description: Los problemas habituales de un panel de pared y dónde mirar primero.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Si ninguna de las secciones siguientes describe tu problema, abre el informe del propio panel:

1. En Home Assistant, abre **Ajustes → Dispositivos y servicios → Panel Assistant**. Abre la página del dispositivo del panel y comprueba su sensor de estado.
2. Selecciona **Visitar**.
3. En la tarjeta **Capacidades**, abre **Volcado de diagnóstico** (`/diag`).

Si Home Assistant no puede acceder al panel, comprueba la alimentación y la conexión de red del panel. Después, abre `http://<panel-address>:8888/diag` en un navegador.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## El panel de control está en blanco, se muestra a medias o está lleno de errores de scripts

1. Comprueba el WebView del sistema, que se encarga de mostrar el panel de control. La causa más habitual es un WebView antiguo. [Actualizar el WebView del sistema](/es/hardware/guides/update-the-webview/) indica cómo actualizarlo en tu panel.
2. Pulsa **Recargar el panel de control** en la página del dispositivo del panel.
3. En Panel Assistant 1.1, [habilita y pulsa **Reiniciar la aplicación del panel**](/es/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app) si el panel de control integrado sigue bloqueado. Solo está disponible en los paneles compatibles.

Si el WebView está actualizado, consulta [Inicio y recuperación](/es/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## El panel de control va lento

Consulta [Rendimiento](/es/manage/performance/) para saber qué medir y qué suele ayudar.

<a id="the-installer-cannot-reach-the-panel"></a>

## El instalador no puede acceder al panel

Por red:

1. Comprueba la dirección del panel en la lista de dispositivos del router.
2. En los Ajustes del panel, comprueba que la depuración por red (ADB por red en el puerto TCP 5555) siga activada. Algunos paneles la desactivan tras un reinicio.
3. Si el panel te pide que autorices la conexión, acepta.

Por USB:

1. Usa Chrome, Edge u otro navegador basado en Chromium en el ordenador al que está conectado el cable.
2. Comprueba que la depuración USB esté activada y prueba con otro cable.

[Preparar el panel](/es/install/prepare-a-panel/) y las [páginas de hardware](/es/hardware/) explican cómo activar la depuración. Si el panel no acepta una conexión por red, [instala por USB](/es/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## Una instalación por red se detuvo a mitad del proceso

No desinstales Panel Assistant, no borres sus datos ni restablezcas el panel.

Busca tu mensaje a continuación y sigue los pasos correspondientes.

¿El panel ya está añadido y estabas permitiendo las actualizaciones en **Configurar** o en una reparación? En ese caso, vuelve a intentarlo allí. No vuelvas a añadir la integración, aunque algún paso te lo indique.

<a id="no-apk-was-installed"></a>

### No se instaló ningún APK

El mensaje indica que no se instaló nada o que no se instaló la aplicación o el APK (su archivo de instalación). También puede indicar que no se realizó ningún cambio en el panel.

1. Comprueba que el panel esté encendido y conectado a tu red con la misma dirección.
2. Vuelve a añadir la integración Panel Assistant e introduce esa dirección.
3. Si la instalación vuelve a detenerse en el mismo punto y Panel Assistant está en el panel, sigue los pasos de la sección siguiente. Si no, [pide ayuda](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Se instaló, pero no se pudo iniciar o comprobar

El mensaje indica que Panel Assistant está instalado, pero Home Assistant no pudo iniciarlo, acceder a él o terminar de comprobarlo.

1. Abre Panel Assistant desde la lista de aplicaciones del panel y espera a que aparezca su pantalla de configuración o el panel de control. Si no aparece ninguno de los dos, no reintentes la instalación automática: [pide ayuda](#the-install-may-have-changed-the-panel).
2. Vuelve a añadir la integración Panel Assistant con la misma dirección. Cuando la aplicación responde, Home Assistant no instala nada.
3. Si ves «Termina de configurar este panel», elige **Abrir el asistente de configuración** y complétalo.
4. Si ves «Panel Assistant está instalado, pero no conectado», elige **Conectar a Home Assistant**.

Puede que Home Assistant indique que el panel ya tiene instalada otra compilación. En ese caso, abre la aplicación en el panel, cierra el cuadro de diálogo y vuelve a añadir el panel.

<a id="the-install-may-have-changed-the-panel"></a>

### La instalación puede haber modificado el panel

El mensaje indica que la instalación se detuvo a mitad del proceso, que quizá no haya terminado o que no se pudo confirmar que hubiera terminado. En versiones anteriores, el instalador «se detuvo con un resultado no reconocido» o no puede demostrar que sea seguro continuar.

No vuelvas a intentar la instalación automática todavía. En una reparación, selecciona **Volver a intentarlo** solo después de comprobar el panel y el [informe de soporte](/es/home-assistant/support-report/). Fíjate en el panel:

- **Panel Assistant está en pantalla o se abre desde la lista de aplicaciones:** sigue los pasos de [la sección anterior](#installed-but-not-started-or-checked) para conectarlo.
- **Panel Assistant no está en el panel:** pregunta en las [incidencias de la integración](https://github.com/panel-assistant/ha-integration/issues). Incluye el modelo del panel, la versión que elegiste, el mensaje completo y las líneas del registro de Home Assistant que contienen `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## El hardware del panel no aparece en Home Assistant

Las [páginas de hardware](/es/hardware/) indican qué expone cada panel.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## El panel se queda con la pantalla en negro o con una aplicación bloqueada

Sigue los pasos de [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/). Lee primero los consejos de seguridad eléctrica. Si no puedes recuperar el panel, consulta [Sustituir un panel averiado](/es/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Errores de certificados HTTPS y Let's Encrypt

Esto se aplica si solo el panel indica que el certificado no es de confianza. Comprueba si el proxy inverso sirve una cadena exclusivamente ECDSA de `ISRG Root X2` sin la firma cruzada de `ISRG Root X1`. En ese caso, configura el proxy o el cliente ACME para que sirva el certificado predeterminado encadenado a `ISRG Root X1`.

Los paneles de pared con ROM completa archivada tienen estos certificados raíz:

- **ISRG Root X1 (`6187b673.0`):** está presente en todos ellos.
- **ISRG Root X2 (`8794b4e3.0`):** está presente en los paneles con Android 14, como Sunworld P76S01 y ZHICAI SMT1019. También está presente en los Shelly Wall Display con firmware 2.8.5 o posterior. Falta en todos los demás paneles archivados con Android 8.1, 9, 10 y 11.

En Panel Assistant 1.1, la línea `[tls-trust]` del informe `/diag` del panel muestra en cuáles de esos certificados raíz confía el panel.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## La hora o la zona horaria del panel es incorrecta

En Panel Assistant 1.1, con la versión 1.1 de la aplicación del panel, comprueba que la opción **Usar la hora y la zona horaria de Home Assistant** esté activada. El panel consulta la hora de Home Assistant cada cinco minutos.

Si el desfase es tan grande que el panel no puede establecer una conexión segura, puede que tengas que ajustar la hora a mano.

<a id="see-the-panels-live-log"></a>

## Ver el registro del panel en directo

- **Panel Assistant 1.1:** abre **Todos los paneles** en la barra lateral de Panel Assistant y elige **Registros**.
- **Panel Assistant 1.0:** usa la pestaña **Registros** de la página del propio panel.

En la versión 1.1, mantén la pestaña abierta. Si no configuras un destino para los registros, la pestaña solo muestra las líneas mientras está abierta. Al reiniciar Home Assistant, se borran.

<a id="something-else"></a>

## Otro problema

Pregunta en las [incidencias de la integración](https://github.com/panel-assistant/ha-integration/issues) o, si el problema es de la propia aplicación del panel, en las [incidencias de ha-paneld](https://github.com/panel-assistant/android/issues). Incluye el modelo del panel, la versión que aparece en la página del dispositivo del panel y el archivo de diagnóstico que puedes descargar allí.

Lee el diagnóstico antes de publicarlo. Elimina cualquier dato que identifique tu panel, tu red o tu instalación de Home Assistant.
