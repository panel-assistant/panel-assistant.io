---
title: Lenovo ThinkSmart View (LineageOS)
description: Notas sobre las evidencias del perfil comunitario para el Lenovo ThinkSmart View de un colaborador, reflasheado con LineageOS 15.1 (Android 8.1).
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
Este es un perfil comunitario disponible solo mediante importación, basado en el informe de diagnóstico de un colaborador y en pruebas presenciales de la pantalla en GitHub [#130](https://github.com/panel-assistant/android/issues/130). Describe un Lenovo ThinkSmart View reflasheado con LineageOS 15.1 (Android 8.1), no el firmware comercial de Lenovo. El proyecto no lo incluye, selecciona automáticamente ni valida.
:::

El panel descrito en el informe es un Lenovo ThinkSmart View con la identidad de Android `lenovo starview` / `starfire`, que ejecuta una imagen comunitaria de LineageOS 15.1 (Android 8.1) con root. El perfil Generic puede atenuarlo una vez concedido el permiso **Modificar la configuración del sistema**, pero con el brillo de Android a cero sigue visiblemente iluminado porque este firmware no expone ningún dispositivo de la clase de retroiluminación de Linux. Una prueba presencial confirmó que `KEYCODE_SLEEP` pone Android en suspensión completa.

|                                 |                                                                                                                                                                                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Huella del perfil               | modelo `lenovo starview` y dispositivo `starfire` en el borrador `0.3.0` enlazado; la revisión de perfil `0.4.0` (para la aplicación del panel 1.1.0+) también requiere `ro.lineage.device=starfire`, por lo que el firmware Lenovo de fábrica nunca coincide |
| SoC                             | Qualcomm Snapdragon 624 / MSM8953, ocho núcleos Cortex-A53 (espacio de usuario exclusivamente de 32 bits `armeabi-v7a`)                                                                                                                                       |
| Android                         | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux en modo permisivo                                                                                                                                                                                    |
| Firmware indicado en el informe | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                                                       |
| Pantalla                        | 1280×800, 8,0 pulgadas (`ro.sf.lcd_density=260`), aproximadamente 189 ppi                                                                                                                                                                                     |
| RAM / almacenamiento            | 1.8 GB / 7.8 GB en el panel descrito en el informe                                                                                                                                                                                                            |
| Root                            | Según el informe, estaban activos `su` al estilo de Android, accesible para las aplicaciones, y el asistente root de ha-paneld                                                                                                                                |
| Sensores                        | Los sensores de luz ambiental y proximidad de Android aparecen en el borrador del perfil exportado; Lenovo incluye ambos en las especificaciones de este producto                                                                                             |
| LED                             | No hay ningún LED RGB del panel compatible. Las entradas LED de Linux del informe de diagnóstico no se declaran como una luz de uso para el usuario                                                                                                           |
| Apagado de pantalla             | `keyevent`; se demostró que `KEYCODE_SLEEP` hace que Android entre realmente en suspensión                                                                                                                                                                    |

## Comportamiento de la pantalla y la reactivación

El perfil [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) cambia el apagado de pantalla de `brightness-zero` a `keyevent`. Esto hace que el control **Pantalla** de Home Assistant solicite la suspensión de Android en lugar de llevar el brillo al mínimo visible del firmware. El borrador `0.3.0` enlazado comprueba `lenovo starview` / `starfire` sin comprobar una propiedad de LineageOS; la revisión de perfil `0.4.0` (para la aplicación del panel 1.1.0+) añade `ro.lineage.device=starfire`, por lo que el firmware Lenovo de fábrica nunca coincide.

La prueba de hardware estableció el comportamiento local: tocar la pantalla no reactiva el panel suspendido, mientras que cualquiera de los botones físicos de volumen sí lo hace. Con el perfil en uso, el colaborador confirmó después que Home Assistant puede atenuar el panel, apagarlo por completo y volver a reactivarlo ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). Un comando directo `KEYCODE_WAKEUP` no reactivó este firmware, pero el mecanismo de reactivación mediante keyevent de ha-paneld no depende solo de ese comando; también utiliza un pulso de wakelock sin privilegios.

No debe configurarse ningún PIN, patrón ni contraseña. El mecanismo keyevent se niega a suspender un panel protegido y, en su lugar, lo atenúa, porque reactivarlo en una pantalla de credenciales puede dejar inaccesible un dispositivo montado en la pared.

## Sensores y otro hardware

El borrador del dispositivo exportado contenía observaciones de luz ambiental y de proximidad de Android, y las especificaciones del producto de Lenovo incluyen los mismos sensores. Por ello, el perfil declara el controlador de sensores habitual de Android, sin umbrales ni calibración específicos del dispositivo. Confirma que ambos valores responden a cambios reales tras la activación.

Lenovo incluye hardware de cámara y micrófono en las especificaciones de las configuraciones de ThinkSmart View, pero no se ha demostrado que funcione ninguno de los dos mecanismos de captura en este firmware comunitario. Ambos siguen deshabilitados en esta revisión. Los nombres de GPIO y LED de Linux del informe de diagnóstico también se dejan sin cambios porque no se ha establecido ningún mecanismo compatible para un LED de uso para el usuario.

## Primera activación

Sigue el [procedimiento del catálogo comunitario](/es/reference/profiles/community/) para importar [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (el borrador `0.3.0` enlazado carece de la comprobación `ro.lineage.device=starfire` añadida en la revisión de perfil `0.4.0` para la aplicación del panel 1.1.0+), validarlo y activarlo mientras haya alguien delante del panel. Tras el reinicio:

1. Confirma que el perfil activo es `Unofficial Lenovo ThinkSmart View (LineageOS)` y que el panel no ha recurrido a Generic.
2. Apaga **Pantalla** desde Home Assistant y confirma que Android entra en suspensión completa.
3. Enciende **Pantalla** desde Home Assistant y confirma que el panel de control vuelve a aparecer sin una pantalla de bloqueo. Si esto falla, usa un botón físico de volumen para recuperar el acceso.
4. Confirma que tocar la pantalla por sí solo no reactiva el panel, en consonancia con la prueba de hardware original.
5. Comprueba que los valores de luz ambiental y proximidad responden a cambios físicos.
6. Con alguien aún junto al panel, prueba la vía de recuperación del procedimiento comunitario antes de confiar en el perfil sin supervisión.

El informe del colaborador abarca los pasos 2 y 3 en el firmware indicado, que es lo que registra `tested_firmware`.
