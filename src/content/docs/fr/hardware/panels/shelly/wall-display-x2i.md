---
title: Shelly Wall Display X2i
description: Caractéristiques du Shelly Wall Display X2i, un panneau RK3326-S de 6,9 pouces sous Android 11, nom de code Jenna, mesuré sur un appareil physique.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6.9 in, 1440 × 720
support: Complète
root: 'Root inutile ; la configuration nécessite le débogage USB, dont le déverrouillage dépend du micrologiciel'
webview_ships_with: 'Chromium 131.0.6778.200 sur le micrologiciel 2.5.4'
webview_can_reach: 'Chromium 131 — fournisseur du fabricant uniquement selon les mesures antérieures à 2.8.5 ; aucun fournisseur signé par Shelly plus récent n’était disponible. La version 2.8.5 ajoute un WebView sélectionnable par le propriétaire ; ses fournisseurs n’ont pas été vérifiés sur ce X2i. Chromium 131 ne reçoit plus de correctifs de sécurité Chromium en amont'
released: '2025-12 (est.)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Rester sur la version 2.8.5 ou antérieure]
**Ne mettez pas à jour votre Shelly Wall Display X2i vers le micrologiciel 2.8.6 ou 2.8.7 tant que sa compatibilité n’a pas été vérifiée.** Le micrologiciel 2.8.6 supprime l’exception par modèle au verrouillage imposé par le propriétaire de l’appareil et ajoute un mécanisme de surveillance de `ACTION_PREFERRED_ACTIVITY_CHANGED`. Dès que l’activité principale de Stargate s’exécute ou que l’application HOME change, ce mécanisme rétablit systématiquement le lanceur Stargate de Shelly comme application HOME préférée persistante via le propriétaire de l’appareil. Il en va de même dans la version 2.8.7. Le micrologiciel 2.8.6 supprime également l’option **Désinstaller toutes les mises à jour**, ce qui empêche d’annuler une mise à jour depuis les Paramètres. Voir [avertissement sur le micrologiciel de la gamme Shelly Wall Display](/fr/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**C’est le seul Shelly Wall Display examiné sur du matériel réel.** Les mesures historiques proviennent d’un seul appareil du commerce, sous le micrologiciel d’usine 2.5.4 puis 2.7.4. Certaines opérations ont depuis été vérifiées sous 2.8.2, 2.8.3, 2.8.4 et 2.8.5 pendant le développement de la version 1.0 ; la [section sur le micrologiciel](#firmware-and-why-the-shipped-version-matters) en précise les limites. Le tableau des caractéristiques combine ces mesures et les données produit de Shelly. Les enseignements du X2i sur le micrologiciel Shelly orientent aussi la prise en charge des [X1i](/fr/hardware/panels/shelly/wall-display-x1i/) et [XL](/fr/hardware/panels/shelly/wall-display-xl/), comme l’explique la [page de la gamme](/fr/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) ; les détails matériels de cette page concernent uniquement le X2i.
:::

Le Wall Display X2i, nom de code du micrologiciel **Jenna**, est un panneau de 6,9 pouces 1440×720 avec un Rockchip RK3326 (quatre Cortex-A35), Android 11 et arm64-v8a. La fiche Shelly indique la variante RK3326-S ; la puce ne signale que la famille RK3326, ce qui est cohérent. Il utilise le canal OTA moderne **WallDisplayV2**, avec les X1i, XL, Maverick et Dayna, et dispose de l’AppStore intégré.

Panel Assistant y fonctionne comme une application Android ordinaire. **La configuration et les commandes quotidiennes mesurées fonctionnent sans root** : installation, attribution de ses propres autorisations, capteurs, luminosité, remplacement de l’écran d’accueil, extinction complète de l’écran et réveil. Les [vérifications de développement sous 2.8.2](#firmware-and-why-the-shipped-version-matters) ne couvrent que les opérations qui y sont énumérées. Root permettrait encore quelques fonctions privilégiées, indiquées sous [Ce que ce micrologiciel ne propose pas](#what-this-firmware-does-not-have). Le X2i est ainsi le Shelly Wall Display le moins restrictif documenté ici et le seul dont la procédure d’installation est confirmée.

<a id="also-sold-as"></a>

## Également vendu sous les noms

Shelly Wall Display X2i, nom de code du micrologiciel Jenna.

|            |                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | RK3326-S selon la fiche Shelly ; la puce signale la famille RK3326, quatre Cortex-A35                                                                                                                                                                                                                                                                                             |
| Écran      | **1440×720**, 6,9 pouces, 240 dpi                                                                                                                                                                                                                                                                                                                                                 |
| Android    | 11 (API 30), arm64-v8a, version `user`                                                                                                                                                                                                                                                                                                                                            |
| WebView    | Chromium **131.0.6778.200** à la livraison, au-dessus du minimum de Panel Assistant ; fournisseur du fabricant uniquement avant 2.8.5, sans fournisseur signé par Shelly plus récent ; les implémentations de WebView sélectionnables introduites par Shelly en 2.8.5 n’ont pas été vérifiées sur ce X2i. Chromium 131 ne reçoit plus de correctifs de sécurité Chromium en amont |
| Capteurs   | Proximité et lumière ambiante, tous deux capteurs Android ordinaires sans autorisation nécessaire ; **aucun capteur de température ni d’humidité**                                                                                                                                                                                                                                |
| Microphone | Intégré ; le mot de réveil et les commandes vocales fonctionnent près du panneau, mais la captation à travers une pièce est faible                                                                                                                                                                                                                                                |
| Relais     | Socle interchangeable : 1 sortie de série, socle à 2 sorties en option. Commutation confirmée sans root ; commande directe par Panel Assistant disponible depuis l’application du panneau 1.0.1 ; voir [Relais](#relays)                                                                                                                                                          |
| Root       | Inutile. La configuration utilise le débogage USB ; voir le [déverrouillage du mode développeur](#unlocking-developer-mode), qui dépend du micrologiciel                                                                                                                                                                                                                          |
| Sortie     | Vers décembre 2025 (est.) ; Shelly a discrètement commercialisé le X2i en Europe vers le 22 décembre 2025 ([article sur le lancement, Notebookcheck, décembre 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                     |

<a id="unlocking-developer-mode"></a>

## Déverrouiller le mode développeur

Le déverrouillage caché ci-dessous a été confirmé sur un X2i exécutant des micrologiciels antérieurs, dont 2.5.4. Sa disponibilité dépend du micrologiciel : un [témoignage de propriétaire sous 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) indique que la séquence de l’écran À propos de l’appareil n’ouvre plus le mode développeur. Ce témoignage n’établit ni une suppression définitive ni le comportement de tous les modèles. Si cette fonction n’est pas disponible, demandez à Shelly la procédure de mode développeur prise en charge pour votre modèle et votre micrologiciel exacts avant de tenter l’installation.

Sur le micrologiciel vérifié, ouvrez <span lang="en">**Settings → General → About Device**</span> et touchez les **valeurs** à droite de ces deux lignes dans cet ordre :

> <span lang="en">**FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**</span>

![Écran À propos de l’appareil du X2i. Une carte Hardware Information indique le numéro de série, l’identifiant de l’appareil, son identifiant numérique et la révision matérielle ; les trois premières valeurs sont masquées sur cette capture. Une carte Software Information en dessous indique FW Version, FW Date, WebView et WebView Version. À la ligne Hardware Revision de la carte du haut et à la ligne FW Version de celle du bas, la valeur à droite est encadrée d’un trait plein et le libellé à gauche d’un trait discontinu. Sous les cartes se trouvent un commutateur de rapports de plantage et un bouton de recherche de mise à jour.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Touchez les deux valeurs encadrées d’un trait plein. Si rien ne s’ouvre, répétez la même séquence sur les deux libellés encadrés d’un trait discontinu.** Nous avons déverrouillé deux X2i. L’un réagissait uniquement aux pressions sur les valeurs et l’autre uniquement aux pressions sur les libellés. Tous deux utilisaient le micrologiciel 2.5.4 et nous ignorons la raison de cette différence.

Toucher les titres des cartes <span lang="en">« Hardware Information »</span> et <span lang="en">« Software Information »</span> n’a aucun effet. Les bons emplacements ne garantissent pas que le déverrouillage soit disponible sur votre micrologiciel.

L’écran revient à l’accueil après quelques secondes d’inactivité : touchez donc à un rythme régulier, sans vous arrêter pour vérifier entre les pressions.

Sur les anciens micrologiciels mesurés, les options pour développeurs et le débogage USB apparaissaient ensuite dans les paramètres. Un câble USB-A vers USB-C reliait le panneau à adb, **sans demande d’autorisation à accepter à l’écran**. Ces observations n’établissent pas le même comportement de configuration sur les micrologiciels ultérieurs.

Aucune méthode n’est connue pour activer ADB réseau sur le X2i sans ordinateur. Une fois le débogage USB disponible, installez donc l’application par USB avec l’[installateur dans le navigateur](/fr/install/install-over-usb/).

:::caution
Un câble USB-C vers USB-C **n’alimente pas le panneau et ne permet pas son énumération**. Le port USB est câblé pour l’alimentation d’un hôte ancien : une source USB-C n’active donc jamais son alimentation. Utilisez un câble USB-A vers USB-C, comme l’indique la documentation de Shelly.

**Le type de câble ne suffit pas, et c’est un piège qui fait perdre un après-midi.** Un câble qui alimente parfaitement ce panneau peut ne pas transmettre de données ; l’écran s’allume dans les deux cas. Il a fallu essayer cinq câbles ici. Voir [Raccorder un panneau à un ordinateur](/fr/hardware/panels/shelly/#connecting-a-panel-to-a-computer) sur la page de la gamme.

Notez aussi que **les bornes des relais sont inactives lorsque le panneau est alimenté par USB**. Le comportement des relais ne peut être vérifié qu’avec le panneau alimenté sur secteur par son socle.
:::

<a id="installing-panel-assistant"></a>

## Installer Panel Assistant

L’[installateur dans le navigateur](/fr/install/install-over-usb/) a terminé l’installation sur un appareil d’usine par USB, sans root : il a installé l’application et accordé toutes les autorisations nécessaires, dont l’accessibilité, la modification des paramètres et la superposition. Panel Assistant 1.0 termine ensuite la configuration du X2i :

- **Il accorde l’autorisation supplémentaire nécessaire à l’extinction complète.** Le micrologiciel Shelly maintient l’écran allumé quand le panneau est alimenté. L’application doit pouvoir lever cette règle pendant l’extinction puis la rétablir. Panel Assistant accorde cette autorisation à la configuration puis après chaque mise à jour.
- **Il règle la taille de l’affichage et du texte** pour cet écran, afin que le tableau de bord et les pages du panneau aient la bonne échelle dès le premier démarrage.
- **Il désactive la superposition d’angle de Shelly**, la petite commande Shelly que le micrologiciel dessine sinon au-dessus de chaque application. Le tableau de bord reste ainsi dégagé. Lorsque la barre de navigation est affichée et son lanceur réglé sur <span lang="en">**Auto**</span>, ouvrez <span lang="en">**Launcher**</span> et sélectionnez l’application Shelly si elle figure dans le tiroir d’applications, comme sur le X2i mesuré.
- **Il vous guide pour configurer la proximité.** Quelques mouvements de main devant le panneau lui apprennent les états proche et dégagé, ce qui permet à un geste de réveiller l’écran.

Deux détails sont à connaître avant de commencer :

- **La connexion au Wi-Fi se fait sur le panneau pendant l’installation.** Un panneau neuf n’a pas encore de réseau. Une fois l’application installée, l’installateur USB ouvre les paramètres Wi-Fi sur le X2i via le câble, attend pendant que vous l’y connectez, puis passe directement à la configuration dans le même onglet du navigateur. Si vous ignorez cette étape, vous pouvez rejoindre le Wi-Fi plus tard depuis **Paramètres réseau** sur l’écran du panneau.
- **La configuration essaie de faire de Panel Assistant l’application d’accueil et vérifie le résultat.** Suivez les éventuelles instructions restantes du sélecteur. Cela fonctionne sans root et conserve ensuite l’accueil de manière fiable. Le mécanisme de retour à l’accueil de Shelly ne le reprend pas.

<a id="screen-off-and-waking"></a>

## Extinction et réveil de l’écran

Depuis Panel Assistant **1.0**, l’application du panneau éteint complètement le rétroéclairage du X2i via l’API Stargate locale de Shelly, sans root, tandis qu’Android reste éveillé. Le premier geste de réveil est consommé pour ne pas aussi agir sur le tableau de bord. Les versions antérieures ne pouvaient que réduire la luminosité.

**Si la protection par mot de passe de Shelly est activée**, son API d’écran exige l’authentification Digest. Si l’API locale ne peut pas éteindre l’écran, l’application essaie le délai de mise en veille Android, puis le verrouillage par administrateur de l’appareil s’il est disponible. Si aucune de ces voies ne fonctionne, elle peut réduire la luminosité. Home Assistant peut demander l’allumage après la mise en veille Android. Lors de la [vérification du micrologiciel](#firmware-and-why-the-shipped-version-matters), l’écran est revenu après la suppression de la protection par mot de passe de Shelly.

Les moyens de réveil sont :

- **Le toucher.** Un seul toucher réveille le panneau, sans double pression.
- **Un geste de la main ou une approche.** Panel Assistant surveille la proximité et réveille le panneau quand une personne s’approche. Cela nécessite l’étalonnage de proximité pendant la configuration.
- **Home Assistant.** Allumez l’écran manuellement ou depuis une automatisation.

L’étalonnage permet aussi de garder le panneau éveillé tant qu’une personne reste à proximité. Ces capacités ont été établies lors des mesures antérieures ; les [vérifications de développement sous 2.8.2](#firmware-and-why-the-shipped-version-matters) couvrent un réveil injecté et la récupération depuis Home Assistant, mais les vérifications physiques du toucher et de la proximité restent à faire. Le X2i n’a ni bouton physique ni écran de verrouillage à franchir après le réveil.

<a id="sensors"></a>

## Capteurs

La proximité et la lumière ambiante sont exposées par l’API standard des capteurs Android et ne nécessitent aucune autorisation. Panel Assistant a indiqué lire la proximité via sa voie Sensortek brute plutôt que le capteur Android ; ses diagnostics la nomment `driver_raw16` et la décrivent comme un signal de distance plutôt qu’un indicateur proche/loin. Dans les deux cas, l’application les lit sans privilège. Le capteur de proximité est enregistré comme capteur de réveil et continue à transmettre lorsque l’écran est complètement éteint, ce qui permet le réveil d’un geste. Les deux composants sont des Sensortek STK3A5x à la même adresse I²C.

Le X2i n’a **aucun bouton physique**. La correspondance des boutons avant F1–F4 du XL ne s’applique pas à ce modèle.

Le X2i n’a **aucun capteur de température ni d’humidité** : aucune mesure climatique de pièce ne provient donc du panneau lui-même.

<a id="relays"></a>

## Relais

Le socle d’alimentation du X2i expose `/sys/class/strelay/relay1` et `relay2`, lisibles et inscriptibles par tous. Des écritures sans privilège ont commuté les contacts de façon audible sur l’appareil mesuré. **La commande directe des relais par Panel Assistant est disponible depuis l’application du panneau 1.0.1**, via ces fichiers comme application ordinaire, lorsque le profil sélectionné déclare cette voie et que l’application en cours d’exécution peut la lire et y écrire. Cela n’établit pas la commande des relais sur tous les modèles Shelly.

Deux conditions s’appliquent à cette voie mesurée :

- Les relais sont inactifs lorsque le panneau est alimenté par USB. Ils nécessitent le secteur via le socle.
- Le micrologiciel mesuré est permissif. Une mise à jour appliquant une politique qui refuse l’accès peut bloquer l’application même si les permissions de fichiers semblent inchangées.

Les commandes des relais apparaissent dans Home Assistant lorsque le profil et le micrologiciel du panneau les prennent en charge.

<a id="what-this-firmware-does-not-have"></a>

## Ce que ce micrologiciel ne propose pas

- **Aucune vue des applications récentes.** Le micrologiciel ignore la touche correspondante et l’action d’accessibilité Android ne fait rien non plus ; les deux ont été testées avec une application ordinaire et les paramètres au premier plan. La cause est plus profonde : le système signale que le dossier des tâches récentes n’existe pas. Aucune voie ne produit donc de sélecteur de tâches. Panel Assistant propose Retour et Accueil sur ce panneau, sans commande des applications récentes.
- **Aucune caméra.** Le micrologiciel déclare des fonctions de caméra sans matériel correspondant et Android n’énumère aucune caméra. Le profil n’en déclare pas non plus ; Panel Assistant n’en propose donc aucune.
- **Aucun root.** Il n’y a ni `su` ni méthode prise en charge pour obtenir root depuis le shell d’origine. La configuration et l’usage quotidien n’en ont pas besoin ; Panel Assistant installe et met à jour l’application sans root. Le redémarrage depuis l’application nécessite toujours root. La barre de navigation peut ouvrir l’interface Shelly sur le micrologiciel mesuré, comme décrit sous [Installer Panel Assistant](#installing-panel-assistant). Android 11 ou ultérieur permet aussi les captures et les touchers via le service d’accessibilité activé, sans root. Les touchers distants restent soumis aux paramètres de sécurité. Les relais intégrés sont traités plus haut.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Micrologiciel : l’importance de la version livrée

L’appareil examiné est arrivé neuf sous **2.5.4**, puis a été mis à jour vers **2.7.4**, **2.8.2** et **2.8.3** ; les vérifications ci-dessous concernent ces versions. Il a ensuite été vérifié sous 2.8.4 et 2.8.5, comme indiqué sur la [page de la gamme](/fr/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps). La mise à jour 2.7.4 observée a changé le propriétaire de l’appareil sans interrompre Panel Assistant :

- Sous 2.5.4, **aucun propriétaire ni administrateur de l’appareil n’est défini**.
- **La version 2.7.4 installe le lanceur Shelly comme propriétaire de l’appareil.** Sur l’exemplaire examiné, cela n’a rien retiré à Panel Assistant : il est resté l’accueil, a continué à fonctionner et est resté en ligne dans Home Assistant. Le propriétaire de l’appareil n’impose aucune restriction aux autres applications. Depuis 2.7.4, le lanceur Shelly est un paquet protégé qui ne peut pas être désactivé ; la version d’usine 2.5.4 se comportait autrement, ne vous y fiez donc pas.
- **La version 2.8.3 conserve le même propriétaire, toujours sans restriction.** Les fichiers de propriété sont inchangés depuis 2.7.4 et le lanceur Shelly n’empêche ni l’installation d’autres applications, ni l’usage d’adb ou d’un service d’accessibilité. Le **2026-10-15**, une installation propre d’une préversion de Panel Assistant 1.0 par la voie réseau de Home Assistant a abouti sous 2.8.3 ; le panneau a ensuite affiché son tableau de bord Home Assistant.
- **Le paquet de sécurité 2.8.5**, téléchargement distinct de la mise à jour 2.8.5 standard, a activé l’autorisation des clés adb sur le X2i testé : adb a alors demandé d’accepter la clé à l’écran. Cela ne décrit ni le paquet standard, ni les micrologiciels antérieurs, ni les autres modèles.

Lors de la vérification du **2026-10-12**, les deux canaux de micrologiciel proposaient **2.8.3 stable**, version `20261012-141904/2.8.3-48174502c`, sans bêta. Le **2026-10-13**, un X2i sous **2.8.3**, version `20261012-141904/2.8.3-48174502c`, a été vérifié avec une application signée pendant le développement de Panel Assistant **1.0**. La mise à jour du fabricant a conservé les paramètres de l’application, le choix de l’accueil et la connexion Home Assistant. Les opérations ci-dessous ont aussi été vérifiées sous 2.8.2, version `20261008-101206/2.8.2-7bb488885` :

- **Restauration des paramètres :** 84 paramètres pris en charge ont été restaurés ; la suppression du carillon de démarrage et ADB réseau ont été explicitement indiqués comme indisponibles et ignorés. Aucun échec de restauration ni de retour arrière n’a été signalé. Une restauration réelle a été vérifiée sous 2.8.3 après la mise à jour du fabricant.
- **Mise à jour via Panel Assistant, sous 2.8.2 uniquement :** une mise à jour normale sur place a abouti via Home Assistant, avec acceptation de la confirmation d’installation Android. L’application a conservé ses paramètres et son rôle d’accueil ; Home Assistant l’a ensuite indiquée en bon état. Aucun redémarrage, aucune réinitialisation ni désinstallation n’a été nécessaire. Cette voie n’a pas été qualifiée sous 2.8.3.
- **Luminosité au démarrage et après redémarrage :** la luminosité demandée a été conservée. Après extinction par l’API et réveil injecté, elle est restée stable à 5 et 30 secondes ; en cas de commandes simultanées, la plus récente l’emportait. Le premier geste injecté a été consommé au lieu d’ouvrir le menu du tableau de bord en dessous.
- **Commande de l’écran :** l’extinction par l’API fonctionnait avec l’authentification Shelly désactivée. Avec la protection par mot de passe, la mise en veille Android servait de repli et Home Assistant a récupéré l’écran après suppression de cette protection. Un toucher injecté n’a pas réveillé le panneau endormi lors de cet essai ; le réveil par toucher physique avec mot de passe reste non qualifié.

Ces essais couvrent uniquement ces opérations ; les correctifs de commande d’écran ont été publiés en 1.0. Ils n’établissent pas une compatibilité complète avec l’un ou l’autre micrologiciel. Le toucher réel au doigt et les mesures appariées proche/loin de proximité et de lumière ambiante restent à qualifier. Le pilote de proximité était sain, mais nécessitait encore un étalonnage. Indiquez votre version de micrologiciel si vous signalez un problème après mise à jour.

De la version **2.8.0** à la version **2.8.5** incluse, les modèles modernes proposaient <span lang="en">**Uninstall all updates**</span> pour revenir à la version de l’application du fabricant livrée à l’origine. **Le micrologiciel 2.8.6 supprime cette option** et ajoute un verrouillage systématique de HOME par Stargate en mode Device Owner d’Android sur tous les modèles WallDisplayV2 (`X2i`, `X1i`, `U1`, `D1` et `XL`), maintenu en 2.8.7. La première génération (`WallDisplay`) utilise un `DeviceAdminBridge` sans effet. Gardez votre X2i sur la version **2.8.5 ou antérieure** en attendant la validation de la compatibilité des versions 2.8.6 et ultérieures. La version 2.5.4 livrée avec cet appareil est antérieure à 2.6.2 : selon Shelly, cette opération rétablit aussi les paramètres d’usine. Conservez d’abord des sauvegardes distinctes des paramètres de Panel Assistant et de Shelly ; aucune n’est une image complète de restauration Android. Le maintien de Panel Assistant lors de cette opération n’a pas été vérifié. Voir les [notes de récupération de la gamme](/fr/hardware/panels/shelly/#returning-to-the-shipped-version) pour les limites exactes.

Voir la [page de la gamme Wall Display](/fr/hardware/panels/shelly/) pour les points de terminaison OTA du canal `WallDisplayV2` et l’historique des versions.

<a id="lower-level-access"></a>

## Accès de bas niveau

Pour être complet, et non parce que Panel Assistant en aurait besoin :

- `adb reboot loader` place le panneau en mode Loader Rockchip, où la table de partitions se lit correctement. **Piège de la lecture à partir de 32 MiB.** À partir de l’adresse LBA absolue `65536` (`32.0 MiB`), la lecture renvoie silencieusement des octets de remplissage `0xCC` tout en signalant un code de sortie 0. Elle tronque ainsi `boot` après 7 MiB et corrompt les copies de `recovery`, `super`, `stback` et `userdata`. Cette méthode ne permet pas d’obtenir des images fiables de partitions entières. Vérifiez les signatures binaires des images même si la commande signale une réussite et n’écrivez jamais `security` ou `trust` d’un appareil sur un autre.
- Le mode Maskrom refuse un chargeur non signé : la ROM de démarrage impose une signature.
- Le chargeur de démarrage se déclare sécurisé et verrouillé. L’approche root communautaire modifie la partition de démarrage en cours d’utilisation ; aucune image de récupération vérifiée ne permet de restaurer cette partition sur l’appareil examiné. Panel Assistant n’utilise pas cette modification.

## Source

[Base de connaissances Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
