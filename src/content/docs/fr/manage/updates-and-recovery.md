---
title: Mises à jour et récupération
description: Maintenir l’application du panneau à jour et savoir ce qui peut être récupéré en cas de problème.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

## Mettre à jour un panneau

**Depuis Home Assistant.** Chaque panneau possède une entité de mise à jour. Lorsqu’une version plus récente est publiée, l’entité la propose et un appui sur un bouton suffit à lancer l’installation ; Panel Assistant installe la mise à jour et confirme que le panneau a repris un fonctionnement normal. C’est la méthode à utiliser. Les [notes de version](/fr/release-notes/) indiquent ce qui a changé dans chaque version.

Une mise à jour commence lorsque Panel Assistant ou vous-même la demandez explicitement. L’application du panneau n’installe pas de mises à jour planifiées. Installez les mises à jour de l’application du panneau depuis Home Assistant. L’onglet **Installer** du panneau ne propose plus de sélecteur de version distinct pour l’application.

Une mise à jour de l’application du panneau lancée depuis Home Assistant peut aussi installer un System WebView vérifié et compatible sur les panneaux pris en charge. Si l’étape du moteur de navigateur reste inachevée, utilisez l’action **Réessayer** de la Réparation de mise à jour. Elle vérifie le travail existant avant de demander une nouvelle tentative ; aucune relance n’est planifiée. Les autres panneaux nécessitent toujours le Play Store, le micrologiciel du fabricant ou la méthode manuelle décrite dans [Mettre à jour le WebView système](/fr/hardware/guides/update-the-webview/).

À partir de la version 1.0.5 de l’application du panneau, un panneau rooté pris en charge conserve l’état d’ADB réseau défini par son micrologiciel, et son propriétaire peut activer **Keep ADB off** sur la page de réglages du panneau pour maintenir ADB réseau désactivé, sachant que dans les deux cas Panel Assistant gère le panneau via la connexion authentifiée de l’application. Les mises à jour de l’application et la maintenance prise en charge utilisent cette connexion et l’installateur privilégié du panneau. Le service local de récupération peut rouvrir ADB réseau si la connexion de l’application cesse d’être renouvelée ou si la récupération l’exige.

### Panneaux qui ont besoin d’ADB

Lorsque vous installez une mise à jour depuis Home Assistant, Panel Assistant utilise automatiquement ADB pour les panneaux qui ne peuvent pas installer eux-mêmes la mise à jour. Si le panneau accepte la connexion sans appui sur son écran, votre consentement initial à l’installation de Panel Assistant couvre également la création et le stockage d’une clé ADB pour les futures mises à jour. Si le panneau exige une approbation sur son écran, Home Assistant affiche une réparation qui nomme le panneau et lance l’autorisation. Suivez cette réparation pour approuver la demande sur ce panneau.

### Un panneau qui ne peut pas être mis à jour

Certains panneaux ne peuvent être mis à jour que par ADB, car ils n’ont aucun moyen d’installer eux-mêmes une application. Sur ces panneaux, ADB n’est pas un simple confort : c’est le seul moyen de mise à jour, et s’il cesse de fonctionner, le panneau continue à fonctionner normalement tout en restant discrètement sur sa version actuelle. Home Assistant affiche alors une réparation qui nomme le panneau.

La cause habituelle est une modification effectuée sur le panneau plutôt que dans Home Assistant. Une mise à jour du micrologiciel du fabricant, une réinitialisation d’usine ou une option du fabricant qui rétablit le logiciel d’origine peuvent toutes désactiver à nouveau les options pour les développeurs d’Android, et donc ADB. Rien ne vous avertit sur le moment, car, du point de vue du panneau, tout fonctionne normalement.

