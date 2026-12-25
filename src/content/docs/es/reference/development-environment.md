---
title: Entorno de desarrollo
description: Las herramientas para compilar la aplicación del panel, las opciones con Docker y devcontainer y lo que debes saber sobre la firma si mantienes un fork.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Compila ha-paneld por tu cuenta solo si quieres contribuir al proyecto o ejecutar un fork. Para explorar el código fuente, consulta el [recorrido por el código en DeepWiki](https://deepwiki.com/panel-assistant/android).

Si tu panel tiene la aplicación oficial, [cámbiala](#switch-between-the-official-app-and-your-own-build) para instalar tu propia compilación.

<a id="toolchain"></a>

## Herramientas

En macOS o Windows, usa [Docker](#docker) o el [devcontainer](#devcontainer). Para compilar sin ellos, usa un ordenador con Linux y un procesador Intel o AMD de 64 bits. Instala:

- **JDK 17**
- Python 3
- Un SDK de Android con **plataforma 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 y CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Con Docker instalado, el script de [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) ejecuta la compilación en un contenedor.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Para ejecutar el script dentro de un contenedor que usa un demonio de Docker externo, lee primero la nota sobre `HOST_WORKDIR` en `build.sh`.

En un ordenador ARM, como un Mac con chip de Apple, usa el devcontainer en su lugar. El software de contenedores debe poder ejecutar programas Intel (x86-64), por ejemplo mediante Rosetta.

## Devcontainer

Abre el repositorio en VS Code, elige **Reabrir en contenedor** y ejecuta los comandos de [Herramientas](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Medir el rendimiento del panel de control desde un ordenador

Para el uso cotidiano, consulta [Rendimiento](/es/manage/performance/). Para comparar un panel de control con y sin filtro de entidades, usa una copia local del [repositorio de ha-paneld](https://github.com/panel-assistant/android).

No puedes hacerlo si la opción **Filtrado de entidades** no aparece en la página **Configurar** del panel. En ese caso, Panel Assistant 1.1 gestiona el filtro y no hay forma de desactivarlo.

Si el panel tiene la versión 1.1 de la aplicación y lo gestiona Panel Assistant 1.1, debes activar la **API REST**. De lo contrario, el script recibe un error HTTP 403. Mientras la **API REST** esté activa, cualquiera que esté en tu red podrá usar la API sin contraseña.

1. Si tu panel necesita la **API REST**, actívala en **Configurar**, **Sistema**. Usa el propio panel o Panel Assistant. No uses la página web del panel desde otro ordenador.
2. Activa **Filtrado de entidades** en la página **Configurar** y espera a que se recargue el panel de control. Abre la vista que quieras medir y ejecuta este comando con la dirección de tu panel:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Desactiva **Filtrado de entidades** y espera a que se recargue el panel de control. El script no detecta los cambios de vista, así que mantén la misma vista y carga de trabajo y ejecuta:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Compara los dos resultados:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Devuelve **Filtrado de entidades** a su estado anterior. Si activaste la **API REST** para esta prueba, vuelve a desactivarla.

Cada ejecución dura tres minutos por defecto, con 30 segundos de calentamiento y consultas cada 10 segundos. El script nunca sobrescribe un archivo de salida existente. Su primera petición puede crear una clave privada de instalación en la aplicación del panel.

Se rechaza una ejecución si:

- el modo de filtrado esperado no está activo o el filtrado pasa al modo de reserva;
- cambia la revisión del filtro, la generación del renderizador, la compilación o la configuración durante la ejecución;
- se conservan menos de tres muestras en total, menos de tres muestras de uso de CPU del panel completo o menos de tres muestras de uso de CPU del renderizador nativo.

El archivo de resultados indica los motivos exactos. La comparación también puede rechazarse si cambia el panel, la instancia de Home Assistant, el panel de control o algún ajuste relevante.

Las mediciones del navegador con más de 15 segundos de antigüedad se marcan como bloqueadas y se excluyen de los resúmenes.

El recuento de entidades sin filtrar es el último sincronizado, no un recuento en tiempo real.

El JSON omite las URL del panel y de Home Assistant, el ID del panel, la ruta del panel de control y los ID de las entidades.

<a id="signing"></a>

## Firma

Las compilaciones de depuración no requieren configurar la firma. Usan el `debug.keystore` incluido en el repositorio o tu propia clave si `keystore.properties` proporciona una. Las versiones oficiales usan la clave privada del proyecto.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Cambiar entre la aplicación oficial y tu propia compilación

Android rechaza las actualizaciones firmadas con una clave distinta. Para cambiar entre una versión oficial, una versión firmada con tu propia clave de publicación y una compilación de depuración, primero debes desinstalar la aplicación.

1. Haz una copia de seguridad `.hpb` completa y cifrada con **Descargar copia de seguridad** en **Instalar → Copia de seguridad y restauración**. Comprueba que se haya guardado el archivo. La desinstalación elimina los perfiles, el estado aprendido y el historial.
2. Lee la sección de tu panel en [Antes de quitar ha-paneld](/es/manage/removal-risks/).

   En algunos paneles, tras la desinstalación ya no hay forma de acceder a los ajustes de Android ni a la depuración por red. En ese caso, puede que necesites un método de recuperación para reinstalar la aplicación.

3. En Home Assistant, selecciona **Configurar → Quitar de este panel**. No reinicies el panel hasta que hayas instalado la otra compilación.

   Si prefieres desinstalar por ADB, ejecuta ambos comandos:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   El primero retira el acceso de administrador del dispositivo, que impide la desinstalación. Omítelo si la aplicación no está activa como administrador del dispositivo. Si `pm uninstall` devuelve `DELETE_FAILED_DEVICE_POLICY_MANAGER`, ejecuta el primer comando, espera un segundo y vuelve a intentarlo.

4. Instala la otra compilación y [restaura la copia de seguridad](/es/manage/updates-and-recovery/) desde **Instalar → Restaurar**. El panel vuelve a aprender su catálogo de entidades y sus historiales de proximidad y condiciones ambientales.

Para volver a la compilación anterior, repite estos pasos con una copia de seguridad nueva. Para la aplicación oficial, consulta [Reinstalar este panel](/es/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Firmar tus propias compilaciones

1. Crea una clave:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Copia [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) a `keystore.properties` y rellénalo. A partir de entonces, `assembleRelease` firma el APK con la clave de publicación.

Un fork que publique versiones etiquetadas mediante GitHub Actions también debe:

- proporcionar la misma clave mediante los secretos del repositorio en lugar de `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` y `ANDROID_KEY_PASSWORD`;
- sustituir la huella SHA-256 del certificado de firma oficial por la suya en todos los lugares del repositorio donde aparezca (busca `ac619330`);
- cambiar `RELEASE_REPOSITORY` en `.github/workflows/release.yml` para que apunte a su propio repositorio.

El flujo de publicación rechaza cualquier APK firmado con otra clave.

:::danger
Nunca incluyas `keystore.properties` ni el archivo `.jks` en un commit (ambos están en gitignore). Guarda una copia de seguridad del almacén de claves y de su contraseña. Sin ellos, nunca podrás volver a actualizar tus propias compilaciones sin desinstalarlas primero.
:::
