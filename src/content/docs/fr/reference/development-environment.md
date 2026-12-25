---
title: Environnement de développement
description: La chaîne d’outils pour compiler l’application du panneau, les options Docker et devcontainer et les règles de signature pour les forks.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ne compilez vous-même ha-paneld que pour contribuer au projet ou utiliser un fork. Pour explorer le code source, consultez la [visite du code sur DeepWiki](https://deepwiki.com/panel-assistant/android).

Si votre panneau dispose de l’application officielle, [remplacez-la](#switch-between-the-official-app-and-your-own-build) pour installer votre propre compilation.

<a id="toolchain"></a>

## Chaîne d’outils

Sous macOS ou Windows, utilisez [Docker](#docker) ou le [devcontainer](#devcontainer). Pour compiler sans l’un ni l’autre, utilisez un ordinateur sous Linux équipé d’un processeur Intel ou AMD 64 bits. Installez :

- **JDK 17**
- Python 3
- Un SDK Android avec **plateforme 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 et CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Une fois Docker installé, le script dans [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) exécute la compilation dans un conteneur.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Pour exécuter le script depuis un conteneur qui utilise un démon Docker externe, lisez d’abord la note sur `HOST_WORKDIR` dans `build.sh`.

Sur un ordinateur ARM, comme un Mac avec puce Apple, utilisez plutôt le devcontainer. Votre logiciel de conteneurisation doit pouvoir exécuter des programmes Intel (x86-64), par exemple via Rosetta.

## Devcontainer

Ouvrez le dépôt dans VS Code, choisissez **Rouvrir dans le conteneur**, puis exécutez les commandes de la section [Chaîne d’outils](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Mesurer les performances du tableau de bord depuis un ordinateur

Pour l’utilisation au quotidien, consultez [Performances](/fr/manage/performance/). Pour comparer un tableau de bord avec et sans filtre d’entités, utilisez une copie locale du [dépôt ha-paneld](https://github.com/panel-assistant/android).

Cette comparaison est impossible si l’option **Filtrage des entités** ne figure pas sur la page **Configurer** du panneau. Dans ce cas, Panel Assistant 1.1 gère le filtre sans possibilité de le désactiver.

Sur un panneau équipé de la version 1.1 de l’application et géré par Panel Assistant 1.1, l’**API REST** doit être activée. Sinon, le script reçoit une erreur HTTP 403. Tant que l’**API REST** est activée, toute personne sur votre réseau peut utiliser l’API sans mot de passe.

1. Si votre panneau nécessite l’**API REST**, activez-la dans **Configurer**, **Système**. Utilisez le panneau lui-même ou Panel Assistant, pas la page web du panneau sur un autre ordinateur.
2. Activez le **Filtrage des entités** sur la page **Configurer** et attendez que le tableau de bord se recharge. Ouvrez la vue à mesurer, puis exécutez cette commande avec l’adresse de votre panneau :

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Désactivez le **Filtrage des entités** et attendez que le tableau de bord se recharge. Le script ne détecte pas les changements de vue. Gardez donc la même vue et la même charge de travail, puis exécutez :

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Comparez les deux résultats :

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Remettez le **Filtrage des entités** dans son état initial. Si vous avez activé l’**API REST** pour cette comparaison, désactivez-la à nouveau.

Chaque essai dure par défaut trois minutes, avec 30 secondes de préchauffage et une interrogation toutes les 10 secondes. Le script n’écrase jamais un fichier de sortie existant. Sa première requête peut créer une clé privée d’installation dans l’application du panneau.

Un essai est rejeté si :

- le mode de filtrage attendu n’est pas actif ou le filtrage passe en mode de repli ;
- la révision du filtre, la génération du moteur de rendu, la compilation ou la configuration change pendant l’essai ;
- le script conserve moins de trois échantillons, moins de trois mesures CPU de l’ensemble du panneau ou moins de trois mesures CPU du moteur de rendu natif.

Le fichier de résultats indique les raisons exactes. La comparaison peut aussi être refusée si le panneau, l’instance Home Assistant, le tableau de bord ou un réglage influant sur la mesure diffère.

Les mesures du navigateur datant de plus de 15 secondes sont signalées comme bloquées et exclues des résumés.

Le nombre d’entités non filtrées est celui de la dernière synchronisation, pas une valeur en temps réel.

Le JSON omet les URL du panneau et de Home Assistant, l’identifiant du panneau, le chemin du tableau de bord et les identifiants des entités.

<a id="signing"></a>

## Signature

Les compilations de débogage ne nécessitent aucune configuration de signature. Elles utilisent le fichier `debug.keystore` versionné ou votre propre clé si `keystore.properties` en fournit une. Les versions officielles utilisent la clé privée du projet.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Passer de l’application officielle à votre propre compilation et inversement

Android refuse toute mise à jour signée avec une clé différente. Vous devez d’abord désinstaller l’application pour passer de l’une de ces trois versions à une autre : version officielle, version signée avec votre propre clé de publication ou version de débogage.

1. Créez une sauvegarde chiffrée complète `.hpb` avec **Télécharger la sauvegarde** dans **Installer → Sauvegarde et restauration**. Vérifiez que le fichier a bien été enregistré : la désinstallation supprime les profils, l’état appris et l’historique.
2. Lisez la section consacrée à votre panneau dans [Avant de supprimer ha-paneld](/fr/manage/removal-risks/).

   Sur certains panneaux, la désinstallation empêche tout nouvel accès aux paramètres Android ou au débogage réseau. La réinstallation peut alors nécessiter une procédure de récupération.

3. Dans Home Assistant, choisissez **Configurer → Retirer de ce panneau**. Ne redémarrez pas le panneau avant d’avoir installé l’autre compilation.

   Si vous préférez désinstaller l’application via ADB, exécutez les deux commandes :

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   La première révoque les droits d’administrateur de l’appareil qui bloquent la désinstallation. Ignorez-la si l’application n’est pas active en tant qu’administrateur de l’appareil. Si `pm uninstall` renvoie `DELETE_FAILED_DEVICE_POLICY_MANAGER`, exécutez la première commande, attendez une seconde, puis réessayez.

4. Installez l’autre compilation, puis [restaurez la sauvegarde](/fr/manage/updates-and-recovery/) depuis **Installer → Restaurer**. Le panneau reconstitue son catalogue d’entités et ses historiques de proximité et de luminosité ambiante.

Pour revenir à la version précédente, répétez ces étapes avec une nouvelle sauvegarde. Pour l’application officielle, consultez [Réinstaller ce panneau](/fr/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Signer vos propres compilations

1. Créez une clé :

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Copiez [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) vers `keystore.properties` et renseignez-le. `assembleRelease` utilise alors la signature de publication.

Un fork qui publie des versions identifiées par un tag Git via GitHub Actions doit aussi :

- fournir cette même clé sous forme de secrets du dépôt à la place de `keystore.properties` : `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` et `ANDROID_KEY_PASSWORD` ;
- remplacer l’empreinte SHA-256 du certificat de signature officiel par la sienne partout où elle figure dans le dépôt (recherchez `ac619330`) ;
- modifier `RELEASE_REPOSITORY` dans `.github/workflows/release.yml` pour indiquer son propre dépôt.

Le processus de publication rejette tout APK signé avec une autre clé.

:::danger
Ne versionnez jamais `keystore.properties` ni le fichier `.jks` (tous deux sont ignorés par Git). Sauvegardez le magasin de clés et son mot de passe. Sans eux, vous ne pourrez plus jamais mettre à jour vos propres compilations sans les désinstaller.
:::
