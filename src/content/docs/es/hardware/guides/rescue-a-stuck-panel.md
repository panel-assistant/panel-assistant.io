---
title: Recuperar un panel bloqueado
description: Pasos sencillos para recuperar paneles de pared Android sin botones, desde la seguridad eléctrica y las soluciones que conservan los datos hasta los métodos de recuperación del fabricante.
sidebar:
  label: Recuperar un panel bloqueado
  order: 4
---

La mayoría de las guías de recuperación de Android empiezan con «mantén pulsados Bajar volumen y Encendido». Los paneles de pared rara vez tienen esos botones. Si la pantalla se queda en negro, el lanzador se bloquea o una actualización se atasca, es fácil pensar que el equipo se ha estropeado.

En la mayoría de los casos tiene solución. Empieza con las comprobaciones de seguridad de abajo y prueba primero las soluciones que conservan los datos. Recurre a la desinstalación con pérdida de datos o a un método de recuperación del fabricante solo si no puedes acceder al panel de otra forma.

:::caution
Esta guía explica cómo recuperar tu propio panel con herramientas estándar de Android, un teclado USB y los modos de recuperación del fabricante. Quedan fuera el desbloqueo del gestor de arranque, la obtención de acceso root y la elusión de las protecciones del fabricante.
:::

## Seguridad y cables

Antes de usar cualquier herramienta de recuperación, comprueba la seguridad de la alimentación eléctrica y el cable USB.

:::danger
**Corta la corriente en el interruptor automático del cuadro eléctrico** y saca el panel de la caja de pared antes de abrir cualquier tapa trasera o conectar un cable USB al ordenador. Si el puerto USB está detrás de la base de pared que lleva la alimentación de red, nunca conectes el panel a la red eléctrica y al USB del ordenador al mismo tiempo.
:::

- **Usa un cable USB de datos.** Los cables que solo sirven para cargar son la causa más habitual de que el ordenador no detecte el panel. Si tienes dudas, prueba primero el cable con un teléfono y comprueba que permite transferir datos.
- **Usa el puerto OTG.** Muchos paneles de pared tienen un puerto USB solo para periféricos (modo anfitrión) y otro puerto **OTG** (a menudo USB-C o micro-USB empotrado) para comunicarse con un ordenador. Conecta el ordenador al puerto OTG.

## Paso 1. Recuperación sin borrar datos

La mayoría de los bloqueos de paneles de pared se deben a problemas de software, como un lanzador de terceros bloqueado, una actualización defectuosa de WebView, una aplicación de inicio deshabilitada o un ajuste incorrecto del tamaño de pantalla. A menudo Android sigue funcionando, así que prueba primero estas soluciones reversibles sin borrar datos de aplicaciones ni flashear el firmware.

### Opción A. Conectar un teclado USB sin usar un ordenador

Si la pantalla táctil no responde o ADB está desactivado, conecta cualquier teclado USB estándar al puerto USB u OTG del panel. Usa un adaptador de USB-A a USB-C si hace falta.

- **`Win + I`** abre directamente los Ajustes de Android (Android 10 o posterior).
- **`Win + N`** despliega las notificaciones. Pulsa el icono de engranaje para abrir Ajustes.
- **`Alt + Tab`** permite cambiar a otra aplicación si la que está en primer plano se ha bloqueado.
- **`Esc`** equivale a Atrás y **`Win + Enter`** equivale a Inicio.
- **En Android Recovery**, usa las **flechas arriba y abajo** y **Enter** para moverte por los menús si el panel carece de botones de volumen o encendido.

### Opción B. Recuperar el panel por ADB desde un ordenador

Instala en el ordenador las herramientas gratuitas de Google para la plataforma Android (`adb`).

- **Windows**. Descarga el [ZIP oficial de Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), descomprímelo en una carpeta sencilla como `C:\platform-tools` y abre **PowerShell** en esa carpeta.
- **macOS**. Ejecuta `brew install --cask android-platform-tools` en Terminal.
- **Linux (Debian/Ubuntu)**. Ejecuta `sudo apt install adb fastboot`.

