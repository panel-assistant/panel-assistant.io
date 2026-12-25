---
title: Enviar un volcado de firmware
description: Recopila por ADB un volcado de solo lectura del firmware de Android y súbelo de forma privada para ayudar a añadir compatibilidad con un nuevo panel de pared.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Envíanos el firmware de tu panel Android si Panel Assistant no es compatible con él. Haz lo mismo si faltan sensores, relés, botones, LED o el control del brillo.

El script solo lee datos del panel y no modifica nada en él. Omite tus archivos personales, contraseñas y cuentas, y elimina los números de serie y las direcciones de red que reconoce. Puede pasar por alto algunos números y direcciones, y sus informes pueden incluir el nombre de la aplicación abierta en el panel.

Para asegurarte, [revisa primero el archivo](#check-the-file-before-you-upload).

Solo el desarrollador de Panel Assistant puede abrir el archivo que subas. El servicio de almacenamiento lo elimina al cabo de 60 días, pero el desarrollador puede conservar una copia privada.

<a id="1-get-a-submission-key"></a>

## 1. Consigue una clave de envío

Envía un mensaje directo al desarrollador de Panel Assistant en [Discord](https://panel-assistant.io/go/discord) e indica la marca y el modelo de tu panel. Por defecto, la clave que recibas es válida durante **7 días** y permite **5 intentos de subida**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Conecta el panel por ADB

[Activa la depuración ADB](/es/install/prepare-a-panel/) y después [conecta el panel por USB o por la red](/es/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Antes de abrir el panel o conectar un cable USB, corta la corriente con el interruptor automático del circuito que alimenta el panel.** Nunca conectes el panel a la red eléctrica y al puerto USB del ordenador a la vez. Si tienes un Sonoff NSPanel Pro 120P, usa la conexión de red, ya que la conexión USB puede borrar sus aplicaciones y ajustes.

En macOS o Linux, [instala `adb`](/es/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) primero.

En Windows, ejecuta primero estos comandos en PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Después, abre **Git Bash** desde el menú Inicio y úsalo para ejecutar todos los comandos siguientes. No uses PowerShell ni el símbolo del sistema. El script del paso 3 también funciona en el Subsistema de Windows para Linux (WSL).

Comprueba que el panel aparezca en la lista:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Ejecuta el script

Sustituye `<KEY>` por tu clave. El script guarda un archivo `.tar` en la carpeta desde la que lo ejecutas, muestra la ruta completa del archivo y después lo sube:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

El archivo puede ocupar entre 500 MiB y 2 GiB. Si la conexión es lenta, envía un conjunto reducido de datos de unos 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Si falla la subida, [vuelve a subir el archivo guardado](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Revisa el archivo antes de subirlo

Completa primero el paso 2. Este comando guarda un único archivo `.tar` en tu equipo y no sube nada:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Extrae su contenido usando el nombre de tu archivo:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Lee los archivos `.txt` de `probe`, que contienen los datos leídos del panel. Los archivos comprimidos de `probe` y `fs` contienen la descripción del hardware del panel y los archivos del sistema. Después, [sube el archivo guardado](#upload-a-saved-file).

Si el panel ya tiene acceso root, [el script](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) también copia las particiones de arranque.

<a id="upload-a-saved-file"></a>

## Sube un archivo guardado

Usa el nombre de tu archivo y tu clave:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Este comando reinicia la subida sin volver a copiar datos del panel. Puedes usar la misma clave y cada reintento consume un intento de subida.
