---
title: Posture de sécurité
description: Comment limiter l’accès au panneau, quels services son application expose sur votre réseau et comment chacun est protégé.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Gardez le panneau sur un réseau de confiance et utilisez votre routeur ou votre pare-feu pour [restreindre l’accès à certains appareils](/fr/manage/panel-security/#put-the-panel-on-a-separate-network).

Le service web du panneau utilise HTTP en clair. Un appareil de votre réseau peut y accéder sans s’authentifier.

Vérifiez ensuite les réglages suivants :

- **[Ancienne API REST](/fr/reference/api/#the-rest-api-is-deprecated)** : désactivée par défaut avec la version 1.1 de l’application du panneau lorsque Panel Assistant 1.1 gère le panneau.
- **Autoriser l’installation d’APK sur ce panneau** : option activée par défaut. Décochez cette option pour désactiver **Installer un APK**.
- **ADB réseau** : ce réglage est désactivé par défaut, mais une nouvelle installation par USB tente d’ouvrir ADB sur le port 5555. Si le micrologiciel du panneau ouvre lui-même ADB, celui-ci reste ouvert.
- **[Assistant vocal](/fr/manage/voice-assistant/#turn-it-on)** : sur de nombreux panneaux équipés d’un microphone, il est activé par défaut et reste à l’écoute d’un mot de réveil.
- **Maintenir ADB désactivé** : réglage désactivé par défaut, disponible sur les panneaux rootés pris en charge. Il ferme ADB tant que le panneau est connecté à Home Assistant. ADB peut se rouvrir si cette connexion est perdue.

<a id="who-the-panel-trusts"></a>

## À qui le panneau fait confiance

- **Panel Assistant** : les requêtes passent par la connexion authentifiée du panneau à Home Assistant et nécessitent des droits d’administrateur dans Home Assistant.
- **Votre réseau local** : le service web n’a ni jeton API ni liste d’appareils autorisés. La liste des adresses IP autorisées et `ip_ban` de Home Assistant ne s’y appliquent pas.
- **Logiciels du panneau** : le panneau fait confiance aux applications déjà installées. Les attaquants disposant d’un accès root ou d’un accès aux fichiers sont hors périmètre, tout comme le chiffrement des identifiants stockés.

<a id="what-the-panel-opens"></a>

## Ce que le panneau expose

| Surface                                                             | Exposition                                                                                                                                                                                                                                                                                                                                                                  | Limites                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Service web** (`:8888` par défaut)                                | Toutes les interfaces (`::`, IPv4 et IPv6), sans authentification, HTTP en clair                                                                                                                                                                                                                                                                                            | Voir les [contrôles des requêtes du navigateur](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Débogage à distance de WebView** (relais DevTools, CDP) `:9222`   | Désactivé jusqu’à son lancement depuis les pages du panneau, puis à l’écoute sur `0.0.0.0`, sans authentification                                                                                                                                                                                                                                                           | Accès complet à la session du tableau de bord tant que le débogage est actif.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Caméra RTSP** `:8554`                                             | Sur toutes les interfaces, sans authentification. Le port est ouvert tant que la caméra est activée. Elle est désactivée par défaut. À partir de 1.1.0-rc2, un panneau équipé d’un haut-parleur ouvre aussi ce port pour les appels dès qu’il s’est connecté à Panel Assistant, quel que soit le réglage Caméra, jusqu’à ce que vous retiriez le panneau de Panel Assistant | Vidéo H.264 et, en option, son de la pièce si l’accès au microphone est autorisé. La capture exige un indicateur visible d’utilisation de la caméra. L’activation de l’entité caméra de Home Assistant demande une approbation sur le panneau. **Configurer** permet aussi d’activer la caméra séparément. Lorsque la caméra est désactivée, aucune image n’est transmise. Lors des appels, le panneau diffuse la voix qu’il reçoit et ne transmet le son de la pièce qu’après qu’une personne a appuyé sur **Répondre** sur le panneau. |
| **ADB réseau** `5555`                                               | Réglage désactivé par défaut, mais une nouvelle installation par USB tente d’ouvrir ADB. Lorsqu’il est activé, ADB est accessible sur le réseau local.                                                                                                                                                                                                                      | Android peut aussi ouvrir le débogage sans fil avec association sur un port TLS dynamique.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **Démon auxiliaire root** (socket UNIX abstrait `@hapaneld-helper`) | Uniquement l’application ha-paneld et root                                                                                                                                                                                                                                                                                                                                  | Voir le [démon auxiliaire root](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Service d’accessibilité**                                         | L’application l’active à chaque démarrage                                                                                                                                                                                                                                                                                                                                   | Lit le contenu des fenêtres, intercepte les frappes et simule des appuis. Prend des captures d’écran sur Android 11 ou ultérieur. Gère la sélection de HOME dans certaines limites et la confirmation des mises à jour de l’application elle-même.                                                                                                                                                                                                                                                                                       |
| **Appels à `su`**                                                   | Dans l’application                                                                                                                                                                                                                                                                                                                                                          | Le gouverneur CPU est vérifié à l’aide d’un motif et le rôle Zigbee à l’aide d’une liste d’autorisation.                                                                                                                                                                                                                                                                                                                                                                                                                                 |

<a id="what-the-web-service-can-do"></a>

## Ce que le service web peut faire

Tant que l’**API REST** est désactivée, les pages web sont en lecture seule depuis un autre appareil.

- **Modifier l’adresse de Home Assistant** : cette opération efface l’identifiant stocké, sauf si vous en fournissez un nouveau lors du même enregistrement. Elle peut interrompre la connexion.
- **Lire des médias** : toute URL HTTP ou HTTPS est acceptée. HTTPS utilise le magasin de certificats de confiance de la plateforme et les contrôles habituels du nom d’hôte. Avec Panel Assistant 1.1 et la version 1.1 de l’application du panneau, le panneau fait aussi confiance au certificat de votre propre instance Home Assistant.
- **Modifier le profil** : l’enregistrement, l’activation ou le retour à une révision antérieure peuvent modifier les pilotes matériels et les capacités après un redémarrage du service.
- **Fournir des données de diagnostic** : `GET /diag` renvoie des informations sur l’appareil et ses capacités.
- **Afficher et contrôler l’écran** : via root, le démon auxiliaire ou le service d’accessibilité. Les captures d’écran via le service d’accessibilité nécessitent Android 11 ou ultérieur.
- **Installer des composants** : versions de ha-paneld ou de l’application mobile Home Assistant minimale dont le signataire est prédéfini.
- **Installer un APK** : installe d’autres applications à partir d’un fichier envoyé au panneau ou d’un lien `https`. Nécessite root ou le démon auxiliaire. Aucun signataire n’est prédéfini pour ces applications. Vérifiez donc le signataire affiché avant l’installation.
- **Sauvegarder et restaurer** : une sauvegarde complète peut contenir des secrets de configuration. Avec root ou le démon auxiliaire, elle peut inclure les données de connexion à l’application mobile Home Assistant si vous sélectionnez cette option. Utilisez le format chiffré `.hpb`.

<a id="browser-checks"></a>

## Contrôles des requêtes du navigateur

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) protège contre les requêtes intersites frauduleuses (CSRF) et la réassociation DNS.

- **Modifications** (`POST`, `PUT`, `PATCH`, `DELETE`) : l’en-tête `Origin` non vide ou, à défaut, `Referer` doit correspondre à l’en-tête `Host` de la requête. Si l’un des deux est envoyé, la requête est refusée si `Host` manque ou si l’origine est illisible. Les requêtes sans ces deux en-têtes passent le contrôle, comme celles de curl et de `rest_command` de Home Assistant.
- **Contrôle de l’hôte** : s’applique à toutes les méthodes HTTP. Les requêtes sans en-tête `Host` sont acceptées, de même que les noms suivants. Les autres noms sont refusés. Dans ce cas, utilisez l’adresse IP du panneau.
  - Les adresses IP, `localhost` et `*.local` (mDNS).
  - Le nom d’hôte et le nom d’appareil du panneau, seuls ou complétés par le domaine de recherche de votre réseau.
  - Les noms répertoriés dans `http_allowed_hosts`.
- **`GET` actifs** (capture, lancement d’un sous-processus, échantillonnage ou actualisation du réseau) : la requête est refusée si `Sec-Fetch-Site` vaut `cross-site` ou `same-site`.
  - Dans les autres cas, si `Origin` ou `Referer` est fourni, il doit correspondre à l’hôte de la requête.
  - Les requêtes qui ressemblent à celles d’un navigateur et ne contiennent aucun de ces en-têtes sont refusées. Les requêtes d’automatisation sans en-têtes passent le contrôle.
- **`GET` ordinaires** : seul le contrôle de l’hôte s’applique.

<a id="root-helper"></a>

## Démon auxiliaire root

- **Appelants** : les deux extrémités vérifient les identifiants utilisateur (`SO_PEERCRED`). Le serveur doit être root et le client doit être ha-paneld ou root. Un shell ADB ordinaire est refusé.
- **Commandes** : les commandes ordinaires sont soumises à une liste d’autorisation et leurs caractères sont filtrés. Une commande d’administration, réservée à ces appelants, permet d’exécuter n’importe quel programme en tant que root, avec des limites de durée et de volume de sortie.
- **Connexion à l’application mobile Home Assistant** : la sauvegarde et la restauration se limitent à un paquet figurant sur la liste d’autorisation et à des fichiers prédéfinis.

<a id="downloads"></a>

## Téléchargements

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) télécharge les APK uniquement via HTTPS, y compris à chaque redirection. Un contrôle du signataire et du paquet bloque ensuite tout APK substitué, sauf avec **Installer un APK**.

Pour les mises à jour de WebView, l’URL HTTPS, la version, la somme de contrôle et l’empreinte du signataire sont intégrées à l’application lors de la compilation. Une mise à jour que vous lancez ne s’exécute que si le fournisseur installé, le signataire, la version d’Android, l’ABI et le mode d’installation sont compatibles.

<a id="profiles"></a>

## Profils

Les fichiers de profil sont des données non fiables. Ils ne peuvent sélectionner que des pilotes compilés dans ha-paneld. Ils ne peuvent ni accorder de droits ni contenir de commandes shell, de commandes du démon auxiliaire, de code natif ou de scripts.

- **Panel Assistant 1.1** : **Vérifier** valide le fichier sans signaler les réglages à risque. [Repérez-les](/fr/reference/profiles/architecture/#before-you-save-or-activate) avant d’enregistrer, car l’enregistrement peut mettre à jour tous les panneaux qui suivent ce profil.
- **Page Profil de la version 1.0** : l’aperçu met en évidence les déclarations à risque. Le YAML enregistré doit correspondre exactement à celui de l’aperçu. Il est conservé sous forme de révision immuable. Vous activez ensuite cette révision précise avec l’empreinte correspondante.
- **Démarrage** : l’application revient à la dernière révision dont le bon fonctionnement est confirmé.
- **Matériel** : chaque pilote valide ses paramètres sensibles pour la sécurité. Les déclarations ne remplacent jamais les contrôles en temps réel de l’accès root, du démon auxiliaire ou du matériel.

Voir l’[architecture des profils](/fr/reference/profiles/architecture/).
