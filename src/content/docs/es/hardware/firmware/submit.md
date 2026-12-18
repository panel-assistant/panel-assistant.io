---
title: Enviar un volcado de firmware
description: Recopila por ADB un volcado de solo lectura del firmware de Android con datos identificativos ocultos y súbelo de forma privada para ayudar a añadir compatibilidad con un nuevo panel de pared.
---

Si tienes un panel de pared Android que todavía no es plenamente compatible con Panel Assistant o cuyos sensores, relés, botones, LED o controles de brillo aún no están asignados, puedes compartir un volcado de firmware de solo lectura. Así podemos añadir un perfil de hardware o un controlador sin disponer de tu panel físico.

El script de volcado es de código abierto y se distribuye con la licencia Apache-2.0. Accede al panel en modo de solo lectura, excluye el almacenamiento personal y las particiones específicas del dispositivo, y solo sube el archivo si le pasas explícitamente una clave o una URL de subida. El script está en el repositorio público de Android y `https://panel-assistant.io/go/dump-firmware` redirige directamente a él en GitHub. Puedes leer línea por línea [tools/dump-android-firmware.sh en GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) antes de ejecutarlo o probar primero el modo local y revisar el archivo `.tar` en tu equipo.

## Privacidad y datos recopilados

El script solo lee datos del panel por ADB. No escribe en el panel, instala software, cambia ajustes ni reinicia el dispositivo.

### Datos recopilados

- **Comprobaciones de diagnóstico (`probe/`):** kernel, SoC, sysfs, `/dev`, topología de entrada, audio y almacenamiento, `pm list packages -s` (solo paquetes del sistema), `pm list features`, `cmd overlay list`, `getprop` con datos ocultos, `/proc/cmdline`, `/proc/cpuinfo`, `/sys/firmware/devicetree/base` filtrado y la salida sin filtrar de `dumpsys` para `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` y `webviewupdate`. La salida sin filtrar de `dumpsys`, especialmente `dumpsys input` y `dumpsys display`, refleja el estado del sistema en ese momento y puede incluir el nombre del paquete de la aplicación o de la ventana que tiene el foco.
- **Árboles y particiones del firmware (`fs/`, `raw_partitions/`):** acceso de solo lectura a una lista estricta de árboles del firmware del sistema (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm` y `/oem`), que contienen bibliotecas HAL, archivos del framework y APK esenciales del sistema. Si ya hay acceso root (`uid=0` o `su`), el script también captura una lista estricta de particiones de la cadena de arranque (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` y sus variantes de la ranura `_a`, además de `resource` y `logo`, y la partición `super` en bruto solo si se indica expresamente `--include-super`). Sin root, se limita a los datos que puede leer la sesión estándar de ADB `shell` (`uid=2000`) y nunca ejecuta `adb root`.

### Almacenamiento excluido y datos ocultos

- **Almacenamiento y particiones excluidos:** la recopilación del firmware solo lee los árboles del sistema y las particiones de arranque enumerados arriba (más `super` solo con `--include-super`). Por tanto, no lee del almacenamiento `/data`, `/sdcard`, `/storage`, `/cache`, los APK ni los datos de las aplicaciones del usuario, las cuentas, las contraseñas de Wi-Fi, las credenciales de Home Assistant ni las particiones del fabricante específicas del dispositivo, de DRM o de calibración, como `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` y `metadata`. Como se explica en las comprobaciones de diagnóstico, el texto de `dumpsys` en vivo puede mencionar el nombre de la aplicación o ventana que tiene el foco.
- **Identificadores ocultos:** antes de empaquetar el volcado, el script sustituye en `getprop` y `/proc/cmdline` los números de serie (`ro.serialno`, `dsn`, `usid`, `imei` y `meid`), las direcciones MAC y las direcciones IP, de puerta de enlace y DNS por marcas de ocultación. En `/proc/cpuinfo`, sustituye el valor de `Serial` por `<REDACTED>` y conserva la línea. En las capturas del árbol de dispositivos, omite los archivos cuyos nombres coinciden con `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` o `*ethaddr*`/`*ETHADDR*`.
- **Almacenamiento temporal privado y conservación en el archivo del proyecto:** los volcados subidos se guardan en un espacio privado al que solo tiene acceso el desarrollador de Panel Assistant. Se eliminan automáticamente de ese espacio tras 60 días y pueden conservarse de forma privada en el archivo de firmware del proyecto para mantener la compatibilidad con tu panel.
- **Sin subida por defecto:** si no se indica `--upload-key` ni `--upload-url`, el script solo escribe un archivo `.tar` local en tu equipo.

