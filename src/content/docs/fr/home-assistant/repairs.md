---
title: 'Réparations'
description: 'Comment résoudre chaque problème signalé par Panel Assistant dans la section Réparations de Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Dans Home Assistant, ouvrez **Paramètres → Système → Réparations** et sélectionnez le message de Panel Assistant. **En savoir plus** ouvre la section correspondante ci-dessous. S’il n’y en a pas, suivez les instructions de la réparation.

Si aucune réparation n’explique le problème, consultez la page [Dépannage](/fr/manage/troubleshooting/).

<a id="retirer-panel-assistant-de-panneau"></a>

<a id="remove-panel-assistant-from-panel"></a>

## Supprimer Panel Assistant de &lt;panel&gt;

Rien ne change sur le panneau tant que vous n’avez pas confirmé.

- **Pour conserver l’application :** choisissez **Conserver Panel Assistant**.
- **Pour la supprimer :** choisissez **Supprimer Panel Assistant**, lisez [les conséquences de la suppression et la procédure de réinstallation](/fr/manage/removal-risks/), puis sélectionnez **Valider**.

Si la suppression réussit, le panneau est également supprimé de Home Assistant. Si la réparation vous demande d’autoriser Home Assistant sur le panneau, faites-le, puis confirmez à nouveau la suppression.

<a id="panel-app-too-old"></a>

## Application du panneau trop ancienne

Dans Home Assistant, ouvrez **Paramètres → Système → Mises à jour**, installez la mise à jour de l’application pour ce panneau et attendez qu’il se reconnecte. Si aucune mise à jour n’est proposée, suivez le [guide pour les panneaux qui ne peuvent pas être mis à jour](/fr/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). N’installez pas une version antérieure au hasard.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Le panneau utilise toujours l’ancienne application

Panel Assistant 1.0 et les versions ultérieures ne peuvent pas migrer automatiquement l’ancienne application ha-paneld. Si vous la remplacez, Home Assistant considérera le panneau comme un nouvel appareil avec un historique vierge.

1. Dans l’interface web de l’ancienne application, ouvrez **Installer** et utilisez **Exporter les paramètres**. Pour les versions antérieures à 0.9.5, utilisez plutôt **Exporter le paquet** dans **Configurer**.

   Mettez le fichier de côté avant de supprimer l’application. Par défaut, il ne contient ni les mots de passe ni les jetons. Notez donc ceux dont vous aurez à nouveau besoin.

