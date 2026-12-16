---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Notas de hardware y configuración del perfil de la comunidad, solo importable, para el Lenovo Smart Clock 2 (CD-24502F, Helios) con Android 10 Go de fábrica.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Este perfil de la comunidad, disponible solo por importación, se basa en el análisis estático del firmware de fábrica de Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). El proyecto no lo incluye, selecciona automáticamente ni ha validado en hardware. Panel Assistant no incluye herramientas para desbloquear el gestor de arranque, usar BROM o EDL ni flashear el dispositivo.
:::

El Lenovo Smart Clock 2 (`LenovoCD-24502F`, placa `Helios`) es un reloj inteligente de sobremesa de 4,0 pulgadas con Android 10 Go de fábrica (`QP1A.190711.020`, `ro.config.low_ram=true`), 1 GB de RAM y espacio de usuario exclusivamente de 32 bits `armeabi-v7a`. La carcasa comercial carece de puerto USB accesible y los datos USB pasan por los contactos de resorte de la base magnética trasera. El firmware de fábrica `user/release-keys` no ofrece `su`. El perfil se destina a un lanzador y un modo quiosco configurados por el propietario sin root.

|                            |                                                                                                                                                       |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificación del perfil  | Modelo `lenovocd-24502f`                                                                                                                              |
| SoC                        | MediaTek MT8167S (`mt8167s-som`)                                                                                                                      |
| Android                    | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                              |
| ABI del espacio de usuario | Solo `armeabi-v7a` de 32 bits (`ro.product.cpu.abilist64` está vacío)                                                                                 |
| Pantalla                   | 480×800 WVGA, 4,0 pulgadas, `ro.sf.lcd_density=240`                                                                                                   |
| RAM                        | 1 GB (`low_ram`)                                                                                                                                      |
| Root                       | Ninguno (`su_form: none`, `app_can_su: false`)                                                                                                        |
| Sensores                   | Luz ambiental y proximidad de Android con dos fuentes (`stk3x1x` / `ltr559`) y acelerómetro para posponer la alarma con un toque (`mc3416` / `da213`) |
| Controles físicos          | Subir y bajar volumen, e interruptor deslizante trasero para silenciar el micrófono, activo a nivel bajo (`KEY_MICMUTE`, código de tecla 248)         |
| Cámara, relés y radios     | Sin cámara frontal (`camera: false`), relés integrados ni radio Zigbee o Thread                                                                       |
| Apagado de pantalla        | `brightness-zero` como valor predeterminado conservador. Android 10 Go de fábrica también admite la suspensión estándar de Android                    |

<a id="memory-webview-and-tls-trust"></a>

## Memoria, WebView y confianza TLS

Con 1 GB de RAM y las restricciones de memoria de Android 10 Go, los paneles de control pesados de Home Assistant o el uso simultáneo de WebView y vídeo de una cámara pueden provocar el cierre de procesos por falta de memoria. Usa paneles de control ligeros, como un reloj de mesilla o tarjetas de mosaico compactas adaptadas a la pantalla de 480×800.

Los APK, paquetes del motor de renderizado integrado y auxiliares nativos deben incluir binarios `armeabi-v7a`, ya que el dispositivo no puede ejecutar binarios `arm64-v8a` de 64 bits. El `com.android.webview` original de AOSP para API 29 está obsoleto y el almacén de CA del sistema incluye `ISRG Root X1` (`6187b673.0`), pero carece de `ISRG Root X2` (`8794b4e3.0`). Actualiza `com.android.webview` para `armeabi-v7a`, evitando las versiones antiguas de Bromite con regresiones en el uso de proxies inversos, o usa el motor de renderizado integrado para `armeabi-v7a`.

<a id="vendor-packages"></a>

## Paquetes del fabricante

Si el propietario elige Panel Assistant como lanzador, puede deshabilitar o limitar estos paquetes de fábrica:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (receptor Cast)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` y `AsseccoryOTA` (actualizaciones OTA de la base)

Mantén activado `com.google.oem` salvo que hayas comprobado que la unidad no lo usa.

<a id="first-activation"></a>

## Primera activación

Sigue el [procedimiento del catálogo de la comunidad](/es/reference/profiles/community/) para importar `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (en Panel Assistant 1.1), validarlo y activarlo con alguien presente que pueda ver y tocar el reloj. Tras reiniciar:

1. Comprueba que la página Perfiles muestra `Unofficial Lenovo Smart Clock 2 (CD-24502F)` como perfil activo y que no vuelve al perfil Genérico.
2. Prueba la atenuación del brillo, el apagado de pantalla y la reactivación desde la interfaz del panel y desde Home Assistant.
3. Comprueba que las lecturas de luz ambiental y proximidad responden a cambios reales y prueba las teclas de volumen y el interruptor deslizante trasero del micrófono.
4. Prueba **Revertir** antes de usar el perfil sin supervisión.
