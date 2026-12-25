---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Cómo probar el perfil de la comunidad para el Lenovo Smart Clock 2 (CD-24502F, Helios) con Android 10 Go de fábrica.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Usa este perfil de la comunidad en un Lenovo Smart Clock 2 (`LenovoCD-24502F`, placa `Helios`) que ya hayas preparado por tu cuenta. Se basa en el firmware de fábrica `1.2.2`. El proyecto no lo ha probado en un reloj real.

Panel Assistant no incluye herramientas para desbloquear ni flashear el reloj. Los datos USB pasan por los contactos de la base magnética. No hay puerto USB. El reloj no tiene acceso root, cámara frontal, relés ni radio Zigbee o Thread.

<a id="first-activation"></a>

## Primera activación

1. Con el reloj al alcance de la mano, sigue el [procedimiento del catálogo de la comunidad](/es/reference/profiles/community/#trying-a-community-profile-safely) para importar, comprobar y activar `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Requiere Panel Assistant 1.1. El [catálogo](/es/reference/profiles/community/#catalogue) incluye un enlace a la carpeta del archivo.
2. Tras el reinicio, comprueba que la página Perfiles muestra `Unofficial Lenovo Smart Clock 2 (CD-24502F)` como perfil activo y no el perfil Genérico.
3. Prueba la atenuación del brillo, el apagado de pantalla y la reactivación desde la interfaz del panel y desde Home Assistant.
4. Comprueba que las lecturas de luz y proximidad cambian y luego prueba las teclas de volumen y el interruptor deslizante trasero para silenciar el micrófono.
5. Antes de dejar el reloj sin supervisión, practica cómo volver atrás. En la página Perfiles, en **Tus paneles**, elige **Automático**, comprueba que el perfil cambia y vuelve a elegir este perfil.

La opción **Volver al último perfil que funcionaba**, en **Recuperación**, no está disponible mientras haya un perfil seleccionado para el reloj. Elige **Automático** en su lugar.

<a id="webview-and-memory"></a>

## WebView y memoria

Actualiza el WebView del sistema, `com.android.webview`, con una versión de 32 bits para `armeabi-v7a`. La versión de fábrica está obsoleta. Evita las versiones antiguas de Bromite porque presentan regresiones al usar proxies inversos.

El motor de renderizado integrado usa este mismo WebView, así que también necesita la actualización. El proyecto no ha confirmado ninguna versión ni método de instalación en este reloj.

Usa paneles de control ligeros, como un reloj de mesilla o tarjetas de mosaico compactas adaptadas a la pantalla de 480×800. Con 1 GB de RAM, un panel de control pesado o el uso simultáneo de un panel de control y la transmisión de vídeo de una cámara pueden hacer que Android cierre aplicaciones.

<a id="vendor-packages"></a>

## Paquetes del fabricante

Si usas Panel Assistant como lanzador, puedes desactivar estos paquetes de fábrica de forma segura:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (receptor Cast)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) y `com.tonly.helios.ota` (`AsseccoryOTA`, actualizaciones OTA de la base)

Mantén activado `com.google.oem` salvo que hayas comprobado que tu reloj no lo usa.

<a id="hardware-and-software"></a>

## Hardware y software

|                            |                                                                                                                                                       |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificación del perfil  | Modelo `lenovocd-24502f`                                                                                                                              |
| SoC                        | MediaTek MT8167S (`mt8167s-som`)                                                                                                                      |
| Android                    | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                              |
| ABI del espacio de usuario | Solo `armeabi-v7a` de 32 bits (`ro.product.cpu.abilist64` está vacío). No se pueden ejecutar aplicaciones `arm64-v8a`                                 |
| Pantalla                   | 480×800 WVGA, 4,0 pulgadas, `ro.sf.lcd_density=240`                                                                                                   |
| RAM                        | 1 GB (`low_ram`)                                                                                                                                      |
| Root                       | Ninguno (`su_form: none`, `app_can_su: false`)                                                                                                        |
| Sensores                   | Luz ambiental y proximidad de Android con dos fuentes (`stk3x1x` / `ltr559`) y acelerómetro para posponer la alarma con un toque (`mc3416` / `da213`) |
| Controles físicos          | Subir y bajar volumen e interruptor deslizante trasero para silenciar el micrófono, activo a nivel bajo (`KEY_MICMUTE`, código de tecla 248)          |
| Cámara, relés y radios     | Sin cámara frontal (`camera: false`), relés integrados ni radio Zigbee o Thread                                                                       |
| Apagado de pantalla        | `brightness-zero` de forma predeterminada (Android 10 Go de fábrica también admite la suspensión estándar)                                            |

El almacén de certificados del sistema incluye `ISRG Root X1` (`6187b673.0`), pero carece de `ISRG Root X2` (`8794b4e3.0`).
