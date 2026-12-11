---
title: Paquetes del fabricante
description: Impedir de forma reversible que una aplicación intrusiva del fabricante vuelva a iniciarse al arrancar y se superponga al panel de control, solo para los paquetes que elijas.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

Una actualización de firmware puede dejar en el panel una aplicación del fabricante que vuelve a iniciarse al arrancar y muestra un widget flotante sobre el panel de control. En el Sonoff NSPanel Pro 120, por ejemplo, una actualización dejó `com.eWeLinkControlPanel` iniciándose al arrancar y superponiendo un widget de control sobre cualquier contenido. La aplicación del panel puede neutralizar paquetes como este, pero solo los que indiques.

## Qué hace

La app del panel aplica tres acciones privilegiadas en segundo plano. Espera a que termine la configuración inicial para aplicar tu selección. Al arrancar, vuelve a aplicar la selección guardada a los paquetes que cumplen los requisitos si dispone de root o del auxiliar root.

| Paso                             | Mecanismo                                   | Efecto                                                                                    |
| -------------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Forzar detención                 | `am force-stop <pkg>`                       | Detiene la aplicación y retira los widgets flotantes que mostraba.                        |
| Desactivar el inicio al arrancar | `pm disable-user --user 0 <pkg>`            | Impide que vuelva a iniciarse en el siguiente arranque. Reversible con `pm enable <pkg>`. |
| Bloquear superposiciones         | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Retira su permiso para dibujar una ventana flotante sobre el panel de control.            |

Las tres acciones son privilegiadas, así que la función necesita **root o el [auxiliar root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. En paneles como el [Tuya TPA10](/es/hardware/panels/tuya/tpa10/), donde la app no puede acceder directamente a root, un auxiliar operativo ejecuta los comandos `STOP`, `DISABLE` y `OVERLAY`.

## Cómo utilizarlo

Gestiona los paquetes del fabricante en la pestaña **Instalar** de la interfaz web del panel. Puede hacerte falta al configurar un panel o después de actualizar el firmware.

Abre directamente la dirección del panel, por ejemplo `http://<panel-ip>:8888/install` con el puerto predeterminado. El botón **Visitar** de la página del dispositivo del panel en Home Assistant puede abrir la interfaz web del panel o su página en la barra lateral de Panel Assistant. En la interfaz web del panel, abre **Instalar** y busca la tarjeta **Paquetes del fabricante**.

Pulsa **Buscar un paquete…** para abrir una lista de aplicaciones del panel que quizá quieras controlar, agrupadas para facilitar la elección:

- **Recomendadas para este panel**: aplicaciones del firmware señaladas por el perfil de hardware. El perfil del NSPanel Pro incluye `com.eWeLinkControlPanel`, que aparece si está instalado y cumple los requisitos. Cada entrada lleva **etiquetas** (por ejemplo, `vendor` para aplicaciones del fabricante del panel, `chipset` para aplicaciones de fábrica y pruebas del fabricante del chip, `overlay` o `boot`) y una breve **nota** del perfil que explica por qué figura en la lista.
- **Otras aplicaciones**: aplicaciones del panel que no forman parte de los componentes básicos de Android. En un panel sin un perfil conocido, aquí es donde debes buscar complementos del fabricante con una entrada en el lanzador o permiso de superposición. Si un paquete no aparece en la lista, puedes introducir su nombre directamente.
- **Mayor uso de CPU**: los paquetes que más CPU consumen en ese momento. Los paquetes protegidos se muestran como referencia, sin botón de acción. Restringe solo los paquetes que reconozcas.

Selecciona **Controlar** para un paquete que cumpla los requisitos o escribe su nombre si lo conoces. Si aparece **Controlar todas las recomendadas**, esta opción selecciona los paquetes recomendados instalados en el panel que cumplen los requisitos. No hay que guardar aparte. La tarjeta enumera los paquetes seleccionados, cada uno con un botón **Volver a habilitar**. El selector también ofrece **Volver a habilitar** para los paquetes que cumplen los requisitos y ya estaban desactivados.

La configuración inicial empieza sin paquetes seleccionados. Sin root ni el auxiliar root, la tarjeta permanece visible, pero bloqueada, y explica qué acceso falta. En la app del panel 1.0.7, si el modo reforzado está activo y abres la dirección web del panel desde otro dispositivo, aprueba **Controlar**, **Controlar todas las recomendadas** o **Volver a habilitar** en el propio panel.

## Seguridad

- **Reversible.** Usa **Volver a habilitar** para deshacer el cambio. El paquete sigue instalado y conserva los datos de la aplicación. Las actualizaciones de apps o firmware pueden cambiar los paquetes presentes. Si la app del panel conserva sus ajustes, también conserva tu selección.
- **Se rechazan los paquetes críticos.** La app protege la interfaz del sistema, Ajustes, la telefonía, el framework de Android y Panel Assistant. El auxiliar root también se niega a detener o desactivar esos paquetes.
- **Al volver a habilitar se intenta restaurar el permiso guardado.** Cuando vuelves a habilitar un paquete que restringió la app del panel, esta intenta restaurar el permiso de superposición que registró antes de restringirlo. Si la restauración falla, conserva el permiso guardado para volver a intentarlo. Si el paquete se desactivó fuera de la app del panel y no tiene un permiso de superposición guardado, **Volver a habilitar** solo intenta habilitarlo.

:::caution
Estás eligiendo qué paquetes desactivar, así que limita la selección a software del fabricante que reconozcas. Desactivar un lanzador del fabricante que usas puede dificultar la navegación en la propia pantalla del panel. Si aún puedes acceder a la interfaz web del panel, usa **Volver a habilitar** en la tarjeta **Paquetes del fabricante**. En caso de duda, deja el paquete como está.
:::
