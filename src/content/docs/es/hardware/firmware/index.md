---
title: Firmware
description: Consulta las compilaciones de firmware de Sonoff y Shelly indexadas por modelo y versión, con el historial de disponibilidad y enlaces a las copias archivadas.
sourceCommit: 94c471780f14d619cc7e2af3fcef19d53c3d048b
sidebar:
  label: Resumen
  order: 0
---

Los fabricantes de paneles de pared apenas publican información sobre su firmware. Las URL de descarga no se publican en ningún listado, cambian sin aviso y desaparecen cuando sale una versión más reciente. A menudo tampoco hay notas de versión. El índice de firmware registra las compilaciones encontradas para que puedas localizar y verificar una compilación conocida e incluso recuperarla, si se archivó, después de que el fabricante la retire.

## Qué registra el índice

Para cada archivo de firmware, el índice registra el modelo, la versión, la URL de descarga, el tamaño, las comprobaciones de disponibilidad y la captura de Wayback, cuando hay constancia de ella. [Consulta todas las compilaciones indexadas por modelo y versión](/es/hardware/firmware/builds/). Las páginas se generan a partir de los [archivos fuente `.dat`](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) y del historial de datos del monitor.

:::note
Cada entrada corresponde a una compilación encontrada en una comprobación. Como no se puede listar el contenido de las CDN de los fabricantes, una compilación ausente del índice sigue sin localizarse. Puede existir.
:::

## Firmware por fabricante

- [Sonoff NSPanel Pro](/es/hardware/firmware/nspanel-pro/) explica el esquema de URL de la CDN de CoolKit, cómo verificar una URL, la vía de actualización y el procedimiento de flasheo verificado en el hardware. Las [compilaciones para 86P y 120P](/es/hardware/firmware/builds/) se enumeran por separado.
- La [página de la familia Shelly Wall Display](/es/hardware/panels/shelly/#mecanismo-ota-del-firmware) describe los canales OTA, los puntos de conexión para las actualizaciones y el formato de archivo. El [índice de compilaciones](/es/hardware/firmware/builds/) indica qué canales OTA compartidos utiliza cada modelo documentado.
- La página de [Smatek S9E](/es/hardware/panels/smatek/s9e/#versiones-de-firmware) describe las dos imágenes de firmware original analizadas y sus diferencias.

Antes de cambiar el firmware de cualquier panel, lee [Copia de seguridad y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/).

<span id="firmware-updates-and-capabilities"></span>

## Actualizaciones de firmware y funciones

Al evaluar nuevas familias de paneles y versiones de firmware de los fabricantes, Panel Assistant tiene en cuenta tanto las correcciones de seguridad como las formas de acceso útiles para el propietario, incluidas las posibles [vías de acceso mediante CVE-2026-43499](https://panel-assistant.io/hardware/guides/root-access/#potential-routes-on-other-firmware). La presencia de una descarga en el índice por sí sola no acredita que se haya evaluado esa compilación.

Cuando se verifica que una actualización cierra una vía de acceso que permite usar funciones útiles de Panel Assistant, la guía del modelo debe indicar las compilaciones exactas en las que funciona el acceso y las afectadas, qué función se pierde, qué consecuencia tiene para la seguridad conservar la compilación anterior y qué vía de recuperación está disponible. En ese caso, puede recomendarse aplazar esa actualización concreta si el beneficio de conservar la función justifica el riesgo de seguridad en esa configuración. La recomendación se limita a aplazar esa actualización y excluye tanto conservar de forma general cualquier firmware vulnerable como volver a una versión anterior en el panel.

Antes de decidir, comprueba tu modelo y tu compilación exactos en la guía correspondiente. Los fabricantes pueden distribuir sus compilaciones sin incorporar una corrección del código fuente de Linux. También pueden incorporar una corrección sin cambiar la versión del kernel. Hasta contar con pruebas verificadas para la compilación en cuestión, da por desconocidos tanto la conservación de las funciones como el estado de la vulnerabilidad.
