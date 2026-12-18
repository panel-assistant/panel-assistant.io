---
title: Pruebas y resolución de problemas de los perfiles
description: Cómo probar un perfil de panel por etapas en hardware real, qué evidencias registrar y cómo recuperar el funcionamiento normal si un candidato falla.
---

Que un archivo YAML sea válido no basta para dar por verificado un perfil de hardware. La validación comprueba que la estructura del documento permite a ha-paneld interpretarlo de forma segura. Las pruebas por etapas determinan si los datos y los controladores seleccionados corresponden al panel físico.

## Antes de la activación

Asegúrate de que haya alguien presente que pueda ver y tocar el panel siempre que un candidato afecte al encendido o apagado de la pantalla, la captura de entradas, los LEDs, los relés, los lanzadores, los paquetes o el hardware que requiere privilegios. Durante las pruebas de un perfil, no reinicies un panel remoto, no desinstales software de él ni lo flashees. No reinicies un panel remoto bloqueado con PIN. El cifrado basado en archivos de Android puede impedir que ha-paneld se inicie antes del desbloqueo.

Antes de preparar un cambio, comprueba que la revisión activa funciona bien y verifica la revisión de recuperación. En la versión publicada 1.0 de la app del panel, usa la página independiente **Perfil**. En Panel Assistant 1.1, con la app del panel 1.1, abre **Todos los paneles** → **Perfiles**, elige el panel en **Herramientas del panel** y abre **Recuperación**. Exporta o conserva el YAML exacto de la revisión activa y de la candidata. Antes de probar el comportamiento de la pantalla, comprueba que la interfaz de administración local del panel siga disponible y que haya un panel de control normal configurado.

## Secuencia de pruebas por etapas

### Etapa 1. Solo identidad y coincidencia

Empieza con los metadatos, los requisitos y las reglas de coincidencia exacta, sin declarar hardware opcional. En la página **Perfil** de la versión 1.0, importa y valida sin activar. En el editor de Panel Assistant 1.1, elige el panel en **Comprobar en** y selecciona **Comprobar** para validar y comparar allí el YAML sin guardar. Comprueba que la huella prevista coincida y que las variantes parecidas no coincidan, especialmente entre paneles que comparten un modelo de referencia Rockchip. Si un perfil también tiene una alternativa amplia, asigna a ese grupo una prioridad de rama menor y prueba un conflicto entre perfiles en el que deba prevalecer la regla exacta de otro producto.

Activa primero esta revisión mínima. En la versión 1.0, guarda una revisión local inactiva antes de activarla. En el flujo administrado de Panel Assistant 1.1, guarda un perfil independiente antes de asignarlo al panel de prueba. Si guardas cambios en un perfil compartido, los paneles que lo siguen pueden actualizarse. Comprueba que el servicio vuelva a estar disponible, que se ejecute la revisión prevista, que sigan funcionando las capacidades seguras de Generic y que la reversión restablezca la revisión anterior. Comprueba qué asignación central o valor predeterminado se aplica antes de confiar en que un panel administrado mantenga la revisión recuperada.

### Etapa 2. Capacidades estándar de Android

Añade los datos descriptivos de la pantalla y los sensores, y los mecanismos habituales de Android. Comprueba el brillo, el audio, la navegación, la visualización del dashboard, los sensores de luz y proximidad que expone Android y el informe de capacidades. Si Android no expone algún sensor opcional, el perfil debe seguir funcionando sin ese sensor.

### Etapa 3. Candidatos pasivos y evidencias de solo lectura

Añade las rutas candidatas o variantes de firmware que cuenten con el respaldo de los diagnósticos pasivos. Comprueba en el diagnóstico qué se declaró y qué resultado se obtuvo en el panel en funcionamiento. Que el controlador esté compilado o que el nombre de un nodo figure en el firmware no basta. El panel de destino debe exponer la interfaz real en tiempo de ejecución y permitir su uso.

### Etapa 4. Un control de hardware visible para el usuario cada vez

