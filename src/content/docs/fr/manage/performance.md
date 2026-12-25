---
title: Performances
description: Accélérez un panneau mural lent en filtrant ses entités, puis repérez ce qui le ralentit encore.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Si votre panneau est lent, commencez par activer le **Filtrage des entités**. Home Assistant n’envoie alors au panneau que les entités dont il a appris que le tableau de bord se sert. Pour commencer par prendre des mesures, consultez [Repérer ce qui ralentit encore le panneau](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtrer les entités

Le filtre fonctionne uniquement avec le [moteur de rendu intégré](/fr/manage/built-in-renderer/). Conservez votre autre application de tableau de bord si vous avez besoin des notifications push Android de l’application Companion.

L’apprentissage automatique peut manquer une entité nécessaire à une carte personnalisée ou à un modèle dynamique. Si la carte cesse alors de s’actualiser ou apparaît comme indisponible, [épinglez son entité](#if-a-card-stops-updating). Si vous avez plusieurs panneaux, commencez par un panneau dont vous pouvez vous passer.

Sur la page de l’appareil correspondant au panneau dans Home Assistant, sélectionnez **Visiter** et cherchez l’onglet **Entités**. Si cet onglet est absent, [Panel Assistant 1.1 gère le filtre](#if-panel-assistant-manages-the-filter).

Si l’onglet est présent, suivez ces étapes. S’il disparaît en cours de route, Panel Assistant 1.1 a pris le relais. Ignorez alors les étapes restantes.

1. Si le panneau utilise une autre application de tableau de bord, ouvrez **Configurer** et affichez les paramètres avancés de la carte **Tableau de bord**. Sous **Appli du tableau de bord**, sélectionnez **Moteur de rendu intégré (Panel Assistant)**.
2. Sur la carte **Moteur de rendu intégré** de la page **Configurer**, activez le **Filtrage des entités** et laissez-le activé.
3. Ouvrez l’onglet **Entités** et sélectionnez **Analyser le tableau de bord maintenant**. Si le bouton indique **Analyse en cours…**, attendez la fin de l’analyse.
4. Parcourez tous les onglets du tableau de bord et utilisez leurs commandes, fenêtres contextuelles et contenus conditionnels.
5. Examinez les listes d’entités actuelles, suggérées et obsolètes ou trop actives. Attribuez le statut **Épinglée** à toute entité dont [une carte personnalisée ou un modèle a besoin](/fr/manage/built-in-renderer/#templates-and-manual-pins) et qui manque dans les listes.
6. Résolvez les problèmes signalés par les contrôles du filtre d’entités au-dessus des listes. Restreignez la portée d’une règle trop large ou dynamique du tableau de bord, ou faites un choix explicite et acceptez l’avertissement.
7. Si le bouton à côté d’**Analyser le tableau de bord maintenant** indique **Appliquer l’ensemble de règles** ou **Activer les mises à jour automatiques**, sélectionnez-le et confirmez. S’il indique **Abonnement à jour**, le filtre est déjà en service.

<a id="if-a-card-stops-updating"></a>

### Si une carte cesse de s’actualiser

Laissez le filtre activé. Recherchez l’entité de la carte dans l’onglet **Entités** et attribuez-lui le statut **Épinglée**. Si cet onglet est absent, [épinglez-la dans Panel Assistant](#if-panel-assistant-manages-the-filter).

Pour recevoir à nouveau toutes les entités, désactivez le **Filtrage des entités** sur la page **Configurer** si ce réglage est visible, puis rechargez le tableau de bord. Si Panel Assistant 1.1 gère le filtre, épinglez plutôt l’entité manquante.

Si les listes ne correspondent plus au tableau de bord, [réinitialisez les données apprises](/fr/manage/built-in-renderer/#reset-learned-data). Cette opération efface aussi vos épinglages.

<a id="if-panel-assistant-manages-the-filter"></a>

### Si Panel Assistant gère le filtre

Il faut Panel Assistant 1.1 et la version 1.1 de l’application du panneau. Panel Assistant ne prend le relais qu’une fois le **Filtrage des entités** activé. L’onglet **Entités** et le réglage **Filtrage des entités** du panneau disparaissent alors.

1. Si la page **Configurer** du panneau affiche encore le **Filtrage des entités** comme désactivé, activez-le.
2. Ouvrez **Panel Assistant** dans la barre latérale de Home Assistant, puis **Tous les panneaux → Filtre d’entités** et choisissez le tableau de bord.
3. Si une carte cesse de s’actualiser, épinglez son entité à cet endroit. La modification s’applique à tous les panneaux qui utilisent ce tableau de bord, ce qui peut prendre quelques minutes.

<a id="2-lighten-the-dashboard"></a>

## 2. Alléger le tableau de bord

- Divisez un tableau de bord dense en vues ciblées et supprimez les cartes dont le panneau n’a jamais besoin.
- Préférez les cartes intégrées aux cartes personnalisées qui affichent des animations en continu ou exécutent beaucoup de JavaScript.
- Testez séparément les cartes de caméra et les cartes de graphiques. Elles peuvent être lentes même quand le filtre fonctionne.
- Simplifiez toute vue nettement plus lente que les autres. Le bouton **Recharger le tableau de bord** sur la page de l’appareil du panneau permet de rétablir temporairement l’affichage.

<a id="3-slow-down-noisy-entities"></a>

## 3. Réduire la fréquence de mise à jour des entités trop actives

Le filtre ne réduit pas la fréquence de mise à jour des entités affichées sur votre tableau de bord. Les wattmètres, les capteurs de distance Bluetooth et les modèles dont les valeurs changent rapidement peuvent s’actualiser très souvent.

Réduisez cette fréquence lorsque l’intégration le permet. Utilisez les filtres throttle et delta d’ESPHome, les intervalles de transmission Zigbee, `scan_interval` ou des mises à jour moins fréquentes des modèles. Vérifiez que vos automatisations et vos vues d’historique fonctionnent toujours avant de poursuivre les modifications.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Adapter le tableau de bord au matériel

Les panneaux PX30 et RK3566 peuvent bien faire fonctionner un tableau de bord ciblé, mais ils n’ont généralement que 2 Go de RAM. Évitez les flux de caméra volumineux, les animations complexes et les très grands graphiques d’historique. Les [pages consacrées au matériel](/fr/hardware/) comparent les panneaux pris en charge.

<a id="find-what-is-still-slow"></a>

## Repérer ce qui ralentit encore le panneau

Sélectionnez **Visiter**, puis ouvrez l’onglet **Tableau de bord** de l’application du panneau. Avant et après chaque modification, utilisez la même vue du tableau de bord pendant une durée comparable. Comparez ensuite les chiffres.

Utilisez toujours **Visiter** dès que Panel Assistant 1.1 gère le panneau. Si vous accédez directement à l’adresse du panneau, les trois premières rubriques ci-dessous n’affichent aucune mesure en temps réel, sauf si l’**API REST** est activée.

- **Réactivité du tableau de bord** : temps de chargement, rechargements inattendus et latence des appuis, lorsque les mesures WebView sont disponibles.
- **Flux d’état Home Assistant** : mises à jour par seconde et nombre d’entités. Cette rubrique peut aussi afficher jusqu’à trois entités générant le plus de trafic.
- **Performances** et **Processus principaux** : CPU, RAM, température et processus les plus actifs, selon les données disponibles.
- **Flux de la caméra**, sur un panneau proposant une caméra : nombre de spectateurs, débit et fréquence d’images.

Avec une application de tableau de bord distincte, l’application du panneau ne peut pas mesurer la latence des appuis. Elle n’affiche l’utilisation du CPU par le moteur de rendu et les mesures de rendu Android que si elle dispose d’un accès root ou de l’auxiliaire.

Avec le moteur de rendu intégré, la ligne **Cause probable** de la carte **Réactivité du tableau de bord** indique la cause qui se démarque et le degré de confiance associé, le cas échéant.

| Ce que vous observez                                                                                          | Cause probable                                                            |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Appuis retardés ou défilement saccadé avec beaucoup de mises à jour par seconde                               | Flux d’entités important, parfois accompagné de cartes lourdes            |
| Appuis retardés ou défilement saccadé avec peu de mises à jour                                                | Cartes lourdes                                                            |
| Une vue est nettement plus lente que les autres                                                               | Cartes lourdes, caméras ou graphiques d’historique                        |
| La vue devient vide ou le moteur de rendu se recharge à répétition                                            | Pression mémoire dans WebView ou défaillance du moteur de rendu           |
| Les entités cessent de s’actualiser, puis les mises à jour arrivent en rafale                                 | Connexion interrompue ou moteur de rendu incapable de suivre le rythme    |
| Un NSPanel Pro d’origine ralentit environ dix heures après le démarrage et `guard_process.sh` utilise un cœur | [Défaut du chien de garde Zigbee](#nspanel-pro-check-the-zigbee-watchdog) |

Si les chiffres se figent parce que le tableau de bord est surchargé, [prenez les mesures depuis un ordinateur](/fr/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Si la cause reste incertaine, copiez le **Rapport de diagnostic** (`/diag`) de la carte **Capacités** dans un rapport de bug.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro : vérifier le chien de garde Zigbee

Les anciens micrologiciels d’origine du Sonoff NSPanel Pro peuvent présenter un défaut dans le script `guard_process.sh` du fabricant. Recherchez ces signes sur un panneau par ailleurs au repos :

- `guard_process.sh` utilise en permanence près de 100 % d’un cœur du CPU. La mémoire occupée par son processus dépasse largement les quelque 9 Mo habituels.
- `zgateway` est absent ou ne se rétablit plus, ce qui rend Zigbee indisponible.
- Un redémarrage aide, mais la charge revient environ dix heures plus tard.

Le script défectueux exécute `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` toutes les cinq secondes.

Une [enquête communautaire](https://github.com/panel-assistant/android/issues/34) a confirmé le défaut sur un NSPanel Pro 120 équipé du micrologiciel d’origine 3.8.0.

D’autres versions du micrologiciel, de 1.x à 3.x, pourraient être touchées, mais cela n’a pas été vérifié. La communauté n’a pas trouvé ce défaut en examinant les versions 4.0.12 et 4.6.0.

Le [capteur de santé Zigbee](/fr/hardware/panels/sonoff/#zigbee-gateway) du panneau signale précisément cette ligne.

:::caution
Le ticket lié contient une solution de contournement proposée par l’auteur du signalement. Elle utilise un accès root et ADB pour modifier le script du fabricant. Le projet ne l’a pas validée de manière indépendante. Ne l’appliquez que si cette ligne exacte apparaît une seule fois dans le script.
:::

Si vous décidez de corriger le script :

1. Vérifiez d’abord que la sauvegarde existe et n’est pas vide. Si la ligne trouvée ne correspond pas à celle attendue, arrêtez-vous avant toute modification.
2. Préservez le propriétaire, le groupe, le mode et les métadonnées SELinux du fichier.
3. Revenez en arrière si le redémarrage ou la vérification échoue.
4. Remettez `/vendor` en lecture seule.
5. Vérifiez `zgateway` et sa disponibilité dans Home Assistant.

Une mise à jour du micrologiciel qui réécrit `/vendor` supprime le correctif. Le défaut ne revient que si le nouveau micrologiciel contient encore cette ligne.

<a id="remote-webview-debugging"></a>

## Débogage WebView à distance

Utilisez la carte **Débogage WebView à distance** uniquement pour examiner le code source de la page. Le relais réseau exige un accès root. Quel que soit le type de tableau de bord, appuyez sur **Arrêter** sur la carte lorsque vous avez terminé.

Avec une application de tableau de bord distincte, activez d’abord son propre réglage de débogage WebView à distance, puis relancez le tableau de bord.

Avec le moteur de rendu intégré, le relais nécessite l’**ADB réseau**. Tant que ce réglage est activé, toute personne sur votre réseau pourrait prendre le contrôle du panneau.

1. Sur la page **Configurer** du panneau, activez **ADB réseau** dans les paramètres avancés de la section **Système**.
2. Redémarrez le panneau.
3. Lorsque vous avez terminé, désactivez à nouveau **ADB réseau**.
