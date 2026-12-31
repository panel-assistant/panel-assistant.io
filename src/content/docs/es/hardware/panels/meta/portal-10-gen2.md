---
title: Meta Portal 10" (2.ª generación)
description: Datos técnicos y consejos de compra del Meta Portal de 10 pulgadas (2.ª generación), modelo WD50JM, una pantalla inteligente con Qualcomm QCS605 y Android 10. Las mediciones se hicieron en una unidad física con Panel Assistant sin root.
vendor: Meta
model: Portal 10" (2.ª generación), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 pulgadas, 1280 × 800
support: Preliminar
root: Sin root. El interruptor ADB de Meta basta para la configuración
webview_ships_with: 'WebView de Meta, Chromium 131.0.6778.39 en el firmware 3051355900018050'
webview_can_reach: 'Chromium 138 — solo mediante Meta, que actualizó su WebView a 16.0.1 en noviembre de 2026. El dispositivo no admite otros proveedores. Esta versión principal ya no recibe correcciones de seguridad de Chromium'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2.ª generación)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

El Portal 10" (2.ª generación), modelo **WD50JM**, funciona como panel de Home Assistant sin root. Inicia sesión con Facebook y [activa ADB](#enabling-adb) para que tu ordenador pueda instalar la app. Después, [instálala por USB](#installing-panel-assistant).

El Portal requiere la versión 1.0 o posterior de la app del panel.