Prueba un solo mecanismo de LED, botón, relé o pantalla por revisión. Asegúrate de que se pueda observar el resultado físico y de disponer de una vía de recuperación independiente del nuevo control. Para un candidato que apaga la pantalla, verifica una forma de reactivarla localmente, por ejemplo, al tocarla o pulsar un botón físico, antes de confiar en Home Assistant o en la proximidad. ha-paneld nunca debe dejar el panel con la pantalla en negro y sin responder.

En los dispositivos de entrada, comprueba el nodo de eventos, el tipo, el código, qué ocurre al pulsar y soltar, y si la captura exclusiva impide alguna acción esencial de Android. No captures en exclusiva una entrada de encendido o navegación solo porque su número de evento parezca plausible.

Para los relés y el hardware conectado a la red eléctrica, usa una carga de prueba eléctricamente segura y supervisada, y comprueba tanto el apagado como el encendido. Nunca deduzcas que hay un relé físico solo por la presencia de nodos fantasma de sysfs.

### Etapa 5. Comportamiento según los permisos disponibles

Espera a comprobar que la vía estándar funciona correctamente antes de probar una vía privilegiada declarada. Comprueba los permisos de acceso efectivos en el panel en funcionamiento por separado de lo que declara el perfil.

Un controlador que use acceso root o un auxiliar debe limitarse a la operación compilada y a los parámetros validados. Entre los fallos habituales que debes probar están la ausencia del auxiliar, la denegación de `su`, un nodo inaccesible y una respuesta de lectura mal formada.

### Etapa 6. Reinicio, actualización y recuperación

Reinicia ha-paneld mediante el proceso de activación del perfil. Después, prueba un reinicio normal del dispositivo solo si hay alguien presente y es seguro hacerlo. Comprueba que vuelve a cargarse la revisión seleccionada, que se informa si se pierden permisos de acceso en vez de dar por hecho que se mantienen y que la interfaz de gestión sigue funcionando si falla un sondeo del controlador.

Abre la vista previa de un candidato deliberadamente no válido o incompatible y confirma que no se pueda activar por el flujo normal. En la versión 1.0, la validación nativa de la vista previa debe completarse correctamente antes de usar **Guardar revisión**. En el editor de Panel Assistant 1.1, usa **Comprobar** sobre el panel de destino antes de guardar o asignar. En un entorno de pruebas de desarrollo, comprueba también el caso en que una revisión ya instalada se vuelve incompatible tras actualizar el núcleo y confirma que se revierte automáticamente a la última revisión que funcionaba. Verifica que los cambios de capacidades retiren las entidades obsoletas del descubrimiento de Home Assistant, además de añadir las nuevas.

## Qué registrar

Estos datos ayudan a documentar cada capacidad probada.

- fabricante y modelo del panel, y cadena exacta de versión del producto de Android;
- ID del perfil, versión, revisión y hash de contenido;
- versión de ha-paneld;
- versión de Android y ABI;
- vía de acceso que realmente esté disponible, ya sea Android estándar, un auxiliar, el `su` del fabricante o la alternativa declarada explícitamente;
- datos del diagnóstico pasivo que respalden la elección del controlador;
- resultado físico observado y resultado de la recuperación;
- versiones de firmware probadas y versiones importantes que no se hayan probado;
- cualquier capacidad ausente, denegada o con funcionamiento degradado.

No publiques direcciones ni ID de los paneles, datos de Wi-Fi, credenciales de MQTT, URLs ni tokens de Home Assistant, contenido de dashboards ni datos privados de paquetes o aplicaciones.

## Resolución de problemas

### No se puede importar el YAML

Consulta la ruta del campo y la línea y columna que indica el error. Las causas habituales incluyen claves duplicadas, problemas de sangría, un campo desconocido, un valor escalar de tipo incorrecto, un valor enumerado no admitido, un ID de controlador no admitido o un documento creado para un esquema más reciente. No intentes eludir un error de campo desconocido trasladando el campo a otra sección. Valida el documento con el esquema y el catálogo de controladores del panel de destino.

### La validación indica que el perfil necesita un núcleo más reciente o que falta un controlador

La compilación actual de ha-paneld no puede interpretar de forma segura el comportamiento solicitado. Actualiza ha-paneld a una versión compatible o revisa el perfil para que solo use los mecanismos que necesita. Instalar un auxiliar o conceder acceso root no añade un controlador que la aplicación no tenga compilado.

