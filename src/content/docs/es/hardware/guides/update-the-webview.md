---
title: Actualizar el WebView del sistema
description: Actualiza Android System WebView si está obsoleto para que tu panel de pared pueda mostrar un panel de control de Home Assistant.
sidebar:
  label: Actualizar WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Si el panel de control aparece en blanco, se ve mal, le faltan tarjetas o muestra «navegador no compatible», actualiza **Android System WebView** en el panel de pared. Es el componente que muestra el panel de control.

<a id="update-from-home-assistant"></a>

## Actualizar desde Home Assistant

1. Abre **Ajustes → Sistema → Actualizaciones** y elige la actualización del panel. Si aparece **+ WebView** después del número de versión, solo se actualizará WebView.
2. Instala la actualización. En un NSPanel Pro 86P o 120P, puede incluir WebView. En un TPA10 con `2.6.8-beta.33`, primero debes sustituir WebView con acceso root.
3. Si la actualización no termina, abre **Ajustes → Sistema → Reparaciones**. Elige **Reintentar** en la [reparación](/es/home-assistant/repairs/) de la actualización del panel.

Si tu panel tiene **Google Play**, actualiza _Android System WebView_ desde Play Store.

Para ver qué versión tienes, selecciona **Visitar** en la página del dispositivo del panel en Home Assistant. Abre **Panel de control** y busca _WebView del sistema_.

Procura usar una versión de WebView que supere el [umbral de la interfaz moderna](/es/hardware/guides/home-assistant-frontend-floor/) de Home Assistant. Por debajo de ese umbral, el panel de control es más antiguo y lento o puede que no se muestre.

<a id="if-the-webview-cannot-be-updated"></a>

## Si no se puede actualizar WebView

A partir de 1.1.0-rc2, Panel Assistant puede instalar en algunos paneles una app con su propio motor de navegador, GeckoView. Lo hace automáticamente en un Fire HD 10 o cuando el WebView de un NSPanel Pro o TPA10 es demasiado antiguo y rechaza la actualización. El panel necesita unos 1.5 GB de almacenamiento libre. Para elegir este motor, establece **Motor para la próxima actualización** en **GeckoView** en la tarjeta del panel en **Todos los paneles**, si la opción está disponible.

Con GeckoView, las notificaciones del panel no funcionan, las llamadas desde la tarjeta Anuncio no suenan y las videollamadas solo transmiten audio.

<a id="stock-versions-and-known-working-replacements"></a>

## Versiones de fábrica y alternativas que funcionan

Si Home Assistant no ofrece ninguna actualización de WebView, sigue el método de esta tabla. No hemos comprobado en un panel las opciones marcadas como «sin confirmar».

