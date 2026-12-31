---
title: Antes de eliminar ha-paneld
description: Qué ocurre al eliminar ha-paneld de un panel, qué paneles y versiones de firmware pueden quedar sin acceso a los Ajustes de Android y qué comprobar antes.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

¿El panel ha dejado de funcionar? Para eliminar ha-paneld, el panel debe funcionar. Consulta [Sustituir un panel averiado](/es/manage/replace-a-panel/) antes de borrar su entrada.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Tu panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
En algunos paneles, tras la eliminación no es posible volver a los Ajustes de Android ni a la depuración por red desde la pantalla de inicio del panel. Para volver a instalar ha-paneld, puede que necesites una vía de recuperación, como una cuenta del fabricante o un ordenador conectado por USB.
:::

1. Lee la sección de tu panel: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) u [otros paneles](#other-panels).
2. [Descarga una copia de seguridad](/es/manage/install-safety/#backed-up-before-app-updates). La desinstalación borra del panel los ajustes de ha-paneld.
3. En Home Assistant, abre **Configuración → Dispositivos y servicios → Panel Assistant** y selecciona **Configurar** para el panel. Elige **Quitar de este panel** (**Quitar ha-paneld de este panel** en 0.9).
4. Lee la advertencia y envía el formulario.

Si la eliminación se completa correctamente, también se elimina el panel de Home Assistant. Si quieres eliminar también Panel Assistant, consulta [Eliminar la integración](#removing-the-integration).

No reinicies el panel después de la eliminación mientras sigas necesitando la depuración, por ejemplo, para volver a instalar ha-paneld. El firmware del panel podría desactivarla.

La página del dispositivo del panel también tiene un botón **Quitar de este panel**. Nada cambia hasta que [confirmes la reparación](/es/home-assistant/repairs/#quitar-panel-assistant-de-panel) en **Configuración → Sistema → Reparaciones**.

En 1.0.7, la reparación se titula **Quitar Panel Assistant de &lt;panel&gt;**. En la versión preliminar 1.1, se titula **Confirma la eliminación de Panel Assistant de &lt;panel&gt;**.

Al eliminar la entrada del panel en Home Assistant, ha-paneld permanece instalado. Antes de borrar la entrada, desinstala la aplicación con la opción descrita arriba.

Si ya has eliminado la entrada, vuelve a añadir el panel en Home Assistant y, después, usa la opción de eliminación descrita arriba.

<a id="find-your-firmware-version"></a>

## Busca la versión del firmware

Selecciona **Visitar** en la página del dispositivo del panel en Home Assistant, abre **Panel de control** y busca _Firmware_. En un Sonoff, usa ese número, por ejemplo 4.0.12, no el de _Versión del producto_.

En un Shelly Wall Display, _Firmware_ indica el número de versión de Shelly a partir de la versión 1.1.0-rc2 de la aplicación del panel. En versiones anteriores no lo indica. En un X2i, abre **Ajustes → General → Acerca del dispositivo** en la aplicación Ajustes de Shelly y consulta **Versión del firmware**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

La pantalla de inicio de eWeLink no permite acceder a los Ajustes de Android. Los pasos dependen de la [versión del firmware](/es/hardware/panels/sonoff/#firmware-quirks-by-version).

**Firmware 4.0.0 y posterior**

1. Abre F-Droid desde el menú del panel e instala un lanzador de aplicaciones, una aplicación que muestra las demás aplicaciones del panel.
2. Abre el lanzador desde el mismo menú y comprueba que permite abrir los Ajustes de Android. Si no puedes abrirlos, prueba otro lanzador antes de eliminar ha-paneld.

**Firmware anterior a 4.0.0**

No hay tienda de aplicaciones ni acceso a los Ajustes de Android desde el panel.

- **Vinculado a eWeLink:** antes de eliminar ha-paneld, actualiza el panel en eWeLink a la versión 4.0.0 o posterior y sigue los pasos anteriores. Si eliminaste ha-paneld sin actualizar el panel, usa la aplicación móvil eWeLink para volver a activar la depuración. Pulsa _ID del dispositivo_ en los ajustes del dispositivo del panel hasta que aparezca _Modo de desarrollador_ y activa ADB allí.
- **Sin vincular o si nunca aparece _Modo de desarrollador_:** solo queda arrancar en modo de recuperación con un ordenador conectado por USB. **Esto borra las aplicaciones y los ajustes del panel.** También restaura el firmware de la partición de recuperación, que suele ser una versión anterior.

Es posible que no puedas vincular el panel a una cuenta más adelante. Para conocer los pasos de recuperación, consulta [Obtener acceso adb y root](/es/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

La pantalla de inicio de Shelly no permite acceder a los Ajustes de Android.

- **X2i:** en versiones anteriores del firmware, las opciones para desarrolladores se podían desbloquear desde la aplicación Ajustes de Shelly. Según un propietario, esto ya no funciona en 2.8.4. Consulta [Desbloquear el modo de desarrollador](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Otros modelos Wall Display:** no se ha confirmado que sea posible hacerlo de este modo. Considera la eliminación irreversible salvo que sepas cómo volver a activar la depuración.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Para abrir las opciones para desarrolladores, pulsa siete veces el número de versión en la aplicación Ajustes del panel. La depuración por USB funciona mediante la aplicación de diagnóstico. Consulta [Obtener acceso adb y root](/es/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Si se ha desactivado la depuración por red, tendrás que repetir ese paso por USB.

</div>

<a id="other-panels"></a>

## Otros paneles

<div class="removal-make" data-make="other">

Antes de eliminar ha-paneld, comprueba cómo volver a activar la depuración. Si para ello necesitas los Ajustes de Android, asegúrate de que puedes abrirlos desde la pantalla de inicio del propio panel o desde otro lanzador.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Abrir los Ajustes de Android desde ha-paneld

Mientras ha-paneld esté instalado, podrás abrir desde él los Ajustes de Android aunque la pantalla de inicio del fabricante no lo permita. Esta opción deja de estar disponible al eliminar ha-paneld.

1. Si la barra de navegación de ha-paneld está oculta, desliza el dedo hacia arriba desde el borde inferior para mostrarla.
2. Si no aparece la barra o falta el botón **Lanzador**, abre **Configurar** en la propia página de ha-paneld. En **Modo de la barra de navegación**, selecciona **Siempre visible**.
3. Pulsa **Lanzador**, el botón con el robot de Android.
4. Pulsa **Ajustes**. Si se ha abierto otro lanzador, busca Ajustes allí.

Si se abre la pantalla de inicio del fabricante, vuelve a seleccionar la opción automática en **Aplicación de inicio** dentro de **Configurar**.

Si el panel de control vuelve a aparecer solo, abre los ajustes avanzados en **Configurar**. Desactiva **Bloquear Android en el panel de control** (**Bloqueo de quiosco** antes de 0.9.6).

En un Shelly Wall Display se necesita ha-paneld 0.9.9 o posterior. Solo se ha comprobado en un X2i.

Si no puedes acceder así a los Ajustes de Android, no desinstales ha-paneld manualmente.

<a id="what-removal-does"></a>

## Qué ocurre al eliminar ha-paneld

1. Panel Assistant intenta restaurar el lanzador propio del panel y volver a activar las aplicaciones del fabricante que había desactivado.
2. Si la pantalla de inicio no vuelve a usar otro lanzador, Panel Assistant se detiene antes de desinstalar ha-paneld. Es posible que ya hayan cambiado algunas aplicaciones o algunos ajustes del fabricante.
3. Intenta restaurar los ajustes del fabricante y de pantalla que modificó durante la instalación. Si no lo consigue, aún puede desinstalar ha-paneld.
4. Vuelve a comprobar la pantalla de inicio y desinstala ha-paneld.

A partir de 1.1.0-rc2, al quitar la aplicación también se revierte cualquier actualización del motor del navegador instalada con la versión 1.1.0-rc2 o posterior de la aplicación del panel. Las demás permanecen en el panel. El firmware del propio panel puede desactivar la depuración por red más adelante, incluso después de un reinicio.

Si la eliminación se detiene a medias, sigue las indicaciones del mensaje de error antes de volver a intentarlo.

<a id="reinstalling-this-panel"></a>

## Reinstalación de este panel

1. Vuelve a activar la depuración. Consulta la sección de tu panel más arriba y [Preparar un panel](/es/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Sigue los pasos de [Añadir un panel](/es/install/installing-ha-paneld/).
3. [Restaura tus ajustes](/es/manage/install-safety/#backed-up-before-app-updates) desde la copia de seguridad que descargaste.

Panel Assistant 1.0 borra sus copias de seguridad al eliminar el panel. Panel Assistant 1.1 conserva durante 30 días las copias de seguridad del panel eliminado.

En 1.1, un administrador puede restaurar una copia cuando vuelvas a añadir el panel. En la barra lateral de Panel Assistant, abre **Todos los paneles**, **Copias de seguridad**, **Restaurar desde otro panel**.

<a id="removing-the-integration"></a>

## Eliminar la integración

1. Primero elimina ha-paneld de todos los paneles. Desinstalar la integración no elimina la aplicación de los paneles.
2. En Panel Assistant 1.1, abre **Copias de seguridad** en la barra lateral de Panel Assistant y borra las copias que no quieras conservar. Si ya no quedan paneles, esta entrada de la barra lateral desaparece tras un reinicio.
3. En Home Assistant 2026.11 o posterior, abre Panel Assistant en **Configuración**, **Marketplace** y elige **Desinstalar** en el menú de tres puntos. En versiones anteriores, abre Panel Assistant en HACS y elige **Eliminar** en ese menú.
4. Reinicia Home Assistant.

Algunos archivos de configuración y las copias de seguridad que hayas conservado permanecen en la carpeta de configuración de Home Assistant. Puedes eliminar el usuario **Panel Assistant** que quizá haya creado la versión 1.1.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Panel desconocido';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, firmware ${fw}` : name;
    let verdict = 'Consulta más abajo la sección de tu panel.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'El menú de este firmware incluye F-Droid. Antes de eliminar ha-paneld, instala desde allí un lanzador de aplicaciones y comprueba que permite abrir los Ajustes de Android.'
          : 'Este firmware no permite acceder a los Ajustes de Android desde el panel. Para volver a activar la depuración, necesitas la aplicación móvil eWeLink con el panel ya vinculado a una cuenta o arrancar en modo de recuperación con un ordenador, lo que borra todo el contenido del panel. Si el panel está vinculado, actualízalo primero a la versión 4.0.0 o posterior.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
