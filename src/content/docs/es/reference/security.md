---
title: Modelo de seguridad
description: Cómo limitar el acceso a un panel, qué servicios abre la app del panel en tu red y cómo se protege cada componente.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Mantén el panel en una red de confianza y usa el router o el cortafuegos para [limitar qué dispositivos pueden acceder a él](/es/manage/panel-security/#put-the-panel-on-a-separate-network).

El servicio web del panel usa HTTP sin cifrar. Un dispositivo de tu red puede acceder a él sin iniciar sesión.

Después, revisa estos ajustes:

- **[API REST antigua](/es/reference/api/#the-rest-api-is-deprecated)**: desactivada por defecto con la app del panel 1.1 cuando Panel Assistant 1.1 administra el panel.
- **Permitir la instalación de APK en este panel**: activado por defecto. Desmarca la casilla para desactivar **Instalar un APK**.
- **ADB por red**: este ajuste está desactivado por defecto, pero una instalación nueva por USB intenta abrir ADB en el puerto 5555. Si el propio firmware del panel abre ADB, permanece abierto.
- **[Asistente de voz](/es/manage/voice-assistant/#turn-it-on)**: en muchos paneles con micrófono, se inicia activado y queda a la escucha de una palabra de activación.
- **Mantener ADB desactivado**: desactivado por defecto, disponible en paneles compatibles con acceso root. Cierra ADB mientras el panel está conectado a Home Assistant. ADB puede volver a abrirse si se pierde la conexión.

<a id="who-the-panel-trusts"></a>

## En quién confía el panel

- **Panel Assistant**: las solicitudes usan la conexión autenticada del panel con Home Assistant y requieren permisos de administrador en Home Assistant.
- **Tu red local**: el servicio web no tiene token de API ni lista de dispositivos permitidos. La lista de direcciones IP permitidas de Home Assistant y `ip_ban` no se aplican a este servicio.
- **Software del panel**: el panel confía en las apps ya instaladas. Quedan fuera del alcance los atacantes con acceso root o a los archivos, así como el cifrado de las credenciales almacenadas.

<a id="what-the-panel-opens"></a>

## Qué abre el panel

| Superficie                                                           | Exposición                                                                                                                                                                                                                                                                                                                                                        | Límites                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Servicio web** (predeterminado `:8888`)                            | Todas las interfaces (`::`, IPv4 e IPv6), sin autenticación, HTTP sin cifrar                                                                                                                                                                                                                                                                                      | Consulta las [comprobaciones del navegador](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Depuración remota de WebView** (relé de DevTools, CDP) `:9222`     | Desactivada hasta que se inicia desde las páginas del panel. Entonces escucha en `0.0.0.0` sin autenticación                                                                                                                                                                                                                                                      | Acceso completo a la sesión del panel de control mientras está activa.                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **RTSP de la cámara** `:8554`                                        | En todas las interfaces, sin autenticación. Abierto mientras la cámara está activada. La cámara está desactivada por defecto. A partir de 1.1.0-rc2, los paneles con altavoz también abren este puerto para llamadas una vez conectados a Panel Assistant, independientemente del ajuste Cámara, y lo mantienen abierto hasta que los elimines de Panel Assistant | Vídeo H.264 y audio ambiental opcional cuando se permite el acceso al micrófono. La captura requiere un indicador visible de cámara en uso. Al activar la entidad de cámara de Home Assistant, se solicita aprobación en el panel. **Configurar** es otra forma de activar la cámara. Con la cámara desactivada, no hay imagen. En las llamadas, el panel reproduce la voz que recibe y solo envía el sonido de la habitación después de que alguien pulse **Responder** en el propio panel. |
| **ADB por red** `5555`                                               | Ajuste desactivado por defecto, pero una instalación nueva por USB intenta abrirlo. Mientras está activo, queda abierto a la red local                                                                                                                                                                                                                            | Android también puede abrir la depuración inalámbrica emparejada en un puerto TLS dinámico.                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Demonio auxiliar root** (socket UNIX abstracto `@hapaneld-helper`) | Solo la app ha-paneld y root                                                                                                                                                                                                                                                                                                                                      | Consulta [Demonio auxiliar root](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Servicio de accesibilidad**                                        | La app lo activa cada vez que se inicia                                                                                                                                                                                                                                                                                                                           | Lee el contenido de las ventanas, captura pulsaciones de teclas y envía toques. Toma capturas de pantalla en Android 11 o posterior. Gestiona la selección limitada de HOME y la confirmación de actualización de la propia app.                                                                                                                                                                                                                                                             |
| **Llamadas a `su`**                                                  | Dentro de la app                                                                                                                                                                                                                                                                                                                                                  | El regulador de la CPU se comprueba con un patrón y el rol de Zigbee con una lista de valores permitidos.                                                                                                                                                                                                                                                                                                                                                                                    |

<a id="what-the-web-service-can-do"></a>

## Qué puede hacer el servicio web

Mientras la **API REST** está desactivada, las páginas web son de solo lectura desde otros dispositivos.

- **Cambiar la dirección de Home Assistant**: se borra la credencial almacenada salvo que se proporcione una nueva al guardar el cambio. El cambio puede interrumpir la conexión.
- **Reproducir contenido multimedia**: cualquier URL HTTP o HTTPS. HTTPS usa el almacén de confianza de la plataforma y las comprobaciones habituales del nombre de host. Con Panel Assistant 1.1 y la app del panel 1.1, el panel también confía en el certificado de tu propia instancia de Home Assistant.
- **Cambiar el perfil**: guardar, activar o revertir un perfil puede cambiar los controladores y las capacidades del hardware tras reiniciar el servicio.
- **Ofrecer datos de diagnóstico**: `GET /diag` devuelve información sobre el dispositivo y sus capacidades.
- **Ver y controlar la pantalla**: mediante root, el demonio auxiliar o el servicio de accesibilidad. Las capturas de pantalla mediante accesibilidad requieren Android 11 o posterior.
- **Instalar componentes**: compilaciones de ha-paneld o de la versión mínima de la app móvil de Home Assistant con un firmante predefinido.
- **Instalar un APK**: permite instalar otras apps desde un archivo subido o un enlace `https`. Requiere root o el demonio auxiliar. Estas apps no tienen un firmante predefinido, así que comprueba el firmante que se muestra antes de instalarlas.
- **Crear y restaurar copias de seguridad**: una copia completa puede contener secretos de configuración. Con root o el demonio auxiliar, también puede incluir los datos de inicio de sesión de la app móvil de Home Assistant si seleccionas esa opción. Usa el formato cifrado `.hpb`.

<a id="browser-checks"></a>

## Comprobaciones del navegador

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) protege frente a la falsificación de solicitudes entre sitios (CSRF) y los ataques de reasignación de DNS.

- **Cambios** (`POST`, `PUT`, `PATCH`, `DELETE`): el valor no vacío de `Origin` o, en su defecto, el de `Referer` debe coincidir con el `Host` de la solicitud. Si se envía alguna de estas cabeceras, se rechaza la solicitud si falta `Host` o no se puede leer el origen. Las solicitudes sin ninguna de las dos cabeceras superan la comprobación, como las de curl y `rest_command` de Home Assistant.
- **Comprobación de host**: se aplica a todos los métodos HTTP. Se aceptan las solicitudes sin cabecera `Host` y las que usan los siguientes nombres. Los demás se rechazan, así que en esos casos usa la dirección IP del panel.
  - Direcciones IP, `localhost` y `*.local` (mDNS).
  - El nombre de host y el nombre de dispositivo del propio panel, solos o con el dominio de búsqueda de tu red.
  - Los nombres incluidos en `http_allowed_hosts`.
- **`GET` activos** (captura, subproceso, muestreo o actualización de red): se rechaza la solicitud si `Sec-Fetch-Site` tiene el valor `cross-site` o `same-site`.
  - En los demás casos, si se proporciona `Origin` o `Referer`, debe coincidir con el host.
  - Se rechazan las solicitudes que parecen proceder de un navegador si no incluyen ninguna de esas cabeceras. Las automatizaciones sin cabeceras superan la comprobación.
- **`GET` normales**: solo se aplica la comprobación de host.

<a id="root-helper"></a>

## Demonio auxiliar root

- **Quién puede llamarlo**: ambos extremos comprueban los identificadores de usuario (`SO_PEERCRED`). El servidor debe ser root y el cliente debe ser ha-paneld o root. Se rechaza un shell ADB normal.
- **Comandos**: los comandos normales se limitan a una lista de permitidos y se filtran sus caracteres. Un comando administrativo, disponible solo para los clientes anteriores, permite ejecutar cualquier programa como root con límites de tiempo y de salida.
- **Inicio de sesión de la app móvil de Home Assistant**: la copia de seguridad y la restauración se limitan a un paquete de la lista de permitidos y a archivos fijos.

<a id="downloads"></a>

## Descargas

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) descarga APK exclusivamente por HTTPS, incluidas todas las redirecciones. Después, la comprobación del firmante y del paquete impide instalar un APK sustituido, salvo al usar **Instalar un APK**.

Para las actualizaciones de WebView, la URL HTTPS, la versión, la suma de comprobación y el hash del firmante se incorporan a la app al compilarla. Una actualización que inicies solo se ejecuta si son compatibles el proveedor instalado, el firmante, la versión de Android, la ABI y la vía de instalación.

<a id="profiles"></a>

## Perfiles

Los archivos de perfil se tratan como datos no fiables. Solo pueden seleccionar controladores compilados en ha-paneld. No pueden otorgar permisos ni contener comandos de shell, operaciones del demonio auxiliar, código nativo ni scripts.

- **Panel Assistant 1.1**: **Comprobar** valida el archivo, pero no avisa de los ajustes de riesgo. [Revísalos](/es/reference/profiles/architecture/#before-you-save-or-activate) antes de guardar, porque al hacerlo puedes actualizar todos los paneles que siguen el perfil.
- **Página Perfil de la versión 1.0**: la vista previa destaca las declaraciones de riesgo. El YAML que guardes debe coincidir exactamente con el de la vista previa y se almacena como una revisión inmutable. Después, activas esa revisión exacta con su hash.
- **Inicio**: si algo falla, la app vuelve a la última revisión que funcionó correctamente.
- **Hardware**: cada controlador valida los parámetros que afectan a la seguridad. Las declaraciones nunca sustituyen a las comprobaciones en tiempo real de root, del demonio auxiliar o del hardware.

Consulta la [arquitectura de perfiles](/es/reference/profiles/architecture/).
