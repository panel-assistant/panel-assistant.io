---
title: Antes de eliminar ha-paneld
description: Qué hace eliminar ha-paneld de un panel, qué paneles y firmwares pueden quedar sin acceso a los ajustes de Android y qué comprobar antes.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Tu panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Para eliminar ha-paneld, abre el menú **Configurar** del panel en Home Assistant, selecciona **Quitar de este panel** y lee la advertencia antes de enviar el formulario. En Panel Assistant 0.9 esta opción se llama **Quitar ha-paneld de este panel**. En algunos paneles, tras la eliminación no es posible volver a los Ajustes de Android ni a la depuración por red desde la pantalla de inicio del panel. Puede que tengas que usar la vía de recuperación del fabricante antes de volver a instalar Panel Assistant, por ejemplo, iniciar sesión en una cuenta del fabricante o conectar un ordenador por USB.

Si la eliminación se completa correctamente, también se elimina el panel de Home Assistant. La página del dispositivo del panel también tiene un botón **Quitar de este panel**. Al pulsarlo se crea una solicitud de eliminación pendiente en **Configuración → Sistema → Reparaciones** y el panel queda tal como está. En Panel Assistant 1.0.7, la reparación se titula **Quitar Panel Assistant de &lt;panel&gt;**. En la versión preliminar 1.1, se titula **Confirma la eliminación de Panel Assistant de &lt;panel&gt;**. Para retirar la solicitud, selecciona **Conservar Panel Assistant** en el menú de la reparación. Para continuar, selecciona **Eliminar Panel Assistant**, lee la advertencia y pulsa **Enviar**. Si la reparación te pide que autorices a Home Assistant en el panel, sigue las indicaciones y vuelve a confirmar la eliminación cuando reaparezca el formulario de confirmación.

Al eliminar la entrada del panel en Home Assistant, ha-paneld permanece instalado. Antes de eliminar la entrada, usa la opción de eliminación descrita arriba para eliminar la aplicación.

Si ya has eliminado la entrada, vuelve a añadir el panel en Home Assistant y, después, usa la opción de eliminación descrita arriba.

Lee la sección de tu panel antes de confirmar.

## Qué hace la eliminación

1. Panel Assistant intenta devolver la pantalla de inicio al lanzador propio del panel y volver a activar las aplicaciones del fabricante que había desactivado.
2. Antes de desinstalar ha-paneld, Panel Assistant comprueba que otro lanzador controle la pantalla de inicio. Si no logra devolver el control, se detiene antes de desinstalarlo. Es posible que ya hayan cambiado algunas aplicaciones o algunos ajustes del fabricante.
3. Panel Assistant intenta restaurar los ajustes del fabricante y de pantalla que aplicó durante la instalación. Si no puede restaurarlos, registra una advertencia y aún puede desinstalar ha-paneld. Justo antes de desinstalarlo, vuelve a comprobar que otro lanzador controle la pantalla de inicio. La desinstalación borra del panel los ajustes de ha-paneld.
4. Si la eliminación se completa correctamente, también elimina la entrada del panel de Home Assistant.

