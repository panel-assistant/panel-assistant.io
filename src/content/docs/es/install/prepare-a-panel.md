---
title: Preparar el panel
description: Activa la depuración antes de añadir un panel y comprueba que su WebView puede mostrar tu panel de control.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Consulta primero la [página de hardware](/es/hardware/) de tu panel. Los pasos dependen del modelo y del firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Las opciones para desarrolladores y la depuración están activadas

1. En la mayoría de los paneles, abre **Ajustes** y después **Información**. Pulsa **Número de compilación** siete veces hasta que el panel indique que eres desarrollador.
2. En Ajustes, abre **Opciones para desarrolladores**.
3. Para instalar con un cable (la [vía USB](/es/install/install-over-usb/)), activa la **Depuración USB**. Para instalar a través de tu red, activa **ADB por red en el puerto TCP 5555**.
4. Si el panel te pide que autorices la conexión en su propia pantalla, marca **Permitir siempre desde este ordenador** y pulsa **Permitir**. Así Home Assistant podrá instalar y actualizar la aplicación del panel.

Algunos fabricantes ocultan estos ajustes o les cambian el nombre. Con algunas versiones del firmware del Sonoff NSPanel Pro, primero necesitas [la aplicación móvil eWeLink o un ordenador con adb](/es/hardware/panels/sonoff/#gaining-adb-and-root-access).

La página de hardware de tu modelo indica si tiene un interruptor para activar ADB por red. Si el acceso por red no está disponible, utiliza la vía USB. Si la página indica que el acceso USB tampoco está verificado, pide instrucciones al proveedor antes de instalar.

En un Sonoff NSPanel Pro 120P, la conexión USB puede borrar las aplicaciones y los ajustes del panel, así que [prueba primero la vía de red](/es/hardware/panels/sonoff/#gaining-adb-and-root-access).

La depuración inalámbrica con emparejamiento de Android es un método de conexión diferente y este instalador no la admite.

Para instalar no necesitas acceso root ni una dirección fija. Panel Assistant sigue encontrando el panel si cambia su dirección.

<a id="withdraw-the-approval"></a>

### Revocar la autorización

El panel conserva la autorización aunque elimines la aplicación. Las versiones más recientes de Android pueden retirarla si pasan siete días sin que se utilice. Si Home Assistant vuelve a necesitar la autorización, te la pedirá.

Para revocarla en la mayoría de los paneles, abre **Opciones para desarrolladores** y selecciona **Revocar autorizaciones de depuración USB**. Esto revoca la autorización de todos los ordenadores.

<a id="2-the-system-webview-is-current"></a>

## 2. El WebView del sistema está actualizado

El WebView del sistema dibuja tu panel de control. Un WebView antiguo puede dejarlo en blanco o dibujarlo solo parcialmente. El asistente de configuración te avisa si es demasiado antiguo.

Tanto el instalador de red como el USB pueden solicitar una actualización verificada y compatible en los paneles que la admiten. Si la actualización no termina, puedes completar el asistente del panel. Home Assistant esperará hasta que el panel pueda mostrar tu panel de control. Para volver a intentarlo, ve a **Ajustes**, **Sistema**, **Reparaciones** en Home Assistant, abre la reparación correspondiente a la actualización del panel y elige **Reintentar**.

Si no se puede instalar la actualización, sigue las instrucciones de [Actualizar el WebView del sistema](/es/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Antes de rootear o volver a flashear un panel

Panel Assistant no rootea ni vuelve a flashear los paneles. Si lo haces manualmente, algunos cambios no se pueden deshacer. Lee primero [Copia de seguridad y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/) y consulta [qué se puede incluir en una copia de seguridad](/es/manage/updates-and-recovery/).
