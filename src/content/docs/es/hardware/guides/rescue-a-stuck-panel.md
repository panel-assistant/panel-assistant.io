---
title: Recuperar un panel bloqueado
description: Pasos para recuperar un panel de pared Android bloqueado, empezando por la seguridad eléctrica y las soluciones que conservan tus datos.
sidebar:
  label: Recuperar un panel bloqueado
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

¿La pantalla se queda en negro, la pantalla de inicio se bloquea o una actualización se atasca? Lee primero las medidas de seguridad de abajo.

Conecta un teclado USB y prueba la [opción A](#option-a-plug-in-a-usb-keyboard). Si falla, usa la [opción B](#option-b-recover-over-adb) con un ordenador.

<a id="safety-and-cables-first"></a>

## Primero, la seguridad y los cables

:::danger
**Corta la corriente en el interruptor automático del cuadro eléctrico** y saca el panel de la caja de pared. Hazlo antes de abrir la tapa trasera o conectar al panel el cable USB del ordenador. Si el puerto USB está detrás de la base de pared que lleva la alimentación de red, nunca conectes el panel a la red eléctrica y al USB del ordenador al mismo tiempo.
:::

- **Usa un cable USB de datos.** El ordenador no puede detectar el panel con un cable que solo sirve para cargar.
- **Usa el puerto OTG para conectar el ordenador.** Suele ser un puerto USB-C o micro-USB empotrado.

<a id="stage-1-rescue-without-wiping"></a>

## Paso 1. Recuperación sin borrar datos

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Opción A. Conectar un teclado USB

Conecta cualquier teclado USB estándar al puerto USB u OTG del panel. Usa un adaptador si hace falta.

- **`Win + I`**: abre los Ajustes de Android (Android 14 o posterior).
- **`Win + N`**: en paneles más antiguos, despliega las notificaciones y pulsa el icono de engranaje para abrir Ajustes.
- **`Alt + Tab`**: cambia a otra aplicación si la actual se ha bloqueado.
- **`Win + Backspace`** y **`Win + Enter`**: Atrás e Inicio.
- **Flechas arriba y abajo** y **Enter**: permiten moverte por los menús de Android Recovery.

<a id="option-b-recover-over-adb"></a>

### Opción B. Recuperar el panel por ADB

ADB envía comandos desde un ordenador al panel. Instala Android Platform Tools (`adb`) en el ordenador:

- **Windows**: descarga el [ZIP de Platform Tools](https://developer.android.com/tools/releases/platform-tools). Descomprímelo en `C:\platform-tools` y abre **PowerShell** en esa carpeta.
- **macOS**: ejecuta `brew install --cask android-platform-tools` en Terminal.
- **Linux (Debian/Ubuntu)**: ejecuta `sudo apt install adb fastboot`.

Si la opción **Mantener ADB desactivado** está activada en los ajustes del propio panel, desactívala. Mientras el panel está conectado a Home Assistant, esta opción bloquea ADB tanto por red como por USB.

Ejecuta **uno** de los siguientes bloques, según tu ordenador y el tipo de conexión. El bloque define `TARGET`, que se usa en los comandos posteriores. Puedes consultar la dirección IP del panel en la lista de dispositivos del router.

En estos paneles, ADB por red ya está activo al arrancar:

- Smatek S9E con `1.0.2` y `1.1.0`
- Sunworld YC-SM55P con Android 14 `V0.02` (ADB por USB también está activo)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro con el modo de desarrollador activado

En cualquier otro panel, abre Ajustes con la [opción A](#option-a-plug-in-a-usb-keyboard) y [activa la depuración](/es/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS y Linux, por red:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS y Linux, por USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, por red:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, por USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

El panel debería aparecer en la lista con el estado `device`. Si aparece como `unauthorized`, toca **Permitir** en la pantalla del panel. Si la lista está vacía, vuelve a comprobar el cable y el puerto OTG.

Ejecuta solo el grupo de comandos que corresponda al problema. Ninguno borra los datos de las aplicaciones.

En Windows, usa `.\adb.exe -s $TARGET` en lugar de `adb -s "$TARGET"` y `$VAR = "value"` en lugar de `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Desinstalar una aplicación defectuosa o una actualización independiente de WebView

La desinstalación **borra permanentemente los ajustes y datos locales de esa aplicación**. Prueba primero el comando `pm disable-user` de arriba. Desinstala solo aplicaciones de terceros defectuosas o actualizaciones independientes de WebView cuyos datos no necesites conservar.

Para quitar Panel Assistant, usa **Quitar de este panel** en Home Assistant. Lee primero [qué debes comprobar antes de quitarlo](/es/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Paso 2. Métodos de recuperación del fabricante

Usa estos métodos solo si no puedes acceder al panel con el paso 1. **Una restauración de fábrica o el flasheo de una imagen completa borra los datos de usuario del panel.**

En un Sonoff, Smatek S9E o Tuya TPA10, es posible que ADB aún responda. Si es así, ejecuta `adb -s "$TARGET" reboot recovery` o `adb -s "$TARGET" reboot loader`. Si no, busca tu panel a continuación.

Al terminar de restaurar el firmware, espera **de 3 a 5 minutos** para que Android arranque por primera vez sin cortar la alimentación. Si interrumpes ese primer arranque, las placas Sonoff y Smatek pueden volver a entrar en un bucle de recuperación. Desconecta el cable USB del ordenador antes de volver a montar el panel en su caja de pared.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P y Gen2 86

- **Si ADB no responde:** interrumpe **5 ciclos de alimentación** para iniciar una restauración de fábrica. **Esto borra todo el contenido del panel, incluidos Panel Assistant y sus ajustes.** El panel vuelve al firmware de su partición de recuperación, que suele ser la versión anterior con la que salió de fábrica.
  1. Mantén la carcasa cerrada y el USB desconectado. Corta la alimentación mientras se muestra el logotipo de arranque, antes de que Android termine de cargar.
  2. Espera 5 segundos y vuelve a conectar la alimentación.
  3. Repite el proceso 5 veces.
- **Recuperación por USB (solo 86P o 120P):** desconecta la alimentación de red, conecta el USB-OTG y sigue las [notas de firmware por panel](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes). No uses `rkdeveloptool` en ninguno de estos paneles.
- **Nunca borres** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` ni `misc`.
- **Nunca flashees** archivos de radio `.gbl` del MG21 de Gen 1 en un panel MG24 de Gen2.

Más información: [Paneles Sonoff](/es/hardware/panels/sonoff/).

### Smatek S9E

- **Solo en `1.0.2`:** cortar la alimentación 5 veces durante el arranque inicia la recuperación. **La versión `1.1.0` elimina esta función.**
- **Comprueba el tipo de alimentación** antes de conectar el USB-OTG: red eléctrica (`100–240 V`) o PoE/DC (`S9PE-NZ`).
- **Si ADB no responde:** desconecta la alimentación de red y restaura una imagen `.img` completa de fábrica por USB-OTG con [`RKDevTool` en Windows](#setting-up-rockchip-tools-rockchip-panels-only). Solicita al soporte de Smatek la imagen de tu modelo exacto.
- **En `1.1.0`, deja al menos 100 MB libres en `/data`.** Con menos espacio, `storage_detection.sh` puede borrar `/data` si el arranque no termina en 180 segundos.
- **Nunca borres** `vendor_storage`, `security`, `trust` ni `baseparameter`.

Más información: [Smatek S9E](/es/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T y SMT156

**Nunca borres ni formatees la partición `updatekey`.**

1. Prepara las [herramientas de Rockchip](#setting-up-rockchip-tools-rockchip-panels-only).
2. Si ADB todavía responde, pulsa **Cambiar** en `RKDevTool` o ejecuta `adb -s "$TARGET" reboot loader`.
3. Si no responde, mantén pulsado el **botón de actualización situado dentro del orificio** con un clip o un eyector de SIM mientras conectas el USB-OTG al ordenador. Suéltalo cuando `RKDevTool` muestre `Found One LOADER Device` o cuando `rkdeveloptool ld` muestre `Loader`.
4. En Windows, usa `RKDevTool` (`Upgrade Firmware`) para flashear la imagen `.img` completa de fábrica que te haya facilitado el proveedor para este modelo exacto.

Más información: [Electron WF2489T](/es/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Si ADB responde, puedes [restaurar tu propia copia de seguridad](/es/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Si no responde, no se conoce ningún método de recuperación.

### Sunworld / Portworld YC-SM55P

- **Si ADB no responde:** desconecta la alimentación y abre la tapa trasera. Mantén pulsado el interruptor interno `RECOVERY` mientras alimentas el panel por USB-OTG para entrar en Loader/Recovery. El interruptor `MASKROM` sirve para la recuperación de bajo nivel de Rockchip.
- **No se pueden instalar APK de 32 bits.** Es normal, porque Android 14 `V0.02` solo admite `arm64-v8a`.

Más información: [Sunworld YC-SM55P](/es/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **No pulses el botón situado dentro del orificio.**
- **Para entrar en Android Recovery:** mantén pulsado el **botón físico inferior derecho** mientras enciendes el panel desde la **base de pared**.
- **Para entrar en modo Rockchip Loader:** separa el panel de la base de pared. Mantén pulsado el mismo botón mientras conectas **solo la alimentación USB-C**. Después, usa `RKDevTool` por USB-C OTG o [restaura tu propia copia de seguridad](/es/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Nunca borres `vendor_storage`.** Nunca combines imágenes de `boot`, `dtbo` y `vbmeta` de distintas revisiones de hardware.
- **Antes de aceptar una actualización del fabricante**, consulta la [página del TPA10](/es/hardware/panels/tuya/tpa10/). Las actualizaciones del fabricante `2.9.604` y `3.x` sustituyen la compilación `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Familia Shelly Wall Display

- **Si el panel está conectado a la red:** usa la función de restablecimiento del propio dispositivo Shelly o la petición HTTP local `POST /rpc/Shelly.FactoryReset`.
- **Si ADB responde:** deshabilita o quita la aplicación defectuosa y vuelve a habilitar `cloud.shelly.stargate`.
- **En las versiones de firmware `2.8.6` y `2.8.7`:** un restablecimiento de fábrica **no** devuelve `/system/priv-app` a la versión `2.8.5`. Se ha eliminado `Shelly.UninstallAllUpdates`.
- Shelly no publica imágenes oficiales completas de recuperación de fábrica para Rockchip o MediaTek.
- **V2 / X2i:** interrumpir cinco ciclos de alimentación **no** inicia la recuperación.
- **Nunca copies** las particiones `security` o `trust` de una unidad a otra.

Más información: [Paneles Shelly Wall Display](/es/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Familia Meta Portal

**No restablezcas de fábrica un Meta Portal que funciona** salvo que hayas comprobado que los servidores de inicio de sesión de Meta aún activan tu cuenta. El restablecimiento borra la configuración de activación y deja el panel bloqueado en el inicio de sesión en línea de Meta.

Reinicia el panel o recupéralo mediante ADB por USB-C (`Settings → Debug → ADB enabled`). El gestor de arranque está bloqueado, por lo que no puedes flashear una imagen.

Más información: [Meta Portal](/es/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View y Amazon Echo Show (LineageOS)

Solo para unidades que ya ejecutan LineageOS.

1. Mantén pulsado **Subir volumen** (o **Bajar volumen**, según el modelo) al encender el panel para entrar en LineageOS Recovery.
2. Selecciona **Aplicar actualización → Aplicar desde ADB**.
3. Ejecuta `adb -s "$TARGET" sideload lineage.zip`. Esto repara el sistema sin borrar tus datos.

Más información: [Lenovo ThinkSmart View](/es/hardware/panels/lenovo/thinksmart-view/) y [Amazon Echo Show](/es/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Preparar las herramientas de Rockchip (solo para paneles Rockchip)

- **Windows**: instala `DriverAssitant_v5.1.1` de Rockchip (`DriverInstall.exe`) y **reinicia Windows**. Abre [`RKDevTool`](/es/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) y busca `Found One LOADER Device` o `Found One MASKROM Device`.
- **Debian o Ubuntu**: ejecuta `sudo apt install rkdeveloptool`.
- **macOS**: compila la herramienta como se indica en [Preparar rkdeveloptool](/es/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

En macOS y Linux, `rkdeveloptool ld` muestra `Loader` o `Maskrom` cuando el panel está conectado. Esta herramienta no permite instalar una imagen completa de fábrica. Para ello, usa `RKDevTool` en Windows.

Antes de escribir en cualquier partición, lee [Copia de seguridad y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/). Nunca borres `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` ni `updatekey`, ni flashees en ellas imágenes de otro panel.

Si ninguno de estos métodos funciona, consulta [Sustituir un panel averiado](/es/manage/replace-a-panel/).
