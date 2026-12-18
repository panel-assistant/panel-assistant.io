---
title: Firmware
description: Consulta las compilaciones de firmware de Sonoff, Shelly y Meta Portal indexadas por modelo y versión, con la disponibilidad registrada y enlaces a copias archivadas.
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
sidebar:
  label: Resumen
  order: 0
---

Los fabricantes de paneles de pared apenas publican información sobre su firmware. Las URL de descarga no se publican en ningún listado, cambian sin aviso y desaparecen cuando sale una versión más reciente. A menudo tampoco hay notas de versión. El índice de firmware registra las compilaciones encontradas para que puedas localizar y verificar una compilación conocida e incluso recuperarla, si se archivó, después de que el fabricante la retire.

## Qué registra el índice

El índice registra el modelo, la versión, la URL de descarga y el tamaño de cada archivo de firmware, junto con las comprobaciones de disponibilidad y las capturas de Wayback cuando están registradas. [Consulta todas las compilaciones indexadas por modelo y versión](/es/hardware/firmware/builds/). Los [archivos de datos fuente](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) combinan los datos de catálogo de Sonoff y Shelly con metadatos de paquetes Meta Portal comprobados manualmente. El monitor diario de URL proporciona el historial de disponibilidad de Sonoff y Shelly.

:::note
El índice solo enumera las compilaciones que se han encontrado. La ausencia de una entrada no permite determinar si el fabricante publicó esa compilación.
:::

## Firmware por fabricante

:::danger[Shelly Wall Display: mantén el firmware en la versión 2.8.5 o anterior]
**No actualices los modelos Shelly Wall Display modernos (X2i, XL, X1i, U1 o D1) al firmware 2.8.6 o 2.8.7 hasta que se verifique su compatibilidad.** En los modelos WallDisplayV2, el firmware 2.8.6 elimina la excepción por modelo al bloqueo del propietario del dispositivo y añade un mecanismo de vigilancia de `ACTION_PREFERRED_ACTIVITY_CHANGED`. Este vuelve a fijar incondicionalmente el lanzador Stargate de Shelly como aplicación HOME preferida persistente cada vez que se ejecuta la actividad principal de Stargate o cambia la aplicación HOME (el `WallDisplay` de 1.ª generación compila un stub `DeviceAdminBridge` sin efecto y omite `ShellyDeviceAdminReceiver` y `PreferredActivityReceiver`, por lo que no impone este bloqueo de HOME). También elimina **Desinstalar todas las actualizaciones**. El firmware 2.8.7 mantiene el mismo bloqueo. Consulta [aviso de firmware de la familia Shelly Wall Display](/es/hardware/panels/shelly/#firmware-actual-y-compatibilidad).
:::

- [Sonoff NSPanel Pro](/es/hardware/firmware/nspanel-pro/) explica el esquema de URL de la CDN de CoolKit, cómo verificar una URL, la vía de actualización y el procedimiento de flasheo verificado en el hardware. Las [compilaciones para 86P y 120P](/es/hardware/firmware/builds/) se enumeran por separado.
- La [página de la familia Shelly Wall Display](/es/hardware/panels/shelly/#mecanismo-ota-del-firmware) describe los canales OTA, los puntos de conexión para las actualizaciones y el formato de archivo. El [índice de compilaciones](/es/hardware/firmware/builds/) indica qué canales OTA compartidos utiliza cada modelo documentado.
- La página de [Smatek S9E](/es/hardware/panels/smatek/s9e/#versiones-de-firmware) describe las dos imágenes de firmware original analizadas y sus diferencias.
- [Meta Portal](/es/hardware/panels/meta/): el [índice de compilaciones](/es/hardware/firmware/builds/) enumera metadatos de paquetes comprobados manualmente y enlaces a descargas archivadas del fabricante.

Para ayudar a incorporar compatibilidad con otro modelo de panel, consulta [Enviar un volcado de firmware](/es/hardware/firmware/submit/) para recopilar por ADB un volcado de solo lectura con datos identificativos ocultos y compartirlo.

Antes de cambiar el firmware de cualquier panel, lee [Copia de seguridad y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/).

<span id="firmware-updates-and-capabilities"></span>

## Actualizaciones de firmware y funciones

Al evaluar nuevas familias de paneles y versiones de firmware de los fabricantes, Panel Assistant tiene en cuenta tanto las correcciones de seguridad como las formas de acceso útiles para el propietario, incluidas las posibles [vías de acceso mediante CVE-2026-43499](https://panel-assistant.io/hardware/guides/root-access/#potential-routes-on-other-firmware). La presencia de una descarga en el índice por sí sola no acredita que se haya evaluado esa compilación.

Cuando se verifica que una actualización cierra una vía de acceso que permite usar funciones útiles de Panel Assistant, la guía del modelo debe indicar las compilaciones exactas en las que funciona el acceso y las afectadas, qué función se pierde, qué consecuencia tiene para la seguridad conservar la compilación anterior y qué vía de recuperación está disponible. En ese caso, puede recomendarse aplazar esa actualización concreta si el beneficio de conservar la función justifica el riesgo de seguridad en esa configuración. La recomendación se limita a aplazar esa actualización y excluye tanto conservar de forma general cualquier firmware vulnerable como volver a una versión anterior en el panel.

Antes de decidir, comprueba tu modelo y tu compilación exactos en la guía correspondiente. Los fabricantes pueden distribuir sus compilaciones sin incorporar una corrección del código fuente de Linux. También pueden incorporar una corrección sin cambiar la versión del kernel. Hasta contar con pruebas verificadas para la compilación en cuestión, da por desconocidos tanto la conservación de las funciones como el estado de la vulnerabilidad.
