---
title: 'Amazon Fire HD 10 (11.ª generación)'
description: 'Datos de hardware y guía de configuración como panel de pared para el Amazon Fire HD 10 (11.ª generación, 2021, KFTRWI / trona) en Fire OS 7.3.3.1, que cubre Smart Suspend, Doze, restricciones de pantalla de bloqueo, Modo Show, ubicación del sensor Hall, cuidado de la batería y control seguro de paquetes del fabricante.'
vendor: Amazon
model: 'Fire HD 10 (11.ª gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 pulgadas, 1200 × 1920'
support: Sin probar
root: 'Ninguno en Fire OS de fábrica (gestor de arranque bloqueado, SELinux en modo enforcing); ADB por USB es suficiente para la configuración'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 en Fire OS 7.3.3.1'
webview_can_reach: 'Bloqueado en com.amazon.webview.chromium; las actualizaciones solo llegan por Amazon OTA o Amazon Appstore (por debajo del mínimo moderno de Home Assistant 2026.12 de Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11.ª gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Sin probar.** Todo lo que aparece en esta página proviene del análisis estático de Fire OS 7.3.3.1 de fábrica (`PS7331.4494N`, Android 9 / API 28) y de especificaciones de hardware publicadas; todavía no hemos ejecutado ninguna unidad física en nuestro banco de pruebas. En Panel Assistant 1.1, el perfil incluido `amazon-fire-hd-10-trona` coincide automáticamente con el modelo `KFTRWI` en la placa `trona`. No coincide con el Fire HD 10 Plus de 11.ª generación (`KFTRPWI`) ni con otras generaciones de Fire.
:::

El Amazon Fire HD 10 (11.ª generación, 2021, modelo `KFTRWI`, nombre en clave `trona`) es una tableta de consumo de 10,1 pulgadas y 1200×1920 con un MediaTek MT8183, 3 GB de RAM, 32 GB de almacenamiento interno eMMC, sensor de luz ambiental, acelerómetro, batería de 6300 mAh, micrófonos dobles y cámaras frontal y trasera. A diferencia de los dispositivos Echo Show con Fire OS, el Fire OS de fábrica del Fire HD 10 ofrece Opciones para desarrolladores y depuración USB, por lo que Panel Assistant puede instalarse directamente por USB sin desbloquear ni reflashear la tableta.

Usar una tableta Fire como panel de pared 24/7 para Home Assistant requiere sortear varios ajustes predeterminados de energía, pantalla de bloqueo y lanzador de Fire OS. Repasa la lista de comprobación de [configuración como panel de pared](#wall-panel-setup-on-fire-os-7331) a continuación antes de montar la tableta en la pared.

## Resumen de hardware

|                |                                                                                                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Modelo         | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, paquete `com.amazon.trona.android.os`)                                                                                                  |
| SoC            | MediaTek **MT8183**, 8 núcleos (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                                 |
| RAM            | **3 GB** (aprox. 2,86 GB utilizables, sin swap)                                                                                                                                                        |
| Almacenamiento | **32 GB** eMMC (`24 GiB` `/data`, ext4 con `noatime`, sin `dirsync`, sin `discard`); SELinux en modo enforcing deniega los nodos sysfs de desgaste de eMMC, por lo que la telemetría usa `StatFs`      |
| Pantalla       | **1200×1920** IPS LCD vertical nativa, 10,1 pulgadas, densidad base de 240 dpi, 60 Hz, rotación automática compatible; brillo mediante `Settings.System` (`3`–`255`, predeterminado `77`)              |
| Android        | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), compilación `user` de producción, SELinux en modo enforcing, `arm64-v8a` + `armeabi-v7a`                                                        |
| WebView        | **Solo `com.amazon.webview.chromium`** (Chromium **120** en `PS7331.4494N`); no se pueden seleccionar Google Play ni AOSP `com.android.webview`                                                        |
| Raíces TLS     | 134 CA del sistema, incluida **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) está ausente                                                                                             |
| Sensores       | **Luz ambiental** (`TYPE_LIGHT`, MTK), **acelerómetro** (`TYPE_ACCELEROMETER`, MTK), **interruptor magnético Hall de funda**. **Sin sensor de proximidad, giroscopio ni brújula**                      |
| Cámaras        | **Frontal de 2 MP** (`Camera2 FULL`, 1600×1200, transmisión de cámara opcional o entrada de activación por movimiento) y **trasera de 5 MP** (`Camera2 FULL`, 2592×1944, obstruida al montarse al ras) |
| Audio          | Micrófonos integrados dobles, altavoces, conector de 3,5 mm, audio por USB-C y Bluetooth; **25 pasos de volumen multimedia** (`ro.config.media_vol_steps=25`) con volumen seguro activo                |
| Batería        | **6300 mAh** Li-ion expuesta mediante `BatteryManager` (entidades de nivel, estado, temperatura, salud y alimentación externa en Home Assistant)                                                       |
| Radios         | Wi-Fi de doble banda (`wlan0`), Bluetooth / BLE; Ethernet cableado posible mediante un divisor USB-C OTG Ethernet/PD                                                                                   |
| Conectores     | **USB-C** (ADB, carga, OTG, detección de líquidos), ranura microSD, conector de audio de 3,5 mm                                                                                                        |
| Botones        | Encendido, Subir volumen, Bajar volumen; sin vibrador háptico                                                                                                                                          |
| Root           | Ninguno en Fire OS de fábrica (gestor de arranque bloqueado, `ro.adb.secure=1`, SELinux en modo enforcing)                                                                                             |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Configuración como panel de pared en Fire OS 7.3.3.1

