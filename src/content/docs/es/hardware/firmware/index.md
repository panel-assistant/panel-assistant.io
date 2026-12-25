---
title: Firmware
description: Consulta las compilaciones de firmware de Sonoff, Shelly y Meta Portal indexadas por modelo y versión, con la disponibilidad registrada y enlaces a copias archivadas.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Resumen
  order: 0
---

[Busca una compilación de firmware por modelo y versión](/es/hardware/firmware/builds/). Si el enlace del fabricante ya no funciona, usa la copia archivada si hay alguna registrada. Antes de cambiar el firmware de cualquier panel, lee [Copia de seguridad y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display: mantén el firmware en la versión 2.8.5 o anterior]
**No actualices todavía un X2i, XL, X1i, U1 o D1 al firmware 2.8.6 o 2.8.7.** En ambas versiones, la pantalla de inicio de Shelly sustituye a la que elegiste cada vez que se ejecuta la de Shelly o cambia la aplicación de inicio. No puedes deshacer ninguna de las dos actualizaciones desde el menú de ajustes de Shelly porque la versión 2.8.6 eliminó la opción **Desinstalar todas las actualizaciones**.

El Wall Display original y el X2 (1.ª generación, `WallDisplay`) no tienen este problema con la pantalla de inicio. Consulta el [aviso sobre el firmware de Shelly](/es/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware por fabricante

- **Sonoff NSPanel Pro:** [direcciones de descarga, vía de actualización y pasos para el flasheo](/es/hardware/firmware/nspanel-pro/). El índice de compilaciones enumera el 86P y el 120P por separado.
- **Shelly Wall Display:** [cómo elegir e instalar una compilación](/es/hardware/panels/shelly/#firmware-ota-mechanism). El índice de compilaciones indica qué archivos de actualización usa cada modelo documentado.
- **Meta Portal:** [compilaciones para cada modelo](/es/hardware/panels/meta/#firmware), con copias archivadas de las descargas del fabricante.
- **Smatek S9E:** [las dos versiones del fabricante que analizamos](/es/hardware/panels/smatek/s9e/#firmware-versions). Las descargas originales ya no funcionan.

Si tu panel aún no está incluido, [envíanos una copia de su firmware](/es/hardware/firmware/submit/) para ayudarnos a añadir compatibilidad.

El índice solo enumera las compilaciones que se han encontrado, así que una compilación puede existir aunque no aparezca en él. Que una compilación figure en el índice no significa que la hayamos evaluado.

<a id="firmware-updates-and-capabilities"></a>

## Actualizaciones de firmware y funciones

Una actualización puede corregir un fallo de seguridad y también cerrar una vía de acceso que necesitan algunas funciones de Panel Assistant. Antes de actualizar, comprueba tu modelo y tu compilación exactos en [la página de tu panel](/es/hardware/#panels). Si aplazas una actualización, también te quedas sin las correcciones de seguridad que incluye, así que sopesa su importancia frente al acceso que perderías.

Recomendar que aplaces una actualización concreta no significa recomendar que vuelvas a una versión anterior ni que conserves todas las versiones antiguas del firmware.

Si la página del panel no incluye tu compilación, considera que se desconoce tanto si perderías el acceso como si se ha corregido el fallo de seguridad. La [versión del kernel por sí sola](/es/hardware/guides/root-access/#potential-routes-on-other-firmware) no indica si se ha corregido un fallo.