:::caution
**Mantén iniciada la sesión de la cuenta de Meta y no desactives la app de configuración de Meta (`com.facebook.alohaapps.devicesetup`).** Sin ambas, el Portal que probamos perdió tanto el interruptor ADB como la opción de Meta para restablecer el dispositivo de fábrica desde la pantalla. Solo pudimos recuperarlo con el [restablecimiento físico](#recovery-factory-reset), que borra todo.
:::

<a id="enabling-adb"></a>

## Habilitar ADB

Necesitas un ordenador con Chrome, Edge u otro navegador basado en Chromium y un cable USB-C de datos.

1. Durante la configuración de Meta, inicia sesión con Facebook. Rechaza la descarga de firmware si puedes. Meta no publica ningún método para volver a una versión anterior.
2. En el Portal, abre **Ajustes › Depuración**.
3. Toca **ADB activado** una vez. Cuando se te pida, introduce el PIN de la cuenta de Meta con la que iniciaste sesión.
4. Conecta el Portal al ordenador por USB-C.
5. La primera vez, toca **Permitir** en el Portal. Si usas el instalador USB, el mensaje aparece después de pulsar **Buscar mi panel**.

**La opción ADB activado tiene el mismo aspecto tanto si está activada como si está desactivada, y cada toque cambia su estado.** Para comprobarlo, inicia el [instalador USB](/es/install/install-over-usb/) y pulsa **Buscar mi panel**. Si el Portal no aparece en la lista, toca **ADB activado** una vez más y vuelve a comprobarlo.

Si la app del panel ya está instalada, sustituye los pasos 2 y 3. Toca **Lanzador** en la navegación de la app, abre **Opciones de desarrollador** y activa **Depuración USB**.

No hay ningún método verificado para activar la depuración por red (ADB a través de tu red) sin ordenador.

<a id="installing-panel-assistant"></a>

## Instalar Panel Assistant

1. Inicia el [instalador USB](/es/install/install-over-usb/) desde Home Assistant.
2. Cuando aparezca la pantalla de configuración del panel de control en el Portal, [añade el panel](/es/install/installing-ha-paneld/) en Panel Assistant.

El instalador establece la app del panel como pantalla de inicio y le concede permisos de micrófono y cámara. También desactiva el salvapantallas y la barra de deslizamiento hacia arriba de Meta.

Además, intenta desactivar el verificador de paquetes de Android. Si lo consigue, el Portal deja de comprobar si Meta ha firmado las apps nuevas.

Si el panel de control no tiene el tamaño adecuado, cambia **Zoom (%)** en los ajustes del [renderizador integrado](/es/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Antes de comprar

- **Necesitas una cuenta de Facebook.** Sirve una cuenta nueva creada para el panel. El inicio de sesión con WhatsApp no nos funcionó.
- **La sesión debe permanecer iniciada.** Sin ella, no encontramos cómo volver a activar ADB.
- **ADB no permanece activo.** Según los informes, se desactiva en cada reinicio. En nuestras pruebas, la depuración por red se perdió cada vez que reiniciamos. Las [actualizaciones](#updates) normales no necesitan ninguna de las dos funciones.
- **Meta está retirando Portal.** Sus servicios y quizá también los métodos de inicio de sesión podrían dejar de funcionar.

Si quieres que la depuración USB vuelva a activarse tras cada reinicio, activa **Mantener ADB por USB activo**. Encontrarás la opción en la página **Configurar** del panel, en los ajustes avanzados de **Sistema**.

<a id="what-works"></a>

## Qué funciona

Probamos un Portal comercial sin root, con el firmware `QKQ1.210213.001.3051355900018050` (parche de seguridad del 2020-08-05). Desde entonces se ha actualizado al firmware `3051392000021050` y la aplicación sigue funcionando en él.

- **Panel de control:** funciona con fluidez.
- **Cámara:** desactivada por defecto. Actívala desde la tarjeta **Cámara** de Configurar.
- **Voz:** los micrófonos, la palabra de activación y las respuestas habladas funcionan con el [asistente de voz](/es/manage/voice-assistant/).
- **Luz ambiental:** brillo y color.
- **Apagado de pantalla:** la retroiluminación se apaga por completo.
- **Activación:** toca dos veces la pantalla. El movimiento cercano también la activa.

<a id="current-limitations"></a>

## Limitaciones actuales

- **Deja la suspensión automática desactivada, como viene por defecto.** La pantalla puede apagarse mientras estás delante y volver a encenderse una y otra vez.
- **Puede que no se oiga la primera respuesta hablada.** El volumen multimedia puede estar a cero al inicio. Ajústalo con la entidad **Reproductor multimedia** del panel en Home Assistant.
- **La app de ajustes de Meta oculta la de Android.** Para abrir la de Android, toca **Lanzador** en la navegación de la app del panel y después **Ajustes**.
- **En las versiones de la app del panel anteriores a 1.1.0-rc2, no se puede desactivar el indicador de cámara que muestra la app en pantalla.**

<a id="updates"></a>

## Actualizaciones

Inicia la actualización desde Home Assistant. Si el aviso de instalación de Android permanece en la pantalla del Portal, toca **Instalar**. Desde la versión 1.0, las actualizaciones funcionan después de reiniciar, sin root ni depuración por red.

Si la app del panel no tiene permiso para instalar actualizaciones, Home Assistant muestra una reparación tras reiniciar el Portal. A partir de 1.1.0-rc2, también aparece una reparación si el verificador de paquetes de Android rechaza una actualización. En ambos casos:

1. Activa [ADB](#enabling-adb) y conecta el Portal al ordenador por USB.
2. Inicia el instalador USB desde Home Assistant, como se explica en [un panel que no se puede actualizar](/es/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). El instalador reactiva la depuración por red para que se pueda realizar la actualización.
3. Vuelve a iniciar la actualización y comprueba que el Portal sigue abriendo el panel de control como pantalla de inicio.

<a id="privacy"></a>

## Privacidad

El Portal sigue ejecutando el software de Meta. Esta prueba no fue una auditoría completa.

- **El análisis de cámara de Meta funciona sin encender la luz verde.** Su sistema de detección de movimiento y presencia observa la habitación continuamente mediante un flujo de vídeo reducido e independiente.
- **La luz verde se enciende siempre que la app del panel usa la cámara.** La app no puede acceder al flujo de Meta.
- **Las apps de Meta se comunican con Meta.** Subieron unos 3 MB en unos 25 minutos tras un restablecimiento de fábrica. No observamos ninguna subida de vídeo, pero la prueba fue demasiado breve para descartarla.
- **Meta registra la actividad,** incluido el uso del deslizador de privacidad y el estado de la luz de la cámara.
- **El deslizador de privacidad funciona con la app del panel.** Con la cámara tapada, la app no recibe imágenes. Con el deslizador en la posición de micrófonos apagados, el asistente de voz no oyó nada.
- **Desde la versión 1.0, la app indica que el micrófono está silenciado en esa posición.** No lo hemos comprobado en Home Assistant.
- **El flujo de vídeo de la app del panel está disponible en tu red local mientras la cámara está encendida.** Incluye el audio de la habitación si se permite el acceso al micrófono.

<a id="recovery-factory-reset"></a>

## Recuperación: restablecimiento de fábrica

El restablecimiento borra todo, incluidos la app del panel y sus ajustes. Funciona sin las apps de Meta, sin una pantalla operativa y sin ADB. Para volver a configurarlo tendrás que iniciar sesión en Meta, así que no restablezcas un Portal que funciona.

1. Desconecta la alimentación y **desconecta cualquier cable USB que conecte el Portal a un ordenador**.
2. Mantén pulsados **ambos botones de volumen** y vuelve a conectar la alimentación. Sigue pulsándolos hasta que el Portal indique que está borrando los datos.
3. Repite la configuración de Meta, [activa ADB](#enabling-adb) e [instala Panel Assistant](#installing-panel-assistant).

Si el Portal aparece en el ordenador como dispositivo USB Qualcomm, el restablecimiento no se ha iniciado. No ha cambiado nada. Vuelve a empezar desde el paso 1.

<a id="specifications"></a>

## Especificaciones

También se vende como Meta Portal, Facebook Portal, Portal (2.ª generación) y Portal 10". Android indica el modelo `Portal` y el dispositivo `omni`.

|                |                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| SoC            | Qualcomm **QCS605**, 8 núcleos                                                                         |
| RAM            | Unos **3 GB**                                                                                          |
| Almacenamiento | 6,7 GB para apps y datos, unos 3,9 GB libres tras la configuración. Sin ranura para tarjeta de memoria |
| Pantalla       | **1280×800** en horizontal, 10,1 pulgadas                                                              |
| Android        | 10 (API 29), arm64-v8a                                                                                 |
| Sensores       | Acelerómetro e inclinación. Luz ambiental con detección de color. **Sin sensor de proximidad**         |
| Cámara         | **13 MP**. A las apps se les ofrece una resolución de 1280×720                                         |
| Audio          | Dos micrófonos, un altavoz                                                                             |
| Privacidad     | Deslizador de tres posiciones: todo activado, cámara tapada, cámara tapada y micrófonos apagados       |
| Botones        | Solo volumen. Sin botón de encendido                                                                   |
| Conectividad   | Wi-Fi, Bluetooth con Bluetooth Low Energy                                                              |
| Root           | Ninguno. No se conoce ningún método para desbloquear el cargador de arranque                           |

## Firmware

El [catálogo de firmware](/es/hardware/firmware/builds/meta-portal-10-gen2/) recoge las compilaciones y descargas. El cargador de arranque está bloqueado, por lo que no puedes flashear una imagen. Para conocer la investigación de la comunidad sobre este firmware, consulta [CVE-2026-43499](/es/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant no la ha probado.