Réactiver les options pour les développeurs et le débogage USB rétablit le moyen de mise à jour sur la plupart des panneaux, et les étapes sont les mêmes que lors de la préparation initiale de ce panneau : voir [préparer un panneau](/fr/install/prepare-a-panel/#1-les-options-pour-les-développeurs-et-le-débogage-sont-activés). L’accès à ces paramètres diffère selon les panneaux, et certains fabricants les cachent derrière une série d’appuis sur un écran À propos.

Si la réparation reste affichée ou si le panneau désactive lui-même le débogage réseau, comme un Meta Portal après un redémarrage ou un Shelly Wall Display après une réinitialisation, branchez le panneau à votre ordinateur par USB et lancez l’installateur USB depuis Home Assistant, comme indiqué dans [installer par USB](/fr/install/install-over-usb/#tout-commence-dans-home-assistant). Il n’y a rien à supprimer au préalable : sur un panneau qui possède déjà l’application, l’installateur n’installe rien. Si le panneau le demande, cochez **Toujours autoriser depuis cet ordinateur** et appuyez sur **Autoriser** ; l’installateur réactive alors le débogage réseau et indique que Panel Assistant peut de nouveau joindre le panneau. Home Assistant propose ensuite la mise à jour du panneau, et cette mise à jour conserve ses paramètres et son historique.

Si Home Assistant affiche également **Autoriser les mises à jour sur …** pour le panneau, celui-ci est accessible mais n’a pas encore accepté cette instance Home Assistant. Ouvrez cette réparation, ou allez dans **Paramètres**, **Appareils et services**, **Panel Assistant**, sélectionnez **Configurer** pour le panneau et choisissez **Autoriser les mises à jour**, puis appuyez sur **Autoriser** sur le panneau lorsqu’il le demande.

## Ce qu’une mise à jour protège

Panel Assistant vérifie le panneau avant toute modification. Avant de mettre à jour l’application du panneau depuis Home Assistant, Panel Assistant vérifie une sauvegarde des paramètres du panneau. Panel Assistant 1.0.3 conserve jusqu’à cinq sauvegardes par panneau. Panel Assistant 1.1 conserve les sauvegardes selon leur ancienneté et garde aussi jusqu’à cinq des instantanés les plus récents pris avant une mise à jour pour chaque panneau.

Avant une modification dont vous n’êtes pas sûr, faites vous-même une sauvegarde. Dans l’interface web du panneau, ouvrez **Installer**, puis choisissez **Télécharger la sauvegarde** dans **Sauvegarde et restauration**. Conservez le fichier téléchargé. Une phrase secrète permet de créer un fichier `.hpb` chiffré. Si vous choisissez explicitement une sauvegarde non chiffrée, vous obtenez un fichier `.zip`.

Dans Panel Assistant 1.1, si une restauration n’aboutit pas, le réglage **REST API** du panneau s’active. Le panneau reste ainsi accessible sur votre réseau pendant que vous vérifiez le résultat et réessayez. Cela vaut si la restauration échoue ou si seule une partie de la sauvegarde est restaurée. En cas d’interruption, l’application du panneau active ce réglage à son prochain démarrage. Pour le désactiver à nouveau, ouvrez les paramètres du panneau et accédez à **Configurer** → **Système** → **REST API**. Une restauration réussie conserve le réglage actuel de l’API REST. Si le panneau ne peut pas enregistrer la modification, le résultat de la restauration le signale et l’application du panneau réessaie à son prochain démarrage.

## Récupération

Lorsqu’un tableau de bord ne se charge plus après une mise à jour, la cause est généralement le WebView système ou le tableau de bord lui-même, et le panneau possède son propre comportement de [démarrage et récupération](/fr/manage/built-in-renderer/#démarrage-et-récupération) pour y faire face. [Dépannage](/fr/manage/troubleshooting/) présente les causes habituelles.

Si un panneau mural sans boutons reste bloqué sur un écran noir, un lanceur figé ou une boucle de démarrage, commencez par [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/). Ce guide présente les vérifications de sécurité, les solutions qui préservent les données et la procédure de récupération du fabricant pour chaque panneau.

La récupération à un niveau inférieur à celui de l’application est une autre affaire. Panel Assistant ne touche jamais au micrologiciel d’un panneau, mais les partitions du micrologiciel de certains panneaux disposant d’un accès root peuvent être sauvegardées et restaurées manuellement, comme décrit dans [sauvegarde et restauration du micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/).

:::danger
La restauration du micrologiciel est expérimentale et n’a pas été testée sur un appareil rendu inutilisable. Considérez toute intervention sur les partitions d’un panneau comme susceptible de le rendre inutilisable, et lisez ce document en entier avant de commencer.
:::
