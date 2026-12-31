---
title: 'Amazon Fire HD 10 (11.ª generación)'
description: 'Cómo configurar el Amazon Fire HD 10 (11.ª generación, 2021, KFTRWI / trona) con Fire OS 7.3.3.1 como panel de pared y cuáles son sus características de hardware.'
vendor: Amazon
model: 'Fire HD 10 (11.ª gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 pulgadas, 1200 × 1920'
support: Sin probar
root: 'Ninguno en Fire OS de fábrica (gestor de arranque bloqueado, SELinux en modo enforcing). Basta con ADB por USB para la configuración'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 en Fire OS 7.3.3.1'
webview_can_reach: 'Limitado a com.amazon.webview.chromium. Las actualizaciones solo llegan por OTA de Amazon o Amazon Appstore (por debajo de Chromium 132, el mínimo para la versión moderna de Home Assistant 2026.12)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11.ª gen.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Sigue estos pasos antes de montar la tableta. **Sin probar:** no hemos probado esta tableta. Estos datos proceden del firmware de fábrica de Fire OS 7.3.3.1 y de las especificaciones publicadas.

Panel Assistant 1.1 reconoce automáticamente el modelo `KFTRWI` y usa su perfil `amazon-fire-hd-10-trona`. Ese perfil no coincide con el Fire HD 10 Plus (`KFTRPWI`) ni con otras generaciones de Fire.

<a id="set-up-the-tablet"></a>

## Configura la tableta

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Instala Panel Assistant por USB

1. Abre **Configuración › Opciones del dispositivo › Acerca de la tableta Fire** y pulsa siete veces en **Número de serie**.
2. Abre **Configuración › Opciones del dispositivo › Opciones para desarrolladores** y activa **Habilitar ADB** (depuración USB).
3. Conecta la tableta al ordenador con un cable de datos USB-C y acepta el aviso de depuración.
4. Instala Panel Assistant con el [instalador USB](/es/install/install-over-usb/).

