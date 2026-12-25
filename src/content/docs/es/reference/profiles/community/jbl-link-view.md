---
title: JBL Link View (opal)
description: Importa y comprueba el perfil de la comunidad para unidades JBL Link View (opal) con Android Things 8.1 preparadas por el propietario.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Usa este perfil de la comunidad en un JBL Link View (`opal`) que ya hayas preparado por tu cuenta. Que figure en el catálogo no significa que la aplicación del panel funcione en la pantalla tal como se vende. Panel Assistant no incluye herramientas para desbloquear ni flashear el dispositivo.

El perfil se basa en el análisis estático del firmware `OIMK.211005.001` y el proyecto no lo ha probado en hardware.

<a id="try-the-profile"></a>

## Prueba el perfil

Sigue estos pasos mientras haya alguien que pueda ver y tocar la pantalla.

1. Sigue el [procedimiento del catálogo de la comunidad](/es/reference/profiles/community/#trying-a-community-profile-safely) para importar, validar y activar `community-jbl-link-view.yaml`. Descárgalo de [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Requiere Panel Assistant 1.1.
2. La aplicación del panel se reinicia. Comprueba que la página Perfiles muestra `Unofficial JBL Link View (opal)` como perfil activo y que no ha vuelto al perfil Genérico.
3. Prueba la atenuación del brillo, el apagado de la pantalla y la reactivación por toque tanto desde la interfaz del panel como desde Home Assistant.
4. Comprueba que las lecturas de luz varían con la iluminación. Nunca desactives `com.google.android.things.sparrow.oem`: controla el sensor de luz y los botones físicos.
5. Antes de dejar el panel sin supervisión, prueba a deshacer el cambio. En la página Perfiles, en **Tus paneles**, elige **Automático**, comprueba que el perfil cambia y vuelve a elegir este perfil.

<a id="update-webview"></a>

## Actualiza WebView

Actualiza el WebView de fábrica, que está obsoleto y que también utiliza el motor de renderizado integrado. Usa una compilación `armeabi-v7a` de `com.android.webview` para API 27. Este firmware no acepta ningún otro paquete. Chromium 138 es la versión más reciente que admite este perfil.

Los certificados del sistema incluyen `ISRG Root X1` (`6187b673.0`), pero no `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Problemas conocidos

- **Volumen bajo de los micrófonos:** con la configuración de fábrica, el volumen es demasiado bajo para detectar la palabra de activación o usar el control por voz de Assist. En una instalación `userdebug`, añade `DEC1 Volume=108` y `DEC2 Volume=108` a `speaker-dmic-endfire-TERT_MI2S_TX` en `/system/etc/mixer_paths.xml`.
- **Hora incorrecta:** `/system/usr/share/zoneinfo/tzdata` es de 2021. Actualízalo si las reglas del horario de verano de tu zona han cambiado desde entonces o el reloj podría desviarse una hora.

<a id="hardware-and-profile-facts"></a>

## Datos del hardware y del perfil

|                            |                                                                                                                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificación del perfil  | Modelo `iot_msm8x53_som`, dispositivo `msm8x53_som` y `ro.oem.product.brand` `jbl`                                                                                                                 |
| No coincide con            | Los Lenovo Smart Display 8 y 10 (`amber` / `blueberry`) ni con una placa `iot_msm8x53_som` sin marca                                                                                               |
| SoC                        | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), ocho núcleos Cortex-A53                                                                                                                           |
| Android                    | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                   |
| ABI del espacio de usuario | Solo `armeabi-v7a` de 32 bits (`ro.product.cpu.abilist64` está vacío)                                                                                                                              |
| Pantalla                   | MIPI-DSI horizontal de 800×1280 y 8,0 pulgadas, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                         |
| Root                       | No es necesario (`su_form: none`, `app_can_su: false`)                                                                                                                                             |
| Sensores                   | Luz ambiental de Android (`TYPE_LIGHT`) mediante `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                               |
| Cámara y audio             | Cámara frontal de 5 MP con obturador de privacidad, dos micrófonos y dos altavoces estéreo de 10 W (la captura con la cámara y los micrófonos queda sin declarar hasta probarla en el dispositivo) |
| Relés y radios             | Sin relés, Zigbee ni Thread                                                                                                                                                                        |
| Apagado de pantalla        | `brightness-zero`: brillo de la retroiluminación en `0` y una capa que permite reactivar la pantalla con un toque, ya que el firmware rechaza la suspensión de Android                             |
