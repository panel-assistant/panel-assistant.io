---
title: Copia de seguridad y restauración del firmware
description: Haz una copia por red de todas las particiones de un panel de pared Rockchip con root y restaura una partición en modo Loader con rkdeveloptool.
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: Copia de seguridad y restauración del firmware
  order: 3
---

El Tuya TPA10 y el Electron WF1589T no ofrecen la combinación habitual de botones de volumen y encendido para la recuperación de Android. Por tanto, las guías estándar que empiezan por «mantén pulsados Bajar volumen y Encendido» no se aplican: estos paneles utilizan el protocolo Loader de Rockchip. Si el panel se queda con la pantalla en negro, una aplicación bloqueada o en un bucle de arranque, consulta primero [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/) antes de trabajar con las particiones.

La copia de una partición es de solo lectura, pero puede ser grande. Se realiza por la red sin cambiar de modo, necesita root y guarda temporalmente cada imagen en el almacenamiento compartido del panel ([Hacer la copia ahora](#hacer-la-copia-ahora)). Antes de empezar, confirma que el panel tiene espacio libre suficiente para su partición más grande. La restauración es más compleja, necesita un cable USB y un portátil, y sigue siendo experimental hasta que se haya demostrado una recuperación de principio a fin en una unidad de repuesto.

La vía normal en modo Loader utiliza `rkdeveloptool`, una herramienta de código abierto y multiplataforma. Las antiguas herramientas del fabricante (`RKDevTool` y `AndroidTool`) son interfaces gráficas exclusivas de Windows; `rkdeveloptool` funciona en Linux, macOS o Windows mediante WSL2. El Sonoff NSPanel Pro utiliza herramientas específicas de su modelo, descritas en [Notas por panel](#notas-por-panel).

:::note
Los comandos siguientes se limitan a los esquemas de particiones del TPA10 y el WF1589T con root registrados en [Notas por panel](#notas-por-panel). No los utilices en un ZHICAI SMT1019 o ZX-SMT156 sin root, en un Shelly Wall Display ni en un perfil Generic cuyo hardware no se haya caracterizado. Los pasos de restauración no se han probado dejando deliberadamente un dispositivo inutilizable, y no se documenta la recuperación en Maskrom porque no se ha establecido un archivo loader verificado y específico del modelo.
:::

<span id="back-up-now"></span>

## Hacer la copia ahora

Lee cada partición directamente del panel en funcionamiento, por la red. Estos comandos no escriben particiones ni cambian el modo de arranque. Antes de empezar, verifica el acceso root mediante la vía documentada `su 0` y confirma que puedes conectarte a la dirección del panel con [adb](https://developer.android.com/tools/adb) en el puerto TCP 5555. El firmware o el ajuste **<span lang="en">Keep ADB off</span>** del panel pueden dejar ADB de red desactivado. Si se cumplen estos requisitos, la copia no necesita USB.

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
[ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
while read -r name dev extra; do
  case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
  [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
done < inventory.txt || exit 1
while read -r name dev; do
  echo "backing up $name ($dev)"
  size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
    || { echo "could not read the size of $name; stop"; exit 1; }
  size=$(printf '%s' "$size" | tr -d '\r\n')
  case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
  adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
    || { echo "reading $name failed; stop"; exit 1; }
  adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
    || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
  [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
    || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
  mv "./$name.img.part" "./$name.img" || exit 1
  adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
    || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
done < inventory.txt || exit 1
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

Guarda la carpeta en un lugar seguro. Después captura los primeros 8 MiB de la eMMC como evidencia adicional de la disposición de arranque. Esta cabecera sin procesar de la memoria flash **no** es un archivo MiniLoader de Rockchip y no debe pasarse a `rkdeveloptool db`:

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**Lo que acabas de guardar.** Todas las particiones con nombre, cada una comprobada frente al tamaño que indica `blockdev --getsize64`: el gestor de arranque (`uboot`, `trust`, `security`), el sistema (`boot`, `recovery`, `super` y las demás) y tus datos (`userdata`, que puede ser muy grande). Cada ejecución escribe en una carpeta nueva con fecha y nunca modifica una copia anterior. El script rechaza una lista de particiones incompleta o sin resolver y se detiene en la primera partición que no puede leer, copiar o comprobar por tamaño; una imagen recibe su nombre definitivo solo cuando su tamaño coincide, y la copia del panel se conserva para una partición fallida, así que elimínala de `/sdcard` una vez resuelto el fallo. La copia de seguridad solo está completa cuando el script muestra su última línea. Estos comandos necesitan la vía `su 0` verificada en el TPA10 o el WF1589T; la familia del SoC por sí sola no implica acceso root. El NSPanel Pro utiliza [herramientas específicas del modelo](#notas-por-panel).
:::

<span id="stop-unwanted-updates"></span>

## Detener actualizaciones no deseadas

Decide si quieres aplazar una actualización del fabricante con ayuda de las [indicaciones sobre seguridad y funciones del firmware](/es/hardware/firmware/#firmware-updates-and-capabilities). Una copia de seguridad por sí sola no demuestra que puedas volver a una versión anterior o recuperar el acceso. Si decides pausar las actualizaciones automáticas en un **WF1589T**, esto desactiva su actualizador; `pm enable` vuelve a activarlo:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
La aplicación de actualización cambia según el panel. El **WF1589T** utiliza `com.elclcd.otaupdater`; el **TPA10** no tiene un actualizador dedicado, así que vigila las actualizaciones enviadas por Tuya. Consulta [Notas por panel](#notas-por-panel).
:::

<span id="if-you-ever-need-to-restore"></span>

## Si alguna vez necesitas restaurar

La restauración escribe en el panel, así que, a diferencia de la copia, necesita un **cable USB a un ordenador** y el programa `rkdeveloptool`. Lleva un portátil al panel; puede que tengas que sacar el panel de la pared para acceder al puerto USB. La configuración inicial está en [Configurar rkdeveloptool](#configurar-rkdeveloptool). Comprueba el modelo del panel, la copia y si Android todavía arranca con una conexión ADB de red que funcione.

1. **¿Qué panel?** Para un NSPanel Pro 86P o 120P, utiliza las [herramientas específicas del modelo](#notas-por-panel); `rkdeveloptool` no es la vía adecuada. Para un TPA10 o WF1589T, continúa.
2. **¿Tienes una copia verificada**, con el tamaño de cada archivo comparado con `blockdev --getsize64`? Si no, detente y haz una primero. Sigue los pasos de copia de solo lectura indicados arriba.
3. **¿Android todavía arranca?** Si arranca y puedes conectarte por ADB de red, utiliza la vía admitida en modo Loader que aparece abajo: `adb reboot loader`, confirma `Loader` con `rkdeveloptool ld`, restaura por nombre de partición con `wlx` y después reinicia con `rd`.
4. **Si Android no arranca**, detente. La entrada en Maskrom mediante hardware no se ha verificado en el TPA10 ni en el WF1589T, por lo que esta guía no ofrece un procedimiento de entrada. Un dispositivo que ya está en Maskrom aparece en `rkdeveloptool ld`, pero escribir desde Maskrom requiere un MiniLoader verificado y específico del modelo y de la memoria. Ningún panel documentado aquí dispone de uno. Usa Maskrom solo para observar: ejecuta `ld` para confirmar el modo y no ejecutes `db`, `wl`, `wlx`, `gpt`, `ul` ni `ef`. Una vía de escritura desde Maskrom queda fuera de lo documentado en esta guía, incluso con un loader probado en una unidad de repuesto.

**Android arranca y puedes conectarte por ADB de red.** Cambia a modo Loader por esa conexión y después vuelve a escribir la partición por USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Detente aquí a menos que `ld` muestre exactamente un dispositivo, ese dispositivo sea este panel y su modo sea `Loader`. Confirma también el nombre de la partición y que la imagen es la copia verificada de esa misma partición de este mismo panel. Solo entonces escríbela y reinicia:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**El panel no arranca.** Detente aquí. No se ha verificado cómo poner un TPA10 o WF1589T en Maskrom. Si un panel ya está en Maskrom, `rkdeveloptool ld` lo muestra, pero escribir desde Maskrom requiere primero un MiniLoader válido y específico del modelo y de la memoria, y todavía no se ha obtenido ni probado la restauración con ese archivo en estos paneles:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
El archivo sin procesar `idb_head.img` capturado durante la copia no sustituye a un MiniLoader de Rockchip. No lo renombres a `loader.bin` ni lo pases a `rkdeveloptool db`. Hasta que se extraiga u obtenga un loader, se autentique y se pruebe en una unidad de repuesto, solo se documenta la vía de restauración anterior en modo Loader, al que se entra por software.
:::

<span id="reference"></span>

## Referencia

Todo lo que sigue es información de contexto y consulta; no lo necesitas para hacer una copia.

<span id="setting-up-rkdeveloptool"></span>

### Configurar rkdeveloptool

Solo se necesita para [restaurar](#si-alguna-vez-necesitas-restaurar). `rkdeveloptool` es el reemplazo de código abierto de las antiguas herramientas Rockchip exclusivas de Windows. Se comunica con el panel por USB mediante [libusb](https://libusb.info), así que funciona en el portátil que ya tienes:

| Tu ordenador    | ¿Funciona?                                                         | Cómo                                                                                                                                                                                                 |
| --------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS           | Sí                                                                 | `brew install automake autoconf libusb` y después compilar como se indica abajo                                                                                                                      |
| Windows         | Sí, mediante [WSL2](https://learn.microsoft.com/windows/wsl/about) | Instala [`usbipd-win`](https://github.com/dorssel/usbipd-win), después usa `usbipd bind` y `usbipd attach --wsl` para pasar el dispositivo USB a Linux y compila dentro de WSL2 como se indica abajo |
| Linux           | Sí, de forma nativa                                                | Compila como se indica abajo; la regla udev `99-rk-rockusb.rules` concede acceso USB                                                                                                                 |
| Windows, nativo | Solo herramientas antiguas                                         | La antigua interfaz gráfica `RKDevTool.exe` y un controlador especial. Evita esta vía y utiliza WSL2                                                                                                 |

Compílalo con los mismos comandos en todas las plataformas:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<span id="docker-on-a-linux-host"></span>

#### Docker en un host Linux

En un host Linux puedes ejecutarlo desde un contenedor en lugar de compilarlo:

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

Docker Desktop en macOS y Windows no puede acceder a USB porque funciona en una máquina virtual, por lo que la vía del contenedor es exclusiva de Linux.

:::note
Con una conexión ADB de red que funcione en el puerto TCP 5555, puedes hacer una copia de un panel con root y cambiar a modo Loader sin USB. Los pasos de `rkdeveloptool` requieren USB y un portátil junto al panel.
:::

<span id="rkdeveloptool-commands"></span>

### Comandos de rkdeveloptool

De la ayuda de la propia herramienta; ejecuta `rkdeveloptool -h` para comprobar tu compilación:

| Comando                            | Finalidad                                                                                                                 |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Mostrar los dispositivos conectados y si cada uno está en modo `Loader` o `Maskrom`                                       |
| `rfi` / `rid` / `rcb`              | Leer información de la memoria flash, ID de flash y capacidad                                                             |
| `ppt`                              | Mostrar la tabla de particiones (nombres, [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) inicial y tamaño) |
| `rl <BeginSec> <SectorLen> <File>` | **Leer** un rango LBA en un archivo (copia en el ordenador)                                                               |
| `wl <BeginSec> <File>`             | Escribir un archivo en un LBA sin procesar (avanzado)                                                                     |
| `wlx <PartitionName> <File>`       | **Escribir** un archivo en una partición con nombre (restauración, la opción más segura)                                  |
| `db <Loader>`                      | Cargar un loader en un dispositivo en **Maskrom**                                                                         |
| `ul <Loader>`                      | Actualizar el loader de la memoria flash                                                                                  |
| `gpt <table>`                      | Escribir una tabla de particiones [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)                               |
| `ef`                               | Borrar la memoria flash                                                                                                   |
| `rd [subcode]`                     | Restablecer (reiniciar) el dispositivo                                                                                    |

<span id="why-these-panels-need-special-steps"></span>

### Por qué estos paneles necesitan pasos especiales

El TPA10 y el WF1589T utilizan SoC de [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (rk3566 y rk3576) y arrancan desde [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Esto no describe todos los paneles compatibles. En estos dos modelos los consejos habituales para Android no sirven porque:

- **No hay botones.** No pueden aplicarse las guías que dicen «mantén pulsados Bajar volumen y Encendido para [fastboot](https://en.wikipedia.org/wiki/Fastboot) o recuperación».
- **No es fastboot.** Rockchip utiliza su propio protocolo USB, _rockusb_, con dos [modos de flasheo](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader**, al que se entra por software con `adb reboot loader`, sin botones. Las restauraciones normales utilizan este modo.
  - **Maskrom**, un modo de rescate en la ROM del chip que funciona incluso con el gestor de arranque borrado. Arranca sin la RAM configurada, por lo que se necesita un MiniLoader válido y específico del modelo antes de acceder a las particiones. La cabecera sin procesar de la eMMC no es ese loader, y esta guía no ofrece un procedimiento de escritura desde Maskrom.

Relación entre los modos:

- **Android en funcionamiento.** Con root y una conexión ADB de red que funcione, puedes copiar las particiones en modo de solo lectura sin cambiar de modo. Por esa conexión, `adb reboot loader` pasa el panel a modo Loader.
- **Modo Loader.** `rkdeveloptool ld` indica `Loader`. `wlx` restaura una partición con nombre y `rkdeveloptool rd` vuelve a Android.
- **Modo Maskrom.** Solo se entra mediante hardware: el orificio del TPA10 es únicamente un candidato y el punto de prueba del WF1589T no se ha localizado. `ld` indica el modo y no escribe nada. Toda escritura (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) necesita un MiniLoader verificado y específico del modelo, que no se ha obtenido, por lo que no se documenta aquí.

**Loader es el único modo desde el que esta guía puede restaurar.** La entrada por software documentada requiere que Android arranque y una conexión ADB de red que funcione. Haz una copia mientras el panel funcione y todavía tengas acceso. La recuperación en Maskrom sigue sin un archivo loader verificado.

<span id="per-panel-notes"></span>

### Notas por panel

Las tablas de particiones se leyeron de unidades en funcionamiento.

**Tuya TPA10** (rk3566, Android 11, eMMC de 7.28 GB `mmcblk2`). Root con `su 0`. Puerto USB-C. Particiones: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Si ADB no está disponible, mantén pulsado el **botón físico inferior derecho** mientras conectas **solo la alimentación USB-C** (con el panel separado de la base de pared) para entrar en modo Rockchip Loader y usar `rkdeveloptool`. Un puerto USB con potencia insuficiente puede llevar a Maskrom con la pantalla en blanco. No te fíes del orificio hundido. Mantén pulsado el **botón físico inferior derecho** al encender desde la **base de pared** para entrar en Android Recovery (desde ahí, `adb reboot fastboot` lleva a fastboot). Nunca borres `vendor_storage` (contiene `tuya.uuid`, `tuya.key`, `tuya.fwkey` y `tuya.cmiit`) ni flashees conjuntos incompatibles de `boot`, `dtbo` y `vbmeta` entre revisiones de hardware TPA10 (como M2E y M3).

**Smatek S9E** (rk3566, Android 11). ADB por red en el puerto TCP 5555 se activa al arrancar tanto en `S9_Android_1.0.2` como en `S9_Android_1.1.0`, así que prueba `adb connect <ip>:5555` antes de intentar la recuperación por USB. El U-Boot de `1.0.2` conserva el mecanismo de recuperación `smatekrepair`/`user_reboot_count` que se activa tras 5 arranques interrumpidos, mientras que **el U-Boot de `1.1.0` elimina `smatekrepair`**. En `1.1.0`, `/system/bin/storage_detection.sh` escribe `--wipe_data` en `/cache/recovery/command` y reinicia en recuperación si el espacio libre de `/data` sigue por debajo de 100 MB y el arranque no termina en 180 s, así que deja margen de almacenamiento. Desconecta la alimentación de red antes de conectar USB-OTG y nunca borres `vendor_storage` (guarda el estado de los relés `ralaysave`), `security`, `trust` ni `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly no publica imágenes oficiales completas de recuperación de Rockchip y U-Boot de X2i/V2 no incluye el mecanismo de recuperación `smatekrepair` de 5 ciclos de alimentación. **Fallo de lectura a partir de 32 MiB:** por USB en modo Rockchip Loader, X2i (`Jenna`) devuelve silenciosamente relleno `0xCC` para cada sector a partir del LBA absoluto `65536` inclusive (`32.0 MiB`) y aun así termina con código 0. Esto trunca `boot` (en el LBA `51200`) tras 7 MiB y daña los volcados de `recovery`, `super`, `stback` y `userdata`. Verifica siempre los bytes de identificación y la estructura sin fiarte del código de salida y nunca escribas `security` ni `trust` de una unidad en otra.

**Electron WF1589T** (rk3576, Android 14, 58.24 GB eMMC `mmcblk1`). Root con `su 0`. Actualizador `com.elclcd.otaupdater`. Punto de prueba Maskrom aún no localizado. Particiones: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) y **Gen2 86** (RK3326-S, Android 11). Utiliza las herramientas establecidas de seaky en lugar de `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) y [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), que incluye restauración del firmware. Datos clave extraídos del análisis del firmware y de los hilos de incidencias de seaky:

- **Nunca borres las particiones de identidad ni de calibración:** conserva `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` y el almacenamiento Rockchip `vendor_storage` (`/dev/vendor_storage`). La posición **7** de `vendor_storage` contiene la cadena de licencia (los elementos 4 y 5 son las dos direcciones MAC), la **8** contiene el ID de producto (`SN-RKPX30-NSP-01`), la **11** la persistencia de los relés al encender en Gen 2 y la **15** el contador de 5 arranques de `smatekrepair`. Si lo borras, el panel arranca con una pantalla QR de fábrica en chino. Nunca vuelques particiones por la salida estándar de `adb shell dd` (el PTY convierte `\n` en `\r\n` y daña las imágenes. Usa siempre `dd` a un archivo y después `adb pull`). Nunca flashees archivos `.gbl` de la EFR32MG21 de Gen 1 en una radio EFR32MG24 de Gen 2. ([incidencia 1 de roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Actualización OTA por la red local desde el panel montado en la pared mediante `uncrypt`:** como `/data` no está cifrado, los paneles con root pueden aplicar ZIP OTA de fábrica por ADB de red sin USB. Ejecuta `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, escribe `--update_package=@/cache/recovery/block.map` en `/cache/recovery/command` y ejecuta `reboot recovery`. Esto conserva `/data`, ADB y Panel Assistant al pasar de `3.x` a `4.0.12` y luego a `4.9.x`. Consulta la [guía de firmware del NSPanel Pro](/es/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Recuperarse de la pantalla QR sin volver a flashear:** instala un lanzador por adb, conéctate al Wi-Fi, vuelve a abrir la aplicación eWeLink del panel y pulsa **<span lang="en">Activate</span>** unas cuantas veces. La licencia vuelve a aprovisionarse en línea y el panel se recupera. ([incidencia 9 de roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Cinco ciclos de apagado y encendido** (apagar al aparecer el logotipo de arranque de Sonoff, cinco veces) restablecen el panel de fábrica al firmware de su _partición de recuperación_, que suele ser la versión con la que se vendió. Por ejemplo, una unidad con 2.3 vuelve a 1.7 porque las actualizaciones inalámbricas no se escriben en la recuperación. ([incidencias 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) y [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) de roottool)
- **No se puede volver a una versión anterior** (una restricción OTA de Android). **El modo de desarrollador y root son permanentes** y sobreviven a un restablecimiento de fábrica; los dispositivos con root registrados en eWeLink también pierden permanentemente algunas funciones en la nube. ([incidencia 1 de roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Señales de una eMMC averiada:** un bucle de arranque en el que la retroiluminación se enciende y se apaga y la recuperación no responde, o un fallo de verificación al flashear un archivo que se sabe correcto. Cualquiera de ellos apunta a un fallo de la eMMC (o a un certificado del sistema borrado) y suele ser irrecuperable. ([incidencias 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) y [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12) de roottool)
- Un flasheo completo sin procesar utiliza **RKDumper y Rockchip AndroidTool** por USB en modo Maskrom; el PX30 necesita un ajuste del controlador USB. En modo de recuperación, adb identifica el panel como `product/model/device = px30_evb`, mostrado como `rockchipplatform … recovery`. ([incidencia 2 de roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [incidencia 87 de tools](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Bucle de recuperación en un NSPanel Pro 86 PW.** Un propietario informó de un bucle después de una actualización aparentemente automática. Con el panel visible como `recovery` en `adb devices -l` por USB, indicó que consiguió sacarlo del bucle ejecutando `adb reboot sideload` seguido de `adb sideload nspanel-pro-tools-2.1.0-release.apk`. No está claro si la recuperación instaló el APK. ([informe de recuperación del propietario](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Usa firmware para el modelo exacto.** Un propietario informó de que una actualización del 120P pasó la verificación en su NSPanel Pro, que parece haber sido un 86P. La recuperación revirtió la actualización durante la instalación. Seaky también advierte de que una actualización de Sonoff puede no instalarse o dejar una variante T6E diferente sin poder arrancar. ([informe de reversión de la actualización del 120P](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [debate sobre el firmware T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<span id="safety-notes"></span>

### Notas de seguridad

- Restaura por **nombre** de partición (`wlx`), no por sector sin procesar, para evitar errores manuales de desplazamiento. Confirma el nombre exacto de la partición, la imagen y el modelo del panel antes de escribir.
- Evita las escrituras sin procesar del disco completo (`wl` en el sector 0). Se ven afectadas por una peculiaridad de rockusb con un desplazamiento de `0x2000` sectores; utiliza `wlx` y `rl` por partición.
- No escribas `uboot`, `trust`, un loader ni una tabla de particiones sin una copia verificada, un MiniLoader autenticado y específico del modelo y un plan de restauración ya probado en una unidad de repuesto.
- Si puedes, ensaya una restauración en una unidad de repuesto antes de hacerla en un panel instalado en una pared.

<span id="open-gaps"></span>

### Aspectos pendientes

Se necesita ayuda para:

- Confirmar la **entrada en Maskrom** de cada panel: si el orificio del TPA10 es reinicio o Maskrom y dónde está el punto de prueba del WF1589T.
- Documentar cómo obtener o extraer el **archivo loader** de cada panel, el único requisito previo para el rescate en Maskrom.
- Una **prueba de inutilización y restauración** de principio a fin en una unidad de repuesto para validar los pasos de restauración.