Panel Assistant deja intactas la depuración por red y las actualizaciones del motor del navegador, pero el firmware del panel puede desactivar la depuración más adelante. Si también quieres eliminar Panel Assistant de Home Assistant, consulta [Eliminar la integración](#eliminar-la-integración).

Si la eliminación se detiene a medias, sigue las indicaciones del mensaje de error antes de volver a intentarlo. En el siguiente intento, Panel Assistant comprueba el estado actual del panel.

## Reinstalación de este panel

Primero vuelve a habilitar la depuración siguiendo la sección correspondiente a tu panel más abajo y [Preparar un panel](/es/install/prepare-a-panel/#1-las-opciones-para-desarrolladores-y-la-depuración-están-activadas). Después sigue [Añadir un panel](/es/install/installing-ha-paneld/) para instalar Panel Assistant de nuevo. Al eliminar la aplicación se borra su configuración. Al reinstalarla, la configuración no se recupera automáticamente. [Descarga una copia de seguridad por tu cuenta](/es/manage/install-safety/#backed-up-before-app-updates) antes de eliminar la aplicación.

Panel Assistant 1.1 también conserva durante 30 días las copias de seguridad que tenga del panel tras eliminarlo. Cuando vuelvas a añadir el panel, un administrador podrá abrir **Todos los paneles** → **Copias de seguridad** en la barra lateral de Panel Assistant y elegir una copia en **Restaurar desde otro panel**. Panel Assistant 1.0 borra sus copias de seguridad al eliminar el panel.

## Por qué puede quedar bloqueado un panel

Si la persistencia de ADB por red está activada y es compatible, ha-paneld puede restablecerla tras un reinicio. Tras la eliminación, ese soporte desaparece y el firmware del fabricante puede desactivar la depuración, también después de un reinicio.

Si se desactiva la depuración por red, la forma de restaurarla depende del panel y del firmware. Puede que tengas que abrir los Ajustes de Android. Algunos paneles requieren una aplicación del fabricante o una conexión USB.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

La pantalla de inicio de eWeLink no permite acceder a los Ajustes de Android, así que la versión del firmware determina la dificultad de recuperar la depuración.

- **Firmware 4.0.0 y posterior:** Sonoff añadió una entrada F-Droid al menú del panel y las aplicaciones instaladas desde allí se abren desde ese menú. Antes de eliminar ha-paneld, instala un lanzador de aplicaciones desde F-Droid. Es una aplicación que muestra las demás aplicaciones del panel. Ábrelo y comprueba que puedes acceder desde él a los Ajustes de Android para poder volver a activar la depuración más adelante. Si no puedes, prueba otro lanzador antes de eliminar ha-paneld.
- **Firmware anterior a 4.0.0:** no hay tienda de aplicaciones ni acceso a los Ajustes de Android desde el panel. Si ya está vinculado a una cuenta eWeLink, la depuración se reactiva desde la aplicación móvil eWeLink: pulsa _Device ID_ en los ajustes del dispositivo del panel hasta que aparezca _Developer mode_ y activa ADB allí. Vincular el panel a una cuenta más adelante puede fallar: en un panel, el código de emparejamiento permaneció atenuado, en espera. Si no hay una cuenta vinculada o si nunca aparece _Developer mode_, solo queda arrancar en modo de recuperación con un ordenador conectado por USB. **Esto borra las aplicaciones y los ajustes del panel** y vuelve a instalar el firmware de la partición de recuperación del panel, que suele ser la versión anterior con la que se entregó. Consulta [Obtener acceso adb y root](/es/hardware/panels/sonoff/#gaining-adb-and-root-access). Si el panel está vinculado a eWeLink, actualízalo allí a 4.0.0 o posterior antes de eliminar ha-paneld.

El número de firmware que debes comparar es el que muestran la aplicación eWeLink y Panel Assistant, como 4.0.12, no el `ro.product.version` interno. Consulta [Particularidades del firmware por versión](/es/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

La pantalla de inicio de Shelly no permite acceder a los Ajustes de Android. En el X2i, las opciones para desarrolladores se desbloquean desde la aplicación Ajustes de Shelly: consulta [Desbloquear el modo de desarrollador](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). En los demás modelos Wall Display no se ha confirmado una vía así, por lo que debes considerar la eliminación irreversible salvo que sepas cómo volver a activar la depuración.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Las opciones para desarrolladores se abren desde la aplicación Ajustes del panel (pulsa el número de versión siete veces), y la depuración USB funciona mediante la aplicación de diagnóstico: consulta [Obtener acceso adb y root](/es/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Si la depuración por red se ha desactivado, requiere repetir ese paso USB.

</div>

## Otros paneles

<div class="removal-make" data-make="other">

Antes de eliminar ha-paneld, comprueba cómo volver a activar la depuración en tu panel y versión de firmware. Si para ello necesitas los Ajustes de Android, asegúrate de que podrás seguir abriéndolos desde la pantalla de inicio del propio panel o desde otro lanzador.

</div>

## Comprobar antes de eliminar

- **Busca la versión del firmware.** Panel Assistant la muestra en la parte superior de esta página cuando enlaza a ella. Utiliza **Visitar** en la página del dispositivo del panel en Home Assistant para abrir la página del propio ha-paneld (por ejemplo, `http://<panel>:8888` con el puerto predeterminado), donde aparece como _Firmware_.
- **Conoce la vía para recuperar la depuración** en tu panel y firmware, según la sección anterior.
- **Conserva un lanzador que abra los Ajustes de Android** si la pantalla de inicio del fabricante no lo permite.
- **No reinicies el panel** entre la eliminación de ha-paneld y cualquier tarea pendiente que necesite depuración.

## Eliminar la integración

1. Primero elimina ha-paneld de todos los paneles como se explica al principio de esta página. Desinstalar la integración no elimina la aplicación de los paneles.
2. En Panel Assistant 1.1, abre **Copias de seguridad** en la barra lateral de Panel Assistant y borra las copias que no quieras conservar. Hazlo antes de reiniciar Home Assistant. Si ya no quedan paneles, la entrada de la barra lateral no vuelve a aparecer tras el reinicio. Una vez desinstalada, la integración ya no podrá borrar las copias antiguas por ti.
3. En Home Assistant 2026.11 o posterior, abre Panel Assistant en **Configuración** → **Marketplace** y elige **Desinstalar** en el menú de tres puntos. En versiones anteriores, abre HACS y elige **Eliminar** en el menú de tres puntos de Panel Assistant.
4. Reinicia Home Assistant.

Algunos archivos de configuración de Panel Assistant permanecen en la carpeta de configuración de Home Assistant junto con las copias de seguridad que hayas conservado. Es posible que Panel Assistant 1.1 también haya creado un usuario de Home Assistant llamado **Panel Assistant**. Ese usuario se conserva y puedes eliminarlo.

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
          : 'Este firmware no permite acceder a los Ajustes de Android desde el panel. Recuperar la depuración requiere la aplicación móvil eWeLink con el panel ya vinculado a una cuenta, o un arranque de recuperación con un ordenador. El arranque de recuperación borra las aplicaciones y los ajustes del panel. Si está vinculado, actualízalo primero a 4.0.0 o posterior.';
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