| Panel                                           | ABI                     | WebView de fábrica                                                                                                                    | Cómo actualizar                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                          | arm64-v8a               | Chromium **107.0.5304.105** en firmware 1.5.0 y 3.5.1, **131.0.6778.200** en 4.0.12                                                   | **Instala manualmente** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), verificado                               |
| NSPanel Pro 120P (RK3326-S)                     | arm64-v8a               | Chromium **129.0.6668.70** en firmware 4.0.12. Se desconoce la versión en otras versiones del firmware                                | **Instala manualmente** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), verificado                                                                                                                                                                                                                          |
| Smatek T6E / S6E y Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` en Android 8.1                                                                                                  | **Instala manualmente** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (sin confirmar)                                                                                                                                                                                                                      |
| Lenovo ThinkSmart View (LineageOS 15.1)         | **solo armeabi-v7a**    | `com.android.webview` en Android 8.1                                                                                                  | **Instala manualmente** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (sin confirmar)                                                                                                                                                                                                                      |
| Aqara Panel Hub S1 Plus (R818)                  | **solo armeabi-v7a**    | Chromium **74.0.3729.186** (demasiado antiguo)                                                                                        | **Instala manualmente** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) solo si ya usas tu propia versión de Android en el panel (sin confirmar)                                                                                                                                                         |
| Amazon Echo Show 5/8 Gen 1 y 2 (LineageOS 18.1) | **solo armeabi-v7a**    | `com.android.webview` en Android 11                                                                                                   | **Instala manualmente** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Ten en cuenta el límite de 1 GB de RAM (sin confirmar)                                                                                                                                                                          |
| Tuya TPA10 (rk3566)                             | armeabi-v7a             | **Chrome 83** (demasiado antiguo) en 2.6.8-beta.33 y **141.0.7390.111** en 3.6.023 (según un propietario)                             | En 2.6.8-beta.33, [sustituye WebView una sola vez con acceso root](/es/hardware/panels/tuya/tpa10/#webview-update-this-first) por [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). El panel rechaza la instalación manual directa del APK. Después se pudo actualizar a 156.0.8078.47 con la misma firma |
| Electron WF1589T (rk3576)                       | arm64-v8a               | WebView de Google Play                                                                                                                | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                         |
| ZHICAI SMT1019 / WF2489T (rk3576)               | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** en Android 14                                                                         | **Google Play**. No instales `com.android.webview` manualmente porque puede que el panel no lo seleccione                                                                                                                                                                                                                                                                                               |
| ZX-SMT156 (RK3566_T)                            | arm64-v8a               | Google WebView **149.0.7827.164** (según un propietario)                                                                              | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                         |
| Sunworld YC-SM55P (P76S01)                      | **solo arm64-v8a**      | `com.google.android.webview` en Android 14                                                                                            | **Google Play**. Nunca instales `com.android.webview` manualmente porque Android lo ignora                                                                                                                                                                                                                                                                                                              |
| Shelly Wall Display, original (MT6580)          | armeabi-v7a             | **Desconocido** (Android 7)                                                                                                           | [ZIP oficial de Shelly](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (sin confirmar). Aplícalo **antes** de `2.8.x` o vuelve a aplicar `2.8.x` después para conservar el certificado `ISRG Root X2`. Consulta [WebView de Shelly](/es/hardware/panels/shelly/#webview)                                 |
| Shelly Wall Display X2 (SC7731E)                | armeabi-v7a             | **Desconocido** (Android 8.1)                                                                                                         | No establecido                                                                                                                                                                                                                                                                                                                                                                                          |
| Shelly Wall Display X2i (RK3326-S)              | arm64-v8a               | Chromium **131.0.6778.200** en firmware de fábrica 2.5.4                                                                              | Antes de 2.8.5, se mantiene en **131** y solo admite el WebView del fabricante. El firmware 2.8.5 permite al propietario elegir el WebView en los ajustes, pero no se han verificado los proveedores que ofrece                                                                                                                                                                                         |
| Shelly Wall Display X1i                         | arm64-v8a               | **Desconocido** (Android 11)                                                                                                          | No establecido                                                                                                                                                                                                                                                                                                                                                                                          |
| Shelly Wall Display XL                          | arm64-v8a               | Google WebView **131.0.6778.105** (según un propietario)                                                                              | No establecido                                                                                                                                                                                                                                                                                                                                                                                          |
| Smatek S9E (rk3566)                             | **arm64-v8a**           | Chromium **83.0.4103.120** en firmware 2024-07, **131.0.6778.200** en firmware 2025-12                                                | No establecido                                                                                                                                                                                                                                                                                                                                                                                          |
| Meta Portal Gen 1, Gen 2, Go y Plus Gen 2       | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** en el firmware 3051355900018050 del modelo de 10 pulgadas de 2.ª generación | **Solo actualizaciones de Meta**. El actualizador de Meta instaló WebView 16.0.1 (Chromium **138.0.7204.180**) en un modelo de 10 pulgadas de 2.ª generación que probamos. No se han verificado los demás modelos                                                                                                                                                                                       |
| Amazon Fire HD 10 (11.ª gen., `KFTRWI`)         | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** en Fire OS 7.3.3.1 (`PS7331.4494N`)                                                   | **Solo OTA de Amazon o Amazon Appstore**. No instales manualmente `com.android.webview` ni `com.google.android.webview`                                                                                                                                                                                                                                                                                 |

Chromium 138 es la última versión principal para Android 8 y 9 y ya no recibe correcciones de seguridad. La versión de Android por sí sola no determina si un panel acepta un WebView más reciente. Si en la fila de tu panel aparece **No establecido**, no conocemos ninguna sustitución que funcione, así que no instales ninguna manualmente.

Si tu panel no aparece en la tabla, no tenemos ninguna sustitución confirmada.

<a id="provider-regimes"></a>

## Reglas de selección del proveedor

Android ignora o rechaza cualquier WebView que el firmware no admita. Instala solo el paquete indicado en la fila de tu panel.

<a id="vendor-locked-panels"></a>

### Paneles bloqueados por el fabricante

Meta Portal y Fire HD 10 solo admiten el WebView de su fabricante. Solo una actualización del fabricante puede sustituirlo.

### Shelly Wall Display V2

En los paneles V2 (X1i, X2i, XL, U1 y D1) con firmware 2.8.5 o posterior, usa los ajustes de WebView del firmware.

<a id="manual-fallback"></a>

## Alternativa manual

Sigue estos pasos solo si la tabla indica **Instala manualmente**. Necesitas un ordenador con la herramienta `adb` de Android. [Activa la depuración](/es/install/prepare-a-panel/) en el panel y luego [instala `adb` y conéctate al panel](/es/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Instalar manualmente y verificar

1. Descarga la compilación enlazada en la fila de tu panel.

   Si eliges otra compilación de **Android System WebView**, el paquete debe llamarse **`com.android.webview`**. Su ABI debe coincidir con la de la tabla y la compilación debe estar firmada con la misma clave que el WebView instalado. Las compilaciones 150 requieren Android 10 o posterior.

   Cromite 147 bloquea la reproducción automática, por lo que las transmisiones de las cámaras de Home Assistant no se inician solas.

2. Instala la compilación con el nombre del archivo que descargaste:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: el panel no admite esta compilación. Detente aquí. La sustitución con root del TPA10 no es un método general para otros paneles.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: la ABI del archivo es incorrecta.

3. Comprueba el WebView activo y su versión en la línea `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Si el WebView antiguo sigue activo, abre **Opciones para desarrolladores → Implementación de WebView**. Si aparece más de uno, selecciona el nuevo ahí o ejecuta:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
