---
title: Copia de seguridad y restauración del firmware
description: Haz una copia de seguridad por red de todas las particiones de un Tuya TPA10 o un Electron WF1589T con root, excepto userdata, y restaura una partición con rkdeveloptool.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Copia de seguridad y restauración del firmware
  order: 3
---

Haz una copia de seguridad de un **Tuya TPA10** o un **Electron WF1589T** con root por la red, sin cable USB. No uses estos comandos en ningún otro panel.

Esta página no incluye instrucciones para hacer una copia de seguridad completa de otros paneles. Las [notas por panel](#per-panel-notes) indican lo que se sabe sobre el NSPanel Pro, el Smatek S9E y los Shelly. Si el panel está bloqueado, prueba primero los pasos de [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Hacer la copia ahora

La copia de seguridad no incluye `userdata`, donde se guardan tus aplicaciones, ajustes y archivos.

1. [Instala adb y conéctate al panel](/es/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) por la red, en el puerto TCP 5555. El firmware o el ajuste **Mantener ADB desactivado** del panel pueden bloquear la conexión.
2. Ejecuta `adb shell su 0 id`. Debe mostrar `uid=0`, lo que significa que tienes acceso root. Si no es así, consulta la página del [TPA10](/es/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) o del [WF1589T](/es/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Comprueba que el panel tenga espacio libre suficiente para la partición más grande, sin contar `userdata`.
4. Introduce la dirección del panel en la primera línea. Después, ejecuta el script en `bash` en Linux o macOS (en un Mac, escribe primero `bash`). No se ha probado en Windows:

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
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
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. Espera a que aparezca la última línea, que empieza por `all`. Sin ella, la copia de seguridad no está completa.
6. Guarda la carpeta en un lugar seguro.

Si el script se detiene, lee el último mensaje. Si falla la copia, puede quedar un archivo `.img` en `/sdcard` en el panel. Elimínalo una vez resuelto el problema.

<a id="stop-unwanted-updates"></a>

## Detener actualizaciones no deseadas

Al pausar las actualizaciones, también te quedas sin las correcciones de seguridad que incluyen. [Valora esas correcciones frente al acceso que podrías perder](/es/hardware/firmware/#firmware-updates-and-capabilities). Una copia de seguridad no demuestra que puedas volver a una versión anterior o recuperar el acceso.

Para pausar las actualizaciones en un **WF1589T**, primero [instala adb y conéctate al panel](/es/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Después, desactiva el actualizador:

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Para deshacer este cambio, vuelve a definir `IP` si has abierto una nueva ventana de terminal y ejecuta:

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

Las actualizaciones del **TPA10** llegan a través de `com.smartos.xinch.hardware` y `com.smartos.xinch.setting`, que también controlan otras funciones del panel, incluidos los botones físicos. Deja ambos paquetes habilitados a menos que adb funcione de forma fiable y tengas [una alternativa a los botones](/es/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). De lo contrario, puedes perder el acceso al panel.

En un **NSPanel Pro 86P o 120P** con la versión `4.0.12`, ve a **Ajustes → Acerca de → Bloquear actualizaciones de firmware** en el panel.

Este sitio no incluye instrucciones para pausar las actualizaciones en el NSPanel Pro Gen2 86, el Smatek S9E ni el Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Si alguna vez necesitas restaurar

Estos pasos solo sirven para un TPA10 o un WF1589T. Necesitas un portátil y un cable USB.

:::danger
La restauración es experimental. Nadie ha demostrado todavía una recuperación completa en un panel de repuesto. Si puedes, pruébala primero en uno de repuesto. Nunca escribas `uboot`, `trust`, un cargador de arranque ni una tabla de particiones, aunque procedan de tu propia copia de seguridad.
:::

1. Comprueba que tienes una copia de seguridad completa de este mismo panel. Si no la tienes, [haz una](#back-up-now) si Android todavía arranca. Si no tienes copia y Android no arranca, detente.
2. [Configura rkdeveloptool](#setting-up-rkdeveloptool) en el portátil.
3. Pon el panel en modo Loader:
   - **Android arranca y ADB funciona por la red:** ejecuta este comando. Si has abierto una nueva ventana de terminal, asigna primero a `IP` la dirección del panel.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **El TPA10 no arranca o ADB no funciona por la red:** separa el panel de la base de pared. Mantén pulsado el **botón físico inferior derecho** mientras conectas **solo la alimentación USB-C** y no pulses el botón situado dentro del pequeño orificio. Un puerto USB con potencia insuficiente puede hacer que el panel arranque en modo Maskrom con la pantalla en blanco.
   - **El WF1589T no arranca o ADB no funciona por la red:** detente aquí. Esta guía no ofrece una forma de ponerlo en modo Loader en esas condiciones.

4. Con el panel conectado al portátil por USB, comprueba el modo:

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Detente a menos que aparezca únicamente este panel y esté en modo `Loader`. Si aparece `Maskrom`, no ejecutes `db`, `wl`, `wlx`, `gpt`, `ul` ni `ef`. Para escribir en ese modo se necesita un archivo de cargador de arranque que aún no se ha encontrado ni probado para estos paneles.

5. Lee las [notas](#per-panel-notes) de tu panel. Comprueba el nombre de la partición y asegúrate de que la imagen sea la copia de esa partición de este mismo panel.

   Este ejemplo se ejecuta en la carpeta de la copia de seguridad y restaura `boot`:

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Si falla la escritura, no reinicies el panel. Escribe siempre por nombre de partición con `wlx`. No uses `wl` para escribir el disco completo, porque puede colocar los datos en el lugar equivocado.

<a id="reference"></a>

## Referencia

<a id="setting-up-rkdeveloptool"></a>

### Configurar rkdeveloptool

1. Prepara el ordenador:
   - **macOS:** ejecuta `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian o Ubuntu):** ejecuta `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** instala [WSL2](https://learn.microsoft.com/windows/wsl/about) y [`usbipd-win`](https://github.com/dorssel/usbipd-win). Pasa la conexión USB del panel a Linux con `usbipd bind` y después `usbipd attach --wsl`. Dentro de WSL2, ejecuta el comando de Linux indicado arriba.
2. Compila la herramienta:

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Notas por panel

**Tuya TPA10** (rk3566, Android 11, eMMC de 7.28 GB `mmcblk2`)

- Para entrar en el modo de recuperación de Android, mantén pulsado el **botón físico inferior derecho** al encender el panel desde la **base de pared**.
- Nunca borres `vendor_storage`. Contiene `tuya.uuid`, `tuya.key`, `tuya.fwkey` y `tuya.cmiit`.
- Nunca mezcles imágenes de `boot`, `dtbo` y `vbmeta` de distintas revisiones de hardware, como M2E y M3.

**Electron WF1589T** (rk3576, Android 14, eMMC de 58.24 GB `mmcblk1`)

- Aún no se ha localizado el punto de prueba de Maskrom.

**Smatek S9E** (rk3566, Android 11)

- Prueba `adb connect <ip>:5555` antes de usar USB. ADB por red se activa al arrancar tanto en `S9_Android_1.0.2` como en `S9_Android_1.1.0`.
- En `1.0.2`, cinco arranques interrumpidos activan el modo de recuperación. En `1.1.0` se eliminó esta función.
- En `1.1.0`, deja más de 100 MB libres en `/data`. Por debajo de ese límite, el panel borra `/data` si no termina de arrancar en 180 segundos.
- Desconecta la alimentación de la red eléctrica antes de conectar el USB.
- Nunca borres `vendor_storage`, `security`, `trust` ni `baseparameter`. `vendor_storage` contiene el estado guardado de los relés.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 y D1; Android 11)

- Shelly no publica imágenes completas de recuperación y cinco ciclos de apagado y encendido no activan el modo de recuperación en el X2i.
- No te fíes de una copia de seguridad de un X2i leída por USB en modo Loader. Todo lo que se lee después de los primeros 32 MiB son datos de relleno, sin que se indique ningún error.
- Nunca escribas `security` ni `trust` de otro panel.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) y **Gen2 86** (RK3326-S, Android 11)

No uses `rkdeveloptool`. En un 86P o 120P en el que Android todavía arranca, [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) de seaky instala actualizaciones oficiales de Sonoff. No está documentado su uso para restaurar una copia de seguridad ni para el Gen2 86.

- **Actualizar por la red:** en un panel con root, sigue los pasos de [Flashear un panel](/es/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440), probados en un 120P hasta la versión `4.4.0`. Si usas una compilación posterior, pruébala primero en un panel que puedas recuperar.
- **Usa firmware para el modelo exacto.** Un propietario informó de que una actualización del 120P pasó la verificación en lo que parece haber sido un 86P, pero después [se revirtió](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky advierte de que una actualización de Sonoff puede no instalarse o impedir que arranque [otra variante del T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643).
- **No pases de la versión 3.5.0 o posterior a una anterior a la 3.0.0.** Seaky [advierte de que nunca debes hacerlo](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). No des por hecho que el panel rechazará un paquete anterior.
- **Nunca borres** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` ni `vendor_storage`. Contienen datos de identidad y calibración. Si borras `vendor_storage`, el panel se queda [en una pantalla de fábrica en chino con un código QR](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Nunca flashees un archivo `.gbl` de una EFR32MG21 de Gen 1** en una radio EFR32MG24 de Gen 2.
- **Copiar una partición:** usa `dd` para guardarla en un archivo en el panel y después ejecuta `adb pull`. Enviar la salida de `dd` directamente por `adb shell` daña la imagen.
- **El modo de desarrollador y el acceso root son permanentes**, incluso después de un restablecimiento de fábrica. Los paneles con root registrados en eWeLink también [pierden para siempre algunas funciones en la nube](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Panel bloqueado en la pantalla QR:** instala un lanzador por adb y conéctate al Wi-Fi. Vuelve a abrir la aplicación eWeLink del panel y [pulsa **Activar** unas cuantas veces](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Apagar el panel cinco veces cuando aparece el logotipo de Sonoff lo restablece de fábrica.** Vuelve al firmware de recuperación, que suele ser la versión con la que se vendió. (Incidencias [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) y [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) de roottool)
- **Bucle de recuperación en un 86 PW:** un propietario ejecutó por USB `adb reboot sideload` y después `adb sideload nspanel-pro-tools-2.1.0-release.apk`. [Informó de que así consiguió sacar el panel del bucle](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). No está claro si el modo de recuperación instaló la aplicación.
- **Una actualización no pasa la verificación:** comprueba el espacio libre y asegúrate de que se haya copiado el archivo correcto por completo. Si un archivo correcto sigue sin pasar la verificación, es posible que [se haya borrado un certificado del sistema o esté fallando el almacenamiento](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Bucle de reinicios en el que la retroiluminación se enciende y se apaga y el modo de recuperación no responde:** probablemente haya fallado el almacenamiento. En estos casos, [el panel suele ser irrecuperable](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Reflasheo en bruto:** se usan RKDumper y Rockchip AndroidTool por USB en modo Maskrom. El PX30 requiere un cambio de controlador USB. ([Incidencia 2 de roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [incidencia 87 de tools](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