### El perfil no coincide

Compara la huella del borrador con la regla y comprueba que concuerde exactamente, incluida la puntuación que usa el fabricante y el formato de la versión del producto. Es preferible corregir una regla específica a añadir un alias amplio de SoC. Si hay un empate entre perfiles incluidos en la aplicación, se recurre a Generic de forma segura. Corrige los datos que respaldan la coincidencia y ordena las ramas de forma deliberada para que las reglas exactas se evalúen antes que las alternativas, en lugar de subir las prioridades a ciegas. Para usar una revisión local o de la comunidad, hay que seleccionarla explícitamente sea cual sea su prioridad de coincidencia.

### El perfil se valida, pero una capacidad no está disponible

La validación comprueba la declaración y sus parámetros. Para saber si la capacidad funciona en el hardware físico, consulta el resultado del sondeo en tiempo de ejecución y comprueba los permisos de acceso efectivos. Puede que este firmware no exponga el nodo, que SELinux deniegue el acceso a la aplicación, que una vía privilegiada declarada no esté disponible o que el modelo comercial carezca de un componente presente en una SKU relacionada.

### La activación queda pendiente y la página se desconecta

Es normal que haya una desconexión temporal mientras se reinicia el servicio. La página **Perfil** de la versión publicada 1.0 consulta periódicamente el estado del servicio y el catálogo. Vuelve a conectarte al mismo panel y confirma si el candidato está activo, sigue pendiente un momento o se revirtió automáticamente. En el editor de Panel Assistant 1.1, comprueba qué revisión indica el panel que está ejecutando cuando vuelva a conectarse. Una asignación guardada por sí sola no confirma la activación.

### El candidato se revirtió automáticamente

Mantén activa la última revisión que se sabe que funcionaba correctamente. En un panel administrado de forma centralizada, verifica si una asignación o un valor predeterminado compartido puede prevalecer sobre la recuperación o impedir alguna de sus acciones. Exporta o conserva el candidato que falló y revisa sus diagnósticos de activación antes de modificarlo para crear una revisión nueva. No vuelvas a activar repetidamente los mismos bytes. Reduce el cambio a una capacidad, comprueba los requisitos y permisos, y vuelve a probar.

### La vista previa de guardado o la activación está desactualizada

En la página **Perfil** de la versión 1.0, si la vista previa está desactualizada, vuelve a validar el YAML sin modificarlo y vuelve a intentar **Guardar revisión**. El guardado nativo usa un token de corta duración y de un solo uso vinculado a los bytes exactos del YAML. Si la activación indica una revisión de catálogo obsoleta, actualiza el catálogo, vuelve a comparar e intenta activar la revisión exacta que inspeccionaste. En el editor de Panel Assistant 1.1, si otra persona actualizó la revisión compartida, vuelve a cargarla y comparar, o usa **Editar una copia** para conservar tu borrador por separado.

### El catálogo local de perfiles está lleno

Exporta las revisiones que aún necesites y después elimina las revisiones locales obsoletas e inactivas. El catálogo limita el número total de revisiones, el número de revisiones por ID de perfil y la suma de los bytes de YAML. No puedes eliminar la revisión activa, la pendiente ni la última revisión que se sabe que funcionaba correctamente. Antes de retirar un destino de reversión protegido, activa una revisión de reemplazo y comprueba que funciona.

### Home Assistant sigue mostrando una entidad retirada

Deja que la aplicación del panel vuelva a conectarse tras el reinicio para que la limpieza de entidades llegue a Home Assistant. Si el panel está desconectado, esa limpieza todavía no puede llegar a Home Assistant. Comprueba que el panel esté conectado antes de eliminar entidades manualmente.

### El panel se queda a oscuras o no responde

Usa de inmediato la vía de recuperación local establecida en vez de seguir probando perfiles. Restaura el brillo o la retroiluminación y la última revisión del perfil que se sabe que funcionaba correctamente. Un perfil candidato es inaceptable si puede dejar el panel a oscuras sin posibilidad de reactivarlo, aunque la reactivación remota desde Home Assistant funcione normalmente.
