---
title: El renderizador integrado
description: Cómo dibuja la app del panel tu panel de control de Home Assistant, se recupera de los fallos y filtra las entidades que recibe.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

La app del panel dibuja tu panel de control de Home Assistant en su propio WebView en lugar de entregárselo a otra app. Así puede volver rápidamente al panel de control después de reiniciarse: abre el último que Home Assistant verificó para el mismo servidor, cuenta y ajuste de panel de control de inicio mientras consulta en segundo plano la lista actual. Si Home Assistant indica que se eliminó ese panel de control o cambió el predeterminado de la cuenta, el panel pasa a la opción actual.

Una vez en marcha, la app puede detectar una conexión bloqueada, liberar memoria acumulada de WebView y contener los fallos del renderizador. Esta conexión integrada también permite filtrar las entidades del panel de control. El panel sigue siendo un dispositivo de una sola app, con una única app que instalar y actualizar.

El renderizador integrado es, con diferencia, la opción preferida para mostrar el panel de control y la que elige la configuración guiada. También se admite una app independiente, por ejemplo si necesitas más de un servidor de Home Assistant o las notificaciones push de Android de la app Companion (consulta [Límites](#límites)). El control por voz de Assist no depende de ninguna de las dos: en un panel con micrófono lo proporciona el [asistente de voz](/es/manage/voice-assistant/) del propio panel, independientemente de la app activa.

## Inicio y recuperación

El renderizador usa la interfaz documentada `?external_auth=1` de Home Assistant, por lo que la app sabe cuándo se ha conectado el panel de control en vez de tratar la página como una caja negra. Hace lo siguiente:

- Tras reiniciarse la app, vuelve a abrir el último panel de control verificado mientras actualiza en segundo plano la lista de Home Assistant. Primero ejecuta una breve comprobación de compatibilidad. El panel de control recordado está vinculado al servidor, la cuenta y el panel de control configurado; se usa el panel de control o la pestaña que hayas elegido explícitamente cuando está disponible.
- Pausa el panel de control mientras la pantalla está apagada y lo reanuda al activarla. Si la página aún se está cargando cuando se apaga la pantalla, sigue activa brevemente antes de pausarse.
- Recarga un panel de control que se abrió pero nunca se conectó. Los reintentos se espacian tras varios fallos y el panel muestra **Volviendo a conectar con Home Assistant…** en lugar de una página de error del navegador.
- Reintenta las comprobaciones recuperables con esperas crecientes. Si el inicio de sesión se rechaza de forma permanente, detiene los reintentos y muestra instrucciones para Inicio de sesión en el navegador. Si la versión de Home Assistant no es compatible o WebView es incompatible, indica qué actualización hace falta y espera a que se instale.
- Libera memoria acumulada mediante recargas invisibles mientras la pantalla está apagada.
- Contiene los fallos del renderizador y limita su frecuencia. Una página que falla repetidamente vuelve al lanzador de administración en vez de reiniciarse toda la noche.
- Si Home Assistant anuncia que se está deteniendo o se desconecta, muestra un aviso nativo en el panel y lo retira solo cuando se ha demostrado que Home Assistant vuelve a estar disponible.

Con el gesto predeterminado, desliza hacia abajo desde el borde superior de la pantalla para actualizar, o hazlo dos veces seguidas rápidamente para una recarga completa. El renderizador también admite el retorno opcional al panel de control de inicio tras un periodo de inactividad, la reproducción automática de cámaras y HTTPS con una autoridad de certificación privada instalada por el usuario. **Ocultar barras del sistema Android** permite ocupar toda la pantalla; desliza desde un borde para volver a mostrar las barras. En los paneles que usan la barra de navegación por software de la app, **Panel de control** lleva el renderizador al primer plano sin recargarlo y **Recargar panel de control** es una acción de recuperación independiente.

En Panel Assistant 1.1, con la app del panel 1.1, la tarjeta **Gestos** de **Todos los paneles → Ajustes** permite elegir qué hace cada gesto en todos los paneles. Puedes configurar el deslizamiento hacia abajo desde el borde superior, el deslizamiento hacia dentro desde el borde izquierdo o derecho, el deslizamiento con dos dedos en cualquier dirección, el doble toque con dos dedos, la pulsación prolongada en cualquier esquina y el gesto de pasar la mano. Las acciones incluyen retroceder, ir a la vista siguiente o anterior, abrir un panel de control, recargar, activar o apagar la pantalla, cambiar el brillo e iniciar Assist. Otras acciones se ejecutan en Home Assistant, como encender o apagar las luces del área del panel, ejecutar un script o una automatización, o enviar un evento de gesto. Panel Assistant ejecuta estas acciones con el nombre y el área del panel, de modo que el mismo ajuste sirve en todas las habitaciones. Los gestos con una de estas acciones también se notifican en la entidad de evento **Gesto** del panel, lo que permite usarlos en automatizaciones. Por defecto, solo el deslizamiento desde el borde superior tiene una acción asignada. En la página Configurar de cada panel, **Gestos en este panel** permite elegir una acción propia para cualquier gesto. Los demás siguen el ajuste de **Todos los paneles**. El deslizamiento hacia arriba desde el borde inferior, los siete toques en la esquina superior izquierda y la activación por toque funcionan igual en todos los paneles.

**Nivel de zoom (%)** ajusta el tamaño con el que el renderizador dibuja el panel de control; el valor predeterminado es 100 %. El renderizador añade **Configuración de la aplicación** a la barra lateral de Home Assistant para abrir la configuración del panel. En el primer inicio oculta la barra lateral anclada y mantiene la conexión durante la inactividad; después puedes abrirla o cambiar estos valores. La opción independiente **Ocultar navegación de Home Assistant (nativa)** pide al frontend que retire su navegación mientras está activo el modo quiosco nativo. Si solo falla el tamaño del panel de control, consulta [el tamaño de la pantalla](/es/manage/display-sizing/).

## Requisitos y compatibilidad

El renderizador integrado necesita ambas cosas:

- **Home Assistant 2026.4.2 o posterior**; y
- un Android System WebView que admita receptores WebMessage y scripts al inicio del documento para la interfaz de host nativo de Home Assistant.

La mayoría de las personas solo necesita un Android System WebView actualizado. Antes de cargar el panel de control, la app comprueba estas capacidades de WebView y consulta la versión de Home Assistant. Si Home Assistant no está accesible temporalmente, la app puede reutilizar una versión compatible que ya haya verificado en esa misma dirección de Home Assistant.

Si el panel muestra **Es necesario actualizar Home Assistant**, actualiza Home Assistant y selecciona **Reintentar**. Ninguna acción en el panel puede sustituir esa actualización.

Si muestra **El visor web de este panel es demasiado antiguo**, sigue [la guía para actualizar WebView](/es/hardware/guides/update-the-webview/). Una actualización de la app iniciada desde Home Assistant también puede instalar un WebView compatible verificado si el panel lo permite. Los demás paneles necesitan el método de la guía. Después de actualizar WebView, selecciona **Reintentar**.

El renderizador integrado mantiene el mismo puente aislado cuando falla una comprobación de compatibilidad. Otra app de panel de control puede servir si no puedes actualizar Home Assistant. Las apps que usan el mismo WebView del sistema siguen dependiendo de sus capacidades.

## Configuración

En un panel nuevo o restablecido, selecciona **Configurar** en el propio panel o abre su página de configuración desde un portátil o teléfono (por ejemplo, `http://<panel>:8888/setup` con el puerto predeterminado). El asistente elige el renderizador, inicia sesión en Home Assistant y selecciona el valor predeterminado de la cuenta, un panel de control o una pestaña concreta. En los paneles con controles locales de filtrado de entidades, también pregunta por el filtro antes de la primera carga. La autorización ocurre en el navegador del administrador, sin escribir credenciales en el panel.

En un panel ya configurado, usa **Visitar** en su página de dispositivo de Home Assistant y abre **Configurar**. En **Conexión con Home Assistant**, introduce la URL de Home Assistant y elige **Inicio de sesión en el navegador**; después selecciona **Renderizador integrado (Panel Assistant)** en **Aplicación del panel de control**.

## Aspecto del panel de control y bloqueo de Android

Los ajustes avanzados de Configurar incluyen tres controles independientes que afectan a capas distintas:

| Opción de Configurar                                                        | Qué cambia                                                                                                                                                                                                                                                | Qué **no** cambia                                                                                                                                                         |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ocultar navegación de Home Assistant (nativa)** (desactivada por defecto) | Cuando Home Assistant se conecta, pide a su frontend que oculte la navegación. Solo para el renderizador integrado.                                                                                                                                       | No bloquea Android, no oculta sus barras ni inyecta o cambia CSS. Si Home Assistant rechaza la petición o no la admite, el panel de control queda igual.                  |
| **Ocultar barras del sistema Android** (activada por defecto)               | Oculta las barras de estado y navegación de Android para ocupar toda la pantalla. Desliza desde un borde para mostrarlas. Solo para el renderizador integrado.                                                                                            | No impide salir de la app ni oculta los menús y la navegación propios de Home Assistant.                                                                                  |
| **Bloquear Android en el panel de control** (desactivada por defecto)       | Con root y la depuración por red disponibles, oculta las barras de Android y vuelve al panel de control elegido en unos tres segundos si se abre otra app o Recents. Disuade el uso casual; no es una barrera de seguridad frente a una persona decidida. | No cambia el aspecto del panel de control. Sin root no tiene efecto. Tras reiniciar hay 60 segundos sin bloqueo para recuperarlo y después se aplica el bloqueo guardado. |

Para despejar la pantalla, activa **Ocultar navegación de Home Assistant (nativa)** cuando nadie necesite esa navegación en el panel; **Ocultar barras del sistema Android** ya está activada. Activa **Bloquear Android en el panel de control** solo si necesitas disuadir la salida casual de la app y después de probar las salidas: Configurar, el interruptor de Home Assistant, `adb`, siete toques rápidos en la esquina superior izquierda o el intervalo sin bloqueo después de reiniciar.

Con la app del panel 1.1 y la integración 1.1, **Todos los paneles → Ajustes → Renderizador integrado** en Panel Assistant permite configurar valores compartidos para el tema del panel de control, el retorno tras un periodo de inactividad, las barras del sistema Android y la navegación de Home Assistant. Cada panel puede conservar un valor propio para cualquiera de estos ajustes y restablecerlo al valor compartido. En Panel Assistant 1.1, **Ocultar barras del sistema Android** también aparece como entidad de configuración en el dispositivo del panel en Home Assistant y se crea deshabilitada.

## Filtro de entidades

:::caution
El aprendizaje automático no puede demostrar todas las dependencias de una tarjeta personalizada o plantilla dinámica. Un conjunto incompleto puede dejar tarjetas ausentes o sin actualizar. Revisa el conjunto aprendido después de cambiar el panel de control y ten a mano cómo desactivar el filtro.
:::

El filtro solo afecta al renderizador integrado. Cambia la suscripción del frontend a Home Assistant para que Home Assistant filtre los estados antes de serializarlos y enviarlos al panel. No afecta a otras apps. [Rendimiento](/es/manage/performance/) explica por qué suele ser la mejora más importante en un panel lento.

### Flujo automático

En los paneles que gestionan localmente el filtrado de entidades, sigue estos pasos.

1. Usa **Visitar** en la página de dispositivo del panel en Home Assistant, abre **Configurar**, después **Panel de control**, selecciona **Renderizador integrado (Panel Assistant)** y activa **Filtrado de entidades**.
2. Abre **Entidades** y selecciona **Analizar el panel de control ahora**.
3. Visita todas las pestañas y usa sus controles, ventanas emergentes y contenido condicional para que el panel observe sus dependencias durante la ejecución.
4. Revisa las listas de entidades actuales, sugeridas y excluidas. Fija las que usen indirectamente las tarjetas personalizadas o plantillas y resuelve las comprobaciones del filtro que aparezcan encima de las tablas.
5. Selecciona **Aplicar conjunto de políticas** cuando el candidato esté listo. El panel muestra los recuentos anterior y nuevo antes de pedir confirmación y después recarga con la suscripción filtrada.

![Pestaña Entidades de la interfaz web del panel, con el filtro de suscripción, las entidades suscritas actualmente y las sugeridas](/screenshots/ui-entities-dark.png)

Entidades explica por qué se encontró cada entidad, registra tus fijaciones y exclusiones manuales y mantiene visibles las reglas amplias o dinámicas que reconoce hasta que las corrijas o decidas explícitamente cómo continuar. Puede haber comportamientos que no reconozca; prueba todas las pestañas después de activar el filtro. Si falta algo, desactiva **Filtrado de entidades** en Configurar y recarga antes de revisar el candidato.

### Cuando el panel retiene el panel de control

Con el filtrado automático activo, si el filtro aún no está listo, el renderizador integrado puede mostrar una pantalla nativa de espera antes de abrir el panel de control. Si la espera continúa después de unos 90 segundos, el renderizador puede abrirlo sin filtrar mientras comprueba el filtro en segundo plano. Siguen aplicándose los requisitos de inicio de sesión y compatibilidad de Home Assistant. En los paneles con filtrado de entidades local, si el primer análisis aún no ha concluido o ha fallado, se reintenta con intervalos crecientes. Si Home Assistant rechaza las credenciales del panel, este muestra instrucciones de inicio de sesión. Si un análisis encuentra una regla que no puede acotar, como un panel de control generado por una estrategia o un selector sin límites, el panel puede pedirte que ignores las reglas que lo permitan y continúes, que desactives el filtro o que las revises en Entidades. Puedes decidir en el panel o desde cualquier dispositivo de la red: usa **Visitar** en su página de dispositivo de Home Assistant y abre **Entidades** (por ejemplo, `http://<panel>:8888/entities` con el puerto predeterminado). La pantalla de espera también muestra la dirección.

Mientras el análisis de entidades espera una decisión, el panel evita volver a analizar repetidamente el catálogo. Comprueba por primera vez si cambió el panel de control al cabo de cinco minutos y luego alarga el intervalo hasta una hora. Puede volver a analizar cuando cambie la configuración del panel de control o el predeterminado de la cuenta, cuando tomes la decisión o cuando cambien los ajustes de Home Assistant del panel.

Una actualización de la app puede requerir un nuevo análisis de un panel de control que ya usa un filtro. Si el análisis encuentra reglas que pueden ignorarse, el panel puede registrarlas como ignoradas y reanudar la visualización con filtro si conserva todas las entidades del conjunto aceptado anteriormente y no queda ninguna regla que impida continuar. Las reglas ignoradas siguen visibles en Entidades y pueden volver a habilitarse allí. Esto solo se aplica a un análisis requerido por la actualización. Las reglas que no se pueden ignorar, como un panel de control demasiado grande para analizar, aún pueden provocar la espera descrita arriba.

### Plantillas y fijaciones manuales

La app no ejecuta las plantillas que Home Assistant procesa en el servidor para el panel de control, por lo que no sabe qué entidades devuelven y no lo adivina. Trata de manera distinta los dos tipos de entidad que usa una plantilla.

Las entidades que una plantilla solo **lee**, como un estado comprobado en una condición, no necesitan nada. Home Assistant procesa la plantilla y envía el resultado por una suscripción independiente que el filtro no toca. Es normal que esas entidades no aparezcan en las listas de Entidades; añadirlas solo ampliaría la suscripción sin beneficio.

Las entidades que una plantilla **devuelve** son distintas. Se convierten en tarjetas que leen su estado mediante la suscripción filtrada, así que deben estar en ella. El panel no puede descubrirlas sin ejecutar la plantilla. Continuar tras una comprobación de descubrimiento tampoco las añade: esa decisión solo permite continuar las actualizaciones automáticas sin ellas.

Para añadir una, escribe parte de su nombre o ID en el buscador de la parte superior de Entidades. Busca en el catálogo de Home Assistant sincronizado con el panel, no solo en las entidades encontradas, y muestra cuántas coincidencias contiene cada tabla. Pon cada entidad necesaria en **Anclada**. La fijación manual permanece hasta que la retires, incluso tras cambios del panel de control y nuevos análisis.

### Restablecer los datos aprendidos

Usa **Restablecer datos aprendidos** en Entidades si las pruebas de un panel de control anterior o decisiones manuales previas hacen engañoso el candidato. Tras confirmar, borra la pertenencia y las pruebas aprendidas, las fijaciones y exclusiones manuales y las decisiones de seguridad ignoradas. Conserva el filtro activo conocido como correcto y el catálogo de Home Assistant usado para los nombres del candidato, e inicia otro análisis si el aprendizaje está activo. El restablecimiento reconstruye el candidato sin ampliar inmediatamente la suscripción a todos los estados de Home Assistant.

## Temas

**Tema del panel de control** (Configurar y después Renderizador integrado) decide quién elige entre claro y oscuro:

- **Seguir Home Assistant** (predeterminado) deja la decisión a Home Assistant. El panel solo aporta un punto de partida: en Android 13 y posteriores sigue el ajuste del sistema en tiempo real; en Android 10 a 12 lo sigue al cargar; en Android 9 y anteriores lo determina **Modo oscuro** (Configurar y después Pantalla). Un tema elegido en Home Assistant tiene prioridad.
- **Ambiente** elige claro u oscuro a partir del modelo de la habitación usado por Brillo automático. Esta debe estar activa; hasta recibir lecturas útiles sigue Home Assistant. El cambio requiere un minuto completo de luz u oscuridad sostenida.
- **Oscuro** y **Claro** dejan la elección al panel. Sirven para mantener un aspecto fijo en un panel de pared.

Forzar un tema cambia el modo claro u oscuro y conserva el nombre del tema seleccionado y sus ajustes de color personalizados. Volver a **Seguir Home Assistant** restaura el modo anterior o el automático si no se había elegido ninguno. El modo que fuerza el panel nunca se guarda en la cuenta de Home Assistant.

Un tema con nombre de Home Assistant que solo define un modo aún puede determinar el aspecto. Si Home Assistant prevalece sobre el modo solicitado por el panel, la tarjeta **Diagnóstico en tiempo de ejecución** de la interfaz web lo indica y la línea `[renderer]` del informe `/diag` incluye `theme_overridden=true`.

La interfaz web del panel es independiente de todo esto y siempre sigue el navegador desde el que la miras.

## Usar una app de panel de control independiente

Si necesitas alguna capacidad de [Límites](#límites), abre Configurar y selecciona la otra app instalada en **Aplicación del panel de control**. Guarda el cambio para cambiar de app. No elijas **automático** para ello: esa opción usa el renderizador integrado siempre que está listo.

## Límites

- **Un servidor de Home Assistant por panel de control.** El renderizador integrado no recibe las notificaciones push de Android de la app Companion. Con la app del panel 1.1 y la integración 1.1, admite [tarjetas de notificación en el panel](/es/manage/notifications/), con un sonido local en los paneles compatibles. Para usar varios servidores o recibir notificaciones push de Companion, utiliza una app independiente que lo admita. El control por voz de Assist lo proporciona el [asistente de voz](/es/manage/voice-assistant/) del propio panel con micrófono, sea cual sea la app activa.
- **Sin selector de archivos ni reproducción de tipo casting.** El renderizador integrado admite vídeo del panel de control a pantalla completa.
- Sigue haciendo falta un **WebView del sistema compatible** para dibujar el frontend de Home Assistant. Uno obsoleto genera un aviso de salud en la interfaz web; actualízalo con el [método de tu panel](/es/hardware/guides/update-the-webview/).
- Inicio de sesión en el navegador y la instalación avanzada no interactiva funcionan sin root.
