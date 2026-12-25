---
title: Micrologiciels
description: Consultez les versions de micrologiciel Sonoff, Shelly et Meta Portal indexées par modèle et par version, avec les disponibilités enregistrées et les liens d’archive.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Vue d’ensemble
  order: 0
---

[Rechercher un micrologiciel par modèle et par version](/fr/hardware/firmware/builds/). Si le lien du fabricant ne fonctionne plus, utilisez la copie archivée lorsqu’elle est répertoriée. Avant de modifier le micrologiciel d’un panneau, consultez [Sauvegarde et restauration du micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display : rester sur la version 2.8.5 ou antérieure]
**Pour le moment, ne mettez pas à jour un X2i, XL, X1i, U1 ou D1 vers la version 2.8.6 ou 2.8.7 du micrologiciel.** Dans ces deux versions, l’écran d’accueil de Shelly remplace celui que vous avez choisi chaque fois qu’il se lance ou que l’application d’accueil change. Vous ne pouvez annuler aucune de ces deux mises à jour depuis le menu Paramètres de Shelly, car la version 2.8.6 a supprimé l’option **Désinstaller toutes les mises à jour**.

Le Wall Display d’origine et le X2 (Gen 1, `WallDisplay`) ne présentent pas ce problème d’écran d’accueil. Consultez l’[avertissement sur le micrologiciel Shelly](/fr/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Micrologiciels par fabricant

- **Sonoff NSPanel Pro :** [adresses de téléchargement, procédure de mise à jour et étapes de flashage](/fr/hardware/firmware/nspanel-pro/). L’index des versions répertorie séparément les modèles 86P et 120P.
- **Shelly Wall Display :** [choix et installation d’une version](/fr/hardware/panels/shelly/#firmware-ota-mechanism). L’index des versions indique les fichiers de mise à jour utilisés par chaque modèle documenté.
- **Meta Portal :** [versions pour chaque modèle](/fr/hardware/panels/meta/#firmware), avec les copies archivées des fichiers de téléchargement du fabricant.
- **Smatek S9E :** [les deux versions du fabricant que nous avons analysées](/fr/hardware/panels/smatek/s9e/#firmware-versions). Les liens de téléchargement d’origine ne fonctionnent plus.

Si votre panneau n’est pas encore documenté, [envoyez-nous une copie de son micrologiciel](/fr/hardware/firmware/submit/) pour nous aider à le prendre en charge.

L’index ne répertorie que les versions qui ont été trouvées. Une version absente de l’index peut donc exister. La présence d’une version dans l’index ne signifie pas que nous l’avons évaluée.

<a id="firmware-updates-and-capabilities"></a>

## Mises à jour du micrologiciel et fonctionnalités

Une mise à jour peut corriger une faille de sécurité tout en supprimant un accès nécessaire à certaines fonctionnalités de Panel Assistant. Avant de procéder à la mise à jour, vérifiez le modèle et la version exacts de votre panneau sur [la page qui lui est consacrée](/fr/hardware/#panels). Reporter une mise à jour vous prive aussi de ses correctifs de sécurité. Mettez donc leur intérêt en balance avec l’accès que vous perdriez.

Vous conseiller de reporter une mise à jour précise ne signifie pas que nous vous recommandons de revenir à une version antérieure ou de conserver systématiquement les anciennes versions du micrologiciel.

Si la page du panneau ne couvre pas votre version, considérez que l’on ignore à la fois si vous perdrez cet accès et si la faille de sécurité est corrigée. La [version du noyau à elle seule](/fr/hardware/guides/root-access/#potential-routes-on-other-firmware) ne permet pas de savoir si une faille est corrigée.
