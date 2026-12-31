---
title: Shelly Wall Display X2i
description: Configurez le Shelly Wall Display X2i avec Panel Assistant et découvrez les fonctions disponibles sur ce panneau de 6,9 pouces sous Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 pouces, 1440 × 720
support: Complète
root: 'Aucun accès root requis. La configuration nécessite le débogage USB, dont le déverrouillage dépend du micrologiciel'
webview_ships_with: 'Chromium 131.0.6778.200 sur le micrologiciel 2.5.4'
webview_can_reach: 'Chromium 131 — seul le fournisseur du fabricant était disponible lors des mesures antérieures au micrologiciel 2.8.5. Aucun fournisseur plus récent signé par Shelly n’était disponible. La version 2.8.5 permet au propriétaire de choisir le WebView. Les fournisseurs proposés n’ont pas été vérifiés sur ce X2i. Chromium 131 ne reçoit plus les correctifs de sécurité du projet Chromium'
released: '2025-12 (est.)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Conservez la version 2.8.5 ou une version antérieure du micrologiciel]
**Ne mettez pas encore votre X2i à jour vers le micrologiciel 2.8.6 ou une version ultérieure.** Avec les versions 2.8.6 et 2.8.7, le lanceur de Shelly, sa propre application d’accueil, remplace Panel Assistant comme écran d’accueil. Vous ne pouvez pas annuler ces mises à jour depuis les paramètres, et le X2i refuse les retours à une version antérieure.

