---
title: Pruebas y resolución de problemas de los perfiles
description: Cómo probar un perfil de panel por etapas en hardware real, qué evidencias registrar y cómo recuperar el funcionamiento normal si un candidato falla.
---

Que un archivo YAML sea válido no basta para dar por verificado un perfil de hardware. La validación comprueba que la estructura del documento permite a ha-paneld interpretarlo de forma segura. Las pruebas por etapas determinan si los datos y los controladores seleccionados corresponden al panel físico.

## Antes de la activación

Asegúrate de que haya alguien presente que pueda ver y tocar el panel siempre que un candidato afecte al encendido o apagado de la pantalla, la captura de entradas, los LEDs, los relés, los lanzadores, los paquetes o el hardware que requiere privilegios. Durante las pruebas de un perfil, no reinicies un panel remoto, no desinstales software de él ni lo flashees. No reinicies un panel remoto bloqueado con PIN. El cifrado basado en archivos de Android puede impedir que ha-paneld se inicie antes del desbloqueo.

Antes de preparar un cambio, comprueba que la revisión activa actual funciona correctamente y que la página **Perfil** muestra el destino de recuperación esperado. Exporta tanto la revisión activa como el nuevo candidato. Antes de probar el comportamiento de la pantalla, asegúrate de que puedes seguir accediendo al panel desde la interfaz local de gestión y de que hay un dashboard normal configurado.

## Secuencia de pruebas por etapas

### Etapa 1. Solo identidad y coincidencia

Empieza con los metadatos, los requisitos y las reglas de coincidencia exacta, sin declarar hardware opcional. Importa, valida y compara sin activar. Comprueba que la huella prevista coincide y que las huellas muy parecidas quedan excluidas, sobre todo en paneles que comparten un modelo de referencia de Rockchip. Si un perfil también tiene una alternativa de coincidencia amplia, asigna a ese grupo una prioridad de rama menor y prueba una colisión entre perfiles en la que deba prevalecer la regla exacta de otro producto.

Activa primero esta revisión mínima. Comprueba que el servicio vuelve a estar disponible, que la revisión figura como activa en la página **Perfil**, que siguen funcionando las capacidades que Generic ofrece de forma segura y que puedes volver a la revisión anterior con **Revertir**.

### Etapa 2. Capacidades estándar de Android

Añade los datos descriptivos de la pantalla y los sensores, y los mecanismos habituales de Android. Comprueba el brillo, el audio, la navegación, la visualización del dashboard, los sensores de luz y proximidad que expone Android y el informe de capacidades. Si Android no expone algún sensor opcional, el perfil debe seguir funcionando sin ese sensor.

### Etapa 3. Candidatos pasivos y evidencias de solo lectura

Añade las rutas candidatas o variantes de firmware que cuenten con el respaldo de los diagnósticos pasivos. Comprueba en el diagnóstico qué se declaró y qué resultado se obtuvo en el panel en funcionamiento. Que el controlador esté compilado o que el nombre de un nodo figure en el firmware no basta. El panel de destino debe exponer la interfaz real en tiempo de ejecución y permitir su uso.

### Etapa 4. Un control de hardware visible para el usuario cada vez

Prueba un solo mecanismo de LED, botón, relé o pantalla por revisión. Asegúrate de que se pueda observar el resultado físico y de que haya una vía de recuperación que no dependa del nuevo control. Si pruebas un candidato para apagar la pantalla, comprueba que puedes reactivar el panel localmente al tocar la pantalla antes de depender de Home Assistant o de la detección de proximidad. ha-paneld nunca debe dejar el panel con la pantalla apagada y sin responder.

En los dispositivos de entrada, comprueba el nodo de eventos, el tipo, el código, qué ocurre al pulsar y soltar, y si la captura exclusiva impide alguna acción esencial de Android. No captures en exclusiva una entrada de encendido o navegación solo porque su número de evento parezca plausible.

Para los relés y el hardware conectado a la red eléctrica, usa una carga de prueba eléctricamente segura y supervisada, y comprueba tanto el apagado como el encendido. Nunca deduzcas que hay un relé físico solo por la presencia de nodos fantasma de sysfs.

