---
title: Compartir y aportar perfiles
description: Cómo empaquetar, revisar e intercambiar de forma segura un perfil comunitario para paneles, y qué necesita un perfil antes de poder incluirse con la aplicación del panel.
sourceCommit: e132b3f499b292a1757d97d76675e840a7a25067
---

Los perfiles en tiempo de ejecución permiten intercambiar soporte para paneles sin pedir a cada usuario que compile ha-paneld. Eso no convierte cada archivo intercambiado en un perfil con soporte oficial. Facilita la experimentación comunitaria y, al mismo tiempo, haz visibles la procedencia, las evidencias y la madurez.

## Perfiles comunitarios y seleccionados

Un **perfil comunitario** se crea e intercambia de forma independiente y, después, un administrador del panel lo instala deliberadamente. Puede utilizar el esquema público completo de perfiles y el catálogo de controladores compilados, pero su presencia en una incidencia, una publicación de un foro o un repositorio de terceros no constituye un aval del proyecto en cuanto a soporte o seguridad.

Un **perfil incluido/seleccionado** se distribuye con ha-paneld. Es inmutable en la aplicación instalada y sigue los estándares de publicación, revisión, pruebas y documentación del proyecto. Los usuarios pueden exportarlo o crear una bifurcación local, pero los cambios locales no modifican el original incluido.

El paso de perfil comunitario a perfil incluido es una decisión de contribución independiente. La popularidad o un esquema válido no bastan; la coincidencia, los datos del hardware que no pueden comprobarse mediante sondeos, las rutas privilegiadas, la cobertura del firmware y la degradación segura necesitan evidencias que puedan revisarse.

## Metadatos y procedencia

Completa los metadatos del perfil antes de compartirlo:

- ID estable del perfil y versión del contenido del perfil;
- familia/modelo del panel en un formato legible para las personas;
- autor u organización responsable del mantenimiento;
- fuente/página principal donde se encuentran las actualizaciones y las evidencias;
- enlaces opcionales de productos, proveedores, comunidades o referencias, mostrados con el nombre de host de destino;
- una licencia que permita la redistribución;
- madurez, como borrador, experimental o verificado;
- modelos, compilaciones de Android y versiones de firmware exactos que se han probado;
- variantes importantes sin probar;
- limitaciones, capacidades reducidas y notas de recuperación;
- citas de las fuentes de los datos del hardware que no pueden comprobarse mediante sondeos en tiempo de ejecución.

Usa `draft` (borrador) cuando el archivo se haya generado principalmente a partir de Generic o de evidencias del firmware/de la información comercial, `experimental` cuando se haya activado en el hardware pero queden controles importantes o variantes de firmware sin verificar, y `verified` (verificado) solo cuando se haya probado el comportamiento declarado en el hardware indicado con evidencias de reversión/recuperación. Estas etiquetas describen las evidencias, no la confianza en la firma de código.

Registra las conjeturas como una limitación, no como una capacidad confirmada. Por ejemplo, una configuración del kernel que contenga un controlador de sensor no demuestra que el sensor esté instalado, cableado, expuesto a través de Android o accesible para ha-paneld.

Los enlaces del perfil son ayudas para la navegación, no configuración ejecutable ni un aval. Deben usar HTTPS y solo se abren cuando el administrador los selecciona; ha-paneld no obtiene imágenes remotas, metadatos, scripts ni actualizaciones de perfiles de esas URL. Usa `metadata.source` para la página principal canónica del perfil y `metadata.links` para páginas adicionales de productos, proveedores, Wikipedia, repositorios o referencias técnicas.

## Qué compartir

Un paquete útil de un perfil comunitario normalmente solo incluye:

1. la revisión YAML exportada;
2. un breve README o una publicación que indique el hardware y el firmware probados;
3. diagnósticos pasivos con los datos sensibles ocultos;
4. resultados de las pruebas por etapas de [Pruebas y resolución de problemas](/es/reference/profiles/testing/);
5. enlaces a las fuentes de los datos que no sean evidentes;
6. pasos de recuperación y limitaciones conocidos.

No incluyas APKs, bibliotecas nativas, scripts de shell, blobs de firmware, credenciales ni archivos privados de diagnóstico en un perfil. Si se necesita un controlador nuevo, apórtalo a ha-paneld por separado; el perfil puede exigirlo una vez que la implementación esté disponible en una versión publicada del núcleo.

## Intercambio seguro

Revisa un perfil como una configuración con consecuencias para el hardware:

- lee las reglas de coincidencia y asegúrate de que identifiquen tu producto y no solo su SoC;
- inspecciona cada controlador y cada requisito de autoridad;
- revisa las rutas del sistema de archivos/dispositivos, las recomendaciones de paquetes y los ID de los artefactos de actualización gestionados por el núcleo;
- verifica el autor/la fuente/la licencia y el hash del archivo obtenido de quien lo publica;
- previsualiza, valida y compara con la revisión activa en el panel de destino antes de guardar o asignar;
- en la página **Perfil** de la versión publicada 1.0, guarda localmente y activa solo la revisión exacta que inspeccionaste;
- con las versiones compatibles de desarrollo de Panel Assistant 1.1, abre **Todos los paneles** → **Perfiles**, elige el destino en **Comprobar en** y selecciona **Comprobar**. **Guardar perfil** almacena el contenido en la biblioteca. Guardar una actualización de un perfil compartido puede actualizar automáticamente los paneles que lo tienen asignado, incluso los que estaban desconectados cuando vuelvan a conectarse. Usa un perfil independiente y asígnalo explícitamente a un solo panel para la primera prueba supervisada;
- conserva una revisión que sepas que funciona correctamente para revertir y verifica que la asignación administrada o el ajuste predeterminado permita la recuperación que necesitas.

Una firma publicada por separado por el autor puede ayudar a establecer el origen, pero ha-paneld no la interpreta como autoridad y no permite omitir la validación, los sondeos de autoridad en vivo ni la confirmación de activación. La ausencia de firma no implica necesariamente que sea malicioso, y la presencia de firma no implica que sea adecuado para tu hardware exacto.

## Privacidad y ocultación de datos sensibles

Antes de adjuntar públicamente un perfil o un informe de diagnóstico, elimina:

- nombres de paneles, ID de paneles y nombres de habitaciones;
- direcciones IP, direcciones MAC y direcciones IPv6 enrutables globalmente;
- SSID o credenciales de Wi-Fi;
- nombres de host, nombres de usuario y contraseñas de MQTT;
- URL, tokens, estado de las entidades y contenido de los paneles de control de Home Assistant;
- datos privados de paquetes/aplicaciones;
- números de serie o identificadores del proveedor que sean únicos para un dispositivo, salvo que sean estrictamente necesarios y se divulguen a sabiendas.

El modelo de compilación, el dispositivo de compilación, la versión de Android, la ABI, la versión del producto del proveedor y las rutas de hardware acotadas suelen ser las evidencias útiles para determinar la coincidencia. Revisa cualquier informe generado antes de publicarlo, incluso si se han eliminado los datos sensibles.

## Requisitos para una contribución incluida en la distribución

Una propuesta para incluir un perfil en la distribución debería incluir todo el material del perfil comunitario y, además:

- un corpus de coincidencia que priorice las coincidencias exactas sobre las amplias, con datos de prueba positivos y de casos que casi coinciden;
- cobertura del esquema y de los invariantes de capacidades entre perfiles;
- evidencias para cada ruta privilegiada, artefacto de actualización seleccionado que pertenezca al núcleo y dato de hardware que no pueda comprobarse mediante sondeo;
- validación en cada familia de firmware para la que se declare compatibilidad, o variantes/limitaciones explícitas cuando la cobertura sea incompleta;
- pruebas supervisadas del hardware visible para el usuario, así como de la reversión y de la recuperación tras el apagado de la pantalla;
- una página pública sobre el hardware que abarque SoC/ABI, pantalla, sensores, LEDs/relés/botones/radios, autoridad y método de despliegue;
- actualizaciones del índice de hardware compatible y de ambas listas de las plantillas de incidencias sobre hardware de paneles;
- información pública sobre la obtención/el archivado del firmware cuando su redistribución sea legal, sin añadir blobs de firmware al repositorio;
- notas de la versión que indiquen el impacto en la configuración y si las instalaciones existentes requieren alguna acción.

El proyecto puede mantener un perfil útil en un nivel de madurez comunitario o experimental hasta que existan evidencias físicas. Es preferible el comportamiento conservador de Generic a incluir en la distribución conjeturas que aparenten certeza.

## Mantenimiento de un perfil compartido

Mantén inmutables las versiones publicadas. Publica una nueva versión del contenido del perfil para los cambios y conserva los archivos/hashes antiguos para que los usuarios puedan reproducir una instalación funcional. Describe de forma destacada los cambios en la coincidencia, los controladores, la autoridad y los valores predeterminados; las correcciones que solo afecten a los metadatos deberían seguir siendo distinguibles de las revisiones del comportamiento.

Realiza pruebas con la versión más antigua de ha-paneld con la que se declare compatibilidad y vuelve a validar después de cambios en el esquema del núcleo o en los controladores. Si cesa el mantenimiento, indícalo en los metadatos de origen y reduce el intervalo de firmware probado en lugar de dar a entender que la compatibilidad continúa.