2. Avant de modifier l’écran d’accueil, lisez [les conséquences possibles de la suppression pour votre panneau](/fr/manage/removal-risks/). Laissez ADB activé via le réseau sur le port **5555** pour que Panel Assistant puisse installer la nouvelle application.

   Ne redémarrez pas le panneau entre la suppression de l’ancienne application et l’installation de la nouvelle. Certains écrans d’accueil ne permettent pas d’ouvrir les paramètres Android. C’est notamment le cas des Shelly Wall Displays et des panneaux Sonoff NSPanel Pro dont le micrologiciel est antérieur à la version 4.0.0.

   Vous aurez besoin des paramètres Android si le panneau ne figure pas dans Panel Assistant ou si la version de l’ancienne application est antérieure à 0.9.8. Vérifiez dès maintenant que vous pouvez [ouvrir les paramètres Android depuis l’ancienne application](/fr/manage/removal-risks/#opening-android-settings-from-ha-paneld). Si ce n’est pas le cas, arrêtez-vous ici et continuez à utiliser l’ancienne application.

   Si vous avez utilisé l’ancienne application pour limiter l’activité des applications du fabricant, ouvrez sa page **Installer** et utilisez **Restaurer l’écran d’accueil**. Pour les versions antérieures à 0.9.8, sélectionnez plutôt **Réactiver** à côté de chaque application sous **Paquets du fabricant** (dans **Configurer** pour les versions antérieures à 0.9.5).

3. Supprimez l’ancienne application. Si le panneau figure dans Panel Assistant et que la version de l’ancienne application est 0.9.8 ou ultérieure, ouvrez le menu **Configurer** du panneau dans Home Assistant.

   Choisissez **Retirer de ce panneau**, puis sélectionnez **Valider**. L’ancienne application est alors désinstallée et le panneau est supprimé de Home Assistant.

   Dans les autres cas, ou si la suppression s’interrompt sur une erreur que vous ne parvenez pas à résoudre, ouvrez les paramètres Android depuis l’ancienne application. Sous Applications, choisissez d’abord une autre application d’accueil par défaut. Ouvrez ensuite ha-paneld et choisissez **Désinstaller**.

   Si vous ne pouvez pas ouvrir les paramètres Android ou si aucune autre application d’accueil n’est disponible, ne désinstallez pas l’ancienne application. Continuez à l’utiliser. Ne réinitialisez pas le panneau.

4. Supprimez toute entrée qui subsiste pour ce panneau dans Panel Assistant. Puis [ajoutez le panneau](/fr/install/installing-ha-paneld/) avec la version actuelle de Panel Assistant. Lorsqu’une version vous est demandée, choisissez la plus récente de la série 1.0. Les versions 1.1.0-rc2 et ultérieures de l’application ne peuvent pas importer les paramètres de l’ancienne application.

   Terminez la configuration du panneau sur la page indiquée par le lien, puis revenez dans Home Assistant et sélectionnez **Valider**.

5. Dans l’interface web de la nouvelle application, ouvrez **Installer**, choisissez **Importer les paramètres…** et sélectionnez le fichier exporté. Vérifiez les modifications avant de les appliquer.

   Les paramètres MQTT ne sont pas importés. Les valeurs par défaut de l’ancienne application peuvent remplacer celles de la nouvelle. Vérifiez donc l’assistant vocal et le filtre d’entités dans **Configurer**.

6. Ouvrez **Configurer → Connexion à Home Assistant** et utilisez **Se reconnecter** à côté de **Connexion via le navigateur**. L’importation peut effacer une partie des données de connexion.

   Vérifiez que le tableau de bord se charge et que le panneau apparaît comme connecté dans Home Assistant. Mettez ensuite à jour les automatisations qui utilisent les anciennes entités.

<a id="panel-permissions"></a>

## Autorisations du panneau

Certaines fonctions du panneau nécessitent une autorisation d’Android pour fonctionner. Le tableau de bord reste utilisable.

1. Sur le panneau, ouvrez Paramètres Android → Applications → Panel Assistant. Accordez les autorisations relatives à la caméra, au microphone et aux notifications lorsqu’elles sont proposées.
2. Sous Accès spécifiques des applications, autorisez la modification des paramètres système et la superposition aux autres applications.
3. Activez Panel Assistant sous Accessibilité.
4. Revenez à la réparation et sélectionnez **Valider**.

L’autorisation d’accès à la caméra est nécessaire tant que la caméra est activée. L’autorisation d’accès au microphone est nécessaire tant que la caméra ou l’assistant vocal est activé.

<a id="finish-setting-up"></a>

## Terminer la configuration

1. Assurez-vous que le panneau est allumé et connecté. Si nécessaire, terminez les étapes de son assistant de configuration.
2. Attendez la fin de toute installation ou mise à jour en cours sur ce panneau.
3. Ouvrez la réparation, choisissez **Terminer la configuration maintenant** si cette option est proposée, puis sélectionnez **Valider**.
4. Autorisez Home Assistant sur le panneau si celui-ci vous le demande. Si Android demande les droits d’administrateur de l’appareil, accordez-les pour que l’application puisse verrouiller l’écran.

En cas de nouvel échec, corrigez le problème indiqué sous **Résultat de la vérification** dans la réparation, puis réessayez.

Pour laisser le panneau en l’état, choisissez **Ne plus demander** si cette option est proposée. L’étape de configuration sera relancée lors de la prochaine installation ou mise à jour que vous lancerez pour ce panneau.

<a id="panel-proximity-setup"></a>

## Configuration du capteur de proximité du panneau

Tant que le capteur de proximité du panneau n’est pas configuré, vous ne pouvez pas le sortir de veille d’un geste de la main. Sur les panneaux compatibles, vous pouvez toujours toucher l’écran pour les sortir de veille.

1. Sur la page **Configurer** de ce panneau, ouvrez la section **Présence et réveil** et choisissez **Configurer le capteur de proximité sur le panneau**.
2. Placez-vous devant le panneau et suivez ses instructions.

Si vous ne souhaitez pas configurer le capteur ou si la configuration ne peut pas aboutir, désactivez **Réveil d’un geste de la main** ou sélectionnez **Ignorer** dans la réparation.

La mise en veille automatique peut nécessiter la même configuration lorsque le paramètre **Présence** est réglé sur **Automatique**, **Manuel** ou **Hybride**. Elle est suspendue jusqu’à l’étalonnage du capteur. Sur certains panneaux, les modes **Automatique** et **Hybride** peuvent apprendre de vos interactions tactiles.

<a id="dashboard-unfiltered"></a>

## Tableau de bord non filtré

Le panneau charge toutes les entités de Home Assistant au lieu de charger uniquement celles qu’utilise son tableau de bord.

1. Dans la barre latérale de Panel Assistant, ouvrez ce panneau, puis **Entités**, pour voir ce qu’il attend.
2. Prenez les décisions demandées concernant les règles signalées sur cette page.
3. Si Home Assistant a refusé la connexion, reconnectez-vous depuis **Configurer**.
4. Si Panel Assistant propose un moteur de navigateur plus récent pour le panneau, installez-le.

Le panneau revient alors au tableau de bord filtré et la réparation disparaît automatiquement.

<a id="voice-microphone-silent"></a>

## Microphone silencieux pour l’assistant vocal

Le panneau n’écoute pas le mot d’activation, car la vérification du microphone n’a enregistré que du silence ou un bruit de fond constant.

1. Dans la barre latérale de Panel Assistant, ouvrez ce panneau, puis **Configurer → Assistant vocal**.
2. Désactivez l’assistant vocal, puis réactivez-le pour lancer une nouvelle vérification.
3. Si la vérification échoue encore, modifiez **Source audio**, un paramètre avancé de la même carte.

La réparation disparaît dès que la vérification réussit. Elle disparaît également si vous désactivez l’assistant vocal.

<a id="voice-microphone-no-audio"></a>

## Aucun signal audio reçu du microphone de l’assistant vocal

Le panneau n’écoute pas le mot d’activation, car aucun signal audio n’a été reçu lors de la vérification du microphone. Suivez les étapes de la section [Microphone silencieux pour l’assistant vocal](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Aucun signal audio reçu du microphone de l’assistant vocal — détail de l’erreur

Aucun signal audio n’a été reçu lors de la vérification du microphone et la réparation affiche l’erreur signalée par le panneau. Suivez les étapes de la section [Microphone silencieux pour l’assistant vocal](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Mot d’activation conservé

Ce panneau possède son propre modèle associé au même identifiant de mot d’activation et n’utilise donc pas le modèle partagé. Si c’est ce que vous souhaitiez, ne changez rien.

Pour utiliser le modèle partagé, ouvrez le panneau dans Panel Assistant, puis sélectionnez **Configurer**, **Mots d’activation**. Dans la version 1.1, affichez d’abord les paramètres avancés de la carte **Voix**.

Importez-y le manifeste .json et le fichier .tflite correspondant au modèle partagé. Cette opération remplace la copie partagée et peut mettre à jour d’autres panneaux.

Si le panneau affiche à la place **Modifier dans Tous les panneaux**, suivez les instructions pour [remplacer un mot d’activation partagé](/fr/manage/custom-wake-words/#replacing-a-shared-wake-word). Il vous faut les deux fichiers et un nouveau nom à leur donner. Si vous n’avez pas les fichiers, laissez ce réglage tel quel.

<a id="wake-word-refused"></a>

## Mot d’activation refusé

Ce panneau a refusé le mot d’activation partagé. Ses autres mots d’activation fonctionnent toujours.

1. Appuyez-vous sur le motif indiqué dans la réparation pour corriger ou réentraîner le modèle microWakeWord.
2. Ouvrez ce panneau dans Panel Assistant, puis sélectionnez **Configurer**, **Mots d’activation**.
3. Dans la version 1.1, affichez d’abord les paramètres avancés de la carte **Voix**. Importez le manifeste .json et le fichier .tflite correspondants. Cette opération remplace la copie partagée et peut mettre à jour d’autres panneaux.
4. Sélectionnez le mot d’activation si vous souhaitez que le panneau le détecte.

Si le panneau affiche à la place **Modifier dans Tous les panneaux**, suivez les instructions pour [remplacer un mot d’activation partagé](/fr/manage/custom-wake-words/#replacing-a-shared-wake-word) avec les fichiers corrigés. Conservez l’ancien mot d’activation jusqu’à ce que le nouveau fonctionne, car sa suppression le retire de tous les panneaux.

<a id="volume-number-removed"></a>

## Entité numérique de volume supprimée

Le lecteur multimédia du panneau contrôle désormais son volume. L’entité numérique distincte qui réglait le volume a été supprimée.

1. Ouvrez Automatisations ou Scripts et recherchez les éléments indiqués dans la réparation.
2. Remplacez les actions number.set_value qui ciblent l’entité numérique supprimée par des actions media_player.volume_set ciblant le lecteur multimédia du panneau.
3. Définissez volume_level sur une valeur comprise entre 0 et 1, par exemple 0.5 pour 50 %.
4. Mettez à jour toutes les autres références à l’ancienne entité numérique, enregistrez les modifications et vérifiez que chacune fonctionne. Ignorez ensuite la réparation.

<a id="restart-required"></a>

## Redémarrage requis

Home Assistant utilise toujours la version précédente de Panel Assistant. Ouvrez la réparation et sélectionnez **Valider** lorsque vous êtes prêt à redémarrer Home Assistant.

<a id="panel-user-mismatch"></a>

## L’utilisateur ne correspond pas à celui du panneau

Un utilisateur connecté à Home Assistant a demandé à se connecter en tant que ce panneau. Sélectionnez **Valider** uniquement si vous avez configuré l’utilisateur indiqué dans la réparation pour ce panneau. Si vous ne vous attendiez pas à cette demande, fermez la boîte de dialogue et ignorez la réparation.

Si le panneau possède déjà un autre compte, celui-ci ne sera plus accepté après confirmation.

<a id="no-update-route"></a>

## Aucun moyen de mise à jour disponible

Suivez [le guide pour un panneau qui ne peut pas être mis à jour](/fr/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Ne rétablissez l’accès au débogage ou la connexion USB du panneau que si le guide vous le demande.

Le panneau continue de fonctionner avec la version actuelle de l’application.

<a id="merged-panel-identity"></a>

## Identités de panneaux fusionnées

Plusieurs panneaux déclarent la même identité, ce qui empêche Home Assistant de les distinguer.

1. Mettez à jour l’application sur tous les panneaux concernés afin que chacun déclare sa propre identité.
2. Supprimez l’appareil fusionné dans Home Assistant. Cette opération supprime également ses commandes, ses capteurs, son historique de stockage et ses enregistrements d’activation, mais ne supprime ni l’application du panneau ni ses paramètres.
3. Ajoutez à nouveau chaque panneau séparément.
4. Vérifiez les entités désactivées par une version antérieure. Elles ne sont pas rétablies automatiquement.

<a id="installer-failure"></a>

## Échec du programme d’installation

Ouvrez le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead) de la réparation, corrigez le problème signalé, puis sélectionnez **Réessayer**.

Tant que vous ne savez pas ce qui est installé, ne lancez pas de nouvelle installation automatique, de désinstallation ni de réinitialisation. Consultez la section [Récupération après un échec d’installation](/fr/manage/troubleshooting/#a-network-install-stopped-partway).

**Effacer l’erreur** supprime le rapport sans modifier le panneau.

<a id="installer-failure-authorization-failed"></a>

## Échec du programme d’installation : autorisation non obtenue

L’installation s’est arrêtée avant toute modification du panneau. Ajoutez à nouveau le panneau avec la même adresse et autorisez Home Assistant sur le panneau si celui-ci vous le demande. En cas d’échec, envoyez un [rapport d’assistance](/fr/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Échec du programme d’installation : contrôle préalable non validé

L’application n’a pas été installée, car le panneau n’a pas satisfait à l’un des contrôles. Corrigez le problème indiqué dans le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead). Vérifiez que le panneau et la version correspondent toujours à votre choix, puis sélectionnez **Réessayer**.

<a id="installer-failure-artifact-rejected"></a>

## Échec du programme d’installation : fichier d’installation refusé

L’application n’a pas été installée, car la version n’a pas pu être vérifiée ou préparée. Corrigez le problème indiqué dans le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead), puis réessayez depuis la réparation.

<a id="installer-failure-transport-failed"></a>

## Échec du programme d’installation : transfert impossible

Home Assistant n’a pas pu terminer le transfert ou l’installation de l’application. Rétablissez la connexion du panneau, puis sélectionnez **Réessayer**. Panel Assistant vérifie le panneau avant de poursuivre.

<a id="installer-failure-install-failed"></a>

## Échec du programme d’installation : installation impossible

Android a refusé l’installation. Corrigez l’erreur Android indiquée dans le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead), puis sélectionnez **Réessayer**.

<a id="installer-failure-launch-failed"></a>

## Échec du programme d’installation : démarrage impossible

L’application est installée, mais n’a pas démarré. Ouvrez Panel Assistant depuis la liste des applications du panneau, puis sélectionnez **Réessayer**. Si l’application ne s’ouvre pas, consultez le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Échec du programme d’installation : contrôle de fonctionnement non concluant

Home Assistant n’a reçu aucune réponse de l’application sur le port TCP 8888.

1. Vérifiez que le panneau est allumé et connecté à son réseau habituel, puis ouvrez Panel Assistant sur le panneau.
2. Dans les paramètres de votre routeur, vérifiez que l’adresse du panneau correspond à celle que vous avez saisie dans Home Assistant.
3. Si c’est le cas, autorisez Home Assistant à accéder au panneau sur le port TCP 8888 dans les règles de votre pare-feu ou de votre réseau.
4. Ajoutez à nouveau le panneau avec son adresse actuelle.
5. Si la réparation s’affiche toujours après cette opération, sélectionnez **Effacer l’erreur**.

<a id="installer-failure-ambiguous-mutation"></a>

## Échec du programme d’installation : modification incertaine

Panel Assistant ne peut pas déterminer si la tentative qui a échoué a modifié le panneau. Ne désinstallez pas l’application, n’effacez pas ses données et ne réinitialisez pas le panneau dans le but de faire disparaître ce message.

Consultez le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead) de la réparation.

Si Panel Assistant est installé sur le panneau et s’ouvre, sélectionnez **Réessayer**. Sinon, [demandez de l’aide](/fr/manage/troubleshooting/#the-install-may-have-changed-the-panel) avant de réessayer.

<a id="installer-failure-verification-required"></a>

## Échec du programme d’installation : vérification requise

Panel Assistant doit vérifier le panneau avant toute autre installation.

Ne désinstallez pas l’application, n’effacez pas ses données et ne réinitialisez pas le panneau pour faire disparaître ce message. Consultez le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead).

Si Panel Assistant est installé sur le panneau et s’ouvre, sélectionnez **Réessayer**. Sinon, [demandez de l’aide](/fr/manage/troubleshooting/#the-install-may-have-changed-the-panel) avant de réessayer.

<a id="installer-failure-update"></a>

## Échec du programme d’installation : mise à jour

Home Assistant n’a pas pu confirmer que la mise à jour était terminée. Il se peut que l’application soit déjà à jour, mais que son moteur de navigation (WebView) ne le soit pas. Dans le doute, ne désinstallez pas l’application et ne réinitialisez pas le panneau.

1. Si la réparation propose **Autoriser les mises à jour**, sélectionnez cette option pour autoriser Home Assistant sur le panneau.
2. Consultez le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead) et corrigez le problème de connexion ou d’installation qui y est indiqué.
3. Sélectionnez **Réessayer**. S’il ne reste que le moteur de navigation à mettre à jour et que la version de l’application est confirmée, l’application n’est pas réinstallée.

Si le moteur de navigation ne peut pas être mis à jour, consultez le [guide WebView](/fr/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Échec du programme d’installation : nouvelle tentative suspendue

Un contrôle de sécurité ou une erreur inattendue a suspendu la nouvelle tentative. Tant que vous n’êtes pas sûr de ce qui est installé, ne procédez à aucune réinstallation, désinstallation ou réinitialisation.

Corrigez le problème signalé dans le [rapport d’assistance](/fr/home-assistant/support-report/#copy-the-report-instead). Vérifiez que le panneau et la version correspondent toujours à votre choix, puis sélectionnez **Réessayer**.

<a id="panel-address-unreachable"></a>

## Adresse du panneau inaccessible

Home Assistant peut toujours contrôler le panneau, mais celui-ci ne répond plus à l’adresse enregistrée. Reconnectez le panneau à votre réseau ou [ajoutez à nouveau le même panneau](/fr/install/installing-ha-paneld/) à son adresse actuelle. N’approuvez pas un autre panneau à cette adresse.

<a id="panel-address-unverified"></a>

## Adresse du panneau non vérifiée

Home Assistant peut toujours contrôler le panneau, mais n’a pas pu vérifier son adresse. Reconnectez le panneau à votre réseau ou [ajoutez à nouveau le même panneau](/fr/install/installing-ha-paneld/) à son adresse actuelle. N’approuvez pas un autre panneau à cette adresse.

<a id="panel-identity-mismatch"></a>

## L’identité du panneau ne correspond pas

Il se peut qu’un autre panneau ou une autre installation réponde à l’adresse de ce panneau. L’accès à son état et à ses commandes est donc refusé.

Vérifiez le panneau et son adresse. Si le panneau a changé d’adresse, ajoutez-le à nouveau à son adresse actuelle. N’approuvez jamais une identité différente au seul motif qu’elle utilise l’ancienne adresse.

<a id="panel-link-shared"></a>

## Liaison partagée entre plusieurs panneaux

Panel Assistant ne peut pas déterminer à quelle entrée existante correspond un panneau réinstallé. Conservez les entrées des panneaux que vous utilisez encore. Supprimez uniquement les entrées inutilisées ou ajoutez le panneau réinstallé séparément.

<a id="panel-identity-confirmation"></a>

## Confirmation de l’identité des panneaux

Panel Assistant n’a pas pu associer les panneaux dont l’identité a changé à leurs configurations existantes. Vérifiez le nom et l’adresse de chaque panneau de la liste. Sélectionnez **Valider** uniquement si chaque panneau répertorié correspond bien à sa configuration existante.

<a id="installer-failure-adb-authorization"></a>

## Échec du programme d’installation : autorisation ADB

1. Dans la réparation, choisissez **Autoriser les mises à jour**, puis sélectionnez **Valider**.
2. Sur le panneau indiqué, cochez **Toujours autoriser depuis cet ordinateur**, puis appuyez sur **Autoriser**.
3. Revenez à la réparation et choisissez **Réessayer**.

<a id="adb-update-authorization"></a>

## Autorisation des mises à jour via ADB

Home Assistant ne peut pas mettre à jour ce panneau tant que celui-ci ne l’y autorise pas. Ouvrez la réparation et sélectionnez **Valider**. Sur le panneau indiqué, cochez **Toujours autoriser depuis cet ordinateur**, puis appuyez sur **Autoriser**.

<a id="home-assistant-certificate"></a>

## Certificat de Home Assistant

Le panneau est connecté à son compte, mais il ne peut pas vérifier le certificat présenté à son adresse Home Assistant. La récupération du certificat nécessite Panel Assistant 1.1 et une application de panneau compatible avec cette fonctionnalité.

1. Si la réparation indique que la récupération est en cours, laissez au panneau le temps de se reconnecter.
2. Sinon, vérifiez que l’adresse définie sur le panneau pointe vers votre instance de Home Assistant.
3. Vérifiez que le certificat est en cours de validité et couvre cette adresse.
4. Si un proxy inverse présente le certificat, configurez-le avec un certificat que le panneau reconnaît déjà comme fiable. Vous pouvez aussi utiliser une adresse Home Assistant dotée d’un certificat de confiance.

Après cinq minutes sans connexion, certains panneaux peuvent réactiver l’accès ADB géré via le réseau pour récupérer le certificat. Ils le désactivent à nouveau dès qu’ils se reconnectent.

<a id="local-https-for-new-panels"></a>

### HTTPS local pour les nouveaux panneaux

Si Home Assistant utilise HTTP sans chiffrement, vous pouvez ajouter une adresse HTTPS distincte pour les nouveaux panneaux. Cette fonctionnalité nécessite Panel Assistant 1.1.0-rc2 ou une version ultérieure et une application de panneau compatible.

1. Dans Home Assistant, ouvrez **Paramètres → Appareils et services → Panel Assistant** et sélectionnez **Configurer** sur n’importe quel panneau.
2. Sélectionnez **HTTPS local**, activez **Activer HTTPS en local pour les nouveaux panneaux**, puis sélectionnez **Valider**.

L’adresse utilise le port TCP 8124 sur l’adresse IP privée détectée pour Home Assistant. Votre port HTTP actuel, les clients existants et les panneaux déjà configurés restent inchangés.

Terminez la connexion au compte sur un nouveau panneau pour qu’il puisse utiliser l’adresse et le certificat.

<a id="panel-storage-low"></a>

## Espace de stockage insuffisant sur le panneau

Le panneau fonctionne toujours, mais il risque de manquer de place pour la prochaine mise à jour de l’application.

1. Redémarrez le panneau et déverrouillez-le si vous y êtes invité.
2. Si la réparation est toujours affichée dix minutes plus tard, désinstallez les applications inutilisées dans les paramètres Android du panneau.

Conservez Panel Assistant et ses données sur le panneau. Effacer les données de l’application supprime ses réglages et son association.

<a id="another-home-assistant"></a>

## Autre instance de Home Assistant

Ce panneau est configuré pour une autre instance de Home Assistant. L’ajouter ici ne modifie ni le serveur ni le compte enregistrés sur le panneau.

Si le panneau doit rester associé à l’autre serveur, ne modifiez pas ses paramètres et ignorez cette réparation. Pour le connecter plutôt à cette instance :

1. Sur l’écran du panneau lui-même, ouvrez **Configurer**, puis **Connexion à Home Assistant**.
2. Saisissez l’adresse de cette instance de Home Assistant et enregistrez-la.
3. Rétablissez la connexion et identifiez-vous avec le compte que vous souhaitez utiliser sur le panneau.

<a id="entity-filter-not-converged"></a>

## Filtre d’entités non synchronisé

La même mise à jour du filtre d’entités est en attente d’acceptation par le panneau depuis au moins 30 minutes. Son tableau de bord continue d’utiliser l’ensemble d’entités précédent. Cette réparation est disponible à partir de Panel Assistant 1.1.

Si un élément du tableau de bord manque ou n’est pas à jour, redémarrez le panneau. Déverrouillez-le s’il vous le demande. La réparation disparaît lorsque le panneau accepte la mise à jour.

<a id="entity-filter-analysis-unavailable"></a>

## Analyse du filtre d’entités indisponible

Panel Assistant n’a pas pu lire ou analyser un tableau de bord. Vérifiez que le tableau de bord s’ouvre dans Home Assistant. Si cet état persiste, recherchez les erreurs de Panel Assistant dans **Paramètres → Système → Journaux**.

Cet état est disponible à partir de Panel Assistant 1.1.

<a id="panel-storage-writes"></a>

## Écritures sur le support de stockage du panneau

Le panneau fonctionne toujours. Ces derniers temps, il a écrit tant de données sur son support de stockage que celui-ci risque de s’user prématurément. La réparation indique le volume de données écrit chaque jour et la limite applicable à ce panneau.

1. Installez toute mise à jour de l’application proposée par Home Assistant pour ce panneau. Les versions récentes de l’application écrivent moins de données.
2. Dans les paramètres Android du panneau, désinstallez les applications que vous n’utilisez pas. Conservez Panel Assistant et ses données sur le panneau.
3. Si la réparation est toujours présente une semaine plus tard, ouvrez-la, choisissez **Contacter le développeur**, laissez **Automatique** sélectionné, puis sélectionnez **Valider**.

Une seule journée d’activité intense, par exemple lors d’une mise à jour de l’application, ne déclenche généralement pas cette réparation. Elle se déclenche si la moyenne est élevée sur une période de trois à sept jours et disparaît d’elle-même dès que cette moyenne baisse. Cela peut prendre plusieurs jours.

Pour savoir plus vite si une modification a été utile, consultez **Écrit sur le stockage par jour** sur la page de l’appareil correspondant au panneau. Cette valeur couvre les dernières 24 heures.

Cette réparation est disponible à partir de Panel Assistant 1.1.

<a id="home-screen-kept"></a>

## Écran d’accueil conservé

Sur ce panneau, Android conserve son propre lanceur comme écran d’accueil. Panel Assistant continue de fonctionner et la configuration est terminée. Sélectionnez **Ignorer**.

<a id="root-access-lost"></a>

## Accès root perdu

Redémarrez le panneau pour rétablir l’accès root. Home Assistant peut le redémarrer depuis la réparation si le verrouillage de l’écran est désactivé. Sinon, redémarrez-le manuellement et déverrouillez-le.
