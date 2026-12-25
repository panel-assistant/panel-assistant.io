---
title: Lenovo ThinkSmart View (LineageOS)
description: Configura el perfil comunitario para un Lenovo ThinkSmart View reflasheado con LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importa este perfil comunitario para que Home Assistant pueda apagar la pantalla por completo y volver a encenderla. Con el brillo a cero, la pantalla sigue visiblemente iluminada. El perfil solo sirve para un ThinkSmart View que ya ejecute LineageOS 15.1 (Android 8.1), no para el firmware de fábrica de Lenovo.

El proyecto no ha validado este perfil y la aplicación del panel nunca lo selecciona automáticamente. Un colaborador [informó sobre el perfil](https://github.com/panel-assistant/android/issues/130) y [confirmó](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) que Home Assistant puede atenuar el panel, apagarlo por completo y reactivarlo. La prueba se hizo con el firmware indicado en [Detalles del hardware](#hardware-details).

<a id="first-activation"></a>

## Primera activación

Permanece delante del panel durante todo el proceso.

1. Elimina cualquier PIN, patrón o contraseña y no configures ninguno más adelante. Si hay alguno configurado, al apagar **Pantalla** solo se atenúa el panel, porque podría quedarse en la pantalla de bloqueo al reactivarse.
2. Descarga [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) para la versión 1.1.0-rc1 o posterior de la aplicación del panel. Si usas la versión 1.0, descarga el [borrador anterior `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), que no comprueba si el panel ejecuta LineageOS.
3. Importa, comprueba y activa el archivo siguiendo los [pasos para perfiles comunitarios](/es/reference/profiles/community/#trying-a-community-profile-safely).
4. Tras el reinicio, confirma que el perfil activo es `Unofficial Lenovo ThinkSmart View (LineageOS)` y no Generic. La atenuación solo funciona si la aplicación del panel tiene el [permiso **Modificar la configuración del sistema**](/es/home-assistant/repairs/#panel-permissions).
5. Apaga **Pantalla** desde Home Assistant y confirma que el panel entra en suspensión completa. Tocar la pantalla no debería reactivarlo.
6. Enciende **Pantalla** y confirma que el panel de control vuelve a aparecer sin pasar por la pantalla de bloqueo. Si la pantalla sigue apagada, pulsa cualquiera de los botones de volumen.
7. Comprueba que los valores de luz ambiental y proximidad responden a cambios reales.
8. Antes de dejar el panel sin supervisión, prueba a volver al perfil anterior. Este es el último de los pasos para perfiles comunitarios.

<a id="which-firmware-matches"></a>

## Firmware compatible

El perfil enlazado es para la versión 1.1 o posterior de la aplicación del panel y solo reconoce `lenovo starview` / `starfire` cuando está configurada la propiedad `ro.lineage.device=starfire`. El firmware de fábrica de Lenovo nunca cumple este requisito. El borrador anterior `0.3.0` para la versión 1.0 de la aplicación del panel no incluye esta comprobación.

Para comprobar tu compilación, ejecuta `adb shell getprop ro.lineage.device`. Debe mostrar `starfire`.

<a id="hardware-details"></a>

## Detalles del hardware

|                                 |                                                                                                                                                                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identidad de Android            | modelo `lenovo starview`, dispositivo `starfire`                                                                                                                                                                                     |
| SoC                             | Qualcomm Snapdragon 624 / MSM8953, ocho núcleos Cortex-A53 (espacio de usuario exclusivamente de 32 bits `armeabi-v7a`)                                                                                                              |
| Android                         | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux en modo permisivo                                                                                                                                                           |
| Firmware indicado en el informe | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                              |
| Pantalla                        | 1280×800, 8,0 pulgadas (`ro.sf.lcd_density=260`), aproximadamente 189 ppi                                                                                                                                                            |
| RAM / almacenamiento            | 1,8 GB / 7,8 GB en el panel descrito en el informe                                                                                                                                                                                   |
| Root                            | Según el informe, estaban activos `su`, accesible para las aplicaciones, y el asistente root de ha-paneld                                                                                                                            |
| Sensores                        | Luz ambiental y proximidad, sin calibración ni umbrales específicos del dispositivo. No se ha confirmado que respondan a cambios reales                                                                                              |
| LED                             | Ninguno compatible                                                                                                                                                                                                                   |
| Apagado de pantalla             | `keyevent`: `KEYCODE_SLEEP` hace que Android entre en suspensión real. `brightness-zero` (brillo a cero) deja la pantalla visiblemente iluminada                                                                                     |
| Reactivación                    | Con Home Assistant o cualquiera de los botones de volumen. No funciona al tocar la pantalla ni con `KEYCODE_WAKEUP` por sí solo                                                                                                      |
| Cámara y micrófono              | Lenovo los incluye en sus especificaciones, pero aquí no se ha probado su funcionamiento y el perfil no los incluye. Los ajustes **Cámara** y **Asistente de voz**, si están disponibles, están desactivados de forma predeterminada |