## 1. Consigue una clave de envío

Para subir el volcado directamente sin los límites de tamaño de los servicios de intercambio de archivos, envía un mensaje directo al desarrollador de Panel Assistant en [Discord](https://panel-assistant.io/go/discord) e indica la marca y el modelo de tu panel. Recibirás una clave temporal de envío (por ejemplo, `PA-XXXX-XXXX`).

- Cada clave es válida durante **7 días** y permite hasta **5 intentos de subida**. Si se interrumpe la conexión, puedes volver a intentarlo con la misma clave.
- El script crea el archivo `.tar` local y calcula su hash antes de solicitar una URL de subida, así que un fallo de la conexión ADB no consume ningún intento.

## 2. Conecta el panel por ADB

Asegúrate de que la depuración ADB esté activada en el panel y de que `adb devices` lo muestre, ya sea por USB o por ADB en red. Si todavía no has activado la depuración, consulta [Preparar el panel](/es/install/prepare-a-panel/).

## 3. Ejecuta el script de volcado

### Linux, macOS y Windows (Git Bash)

Ejecuta el comando siguiente y sustituye `<KEY>` por la clave que recibiste por Discord.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Conexiones lentas (`--lite`)

Un volcado de firmware completo puede ocupar entre 500 MiB y 2 GiB, según el panel. Si la conexión es lenta, usa `--lite` para capturar un conjunto reducido de unos 100–250 MiB (comprobaciones de hardware, propiedades, `etc/`, `framework/`, HAL, WebView y APK esenciales del sistema).

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Revisa el volcado en tu equipo antes de subirlo

Para revisar el archivo en tu equipo antes de subirlo, ejecuta el script sin opciones de subida y con `--split-mb 0`. Así se escribe un único archivo `.tar` aunque el volcado sea grande.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

El `.tar` exterior contiene `probe/*.txt` y archivos comprimidos anidados (`probe/devicetree.tar.gz` y `fs/*.tar.gz` o `fs/*.tar.zst`). En el archivo exterior, `tar -tf` solo muestra las rutas de ese nivel. Extráelo en un directorio vacío para leer `probe/*.txt` (incluidos los archivos `dumpsys_*.txt`) y listar el contenido de los archivos anidados antes de subirlo.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Cuando hayas comprobado el contenido, sube ese mismo archivo `.tar` sin volver a extraer el firmware del panel ni utilizar `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Si falla la transferencia, puedes usar el mismo comando con `--retry-upload` para reiniciar la subida desde el archivo local sin repetir el volcado. Cada reintento consume uno de los 5 intentos de la clave.

## Configuración en Windows (Git Bash)

Evita ejecutar `curl ... | bash` directamente en Windows PowerShell o en el símbolo del sistema (`cmd.exe`). Windows PowerShell usa `curl` como alias de `Invoke-WebRequest` y carece de `bash`.

1. Instala **Git for Windows** (incluye Git Bash y `curl`) y **Android Platform-Tools** (`adb`) desde PowerShell o Terminal.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Abre **Git Bash** desde el menú Inicio. No abras PowerShell ni `cmd.exe` para los pasos siguientes.
3. Comprueba que `adb devices` detecte el panel y ejecuta el comando anterior para Linux, macOS y Git Bash.

También puedes usar el Subsistema de Windows para Linux (WSL). Si `adb` no está instalado en WSL, el script recurre automáticamente a `adb.exe` de Windows.
