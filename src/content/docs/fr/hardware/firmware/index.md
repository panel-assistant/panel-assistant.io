---
title: Micrologiciels
description: Consultez les versions de micrologiciel Sonoff, Shelly et Meta Portal indexées par modèle et par version, avec les disponibilités enregistrées et les liens d’archive.
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
sidebar:
  label: Vue d’ensemble
  order: 0
---

Les fabricants de panneaux muraux publient très peu d’informations sur leurs micrologiciels. Les URL de téléchargement ne sont pas répertoriées, changent sans préavis et disparaissent lorsqu’une nouvelle version sort. Les notes de version sont souvent absentes. L’index des micrologiciels recense les versions trouvées pour que vous puissiez retrouver et vérifier une version connue et, si elle a été archivée, la récupérer après son retrait par le fabricant.

## Contenu de l’index

Pour chaque fichier de micrologiciel, l’index indique le modèle, la version, l’URL de téléchargement et la taille, avec les vérifications de disponibilité et les captures Wayback lorsqu’elles sont enregistrées. [Consulter toutes les versions indexées par modèle et par version](/fr/hardware/firmware/builds/). Les [fichiers de données source](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) combinent les données des catalogues Sonoff et Shelly avec des métadonnées de paquets Meta Portal vérifiées manuellement. Le moniteur quotidien des URL fournit l’historique de disponibilité pour Sonoff et Shelly.

:::note
L’index ne répertorie que les versions qui ont été trouvées. L’absence d’une entrée ne permet pas de savoir si le fabricant a publié cette version.
:::

## Micrologiciels par fabricant

:::danger[Shelly Wall Display : rester sur la version 2.8.5 ou antérieure]
**Ne mettez pas à jour les modèles Shelly Wall Display modernes (X2i, XL, X1i, U1 ou D1) vers le micrologiciel 2.8.6 ou 2.8.7 tant que leur compatibilité n’a pas été vérifiée.** Sur les modèles WallDisplayV2, le micrologiciel 2.8.6 supprime l’exception par modèle au verrouillage imposé par le propriétaire de l’appareil et ajoute un mécanisme de surveillance de `ACTION_PREFERRED_ACTIVITY_CHANGED` qui rétablit systématiquement le lanceur Stargate de Shelly comme application HOME préférée persistante dès que l’activité principale de Stargate s’exécute ou que l’application HOME change (le `WallDisplay` Gen 1 compile un stub `DeviceAdminBridge` sans effet et omet `ShellyDeviceAdminReceiver` et `PreferredActivityReceiver`, il n’impose donc pas ce verrouillage HOME) ; le micrologiciel 2.8.6 supprime également l’option **Désinstaller toutes les mises à jour**. Le micrologiciel 2.8.7 conserve ce verrouillage. Voir [avertissement sur le micrologiciel de la gamme Shelly Wall Display](/fr/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/fr/hardware/firmware/nspanel-pro/) présente le schéma des URL du CDN CoolKit, la méthode de vérification d’une URL, la procédure de mise à jour et la procédure de flashage vérifiée sur le matériel. Les [versions pour les modèles 86P et 120P](/fr/hardware/firmware/builds/) sont répertoriées séparément.
- La [page de la gamme Shelly Wall Display](/fr/hardware/panels/shelly/#firmware-ota-mechanism) décrit les canaux OTA, les points de terminaison de mise à jour et le format des fichiers. L’[index des versions](/fr/hardware/firmware/builds/) indique quels canaux OTA partagés correspondent à chacun des modèles documentés.
- [Meta Portal](/fr/hardware/panels/meta/) : l’[index des versions](/fr/hardware/firmware/builds/) répertorie les métadonnées de paquets vérifiées manuellement et renvoie aux téléchargements du fabricant archivés.
- La page du [Smatek S9E](/fr/hardware/panels/smatek/s9e/#versions-du-micrologiciel) décrit les deux images de micrologiciel d’origine analysées et leurs différences.

Avant de modifier le micrologiciel d’un panneau, consultez [Sauvegarde et restauration du firmware](/fr/hardware/guides/firmware-backup-and-restore/).

Pour aider à ajouter la prise en charge d’un panneau qui n’est pas encore pris en charge, suivez le guide [Soumettre une copie du micrologiciel](/fr/hardware/firmware/submit/) afin de recueillir par ADB et de partager une copie du micrologiciel en lecture seule, après masquage des données sensibles.

<span id="firmware-updates-and-capabilities"></span>

## Mises à jour du micrologiciel et fonctionnalités

Lorsqu’il évalue de nouvelles familles de panneaux et des versions de micrologiciel publiées par les fabricants, Panel Assistant tient compte des correctifs de sécurité et des accès utiles aux propriétaires, notamment des [voies d’accès potentielles via CVE-2026-43499](/fr/hardware/guides/root-access/#voies-daccès-potentielles-sur-dautres-micrologiciels). La présence d’un téléchargement dans l’index ne suffit pas à établir que la version a été évaluée.

Lorsqu’il est établi qu’une mise à jour ferme un accès qui permet d’utiliser des fonctionnalités utiles de Panel Assistant, la documentation du modèle doit préciser les versions exactes qui permettent cet accès et celles qui sont touchées, la fonctionnalité perdue, la conséquence du maintien de l’ancienne version sur la sécurité et la procédure de récupération disponible. Il est alors possible de recommander de différer cette mise à jour précise si l’intérêt de conserver la fonctionnalité justifie le compromis de sécurité pour cette installation. Cette recommandation se limite au report de cette mise à jour précise et exclut aussi bien la conservation systématique de tout micrologiciel vulnérable que le retour à une version antérieure sur un panneau.

Avant de prendre une décision, vérifiez le modèle et la version exacts de votre panneau dans la documentation correspondante. Un fabricant peut publier une version sans y intégrer un correctif apporté au code source de Linux. Il peut aussi intégrer un correctif sans changer la version du noyau. En l’absence de preuves vérifiées pour la version concernée, considérez que la conservation des fonctionnalités et l’état de la vulnérabilité restent inconnus.
