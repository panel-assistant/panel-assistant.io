---
title: Pruebas y resolución de problemas de los perfiles
description: Cómo probar un perfil de panel en hardware real, qué registrar y cómo recuperar el panel si el perfil no funciona bien.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Prueba el perfil por etapas en un panel que puedas ver y tocar. La validación solo comprueba que el archivo se pueda leer de forma segura, no que describa correctamente tu panel.

<a id="before-activation"></a>

## Antes de la activación

Durante las pruebas de un perfil, no reinicies un panel remoto, no desinstales software de él ni lo flashees. Tras un reinicio, es posible que un panel bloqueado con PIN no inicie ha-paneld hasta que alguien lo desbloquee.

1. Abre los controles de perfil correspondientes a tu versión:
   - **App del panel 1.0:** abre la página **Perfil** del panel.
   - **Panel Assistant 1.1 con la app del panel 1.1:** abre **Todos los paneles** → **Perfiles**. Elige el panel en **Herramientas del panel** y abre **Recuperación**.
2. Comprueba que el perfil actual funciona y a qué perfil puedes volver.
3. Conserva copias exactas del YAML de la revisión activa y de la nueva.
4. Comprueba que puedes abrir la [página local del panel](/es/home-assistant/connect-a-panel/#open-the-status-page) y que hay un panel de control normal configurado.

<a id="staged-test-sequence"></a>

## Secuencia de pruebas por etapas

<a id="stage-1-identity-and-matching-only"></a>

### Etapa 1. Solo identidad y coincidencia

1. Empieza con los metadatos, los requisitos y las [reglas de coincidencia exacta](/es/reference/profiles/format/#match-rules). Omite el hardware opcional.
2. Comprueba el YAML sin activarlo.
   - **1.0:** impórtalo y valídalo.
   - **1.1:** elige el panel en **Comprobar en** y selecciona **Comprobar**.
3. Confirma que tu panel coincide y que los paneles similares no coinciden, especialmente los que comparten un modelo de referencia Rockchip. Asigna una prioridad de rama menor a cualquier grupo de reglas alternativas amplias y comprueba que la regla exacta de otro producto prevalezca sobre ese grupo.
4. Guarda el perfil y empieza a usarlo.
   - **1.0:** guarda una revisión local inactiva y después actívala.
   - **1.1:** guarda un perfil independiente y después asígnalo al panel de prueba. Si guardas cambios en un perfil compartido, pueden actualizarse todos los paneles que lo siguen.
5. Confirma que se ejecuta la revisión prevista y que las funciones básicas siguen funcionando.
6. Comprueba que puedes volver al perfil anterior.
   - **1.0:** usa **Revertir**.
   - **1.1:** busca el panel en **Tus paneles** y elige su perfil anterior o **Automático**.

En la versión 1.1, **Volver al último perfil que funcionaba** no está disponible mientras el panel o el tipo de panel tenga un perfil asignado. En ese caso, sigue el paso 6.

<a id="stage-2-standard-android-capabilities"></a>

### Etapa 2. Capacidades estándar de Android

Añade los datos de la pantalla y los sensores, y las funciones habituales de Android. Comprueba el brillo, el audio, la navegación, el panel de control, los sensores de luz y proximidad y el informe de capacidades.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Etapa 3. Candidatos pasivos y evidencias de solo lectura

Añade las rutas candidatas o variantes de firmware que respalden los diagnósticos pasivos. Compara los resultados declarados con los obtenidos en el panel. Que un nombre aparezca en el firmware no basta como prueba. El panel debe exponer ese recurso y permitir su uso.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Etapa 4. Un control de hardware visible para el usuario cada vez

Prueba un solo LED, botón, relé o control de pantalla por revisión. Mantén una vía de recuperación que no dependa del nuevo control.

- **Apagado de la pantalla:** comprueba primero que puedes reactivar el panel al tocar la pantalla o pulsar un botón físico. No basta con poder reactivarlo desde Home Assistant o por proximidad.
- **Botones y otras entradas:** confirma el nodo de eventos, el tipo, el código y qué ocurre al pulsar y soltar. Comprueba si la captura exclusiva de la entrada bloquea alguna acción esencial de Android. Nunca captures en exclusiva una entrada de encendido o navegación basándote solo en su número de evento.
- **Relés y hardware conectado a la red eléctrica:** permanece junto al panel y usa una carga de prueba eléctricamente segura. Comprueba tanto el apagado como el encendido. Nunca des por hecho que hay un relé solo por la presencia de nodos de sysfs.

<a id="stage-5-authority-dependent-behaviour"></a>

### Etapa 5. Comportamiento según los permisos disponibles

Prueba una vía de acceso root o mediante un auxiliar solo cuando todo lo anterior funcione. Comprueba que la vía esté disponible. Después, prueba qué ocurre si falta el auxiliar, se deniega `su`, no se puede acceder a un nodo o la lectura de comprobación devuelve una respuesta mal formada. En todos los casos, el fallo debe ser seguro.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Etapa 6. Reinicio, actualización y recuperación

1. Para reiniciar ha-paneld, cambia al perfil anterior y vuelve al actual. Reinicia el panel solo si estás junto a él y es seguro hacerlo.
2. Confirma que vuelve a cargarse la revisión seleccionada, que se informa de la pérdida de permisos y que la página local del panel sigue disponible si falla un sondeo del controlador.
3. Confirma que los cambios en las capacidades añaden entidades nuevas a Home Assistant y eliminan las antiguas.

<a id="what-to-record"></a>

## Qué registrar

Los diagnósticos de `http://<panel-ip>:8888/diag` muestran la identidad, las versiones y las capacidades del panel.

- fabricante y modelo del panel, y cadena exacta de versión del producto de Android;
- ID del perfil, versión, revisión y hash de contenido;
- versión de ha-paneld;
- versión de Android y ABI;
- vía de acceso realmente disponible: Android estándar, un auxiliar, el `su` del fabricante o la alternativa declarada;
- datos de diagnóstico que respalden la elección del controlador;
- resultado físico y resultado de la recuperación;
- versiones de firmware probadas y versiones importantes que no se hayan probado;
- cualquier capacidad ausente, denegada o con funcionamiento degradado.

No publiques direcciones ni ID de los paneles, datos de Wi-Fi ni credenciales de MQTT. Omite las URL y los tokens de Home Assistant, el contenido de los paneles de control y los datos privados de las aplicaciones.

<a id="troubleshooting"></a>

## Resolución de problemas

<a id="the-panel-is-dark-or-unresponsive"></a>

### El panel se queda a oscuras o no responde

Detén las pruebas. Desde otro dispositivo, vuelve al último perfil que funcionaba correctamente siguiendo el paso 6 de la [etapa 1](#stage-1-identity-and-matching-only). Si no puedes hacerlo o la pantalla sigue a oscuras, sigue las instrucciones de [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/) para restablecer el brillo o la retroiluminación.

No conserves un perfil que pueda dejar la pantalla a oscuras sin posibilidad de reactivarla desde el propio panel.

<a id="the-yaml-will-not-import"></a>

### No se puede importar el YAML

Consulta la ruta del campo y la línea y columna que indica el error. Busca claves duplicadas, errores de sangría, campos desconocidos, tipos de valores incorrectos, controladores u opciones no admitidos o un esquema más reciente. Comprueba los campos en la [referencia del formato](/es/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### La validación indica que el perfil necesita un núcleo más reciente o que falta un controlador

Actualiza ha-paneld a una versión compatible o elimina lo que el perfil no necesite. Instalar un auxiliar o conceder acceso root no puede añadir un controlador que falta.

<a id="the-profile-does-not-match"></a>

### El perfil no coincide

Compara la [huella del borrador](/es/reference/profiles/#starting-from-generic) con la regla y comprueba que coincidan exactamente, incluidos los signos de puntuación que usa el fabricante y el formato de la versión del producto. Corrige la regla específica en vez de añadir un alias amplio del chip. Si dos perfiles incluidos en la aplicación empatan, el panel usa Generic. Corrige el orden para que las reglas exactas se evalúen antes que las alternativas.

El panel nunca elige un perfil local o de la comunidad por su prioridad de coincidencia. En un panel independiente, actívalo tú mismo. Un panel administrado sigue el perfil que tiene asignado o el perfil predeterminado compartido que le corresponda.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### El perfil se valida, pero una capacidad no está disponible

Consulta la tarjeta **Capacidades** de la [página de estado](/es/home-assistant/connect-a-panel/#open-the-status-page). Puede que el firmware carezca del nodo, que el sistema de seguridad de Android (SELinux) deniegue el acceso a la aplicación o que una vía de acceso privilegiado no esté disponible. Es posible que tu modelo no tenga ese hardware.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### La activación queda pendiente y la página se desconecta

Es normal que haya una breve desconexión mientras se reinicia la aplicación. Vuelve a conectarte y comprueba si el perfil nuevo está activo, sigue pendiente o se ha revertido automáticamente. En la versión 1.1, comprueba qué versión indica el panel que está ejecutando. Una asignación guardada por sí sola no confirma la activación.

<a id="the-candidate-auto-rolled-back"></a>

### El perfil candidato se revirtió automáticamente

1. Mantén activa la última revisión que se sabe que funcionaba correctamente. En la versión 1.1, comprueba si una asignación o un perfil predeterminado compartido puede prevalecer sobre la recuperación o impedirla.
2. Exporta o conserva el perfil que falló y consulta sus diagnósticos de activación. No actives una y otra vez el mismo archivo.
3. Limita el cambio a una sola capacidad, confirma sus requisitos y permisos y pruébala en una revisión nueva.

<a id="a-save-preview-or-activation-is-stale"></a>

### La vista previa de guardado o la activación está desactualizada

- **1.0, al guardar:** vuelve a validar el YAML sin modificarlo y vuelve a intentar **Guardar revisión**.
- **1.0, al activar:** actualiza el catálogo, vuelve a comparar y activa la revisión exacta que inspeccionaste.
- **1.1:** si otra persona modificó el perfil compartido, vuelve a cargarlo y repite la comparación. Si quieres conservar tu propio borrador, usa **Editar una copia**.

<a id="the-local-profile-catalogue-is-full"></a>

### El catálogo local de perfiles está lleno

En la versión 1.0, exporta las revisiones que aún necesites y después elimina las revisiones locales antiguas e inactivas en la página **Perfil**. No puedes eliminar la revisión activa, la pendiente ni la última revisión que se sabe que funcionaba correctamente.

La app del panel 1.1 elimina las revisiones importadas más antiguas de un perfil cuando ya se ejecuta una revisión más reciente de Panel Assistant. Conserva las que necesite para la recuperación. **Eliminar esta versión…** solo elimina la copia de Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant sigue mostrando una entidad retirada

Espera a que el panel vuelva a conectarse antes de eliminar entidades manualmente.