Consultez l’[avertissement sur le micrologiciel](/fr/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installer Panel Assistant

1. [Déverrouillez le mode développeur](#unlocking-developer-mode) et activez le débogage USB. Si vous configurez le panneau sur un bureau, le câble USB de l’étape 2 suffit à l’alimenter. Vous n’avez donc pas besoin de le brancher sur secteur.
2. Reliez le panneau à votre ordinateur avec un câble **USB-A vers USB-C** qui transmet les données. Un câble USB-C vers USB-C ne fonctionne pas.
3. Lancez l’[installateur USB](/fr/install/install-over-usb/) depuis Home Assistant. Si le panneau vous demande d’accepter une clé de l’ordinateur, acceptez-la.
4. Connectez le panneau au Wi-Fi lorsque le programme d’installation ouvre les paramètres Wi-Fi du panneau. S’il ne les ouvre pas ou si vous passez cette étape, utilisez plus tard **Paramètres réseau** sur le panneau.
5. Si le panneau vous demande de choisir une application d’accueil, suivez l’instruction à l’écran.
6. Faites les mouvements de main demandés pendant la configuration. Ils apprennent au panneau à détecter la présence d’une personne à proximité.

Si l’installateur ne trouve pas le panneau, [essayez un autre câble](/fr/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Depuis la version 1.0, Panel Assistant règle la taille de l’affichage et du texte. Il désactive aussi la petite commande Shelly qui se superpose à toutes les applications.

Pour ouvrir l’application de Shelly, affichez la barre de navigation et laissez **Application de lancement** sur le réglage automatique dans **Configurer**. Ouvrez ensuite **Lanceur** et sélectionnez l’application de Shelly si elle figure dans la liste.

<a id="unlocking-developer-mode"></a>

## Déverrouiller le mode développeur

Cette procédure cachée fonctionnait sur les versions antérieures du micrologiciel, dont la 2.5.4. Un [propriétaire signale qu’elle ne fonctionne plus sous 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Ouvrez **Paramètres → Général → À propos de l’appareil**.
2. Touchez les **valeurs** à droite de ces deux lignes dans l’ordre ci-dessous. Gardez un rythme régulier, car l’écran revient à l’accueil si vous ne le touchez pas pendant quelques secondes.

   > **Version du micrologiciel :**, **Révision matérielle :**, **Version du micrologiciel :**, **Version du micrologiciel :**, **Révision matérielle :**, **Version du micrologiciel :**, **Révision matérielle :**, **Révision matérielle :**

   ![Écran À propos de l’appareil du X2i. Une carte Informations matérielles indique le numéro de série, l’identifiant de l’appareil, son identifiant numérique et la révision matérielle. Les trois premières valeurs sont masquées sur cette capture. Une carte Informations logicielles en dessous indique la version du micrologiciel, sa date, le WebView et sa version. À la ligne Révision matérielle de la carte du haut et à la ligne Version du micrologiciel de celle du bas, la valeur à droite est encadrée d’un trait plein et le libellé à gauche d’un trait discontinu. Sous les cartes se trouvent un commutateur de rapports de plantage et un bouton Rechercher une mise à jour.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Si rien ne s’ouvre, répétez la même séquence sur les deux **libellés** encadrés d’un trait discontinu.
4. Activez le débogage USB dans les **Options pour les développeurs**, désormais disponibles dans les paramètres.

Si le déverrouillage ne fonctionne pas, demandez à Shelly la procédure d’activation du mode développeur pour votre modèle et votre version exacte du micrologiciel. Nous ne connaissons aucun moyen d’activer ADB par le réseau sans ordinateur. La première installation nécessite donc une connexion USB.

<a id="screen-off-and-waking"></a>

## Extinction et réveil de l’écran

Depuis Panel Assistant 1.0, l’application du panneau peut éteindre complètement le rétroéclairage sans root. Pour réveiller l’écran :

- **Toucher :** touchez l’écran une fois.
- **Approche :** faites un geste de la main ou approchez-vous du panneau. Cette fonction nécessite d’avoir effectué les mouvements de main pendant la configuration.
- **Home Assistant :** allumez l’écran manuellement ou depuis une automatisation.

À partir de la version 1.1.0-rc2, si la protection par mot de passe de Shelly est activée, le panneau utilise à la place le délai de mise en veille ou le verrouillage de l’écran d’Android. Si aucune de ces méthodes ne fonctionne, il peut seulement réduire la luminosité de l’écran.

Lorsqu’un mot de passe Shelly était défini, un appui simulé n’a pas réveillé notre panneau. Nous n’avons pas testé un appui réel. Home Assistant a rallumé l’écran après la suppression du mot de passe.

<a id="relays"></a>

## Relais

Depuis la version 1.0.1 de l’application du panneau, Panel Assistant peut commander les relais du socle d’alimentation sans root. La commutation a fonctionné sur le X2i testé. Les commandes apparaissent dans Home Assistant lorsque le profil et le micrologiciel du panneau les prennent en charge.

- **Les relais ne fonctionnent pas lorsque le panneau est alimenté par USB.** Ils nécessitent une alimentation secteur via le socle.
- Une mise à jour du micrologiciel Shelly peut bloquer la commande des relais.
- À partir de la version 1.1.0-rc2, un bouton-poussoir raccordé à la borne SW active ou désactive le relais 1, même sans Home Assistant. Avec le firmware Shelly 2.8.6 ou ultérieur, le bouton ne fonctionne que lorsque l’écran est allumé. Vous ne pouvez pas désactiver cette fonction.

<a id="what-this-panel-does-not-have"></a>

## Ce que ce panneau ne propose pas

- **Applications récentes :** le micrologiciel ne propose aucun sélecteur de tâches.
- **Matériel :** ni caméra, ni capteur de température ou d’humidité, ni boutons physiques.
- **Root :** le micrologiciel d’origine ne propose aucune méthode prise en charge pour obtenir l’accès root. Le redémarrage depuis l’application du panneau nécessite cet accès.

Les captures d’écran et les appuis à distance peuvent fonctionner sans root grâce au service d’accessibilité. Les appuis à distance dépendent aussi de vos paramètres de sécurité.

La méthode d’accès root proposée par la communauté modifie la partition de démarrage, et nous ne disposons d’aucune image vérifiée pour la restaurer. N’écrivez jamais sur votre panneau une partition `security` ou `trust` provenant d’un autre appareil. Lisez les [notes sur la sauvegarde du micrologiciel Shelly](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes) avant de copier une partition.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Micrologiciel : l’importance de la version livrée

Ces résultats proviennent d’un seul X2i, livré avec la version 2.5.4.

| Micrologiciel            | Observations sur ce panneau                                                                                                                                                                                                                                           |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                    | Aucun propriétaire ni administrateur de l’appareil                                                                                                                                                                                                                    |
| 2.7.4                    | Le lanceur de Shelly prend le rôle de « propriétaire de l’appareil » sous Android et ne peut plus être désactivé. Il n’a imposé aucune restriction aux autres applications. Panel Assistant est resté l’écran d’accueil et a continué à fonctionner                   |
| 2.8.2                    | Une mise à jour de l’application via Home Assistant a conservé les paramètres et l’écran d’accueil                                                                                                                                                                    |
| 2.8.3                    | Une nouvelle installation par le réseau a abouti. Les mises à jour de l’application via Home Assistant n’ont pas été testées sur cette version                                                                                                                        |
| 2.8.2 et 2.8.3           | La restauration des paramètres, le maintien de la luminosité après redémarrage et l’extinction de l’écran (sans mot de passe Shelly) ont fonctionné. La restauration ignore le réglage qui désactive le son de démarrage ainsi que les paramètres d’ADB par le réseau |
| 2.8.4 et 2.8.5           | Tests partiels. Voir la [page de la gamme](/fr/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                                                                            |
| Paquet de sécurité 2.8.5 | Après ce téléchargement séparé, le panneau a demandé de valider la clé de l’ordinateur à l’écran. La mise à jour standard 2.8.5 n’a pas déclenché cette demande                                                                                                       |

Sous 2.8.2 et 2.8.3, nous n’avons ni testé le réveil en touchant l’écran du doigt ni effectué de mesures sur les capteurs de proximité et de lumière.

Les versions 2.8.0 à 2.8.5 du micrologiciel proposent l’option **Désinstaller toutes les mises à jour**, qui rétablit la version de l’application Shelly livrée avec le panneau. **Si votre panneau a été livré avec un micrologiciel antérieur à 2.6.2, cette opération rétablit aussi ses paramètres d’usine.** Nous n’avons pas vérifié si Panel Assistant reste installé après cette opération.

Sauvegardez d’abord séparément les paramètres de Panel Assistant et ceux de Shelly. Aucune de ces sauvegardes n’est une sauvegarde complète d’Android. Lisez ensuite les [notes de récupération](/fr/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Caractéristiques techniques

Le micrologiciel porte le nom de code **Jenna** et utilise le canal de mise à jour **WallDisplayV2**. Il peut utiliser l’AppStore intégré de Shelly.

|              |                                                                                                                                                                                                                                                                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC          | RK3326-S selon la fiche Shelly. La puce signale la famille RK3326, avec quatre Cortex-A35                                                                                                                                                                                                                                                     |
| Écran        | **1440×720**, 6,9 pouces, 240 dpi                                                                                                                                                                                                                                                                                                             |
| Android      | 11 (API 30), arm64-v8a, version `user`                                                                                                                                                                                                                                                                                                        |
| WebView      | Chromium **131.0.6778.200** livré avec la version 2.5.4, au-dessus du minimum requis par Panel Assistant. Seul le fournisseur du fabricant était disponible avant 2.8.5. Le micrologiciel 2.8.5 permet de choisir le WebView, une fonction non vérifiée sur ce X2i. Chromium 131 ne reçoit plus les correctifs de sécurité du projet Chromium |
| Capteurs     | Proximité et lumière ambiante (Sensortek STK3A5x). Aucun des deux ne nécessite d’autorisation                                                                                                                                                                                                                                                 |
| Microphone   | Intégré. La commande vocale fonctionne près du panneau, mais le microphone capte mal la voix à l’autre bout de la pièce                                                                                                                                                                                                                       |
| Haut-parleur | Intégré                                                                                                                                                                                                                                                                                                                                       |
| Relais       | Socle interchangeable : 1 sortie de série, socle à 2 sorties en option                                                                                                                                                                                                                                                                        |
| Sortie       | Vers le 22 décembre 2025 en Europe (estimation, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                                     |

Source : [Base de connaissances Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
