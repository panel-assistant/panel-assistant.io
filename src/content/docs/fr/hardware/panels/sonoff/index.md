---
title: Sonoff NSPanel Pro
description: Caractéristiques des Sonoff NSPanel Pro 86P et 120P d’origine, panneaux Rockchip PX30 avec radio Zigbee intégrée.
vendor: Sonoff
panelIndex: true
sidebar:
  label: Vue d’ensemble
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Activez adb](#gaining-adb-and-root-access) depuis l’application eWeLink sur votre téléphone, puis [installez l’application du panneau](/fr/install/installing-ha-paneld/).

Cette page concerne les **[86P](/fr/hardware/panels/sonoff/nspanel-pro-86p/)** et **[120P](/fr/hardware/panels/sonoff/nspanel-pro-120p/)**, pas le **[NSPanel Pro Gen2 86](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/)** à deux relais.

<a id="gaining-adb-and-root-access"></a>

## Obtenir l’accès adb et root

:::caution
**Sur un 120P, l’alimentation du panneau par son port USB a déclenché une mise à jour d’usine qui a effacé ses applications et ses paramètres.** Sur un 120P, essayez d’abord la méthode eWeLink. N’utilisez l’USB que si vous êtes prêt à reconfigurer le panneau.
:::

adb permet à un ordinateur ou à Home Assistant d’installer des applications sur le panneau. Il n’y a **aucun mot de passe adb**. Avant toute étape comportant une commande `adb`, [installez adb sur votre ordinateur](/fr/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Activer adb

**Micrologiciel 1.3.2 ou ultérieur, ou si vous ne connaissez pas votre version :**

1. Associez le panneau à votre compte eWeLink.
2. Dans l’**application eWeLink** sur votre téléphone, et non sur le panneau, ouvrez les _Paramètres de l’appareil_ du panneau.
3. Touchez huit fois l’**ID de l’appareil**, ou jusqu’à ce que le _Mode développeur_ apparaisse.
4. Activez-y adb.

Sur certaines versions du micrologiciel, cela active aussi adb en réseau. Le boîtier peut alors rester fermé.

Pour le vérifier, exécutez `adb connect <panel-ip>:5555` sur votre ordinateur. Vous trouverez l’adresse du panneau dans la liste des appareils connectés à votre routeur.

Si la connexion réussit, ignorez les commandes de l’étape 2. Sinon, suivez la procédure USB pour les anciens micrologiciels. Sur un 120P, cette procédure peut effacer les applications et les paramètres du panneau.

**Anciens micrologiciels :** utilisez le port USB à l’intérieur du boîtier.

1. Coupez l’alimentation secteur au disjoncteur. Laissez-la coupée tant que le panneau est connecté à un ordinateur.
2. Sur le 86P, retirez les vis arrière et débranchez le connecteur tactile. Le port se trouve derrière le capot arrière et la carte électronique.
3. Branchez l’ordinateur par USB. Sur un 120P, cela peut effacer les applications et les paramètres du panneau.

Le port du 120P se trouve lui aussi à l’intérieur du boîtier, mais l’étape 2 concerne uniquement le 86P.

**Uniquement si l’application eWeLink ne propose pas le mode développeur** (cas signalé sur certains micrologiciels à partir de la version 1.4), forcez le démarrage en mode récupération. **Cette opération efface les applications et les paramètres du panneau.** Elle restaure aussi le micrologiciel de la partition de récupération, souvent la version plus ancienne livrée avec le panneau.

1. Téléchargez [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) sur votre ordinateur.
2. Coupez l’alimentation secteur au disjoncteur, puis ouvrez le boîtier et branchez un ordinateur par USB. Laissez le secteur coupé tant que l’ordinateur est connecté.
3. Coupez et rétablissez l’alimentation du panneau **cinq fois** pendant l’animation de démarrage Sonoff. N’utilisez jamais le disjoncteur secteur pour cette opération lorsque le boîtier est ouvert.
4. Pendant le démarrage en mode récupération, exécutez `adb install ultra-small-launcher.apk`.
5. Après le redémarrage, définissez ce lanceur (application d’écran d’accueil) comme lanceur par défaut.
6. Suivez le chemin _Paramètres, Système, À propos de la tablette, Numéro de build_ et touchez sept fois le dernier élément, puis activez le débogage USB.

<a id="2-switch-to-network-adb"></a>

### 2. Passer à adb en réseau

Exécutez ces commandes sur l’ordinateur pendant qu’adb fonctionne par USB :

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Pour installer votre propre application, exécutez `adb -s <panel-ip>:5555 install your-app.apk`.

### 3. Root

L’accès root est facultatif. L’application du panneau [s’installe et fonctionne sans lui](/fr/hardware/guides/root-access/#what-root-is-for). Sur ce panneau, l’accès root permet à l’application d’éteindre complètement le rétroéclairage.

L’accès root est permanent, même après une réinitialisation d’usine. Les panneaux rootés enregistrés auprès d’eWeLink [perdent aussi définitivement certaines fonctions cloud](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Pour obtenir l’accès root, l’application du panneau a besoin d’une installation permanente de `su`, le programme qui accorde cet accès aux applications. La version testée est **SuperSU `su` 2.76** :

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Ne désactivez pas les applications eWeLink (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) tant qu’adb et `su` ne fonctionnent pas tous les deux de manière fiable. Vous devez aussi disposer d’un autre moyen de revenir à l’accueil et à l’écran précédent, comme les actions de navigation de l’application du panneau. Avec le micrologiciel 4.x, la désactivation de `com.eWeLinkControlPanel` peut laisser la passerelle Zigbee à l’arrêt si l’[interrupteur du routeur Zigbee](#zigbee-gateway) n’est pas activé.

Sources : les guides de blakadder sur l’[installation d’APK](https://blakadder.com/nspanel-pro-sideload/) et les [secrets du NSPanel Pro](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## WebView : commencer par sa mise à jour

Le WebView système affiche votre tableau de bord. L’installation et les mises à jour de l’application du panneau lancées depuis Home Assistant peuvent installer un WebView dont la compatibilité a été vérifiée.

Si cette mise à jour reste inachevée, choisissez **Réessayer** dans la fiche de réparation associée à la mise à jour du panneau. La [solution de repli manuelle](/fr/hardware/guides/update-the-webview/#manual-fallback) consiste à effectuer la mise à jour par adb.

Un 86P sous micrologiciel 3.5.1 était livré avec Chromium 107 (`107.0.5304.105`), trop ancien pour un tableau de bord Home Assistant actuel. Il exécute Chromium 138 après une mise à jour par adb. Vérifiez d’abord la version installée.

<a id="variants-86p-and-120p"></a>

## Variantes : 86P et 120P

|                                   | 86P                                                               | 120P                                                                          |
| --------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Écran                             | **480×480** carré, environ 4 pouces, 160 dpi, portrait uniquement | **750×1334** portrait, 240 dpi (valeur forcée à 250), mode paysage disponible |
| Puce                              | Rockchip **PX30**                                                 | Rockchip **RK3326-S**, même famille                                           |
| `ro.product.version`              | `NSPanel86P_x.y.z` ou `s6_android_x.y.z`                          | `NSPanel120P_x.y.z`                                                           |
| Images complètes du micrologiciel | Jusqu’à **3.0.0**, ainsi que **4.0.12**                           | **4.0.12** uniquement                                                         |

Les deux modèles disposent de :

- Android 8.1 (API 27), arm64-v8a, 2 Go de RAM et environ 3,5 Go de stockage dans `/data`
- Zigbee 3.0, Wi-Fi et Bluetooth, mais ni NFC, ni IR, ni Ethernet, ni réseau cellulaire
- un microphone et un haut-parleur compatibles avec l’[assistant vocal](/fr/manage/voice-assistant/)

Les deux modèles indiquent `px30_evb` comme nom de modèle. Pour les distinguer, vérifiez la taille de l’écran ou exécutez `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Particularités du micrologiciel par version

Par prudence, restez en **4.0.12** sur les deux modèles. Testez d’abord toute version plus récente sur un seul panneau. Le flashage n’a été testé sur le matériel que jusqu’à la version **4.4.0**.

Ce tableau reprend les numéros de version affichés dans l’application eWeLink, et non ceux de `ro.product.version`.

| Micrologiciel        | Changements                                                                                                                                                                                                                                                               | Marche à suivre                                                                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1.4 et ultérieur** | La suppression du mode développeur a été signalée, mais des propriétaires indiquent qu’il fonctionne en 1.7.0 et 3.4.0. Les micrologiciels 4.x examinés l’incluent toujours.                                                                                              | [Essayez d’abord l’application eWeLink](#gaining-adb-and-root-access). La solution de repli **efface les applications et les paramètres du panneau**.      |
| **4.0.0**            | Intègre la boutique d’applications F-Droid.                                                                                                                                                                                                                               | Vérifiez que les versions **APP** et **OS** sont toutes deux égales ou supérieures à 4.0.0.                                                                |
| **4.5.1 et 4.5.2**   | De nombreux propriétaires signalent des redémarrages en boucle sur les deux modèles, toutes les 10 à 60 minutes environ. Nous n’avons pas reproduit ce problème.                                                                                                          | Utilisez la version 4.0.12 ou testez une version ultérieure sur un seul panneau.                                                                           |
| **4.5.3**            | Découverte automatique Matter. Met à jour le micrologiciel système sur le 120P, mais uniquement les applications sur le 86P.                                                                                                                                              | Aucun élément ne signale de redémarrages en boucle propres à cette version.                                                                                |
| **4.6.0**            | Portail web local à l’adresse `nspanelpro.local`. Il permet de gérer l’export MQTT Discovery vers Home Assistant et le pont Matter, tous deux [introduits en 4.1.0](/fr/hardware/firmware/nspanel-pro/).                                                                  | La version 4.6.2 ne met à jour que les applications.                                                                                                       |
| **4.7.0**            | Commande de l’interrupteur BASIC-1GS à l’écran. [Des propriétaires signalent](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) des problèmes de connexion des sous-appareils, sans vérification indépendante.                                                | Un redémarrage a résolu le problème pour certains propriétaires, mais pas pour tous.                                                                       |
| **4.8.0**            | Rotation de l’écran, prise en charge de davantage d’appareils Zigbee et commande de Smart Security depuis Home Assistant. L’équipe eWeLink a [décrit une option de mise à jour automatique](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240). | La stabilité reste inconnue. Vérifiez le réglage des mises à jour automatiques, sinon le panneau pourrait se mettre à jour tout seul.                      |
| **4.9.x**            | `com.eWeLinkControlPanel` ajoute une passerelle Bluetooth BTHome.                                                                                                                                                                                                         | Si le panneau exécute un proxy Bluetooth, désactivez cette application. Lisez d’abord [dans quelles conditions vous pouvez le faire sans risque](#3-root). |

Consultez le [journal des modifications de Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) pour les notes de version et la page [Micrologiciel du NSPanel Pro](/fr/hardware/firmware/nspanel-pro/) pour les téléchargements et le flashage. Avant de changer de micrologiciel, lisez [Sauvegarder et restaurer le micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes). N’utilisez pas `rkdeveloptool` sur ce panneau.

Utilisez le micrologiciel prévu pour le modèle exact. Les Tuya S6E et T6E sont des matériels différents et leur compatibilité reste à vérifier. Seaky avertit qu’une mise à jour Sonoff [peut empêcher une autre variante du T6E de démarrer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Témoignages de propriétaires : [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) et [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

<a id="zigbee-gateway"></a>

## Passerelle Zigbee

Une fois l’application du panneau installée, le panneau peut servir de **routeur** Zigbee pour étendre votre réseau ZHA ou Zigbee2MQTT existant. Il faut pour cela le micrologiciel **2.2.0 ou ultérieur**, qui inclut le logiciel de passerelle Zigbee de Sonoff. Sans ce logiciel, l’interrupteur ci-dessous n’apparaît pas.

1. Autorisez l’association de nouveaux appareils dans ZHA ou Zigbee2MQTT.
2. Activez `switch.<panel>_zigbee_router`.
3. Avec le micrologiciel 4.x, sélectionnez aussi **Demander l’association** dans l’onglet Configurer de l’application du panneau. Sur ces versions, l’interrupteur seul ne lance pas la recherche d’un réseau.

Le panneau apparaît alors comme routeur dans ZHA ou Zigbee2MQTT. S’il n’a pas rejoint le réseau au bout de 15 minutes, réessayez ou désactivez l’interrupteur. Les tentatives répétées peuvent solliciter fortement le processeur.

Avec le micrologiciel 3.x ou antérieur, l’application du panneau peut désactiver l’interrupteur si la passerelle fonctionne mal. Le capteur `sensor.<panel>_zigbee_gateway_health` indique l’état de la passerelle. Si l’architecture de la passerelle 4.x n’est pas reconnue, il indique `unknown`.

L’application du panneau prend en charge l’architecture de passerelle de la version 4.0.12. Une version 4.x ultérieure peut nécessiter une mise à jour de l’application. Sources communautaires : tickets des outils de seaky [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) et [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255).

Aucun routeur de bordure Thread n’est documenté pour ce panneau.

**Forte utilisation du processeur avec le micrologiciel d’origine 3.8.0 :** un propriétaire a [confirmé un défaut du watchdog Zigbee du fabricant](https://github.com/panel-assistant/android/issues/34) sur un 120P. Ce défaut peut monopoliser un cœur du processeur et empêcher Zigbee de se rétablir. Un redémarrage ne résout le problème que temporairement.

Les vérifications de la communauté n’ont pas révélé ce défaut en 4.0.12 ni en 4.6.0. L’application du panneau peut vous avertir si elle le détecte. Consultez [Optimiser les performances](/fr/manage/performance/) avant de tenter une réparation.

**Si vous utilisiez NSPanelTools :** désinstallez-le avant d’activer les commandes d’écran et de capteurs de Panel Assistant. Si NSPanelTools a installé une passerelle dans `/vendor`, elle reste en place et Panel Assistant peut l’utiliser.

Si vous préférez exécuter un coordinateur Zigbee2MQTT ou ZHA complet sur le panneau, consultez [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Il remplace la passerelle du fabricant.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Capteurs : lumière et proximité directement accessibles à l’application

L’application du panneau lit les mesures de lumière et de proximité sans accès root. Le panneau dispose aussi d’un accéléromètre, mais d’aucun capteur de température ou d’humidité.

Lancez la configuration guidée du capteur de proximité, car les mesures varient selon l’appareil, le modèle et le micrologiciel. Une valeur élevée au repos est normale.

- **Anciens micrologiciels :** mesures graduées.
- **À partir d’une version comprise entre 3.0.0 et 3.4 environ (les témoignages divergent), jusqu’à 4.0.12 :** le plus souvent, seules les valeurs « proche » et « loin » sont disponibles. Un propriétaire de 86P obtenait encore des mesures graduées en 3.7.0.
- **4.0.12 :** retour des mesures graduées sur le 86P. Le 120P indique toujours uniquement « proche » ou « loin ».

Sources : tickets des outils de seaky [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) et [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).

## LED

Aucune LED RVB contrôlable n’a été trouvée.

<a id="performance-expectations"></a>

## Performances attendues

Parmi les panneaux entièrement pris en charge, ce modèle offre des [performances d’entrée de gamme](/fr/hardware/#performance-comparison). Les grands tableaux de bord comportant de nombreuses cartes, de grandes images ou des graphiques couvrant de longues périodes peuvent s’afficher par saccades et se recharger. Commencez par le filtre automatique des entités du tableau de bord décrit dans [Optimiser les performances](/fr/manage/performance/).

<a id="also-sold-as"></a>

## Autres noms commerciaux

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
