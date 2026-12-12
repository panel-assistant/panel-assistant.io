---
title: Paquets du fabricant
description: Empêcher une application intrusive du fabricant de se relancer au démarrage et de recouvrir votre tableau de bord, de façon réversible et uniquement pour les paquets choisis.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

Une mise à jour du micrologiciel peut laisser sur le panneau une application du fabricant qui se relance au démarrage et affiche un widget flottant par-dessus votre tableau de bord. Sur le Sonoff NSPanel Pro 120, par exemple, une mise à jour du micrologiciel a laissé `com.eWeLinkControlPanel` démarrer au lancement et superposer un widget de commande à tout ce qu’affichait le panneau. L’application du panneau peut neutraliser de tels paquets, mais uniquement ceux que vous nommez.

## Son fonctionnement

L’application du panneau exécute trois actions privilégiées en arrière-plan. Elle attend la fin de la configuration initiale avant d’appliquer vos choix. Au démarrage, elle applique à nouveau les choix enregistrés pour les paquets admissibles si l’accès root ou l’assistant root est disponible.

| Étape                              | Mécanisme                                   | Effet                                                                                 |
| ---------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------- |
| Forcer l’arrêt                     | `am force-stop <pkg>`                       | Arrête l’application et retire tout widget flottant qu’elle affichait.                |
| Désactiver la relance au démarrage | `pm disable-user --user 0 <pkg>`            | Empêche son redémarrage au prochain démarrage. Réversible avec `pm enable <pkg>`.     |
| Bloquer les superpositions         | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Retire sa permission de dessiner une fenêtre flottante par-dessus le tableau de bord. |

Ces trois actions sont privilégiées. La fonction nécessite donc **root ou l’[assistant root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Sur les panneaux comme le [Tuya TPA10](/fr/hardware/panels/tuya/tpa10/), où l’application ne peut pas accéder directement à root, un assistant fonctionnel exécute les commandes `STOP`, `DISABLE` et `OVERLAY`.

## Utilisation

Gérez les paquets du fabricant dans l’onglet **Installer** de l’interface web du panneau. Vous pourriez en avoir besoin lors de la configuration du panneau ou après une mise à jour du micrologiciel.

Ouvrez directement l’adresse du panneau, par exemple `http://<panel-ip>:8888/install` avec le port par défaut. Le bouton **Visiter** sur la page de l’appareil dans Home Assistant peut ouvrir l’interface web du panneau ou sa page dans la barre latérale Panel Assistant. Dans l’interface web du panneau, ouvrez **Installer** et cherchez la carte **Paquets du fabricant**.

Appuyez sur **Rechercher un paquet…** pour ouvrir une liste des applications du panneau que vous pourriez vouloir contrôler, regroupées pour faciliter le choix :

- **Recommandées pour ce panneau** : applications du micrologiciel signalées par le profil matériel. Le profil NSPanel Pro comprend `com.eWeLinkControlPanel`, qui apparaît si ce paquet est installé et peut être neutralisé. Chaque entrée comporte des **étiquettes** (par exemple `vendor` pour les applications du fabricant, `chipset` pour les applications d’usine et de test du fabricant de la puce, `overlay` ou `boot`) et une courte **note** du profil expliquant pourquoi elle figure dans la liste.
- **Autres applications** : les applications du panneau qui ne font pas partie du système Android de base. Sur un panneau sans profil connu, c’est ici qu’il faut chercher les ajouts du fabricant disposant d’une entrée dans le lanceur ou d’une permission de superposition. Si un paquet ne figure pas dans la liste, vous pouvez saisir son nom directement.
- **Utilisant le plus le CPU** : les paquets qui utilisent actuellement le plus le processeur. Les paquets protégés sont affichés à titre indicatif, sans bouton d’action. Neutralisez uniquement un paquet que vous reconnaissez.

Choisissez **Neutraliser** pour un paquet admissible, ou saisissez son nom si vous le connaissez. Si **Tout neutraliser selon les recommandations** (ou **Neutraliser toutes les applications recommandées** en 1.0.7) apparaît, ce bouton sélectionne les paquets recommandés, installés sur le panneau et admissibles. Aucun enregistrement séparé n’est nécessaire. La carte liste les paquets sélectionnés, chacun avec un bouton **Réactiver**. Le sélecteur propose aussi **Réactiver** pour les paquets admissibles déjà désactivés.

Aucun paquet n’est sélectionné lors d’une nouvelle configuration. Sans accès root ni assistant root, la carte reste visible mais verrouillée, avec une explication de l’accès manquant. Avec l’application du panneau en version 1.0.7, si le mode **Renforcé** est actif et que vous ouvrez l’adresse web depuis un autre appareil, approuvez **Neutraliser**, **Neutraliser toutes les applications recommandées** ou **Réactiver** sur le panneau lui-même.

## Sécurité

- **Réversible.** Utilisez **Réactiver** pour annuler la modification. La neutralisation laisse le paquet installé et conserve les données de l’application. Une mise à jour d’application ou du micrologiciel peut modifier la liste des paquets présents. Lorsque l’application du panneau conserve ses réglages, elle conserve aussi vos sélections.
- **Les paquets critiques sont refusés.** L’application protège l’interface système, les paramètres, la téléphonie, le framework Android et Panel Assistant lui-même. L’assistant root refuse également d’arrêter ou de désactiver ces paquets.
- **La restauration conserve les permissions enregistrées.** Lorsque vous réactivez un paquet neutralisé par l’application du panneau, celle-ci tente de restaurer la permission de superposition enregistrée avant la neutralisation. Si la restauration échoue, elle garde la permission enregistrée pour pouvoir réessayer. Si un paquet a été désactivé hors de l’application du panneau et que sa permission de superposition n’a pas été enregistrée, **Réactiver** tente seulement de le réactiver.

:::caution
Vous choisissez les paquets à désactiver. Limitez-vous aux logiciels du fabricant que vous reconnaissez. Si vous désactivez un lanceur du fabricant que vous utilisez, le panneau peut devenir difficile à utiliser depuis son propre écran. Si l’interface web du panneau est toujours accessible, utilisez **Réactiver** dans la carte **Paquets du fabricant**. En cas de doute, laissez le paquet en place.
:::
