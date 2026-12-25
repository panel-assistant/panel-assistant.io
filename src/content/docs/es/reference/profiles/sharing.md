---
title: Compartir y aportar perfiles
description: Cómo compartir un perfil de panel, comprobarlo antes de usarlo y proponerlo para la aplicación del panel.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Comparte tu perfil

1. Obtén el texto YAML completo de la versión que vas a compartir:
   - En 1.0, usa **Exportar** en la página **Perfil**.
   - En Panel Assistant 1.1, abre el perfil en **Todos los paneles** → **Perfiles** y copia todo el texto.
2. [Completa los metadatos](#metadata-to-fill-in).
3. Escribe un breve README o una publicación que indique el hardware y el firmware probados.
4. Añade los [resultados de las pruebas por etapas](/es/reference/profiles/testing/) y los diagnósticos pasivos con los datos sensibles ocultos. Consulta [qué registrar](/es/reference/profiles/testing/#what-to-record).
5. [Elimina los datos privados](#privacy-and-redaction) de cada archivo antes de publicarlo.

No incluyas APK, bibliotecas nativas, scripts de shell, blobs de firmware, credenciales ni archivos privados de diagnóstico en un perfil. Aporta los controladores nuevos por separado a ha-paneld, la aplicación del panel. El perfil podrá exigirlo cuando una versión publicada lo incluya.

<a id="privacy-and-redaction"></a>

## Privacidad y ocultación de datos sensibles

Elimina:

- nombres de paneles, ID de paneles y nombres de habitaciones;
- direcciones IP, incluidas las IPv6 públicas, y direcciones MAC;
- SSID o credenciales de Wi-Fi;
- nombres de host, nombres de usuario y contraseñas de MQTT;
- URL, tokens, estado de las entidades y contenido de los paneles de control de Home Assistant;
- datos privados de paquetes o aplicaciones;
- números de serie o identificadores del proveedor que sean únicos para un dispositivo, salvo que sean estrictamente necesarios y se divulguen a sabiendas.

Conserva el modelo de compilación, el dispositivo de compilación, la versión de Android, la ABI, la versión del producto del proveedor y las rutas de hardware. Suelen ayudar a determinar la coincidencia. Revisa el informe antes de publicarlo, incluso si ya se han eliminado los datos sensibles.

<a id="check-a-profile-before-you-use-it"></a>

## Comprueba un perfil antes de usarlo

El proyecto no ofrece soporte para un perfil ni lo avala por el mero hecho de que alguien lo haya publicado. Una firma no demuestra que el perfil sea adecuado para tu panel. Una etiqueta de madurez como `verified` indica qué pruebas se han realizado, no que la firma sea de confianza.

1. Comprueba que las [reglas de coincidencia](/es/reference/profiles/format/#match) identifiquen tu producto y no solo su chip (SoC).
2. Revisa los [controladores](/es/reference/profiles/format/#capabilities-and-compiled-drivers), los requisitos de autoridad, las rutas del sistema de archivos y de los dispositivos, las recomendaciones de paquetes y los ID de los artefactos de actualización gestionados por el núcleo.
3. Verifica el autor, la fuente, la licencia y el hash del archivo facilitado por quien lo publica.
4. Conserva una revisión que sepas que funciona correctamente y asegúrate de que la asignación administrada o el ajuste predeterminado te permitan volver a ella.
5. Previsualiza el perfil, valídalo y compáralo con la revisión activa en el panel de destino.
6. Guárdalo y úsalo como se indica a continuación, con alguien junto al panel durante la primera prueba.

Los [pasos para probar un perfil comunitario](/es/reference/profiles/community/#trying-a-community-profile-safely) explican cómo cargar el archivo y volver a la revisión anterior.

**En 1.0:** en la página **Perfil**, guarda el perfil localmente y activa solo la revisión exacta que inspeccionaste.

**En Panel Assistant 1.1, con la aplicación del panel 1.1:**

1. Abre **Todos los paneles** → **Perfiles**, elige el destino en **Comprobar en** y selecciona **Comprobar**.
2. Para la primera prueba, usa **Nuevo perfil** o **Editar una copia**. Guardar una actualización de un perfil compartido puede actualizar automáticamente los paneles que lo tienen asignado, incluso los que estén desconectados, en cuanto vuelvan a conectarse.
3. Selecciona **Guardar perfil** y asigna el perfil solo a ese panel.

<a id="metadata-to-fill-in"></a>

## Metadatos que debes completar

- ID estable del perfil y versión del contenido del perfil;
- familia y modelo del panel en lenguaje sencillo;
- autor u organización responsable del mantenimiento;
- `metadata.source`: página principal del perfil;
- `metadata.links`: páginas opcionales del producto, del proveedor, de la comunidad o de referencia;
- una licencia que permita la redistribución;
- nivel de madurez según la tabla siguiente;
- modelos, compilaciones de Android y versiones de firmware exactos que se han probado, y variantes importantes sin probar;
- limitaciones, capacidades reducidas y notas de recuperación;
- fuentes de los datos de hardware que no sean evidentes o no puedan comprobarse mediante sondeos en tiempo de ejecución.

Los enlaces deben usar HTTPS. La [referencia del formato](/es/reference/profiles/format/#metadata-and-requires) enumera los campos exactos.

| Madurez        | Cuándo usarla                                                                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | El archivo se basa principalmente en [Generic](/es/reference/profiles/#starting-from-generic) o en datos obtenidos del firmware o de la información comercial. |
| `experimental` | El perfil se ha ejecutado en el hardware, pero quedan controles importantes o variantes de firmware sin verificar.                                             |
| `verified`     | Se ha probado el comportamiento declarado en el hardware indicado y hay evidencias de reversión y recuperación.                                                |

Registra las conjeturas como limitaciones, nunca como capacidades.

<a id="propose-a-profile-for-the-panel-app"></a>

## Propón un perfil para la aplicación del panel

Un perfil incluido se distribuye con ha-paneld y no se puede editar en la aplicación instalada. La popularidad o la validez del archivo no bastan. Incluye todo lo que [compartirías](#share-your-profile) y, además:

- un conjunto de pruebas de coincidencia que dé prioridad a las coincidencias exactas sobre las amplias, con casos positivos y casos que casi coinciden;
- pruebas que cubran el esquema y los invariantes de capacidades entre perfiles;
- evidencias para cada ruta privilegiada, cada artefacto de actualización seleccionado que gestione el núcleo y cada dato de hardware que la aplicación no pueda detectar;
- evidencias de que el perfil reduce sus funciones de forma segura;
- validación en cada familia de firmware para la que se declare compatibilidad, o una indicación explícita de las variantes o limitaciones cuando la cobertura sea incompleta;
- pruebas supervisadas para comprobar el funcionamiento del hardware visible para el usuario, la reversión y que la pantalla nunca se quede en blanco;
- una página pública sobre el hardware que abarque SoC/ABI, pantalla, sensores, LED, relés, botones, radios, autoridad y método de despliegue;
- actualizaciones del índice de hardware compatible y de ambas listas de las plantillas de incidencias sobre hardware de paneles;
- información pública sobre la descarga o el archivo del firmware cuando su redistribución sea legal, pero sin blobs de firmware;
- notas de la versión que indiquen cómo afecta a la configuración y qué acciones requieren las instalaciones existentes, si las hay.

Un perfil puede permanecer en el nivel de madurez `draft` o `experimental` hasta que haya evidencias obtenidas con el hardware físico.

<a id="maintain-a-shared-profile"></a>

## Mantenimiento de un perfil compartido

- Publica cada cambio con una [nueva versión del contenido](/es/reference/profiles/format/#identity-and-versions). Nunca modifiques una versión publicada.
- Conserva los archivos y hashes antiguos.
- Destaca los cambios en las reglas de coincidencia, los controladores, la autoridad y los valores predeterminados. Distingue las correcciones que solo afecten a los metadatos de los cambios de comportamiento.
- Realiza pruebas con la versión más antigua de ha-paneld para la que declares compatibilidad y repítelas después de cualquier cambio en el esquema del núcleo o en los controladores.
- Si dejas de mantener el perfil, indícalo en los metadatos de origen y reduce el intervalo de versiones de firmware probadas.