Al reiniciar se desactiva la depuración por red. Si después falla una actualización de la app, [vuelve a conectar la tableta por USB](/es/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Desactiva Suspensión inteligente

Desactiva **Configuración › Batería › Suspensión inteligente**. Esta función desconecta el Wi-Fi cuando la tableta está inactiva y durante la noche.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Excluye Panel Assistant de la optimización de la batería

De lo contrario, Fire OS puede poner la tableta en suspensión profunda rápidamente. Cambia este ajuste en la configuración de Fire OS o ejecuta el siguiente comando por USB. Antes, [instala `adb` en el ordenador](/es/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Elimina la pantalla de bloqueo y sus anuncios

1. Elimina las Ofertas especiales (los anuncios) desde tu cuenta de Amazon o los ajustes del dispositivo.
2. Establece **Bloqueo de pantalla** en **Ninguno**. Fire OS impide que otras apps se muestren sobre la pantalla de bloqueo.

Si no puedes eliminar los anuncios, ajusta el brillo al mínimo (`3` de `255`) y mantén la pantalla encendida. El [renderizador integrado](/es/manage/built-in-renderer/#setting-it-up) la mantiene encendida mientras **Evitar la atenuación por inactividad** esté activado y **Suspensión automática** esté desactivada. Son los ajustes predeterminados.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Desactiva el modo Show, Alexa y el salvapantallas

En los ajustes de Fire OS, desactiva **Alexa manos libres**, **Modo Show** y **Salvapantallas / Dreams**. El modo Show y el salvapantallas pueden ocultar el panel cuando se conecta o desconecta la alimentación.

<a id="6-limit-charging-to-80"></a>

### 6. Limita la carga al 80 %

Mantener la batería al 100 % de carga hace que se hinche antes. Panel Assistant no puede limitar la carga en Fire OS de fábrica.

1. Conecta el cargador a un enchufe inteligente de Home Assistant.
2. En Panel Assistant 1.1, usa la entidad **Nivel de batería** para apagar el enchufe al **80 %** y encenderlo al **20 %**.
3. Si usas un marco cerrado, vigila la entidad **Temperatura de la batería**.

<a id="7-check-the-mount"></a>

### 7. Comprueba el soporte

- Un imán cerca del sensor de la funda apaga la pantalla. Usa un marco sin imanes o prueba su posición con la pantalla encendida.
- Mantén el puerto USB-C seco y ventilado. La humedad en el puerto puede interrumpir la carga.

<a id="return-to-the-dashboard-automatically"></a>

## Vuelve al panel automáticamente

Usa el [renderizador integrado](/es/manage/built-in-renderer/#setting-it-up), que muestra tu panel de Home Assistant. En su página se explica cómo iniciar sesión, elegir un panel y abrir **Configurar**.

En la página **Configurar**, activa **Supervisor de la app** en los ajustes avanzados de **Comportamiento**. Si dejas otra app abierta, el supervisor vuelve al panel al cabo de unos cinco minutos.

**Bloquear Android en el panel** requiere acceso root. Fire OS de fábrica no concede ese acceso, así que esta opción no funciona aquí.

<a id="webview-and-https"></a>

## WebView y HTTPS

Nunca instales manualmente `com.android.webview` ni `com.google.android.webview`. Android los ignora y Panel Assistant los rechaza. Las actualizaciones solo llegan a través de Fire OS o Amazon Appstore.

Fire OS 7.3.3.1 incluye Chromium 120, que actualmente permite ver los paneles de Home Assistant. Está por debajo del [mínimo de Chromium 132](/es/hardware/guides/home-assistant-frontend-floor/) de Home Assistant 2026.12, por lo que Home Assistant sirve la versión heredada, que es más lenta.

A partir de 1.1.0-rc2, Panel Assistant instala en su lugar [su propio motor de navegador](/es/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated) si hay espacio suficiente. Si la tableta aún tiene la versión 1.0 de la aplicación, recibirá el motor de navegador una actualización más tarde.

Si usas HTTPS con un certificado de Let's Encrypt, la cadena de certificación debe terminar en **ISRG Root X1**. Fire OS 7.3.3.1 no incluye **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Desactiva las apps de Amazon (opcional)

Estos comandos se ejecutan por USB en Fire OS 7.3.2.2 y versiones posteriores. Para deshacer uno, ejecuta `adb shell pm enable <package>`.

En Windows PowerShell, el bloque siguiente no funciona. En su lugar, ejecuta `.\adb.exe shell pm disable-user --user 0 <package>` una vez por cada nombre.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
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

Deja activados los siguientes paquetes:

- **Necesarios para la tableta:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Necesario para las actualizaciones de WebView desde Appstore:** `com.amazon.venezia`
- **Protegidos por Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Cualquier intento de desactivarlos falla.

## Hardware

|            |                                                                                                                                                                                    |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modelo     | `KFTRWI`, nombre en clave `trona`                                                                                                                                                  |
| Procesador | MediaTek **MT8183**, 8 núcleos (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` y `armeabi-v7a`                                                                                         |
| Memoria    | **3 GB** de RAM, **32 GB** de almacenamiento eMMC (24 GiB para apps y datos), ranura microSD                                                                                       |
| Pantalla   | LCD IPS de 10,1 pulgadas, **1200×1920** en vertical, 240 dpi, 60 Hz. Montaje vertical u horizontal                                                                                 |
| Brillo     | Ajuste de Android, de `3` a `255`, valor predeterminado `77`                                                                                                                       |
| Android    | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                               |
| Sensores   | Luz ambiental, acelerómetro, interruptor magnético Hall para la funda. **Sin sensor de proximidad, giroscopio ni brújula**. Activa la pantalla con un toque o desde Home Assistant |
| Cámaras    | Frontal de 2 MP (transmisión opcional, desactivada de forma predeterminada, sin detección de movimiento). Trasera de 5 MP, obstruida al montar la tableta al ras                   |
| Audio      | Dos micrófonos, altavoces, conector de 3,5 mm, audio por USB-C y Bluetooth. 25 niveles de volumen                                                                                  |
| Batería    | Iones de litio, 6300 mAh                                                                                                                                                           |
| Red        | Wi-Fi de doble banda, Bluetooth / BLE. Conexión Ethernet por cable mediante un divisor USB-C de Ethernet y alimentación                                                            |
| Botones    | Encendido, subir volumen, bajar volumen. Sin vibrador                                                                                                                              |
| Root       | Ninguno en Fire OS de fábrica (gestor de arranque bloqueado, SELinux en modo enforcing)                                                                                            |