A continuación, conecta el panel y guarda su identificador exacto en `TARGET` (o `$TARGET` en PowerShell). Así cada comando se enviará únicamente a ese panel, aunque haya otro dispositivo Android conectado. Usa solo uno de los dos bloques para tu ordenador, **por red** o **por USB-OTG**.

**macOS y Linux (Terminal), por red**. ADB por red ya está activo al arrancar en el Smatek S9E, el Sunworld YC-SM55P con Android 14 V0.02, el ZHICAI SMT1019 V2.0 y el Sonoff NSPanel Pro con el modo de desarrollador activado.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS y Linux (Terminal), por USB-OTG**. Ejecuta primero `adb devices` para ver el número de serie USB del panel y luego asígnalo a `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell, en `C:\platform-tools`), por red**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell, en `C:\platform-tools`), por USB-OTG**. Ejecuta primero `.\adb.exe devices` para ver el número de serie USB del panel y luego asígnalo a `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Busca tu panel en la lista con el estado `device` (no `unauthorized`). Si aparece como `unauthorized`, mira la pantalla del panel y toca **Permitir**. Si la lista está vacía, vuelve a comprobar el cable y el puerto OTG.

Cuando el panel responda, ejecuta únicamente el comando reversible que corresponda al problema. En PowerShell para Windows, sustituye `adb -s "$TARGET"` por `.\adb.exe -s $TARGET` y `VAR=value` por `$VAR = "value"`. Todos estos comandos conservan los datos de las aplicaciones.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Desinstalar una aplicación defectuosa o una actualización independiente de WebView (borra los datos de esa aplicación)