### 1. Habilita la depuración USB e instala Panel Assistant

1. Abre **Settings › Device Options › About Fire Tablet** y pulsa siete veces en **Serial Number** para desbloquear las Opciones para desarrolladores.
2. Abre **Settings › Device Options › Developer Options** y activa **Enable ADB** (depuración USB).
3. Conecta la tableta al ordenador con un cable de datos USB-C, acepta el aviso de depuración en pantalla e instala Panel Assistant con el [instalador USB](/es/install/install-over-usb/).

Como Fire OS de fábrica no tiene root y borra el ADB de red tras cada reinicio, prepárate para volver a conectar la tableta por USB si un reinicio desactiva la depuración de red antes de una actualización de la app (consulta [un panel que no se puede actualizar](/es/manage/updates-and-recovery/#un-panel-que-no-se-puede-actualizar)).

### 2. Desactiva Smart Suspend de Fire OS (evita el apagado nocturno del Wi-Fi)

Fire OS activa **Smart Suspend** de forma predeterminada (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, programación nocturna predefinida). Si se deja activado, la tableta desconecta el Wi-Fi durante periodos de inactividad y por la noche, dejando el panel sin conexión en Home Assistant.

Desactiva Smart Suspend en **Settings › Battery › Smart Suspend**. Cuando se permita por ADB, también puedes confirmar `smartsuspend_enabled=0` y `smartsuspend_auto_wifi_enabled=0`, o mantener la tableta activa con alimentación de pared.

### 3. Exime a Panel Assistant de Doze (Fire OS Smart Idle)

Fire OS establece `config_AmazonSmartIdle_bypass_motion=true`, lo que permite que una tableta fija en la pared entre rápidamente en Deep Doze aunque los sensores de movimiento estén en reposo. Exime a Panel Assistant de la optimización de batería en los ajustes de Fire OS o añádela a la lista blanca de Doze por ADB USB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Restricción de superposición en pantalla de bloqueo y anuncios de Special Offers

Fire OS establece `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, lo que impide que las apps de terceros se muestren sobre la pantalla de bloqueo (`FLAG_SHOW_WHEN_LOCKED`). Las tabletas Fire con publicidad también ejecutan Special Offers (`com.amazon.kindle.kso`), que inyecta anuncios en la pantalla de bloqueo y no puede desactivarse con `pm disable-user` en Fire OS 7.3.2.2+.

Para un comportamiento fiable al despertar directamente en el panel, utiliza una pantalla de bloqueo sin anuncios (elimina Special Offers desde tu cuenta de Amazon o los ajustes del dispositivo) y establece **Screen Lock** en **None**. Si no puedes eliminar los anuncios de la pantalla de bloqueo, mantén la pantalla encendida con alimentación de pared y atenúala al brillo mínimo de Panel Assistant (`3` en la escala `3`–`255` de `Settings.System`) en lugar de dejar que Android entre en suspensión hacia el bloqueo.

### 5. Desactiva Modo Show, Alexa Hands-Free y Salvapantallas (Dreams)

Fire OS activa el Salvapantallas / Dreams de forma predeterminada al acoplar o cambiar la alimentación (`config_dreamsActivatedOnDockByDefault=true`), y el Modo Show (`com.amazon.alexa.multimodal.gemini`) puede robar el foco en primer plano a Home Assistant en ciclos de energía. Desactiva **Alexa Hands-Free**, **Show Mode** y **Screen Saver / Dreams** en los ajustes de Fire OS y, opcionalmente, desactiva `com.amazon.alexa.multimodal.gemini` usando la lista de [control seguro de apps del fabricante](#safe-rootless-vendor-app-taming-fire-os-7322) a continuación.

### 6. Evita soportes magnéticos cerca del sensor Hall y puertos USB-C en estancias húmedas

El Fire HD 10 incluye un **sensor Hall** magnético para fundas con `config_lidControlsSleep=true`. Un soporte de pared magnético colocado cerca del sensor Hall activa la suspensión inmediata de la pantalla y entra en conflicto con los ajustes para mantenerla encendida. Prueba la posición de los imanes con la pantalla encendida antes del montaje definitivo o utiliza un marco de pared no magnético.

Fire OS también activa la **detección de líquidos en USB-C** (`com.amazon.feature.liquiddetection`), que puede suspender la carga por USB-C si detecta humedad en el puerto. Ten precaución al montarlo en baños o cocinas húmedas y mantén el conector USB-C seco y bien ventilado.

### 7. Protege la batería de 6300 mAh con un enchufe inteligente (20–80 %)

Fire OS de fábrica no ofrece control sysfs con root para limitar la carga, por lo que dejar una tableta con batería Li-ion de 6300 mAh enchufada al 100 % de forma continua acelera el hinchamiento de la batería. En Panel Assistant 1.1, el perfil `amazon-fire-hd-10-trona` declara la batería real y expone en Home Assistant las entidades **Nivel de batería**, **Estado de batería**, **Temperatura de batería**, **Salud de batería** y **Alimentación externa**.

Alimenta el cargador de la tableta a través de un enchufe inteligente de Home Assistant y automatízalo para apagar la carga al **80 %** y volver a encenderla al **20 %**. Vigila la entidad de temperatura de la batería dentro de marcos de pared cerrados.

## Pantalla, audio, sensores, WebView y HTTPS

- **Brillo (`3`–`255`, `Settings.System`):** La tableta no expone ningún nodo `/sys/class/backlight`. El brillo funciona mediante `Settings.System.SCREEN_BRIGHTNESS` de Android con un mínimo de hardware de `3` (predeterminado `77`), por lo que el perfil establece `min_brightness: 3` y `backlight.route: setting`.
- **Volumen multimedia (25 pasos):** Fire OS configura `ro.config.media_vol_steps=25` en lugar de los 15 de AOSP, con el volumen multimedia seguro activo. Panel Assistant consulta dinámicamente `AudioManager.getStreamMaxVolume()` para que los porcentajes de volumen de Home Assistant se asignen con precisión a los 25 pasos.
- **Sensores y cámara frontal opcional:** El sensor de luz ambiental (`TYPE_LIGHT`) admite brillo adaptativo e informes de lux en Home Assistant, y el acelerómetro permite montaje vertical u horizontal. **No dispone de sensor de proximidad por hardware**, giroscopio, magnetómetro ni vibrador; utiliza el tacto, disparadores de presencia externos de Home Assistant o la cámara frontal opcional de 2 MP (`Camera2 FULL`, desactivada de forma predeterminada en Configurar) si necesitas visualización basada en cámara o disparadores de movimiento.
- **Telemetría de almacenamiento:** `/data` (`24 GiB`, ext4 sin `dirsync` ni `discard`) conlleva menor riesgo de desgaste de memoria flash que los paneles de pared de 8 GB con `dirsync`. Como SELinux en modo enforcing impide que las apps ordinarias lean `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, Panel Assistant recurre limpiamente a `StatFs("/data")` para el espacio libre y total sin generar registros de error repetidos. Ten en cuenta que `/cache` (`519 MiB`) puede permanecer cerca del 98 % de ocupación por imágenes OTA de Fire OS preparadas; esto es normal en el firmware de fábrica.
- **WebView (solo `com.amazon.webview.chromium`) y TLS de Let's Encrypt:** `config_webview_packages.xml` permite **únicamente `com.amazon.webview.chromium`**. Nunca intentes instalar manualmente `com.android.webview` ni `com.google.android.webview`: Android los ignora y Panel Assistant los rechaza bajo este perfil. Fire OS `7.3.3.1` incluye Chromium **120**, que hoy renderiza paneles de Home Assistant, pero queda por debajo del [mínimo moderno del frontend](/es/hardware/guides/home-assistant-frontend-floor/) de Home Assistant (Chromium 132 en 2026.12), por lo que Home Assistant sirve la compilación heredada salvo que Amazon distribuya una WebView más reciente vía OTA o Amazon Appstore. Para proxies inversos HTTPS, sirve un certificado estándar encadenado a **ISRG Root X1** (`6187b673.0` está presente); **ISRG Root X2** (`8794b4e3.0`) está ausente del almacén de CA de Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Control seguro de apps del fabricante sin root (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 y versiones posteriores (incluida 7.3.3.1) aplican `LauncherHijackPreventer` y `ControlProtectedPackagesCallback` en `system_server`. Intentar ejecutar `pm disable-user --user 0` sobre los paquetes protegidos de Amazon falla por diseño. El perfil de Fire HD 10 de Panel Assistant excluye todos los paquetes protegidos de sus ajustes predefinidos de control para que la configuración inicial nunca sufra fallos innecesarios.

- **Protegidos en Fire OS 7.3.2.2+ (no intentes desactivarlos):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Utiliza el modo quiosco con pantalla activa, fijación de pantalla (Screen Pinning), restauración en primer plano por accesibilidad o aprovisionamiento como Device Owner (tras un restablecimiento de fábrica limpio antes de iniciar sesión en una cuenta de Amazon) en lugar de intentar desactivar Fire Launcher.
- **Mantener activados (necesarios para la estabilidad del SO, WebView y la interfaz):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Recientes/Vista general), `com.amazon.platform` y `com.amazon.venezia` (si dependes de Amazon Appstore para las actualizaciones de `com.amazon.webview.chromium`).
- **Seguros para desactivar por ADB USB en uso dedicado como panel de pared (reversible con `pm enable <pkg>`):**
  - _Recomendados (Modo Show, Alexa, Retail Demo y telemetría):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Opcionales (apps de medios de consumo, navegador, infantiles y ofimática):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
