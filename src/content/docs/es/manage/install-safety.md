---
title: Seguridad de la instalación
description: Cómo hacer una copia de seguridad de un panel, qué se guarda antes de una actualización y qué hacer si una instalación se detiene a medias.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Copia de seguridad antes de actualizar la aplicación

Haz siempre una copia de seguridad completa antes de eliminar la aplicación o borrar sus datos. Haz otra antes de actualizar la aplicación, porque la copia automática puede fallar.

1. En Home Assistant, elige el panel en la barra lateral de Panel Assistant.
2. Abre **Instalar**. En **Copia de seguridad y restauración**, elige **Descargar copia de seguridad**.
3. Establece una frase de contraseña para obtener un archivo cifrado `.hpb`. Si la pierdes, no podrás recuperarla. Una copia sin cifrar es un archivo `.zip`.
4. Comprueba que el archivo descargado no esté vacío y guárdalo en un lugar seguro. Ambos formatos pueden contener credenciales.

Para restaurar la copia, abre **Instalar** y luego **Restaurar**. El resultado aparece en la misma tarjeta.

En Panel Assistant 1.1, también puedes restaurar una copia automática desde **Todos los paneles → Copias de seguridad** en la barra lateral.

La copia incluye los ajustes, el estado guardado del panel y el catálogo de perfiles. También incluye los datos de inicio de sesión de Home Assistant Companion si la opción **Incluir inicio de sesión de Home Assistant Companion** está disponible y marcada. Tras la restauración, el panel vuelve a generar su catálogo de entidades y sus historiales de proximidad y condiciones ambientales.

Panel Assistant intenta hacer una copia de seguridad de los ajustes antes de cada actualización de la aplicación desde Home Assistant. Si esa copia falla:

- **Panel Assistant 1.0** detiene la actualización. Conserva hasta cinco copias de seguridad por panel.
- **Panel Assistant 1.1** se detiene si el panel sigue ocupado. En la mayoría de los demás casos, actualiza la aplicación sin una copia nueva y muestra la notificación **Error en la copia de seguridad previa a la actualización**. Conserva las copias según su antigüedad y también guarda hasta cinco de las instantáneas más recientes tomadas antes de las actualizaciones de cada panel.

<a id="if-an-install-stops-part-way"></a>

## Si una instalación se detiene a medias

Puedes repetirla, pero comprueba primero si hay algún mensaje.

- **Por red:** si Home Assistant muestra un mensaje, [búscalo en Resolución de problemas](/es/manage/troubleshooting/#a-network-install-stopped-partway) y sigue los pasos indicados. Si no hay ningún mensaje, vuelve a añadir el panel con la misma dirección. Home Assistant comprueba el panel antes de cambiar nada.
- **Por USB:** sigue las instrucciones que muestre el instalador. Si lo cerraste, vuelve a abrirlo desde Home Assistant en el mismo navegador. El instalador comprueba el paso interrumpido y continúa.

<a id="if-the-panel-app-is-already-installed"></a>

## Si la aplicación del panel ya está instalada

- **Por red:** Home Assistant conecta el panel y no instala nada.
- **Por USB:** si el panel tiene exactamente la versión que seleccionaste, el instalador termina la configuración. Si tiene otra versión, el instalador vuelve a conectar el panel sin [actualizar la aplicación](/es/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Lo que Panel Assistant deja intacto

La instalación establece la aplicación como pantalla de inicio del panel y cambia algunos ajustes de Android. Antes de empezar, lee [qué cambia durante la configuración](/es/install/installing-ha-paneld/#on-the-panel).

Panel Assistant nunca rootea un panel ni modifica su firmware. En algunos paneles con root, puedes [hacer tú mismo una copia de seguridad del firmware](/es/hardware/guides/firmware-backup-and-restore/).