:::caution
`adb uninstall` **borra permanentemente los ajustes y datos locales de esa aplicación**. Prueba primero el comando `pm disable-user` de arriba. Desinstala solo aplicaciones de terceros defectuosas o actualizaciones independientes de WebView cuyos datos no necesites conservar. Para quitar Panel Assistant, usa **Quitar de este panel** en Home Assistant. Consulta [Antes de eliminar ha-paneld](/es/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Paso 2. Métodos de recuperación del fabricante

Usa estos métodos solo si no puedes acceder al panel con el paso 1. Una restauración de fábrica o el flasheo de una imagen completa borra los datos de usuario del panel.

### Preparar las herramientas de Rockchip (solo para paneles Rockchip)

La mayoría de los paneles de pared de la tabla llevan un procesador Rockchip. Solo necesitas estas herramientas si ADB no llega al panel y vas a restaurar una imagen oficial del firmware de fábrica por USB-OTG.

- **Windows**. Instala `DriverAssitant_v5.1.1` de Rockchip (`DriverInstall.exe`) y **reinicia Windows**. Hasta que reinicies, Windows puede no asociar correctamente el controlador al dispositivo USB de Rockchip. Después del reinicio, abre `RKDevTool` (`v3.30`) y busca `Found One LOADER Device` (o `Found One MASKROM Device`) en la barra de estado inferior.
- **macOS y Linux**. Instala `rkdeveloptool` (`brew install rkdeveloptool` o `sudo apt install rkdeveloptool`) y comprueba la detección con `rkdeveloptool ld`. Si hay conexión, aparecerá `Loader` o `Maskrom`.

Al terminar de restaurar el firmware, espera **de 3 a 5 minutos** para que Android arranque por primera vez sin cortar la alimentación. Si cortas la corriente durante ese primer arranque, las placas Sonoff y Smatek pueden volver a entrar en un bucle de recuperación. Desconecta el cable USB del ordenador antes de volver a montar el panel en su caja de pared.

### Tabla de recuperación por panel

| Familia de paneles                                                                                                                                       | Botones o interruptores                                                                            | Acceso a recuperación sin botones de volumen o encendido                                                                                                                                                                                                                                  | Gestor de arranque o restauración de fábrica                                                                                                                                                                                                                                                                     | Advertencias importantes                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P y Gen2 86](/es/hardware/panels/sonoff/)**                                                                                | Ninguno en el marco frontal                                                                        | **5 ciclos de alimentación interrumpidos.** Corta la alimentación mientras se muestra el logotipo de arranque, antes de que Android termine de cargar. Espera 5 segundos y vuelve a encenderlo. Repite 5 veces para entrar en Recovery.                                                   | Si responde por ADB, ejecuta `adb -s "$TARGET" reboot recovery` o `adb -s "$TARGET" reboot loader`. Si no responde, desconecta la alimentación de red, conecta el USB-OTG y usa las herramientas de Rockchip o consulta las [notas por panel](/es/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Nunca borres `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` ni `misc`. Contienen números de serie, claves, direcciones MAC y datos que conservan el estado de los relés de Gen2. Nunca flashees archivos de radio `.gbl` del MG21 de Gen 1 en un panel MG24 de Gen2.                                                                                         |
| **[Smatek S9E](/es/hardware/panels/smatek/s9e/)**                                                                                                        | Cuatro botones de función en el frontal (sin combinación de volumen y encendido para recuperación) | **ADB por red (`:5555`) se activa en cada arranque** tanto en `1.0.2` como en `1.1.0`. Prueba primero `adb connect "$TARGET"`. La versión `1.0.2` conserva el acceso a recuperación por 5 ciclos de alimentación. La versión **`1.1.0` lo elimina**.                                      | Si responde por ADB, ejecuta `adb -s "$TARGET" reboot recovery` o `adb -s "$TARGET" reboot loader`. Si no responde, desconecta la alimentación de red y restaura la imagen `.img` de fábrica por USB-OTG con `RKDevTool` o `rkdeveloptool`.                                                                      | Comprueba si tu unidad se alimenta de la red eléctrica (`100–240 V`) o por PoE o corriente continua (`S9PE-NZ`). Desconecta la alimentación de red antes de conectar el USB-OTG. En `1.1.0`, deja al menos 100 MB libres en `/data` para evitar que `storage_detection.sh` borre `/data` automáticamente. Nunca borres `vendor_storage`, `security`, `trust` ni `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T y SMT156](/es/hardware/panels/electron/wf2489t/)**                                                                   | **Botón de actualización dentro de un orificio**                                                   | Mantén pulsado el botón con un eyector de SIM o un clip mientras conectas el USB-OTG al ordenador. Suéltalo cuando `RKDevTool` muestre `Found One LOADER Device` o cuando `rkdeveloptool ld` muestre `Loader`.                                                                            | En modo Loader, flashea la imagen `.img` completa de fábrica con `RKDevTool` (`Upgrade Firmware`) o `rkdeveloptool`. Si ADB todavía responde, pulsa **Switch** en `RKDevTool` o ejecuta `adb -s "$TARGET" reboot loader`.                                                                                        | **Nunca borres ni formatees la partición `updatekey`**. Contiene la calibración de proximidad de fábrica y los archivos de licencia del DSP del micrófono. En Windows, reinicia tras instalar `DriverAssitant_v5.1.1`.                                                                                                                                                           |
| **[Sunworld / Portworld YC-SM55P](/es/hardware/panels/sunworld/yc-sm55p/)**                                                                              | Interruptores en la placa interna (`RECOVERY`, `MASKROM`, `RESET`)                                 | **ADB por USB y ADB por red (`:5555`) están activos desde el arranque** en Android 14 `V0.02`. Prueba primero el paso 1.                                                                                                                                                                  | Desconecta la alimentación y abre la tapa trasera. Mantén pulsado el interruptor `RECOVERY` de la placa mientras alimentas el panel por USB-OTG para entrar en Loader/Recovery. Usa `MASKROM` para la recuperación de bajo nivel de Rockchip.                                                                    | Android 14 `V0.02` es exclusivamente de 64 bits (solo `arm64-v8a`). Que falle la instalación de un APK de 32 bits es normal y no indica que el panel haya quedado inutilizado.                                                                                                                                                                                                   |
| **[Tuya TPA10](/es/hardware/panels/tuya/tpa10/)**                                                                                                        | Botones de encendido y de subir volumen (`vol-up`) en el borde                                     | Mantén pulsado el **botón físico inferior derecho** mientras enciendes el panel desde la **base de pared** para entrar en Android Recovery. Para entrar en modo Rockchip Loader, mantenlo pulsado al conectar **solo la alimentación USB-C**, con el panel separado de la base de pared.  | Si ADB responde, usa `adb -s "$TARGET" reboot recovery` o `adb -s "$TARGET" reboot loader`. También puedes usar `RKDevTool` o `rkdeveloptool` por USB-C OTG.                                                                                                                                                     | Nunca borres `vendor_storage` ni combines imágenes incompatibles de `boot`, `dtbo` y `vbmeta` de distintas revisiones de hardware. Las actualizaciones del fabricante `2.9.604` y `3.x` sustituyen la compilación `2.6.8`. Consulta la [página del TPA10](/es/hardware/panels/tuya/tpa10/) antes de aceptarlas.                                                                  |
| **[Familia Shelly Wall Display](/es/hardware/panels/shelly/)**                                                                                           | Ninguno, salvo los 4 botones laterales del XL                                                      | Si puedes acceder al panel por red, sigue el procedimiento de restablecimiento en el propio dispositivo Shelly o usa la petición HTTP local `POST /rpc/Shelly.FactoryReset`. Si ADB responde, deshabilita o quita la aplicación defectuosa y vuelve a habilitar `com.shelly.walldisplay`. | Shelly no publica imágenes oficiales completas de recuperación de fábrica para Rockchip o MediaTek. El firmware de V2 y X2i **no** incluye la recuperación por 5 ciclos de alimentación.                                                                                                                         | **Aviso para el firmware `2.8.6` y `2.8.7`.** Se ha eliminado `Shelly.UninstallAllUpdates` y un restablecimiento de fábrica **no** devuelve `/system/priv-app` a `2.8.5`. Nunca copies las particiones `security` o `trust` de una unidad a otra.                                                                                                                                |
| **[Familia Meta Portal](/es/hardware/panels/meta/)**                                                                                                     | Botones físicos de subir volumen, bajar volumen y encendido/silencio                               | Si se bloquea por software, usa ADB por USB-C (`Settings → Debug → ADB enabled`) o reinicia el dispositivo con su botón físico.                                                                                                                                                           | El gestor de arranque está bloqueado. El propietario no dispone de un método para flashear imágenes.                                                                                                                                                                                                             | **No restablezcas de fábrica un Meta Portal que funciona** salvo que hayas comprobado que los servidores de inicio de sesión de Meta aún activan tu cuenta. El restablecimiento de fábrica borra la configuración de activación y deja el panel bloqueado en el inicio de sesión en línea de Meta.                                                                               |
| **[Lenovo ThinkSmart View](/es/hardware/panels/lenovo/thinksmart-view/) y [Amazon Echo Show](/es/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Botones físicos de subir y bajar volumen                                                           | Mantén pulsado **Subir volumen** (o **Bajar volumen**, según el modelo) al encender para entrar en LineageOS Recovery.                                                                                                                                                                    | Selecciona **Apply update → Apply from ADB** y ejecuta `adb -s "$TARGET" sideload lineage.zip` para reparar el sistema sin borrar tus datos.                                                                                                                                                                     | Solo se aplica a las unidades que ya ejecutan LineageOS preparado por el propietario. El firmware de fábrica bloqueado queda fuera.                                                                                                                                                                                                                                              |

## Copia de seguridad y restauración de particiones

Si vas a copiar o restaurar particiones individuales de un panel Rockchip compatible que todavía arranca, lee primero [Copia de seguridad y restauración del firmware](/es/hardware/guides/firmware-backup-and-restore/). Si restauras particiones individuales en lugar de una imagen completa de fábrica, nunca borres `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` ni `updatekey`, ni escribas en ellas imágenes de otra unidad.