### Etapa 5. Comportamiento según los permisos disponibles

Espera a comprobar que la vía estándar funciona correctamente antes de probar una vía privilegiada declarada. Comprueba los permisos de acceso efectivos en el panel en funcionamiento por separado de lo que declara el perfil.

Un controlador que use acceso root o un auxiliar debe limitarse a la operación compilada y a los parámetros validados. Entre los fallos habituales que debes probar están la ausencia del auxiliar, la denegación de `su`, un nodo inaccesible y una respuesta de lectura mal formada.

### Etapa 6. Reinicio, actualización y recuperación

Reinicia ha-paneld mediante el proceso de activación del perfil. Después, prueba un reinicio normal del dispositivo solo si hay alguien presente y es seguro hacerlo. Comprueba que vuelve a cargarse la revisión seleccionada, que se informa si se pierden permisos de acceso en vez de dar por hecho que se mantienen y que la interfaz de gestión sigue funcionando si falla un sondeo del controlador.

Abre la vista previa de un candidato deliberadamente no válido o incompatible y demuestra que no se puede guardar ni activar desde la interfaz habitual. En un punto de prueba del entorno de desarrollo, reproduce el caso de una revisión ya instalada que pasa a ser incompatible al actualizar el núcleo y confirma que se vuelve automáticamente a la última revisión que se sabe que funcionaba correctamente. Al cambiar las capacidades, comprueba que Home Assistant detecte las nuevas entidades del panel y que se eliminen las entidades obsoletas detectadas antes para ese mismo panel.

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

Es normal mientras se reinicia el servicio. La página **Perfil** consulta periódicamente el estado del servicio y el catálogo. Vuelve a conectarte al mismo panel y comprueba si el candidato pasó a estar activo, permanece pendiente durante unos instantes o se revirtió automáticamente.

### El candidato se revirtió automáticamente

Mantén activa la última revisión que se sabe que funcionaba correctamente. Exporta el candidato que falló y revisa su diagnóstico de activación antes de editarlo para crear una nueva revisión. No intentes reactivar una y otra vez los mismos bytes. Reduce el cambio a una sola capacidad, comprueba los requisitos y los permisos de acceso, y vuelve a probar.

### La vista previa de guardado o la activación está desactualizada

Si al guardar se indica que la vista previa está desactualizada, vuelve a validar el YAML sin modificarlo e intenta de nuevo **Guardar revisión**. Esta acción usa un token de un solo uso que caduca al poco tiempo y está vinculado a los bytes exactos del YAML. Si al activar se indica que la revisión del catálogo está desactualizada, actualiza el catálogo, vuelve a comparar e intenta activar de nuevo la revisión exacta que inspeccionaste.

### El catálogo local de perfiles está lleno

Exporta las revisiones que aún necesites y después elimina las revisiones locales obsoletas e inactivas. El catálogo limita el número total de revisiones, el número de revisiones por ID de perfil y la suma de los bytes de YAML. No puedes eliminar la revisión activa, la pendiente ni la última revisión que se sabe que funcionaba correctamente. Antes de retirar un destino de reversión protegido, activa una revisión de reemplazo y comprueba que funciona.

### Home Assistant sigue mostrando una entidad retirada

Deja que la aplicación del panel vuelva a conectarse tras el reinicio para que la limpieza de entidades llegue a Home Assistant. Si el panel está desconectado, esa limpieza todavía no puede llegar a Home Assistant. Comprueba que el panel esté conectado antes de eliminar entidades manualmente.

### El panel se queda a oscuras o no responde

Usa de inmediato la vía de recuperación local establecida en vez de seguir probando perfiles. Restaura el brillo o la retroiluminación y la última revisión del perfil que se sabe que funcionaba correctamente. Un perfil candidato es inaceptable si puede dejar el panel a oscuras sin posibilidad de reactivarlo, aunque la reactivación remota desde Home Assistant funcione normalmente.
