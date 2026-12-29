---
title: Obtener acceso adb y root
description: Cómo acceder a adb y root en cada panel de pared documentado y para qué utiliza root la aplicación del panel.
sidebar:
  label: Acceso adb y root
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

La aplicación del panel se instala y funciona sin root, que da un control total de Android del que carecen las aplicaciones normales. Para usar las [funciones adicionales que necesitan root](#what-root-is-for), lee las siguientes indicaciones y sigue las instrucciones de [la página de tu panel](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Antes de cambiar nada

:::caution
Asegúrate de que adb funcione de forma fiable antes de desactivar la pantalla de inicio (lanzador), los ajustes o cualquier otra aplicación del fabricante. De lo contrario, puedes quedarte sin acceso al panel.
:::

- **Autoriza la clave adb de tu ordenador**, preferiblemente con adb por red.
- **Conserva una forma de navegar.** Si el panel no tiene botones, usa las acciones de navegación Atrás y Recientes de la aplicación del panel.
- **Haz una copia de seguridad antes de modificar el firmware.** Una vez que tengas acceso root en un Tuya TPA10 o Electron WF1589T, [haz una copia de seguridad de su firmware](/es/hardware/guides/firmware-backup-and-restore/). Si tienes un NSPanel Pro, Smatek S9E o Shelly, consulta en su lugar las [notas de cada panel](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Averigua cómo recuperar el acceso.** Si el panel se bloquea, sigue las instrucciones de [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).
- **Si el panel tiene PIN, debes estar delante de él.** Algunas vías necesitan `adb disable-verity`, que reinicia el panel. Las aplicaciones no pueden iniciarse hasta que alguien introduzca el PIN.
- **Revisa las [actualizaciones del fabricante](/es/hardware/firmware/#firmware-updates-and-capabilities) antes de instalarlas o [ponerlas en pausa](/es/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Pueden revertir los cambios de acceso, pero también corregir fallos de seguridad.

<a id="routes-by-panel"></a>

## Vías según el panel

- **[Sonoff NSPanel Pro](/es/hardware/panels/sonoff/#gaining-adb-and-root-access)**: adb no tiene contraseña. La compilación `userdebug` permite usar `adb root`. El acceso al modo de desarrollador varía según el firmware de eWeLink.
- **[Tuya TPA10](/es/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb está protegido con contraseña. En la versión probada `2.6.8-beta.33`, usa la aplicación de diagnóstico del propio panel por USB. El acceso root (`su`) ya está disponible. Los propietarios indican que `2.9.604`, `3.0.605` y `3.6.023` no incluyen `su`.
- **[Electron WF1589T](/es/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: La compilación `userdebug` permite usar `adb root`. La aplicación controla el LED sin root.
- **[Electron WF2489T (ZHICAI SMT1019)](/es/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: La compilación de producción que se vende al público no tiene root. La compilación `userdebug` del proveedor sí lo tiene.
- **[SMT156](/es/hardware/panels/electron/smt156/)**: En la instalación descrita no hay un `su` que puedan usar las aplicaciones. No se han probado `adb root` por USB, el modo de ingeniería del fabricante ni el desbloqueo persistente.
- **[Smatek S9E](/es/hardware/panels/smatek/s9e/)**: Algunas unidades vienen con el modo de desarrollador desbloqueado. Según algunos informes, las aplicaciones pueden usar `su` en el firmware 1.1.0, pero el acceso varía según la unidad y el firmware.
- **[Shelly Wall Display X2i](/es/hardware/panels/shelly/wall-display-x2i/)**: En el firmware de fábrica 2.5.4 probado, la depuración USB se desbloquea desde la aplicación Ajustes. No hay acceso root. No se necesita para apagar del todo la pantalla ni para controlar los relés.
- **[Otros modelos Shelly Wall Display](/es/hardware/panels/shelly/)**: No se han probado. Si consigues conectar adb, `adb root` podría funcionar en el firmware antiguo, diseñado para una compilación base `userdebug`.

<a id="what-root-is-for"></a>

## Para qué sirve root

El panel de control, los sensores estándar, el brillo y la navegación compatible funcionan sin root. Según el panel, root puede permitirte:

- **Usar el LED, la retroiluminación de los botones y los sensores ambientales**, cuando Android impide que las aplicaciones normales accedan a ellos.
- **Apagar del todo la retroiluminación.** Sin root, algunos paneles solo permiten reducir el brillo a cero.
- **Reiniciar el panel desde la aplicación y cambiar el gobernador de la CPU.** Ninguna de las dos funciones está disponible sin root.
- **Restringir Android al panel de control**, una opción de Configurar.
- **Usar los relés y las líneas GPIO**, cuando el panel solo permite acceder a ellos con root.

Sin root, algunos de estos controles pueden seguir visibles pero no funcionar.

<a id="potential-routes-on-other-firmware"></a>

## Posibles vías en otras versiones de firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) es un fallo del núcleo de Linux y solo se considera una posible vía de investigación. Panel Assistant no lo utiliza.

La versión del núcleo por sí sola no demuestra que esta vía funcione en tu firmware. La [investigación sobre Meta Portal](/es/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) recoge las compilaciones y limitaciones comunicadas. No se ha demostrado que el fallo pueda aprovecharse en los paneles Shelly ni en las compilaciones con parches del fabricante.
