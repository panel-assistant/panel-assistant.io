---
title: Firmware et flashage du Sonoff NSPanel Pro
description: Quel firmware choisir pour utiliser le Sonoff NSPanel Pro comme panneau Home Assistant et comment le flasher.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Utilisez uniquement les [fichiers de firmware](/fr/hardware/firmware/builds/) destinés à votre modèle. Le **86P** a un écran carré de 480×480 pixels et le **120P** un écran vertical de 750×1334 pixels.

Le [Gen2 86](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/), carré et doté de deux relais, est un autre modèle qui n’est pas traité ici. [Apprenez à distinguer les modèles](/fr/hardware/panels/sonoff/#variants-86p-and-120p) avant de télécharger le firmware.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Choisir une version pour un panneau Home Assistant

- **Les dernières versions 3.x** conviennent à un panneau qui sert uniquement de tableau de bord et conservent Web Shortcut. Un tableau de bord moderne peut nécessiter une [mise à jour de WebView](/fr/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** est le choix le plus prudent pour les applications installées directement. Pour conserver cette version, sélectionnez **Paramètres → À propos → Bloquer les mises à jour du firmware** sur le panneau.
- **Les versions plus récentes** ajoutent des fonctionnalités du fabricant. Consultez les [problèmes signalés](#what-changes-by-version), puis faites un premier essai sur un seul panneau que vous pourrez restaurer. Aucune version postérieure à la 4.4.0 n’a été flashée ici.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Flasher un panneau (procédure vérifiée sur matériel jusqu’à la version 4.4.0)

Cette procédure fonctionne via le réseau et conserve les applications, les paramètres, ADB et la version mise à jour de WebView. Elle a permis de faire passer un 120P de la version 3.7.1 à la 4.0.12, puis à la 4.4.0.

Il vous faut un ordinateur avec `adb` et un [panneau avec accès root](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access). Avant d’exécuter les commandes, définissez `DEV=<panel-ip>:5555` avec l’adresse de votre panneau.

<a id="pick-your-files"></a>

### Choisir les fichiers

Une ROM complète contient l’intégralité du firmware. Une mise à jour différentielle permet de passer d’une version précise à une autre.

- **Depuis une version 3.x ou l’une des premières versions 4.0.x :** flashez d’abord la ROM complète 4.0.12. Pour passer à une version plus récente, flashez ensuite la mise à jour différentielle de la 4.0.12 vers cette version.
- **Vers une autre version 3.x :** utilisez des mises à jour différentielles. Aucune ROM complète n’a été trouvée pour les versions 3.x postérieures à la 3.0.0.
- **Depuis la version 4.0.12 ou une version ultérieure :** cherchez dans l’[index des versions](/fr/hardware/firmware/builds/) une mise à jour différentielle de la version installée vers la version souhaitée.
- **Les versions qui mettent uniquement à jour les applications** n’ont pas de mise à jour différentielle de la ROM. C’est le cas de la 4.5.3 sur le 86P et de la 4.6.2 sur les deux modèles.

<a id="flash"></a>

### Flasher le panneau

:::danger
N’utilisez jamais le firmware de l’autre modèle. Ne revenez jamais d’une version 3.5.0 ou ultérieure à une version antérieure à la 3.0.0 ([avertissement de seaky, mainteneur de la communauté](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Faites une sauvegarde avant de flasher le panneau.
:::

1. **Vérifiez le panneau.** Exécutez les commandes suivantes avec `adb -s $DEV shell` :

   - Le résultat de `getprop ro.product.version` commence par `NSPanel120P` sur un 120P. Sur un 86P, il commence par `NSPanel86P` ou `s6_android`. Le nombre qui suit n’est pas la version du firmware.
   - `getprop ro.build.display.id` indique la version du firmware.
   - `getprop ro.crypto.state` doit renvoyer `unsupported`.
   - `su` doit fonctionner.

2. **Sauvegardez chaque partition sauf `userdata`.** Incluez `STSN`, `keypart` et `smatek`, qui contiennent les données d’identification du panneau.

   - Sur le panneau, en tant que root, exécutez `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img` en remplaçant `<p>` par le nom de la partition. Copiez ensuite le fichier avec `adb pull`.
   - Vérifiez que sa taille correspond à celle indiquée par `blockdev --getsize64`.
   - Ne transférez pas une partition en flux continu via `adb exec-out` ou `adb shell ... dd`. Cela corrompt la sauvegarde sans signaler d’erreur.

3. **Copiez le fichier ZIP du firmware sur le panneau.** Arrêtez-vous si la somme de contrôle diffère de celle du fichier sur votre ordinateur.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Appliquez la mise à jour :** avant de continuer, vérifiez que le résultat de `head` correspond à ce qu’indique le commentaire de la commande.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Le panneau redémarre et affiche la progression de la mise à jour. Comptez environ 5 minutes pour une ROM complète et 13 minutes pour une mise à jour différentielle. Le panneau redémarre ensuite tout seul.

5. **Reconnectez-vous et vérifiez la version** avec `getprop ro.build.display.id`.

6. **Flashez la mise à jour différentielle, si nécessaire,** en répétant les étapes 3 à 5. Les mises à jour différentielles au-delà de la version 4.4.0 sont expérimentales.

<a id="what-changes-by-version"></a>

## Ce qui change selon la version

La mention « Signalé » indique que des propriétaires ont rapporté le comportement décrit. Beaucoup de ces observations n’ont pas été reproduites ici. Un tiret indique que le modèle n’est pas précisé. Utilisez la version affichée dans eWeLink.

Le [journal des modifications de Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) présente les fonctionnalités du fabricant.

| Firmware                                                                                                                    | Modèle    | Ce que vous pourriez constater                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 et versions 1.x ultérieures                                                                                           | 86P       | Signalé : le shell d’origine propose [moins de commandes](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Vérifiez les commandes disponibles sur votre panneau avant de vous fier à des scripts ou à des instructions de sauvegarde. ([Notes sur BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                                                    |
| 1.10.0 et versions ultérieures                                                                                              | 86P       | Signalé : [un seul appui réveille l’écran](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Les applications [ne reçoivent aucun geste tactile](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470) lorsque l’écran est éteint.                                                                                                                                      |
| De 3.0.0 à 3.4 environ (les témoignages divergent)                                                                          | 86P       | Signalé : la détection de proximité passe des mesures à plusieurs niveaux observées en 1.11.0 à [deux états seulement, proche ou loin](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                                                |
| 3.5 à 3.7                                                                                                                   | –         | Signalé : après l’[échec d’une mise à jour](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11), le panneau a affiché un menu de récupération demandant d’utiliser les boutons de volume et d’alimentation.                                                                                                                                                                                                                                      |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Permet d’installer directement des applications, prend en charge F-Droid et inclut Termux. Web Shortcut est progressivement supprimé. Il faut donc installer une application pour afficher un tableau de bord.                                                                                                                                                                                                                                            |
| Premières versions 4.x                                                                                                      | –         | Signalé : avec une autre application d’accueil, la [passerelle Zigbee restait hors ligne](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) jusqu’au lancement de l’application d’origine ou à l’exécution du [script de démarrage du fabricant](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) en tant que root. Panel Assistant utilise ce script.                                 |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Signalé : redémarrages aléatoires, problèmes à la mise sous tension, économiseur d’écran qui ne fonctionne pas lorsque l’application Home Assistant Companion est en cours d’exécution, [bouton flottant](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) impossible à masquer et [écran de test tactile en superposition](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) qui disparaît après les tests. |
| 4.0.12                                                                                                                      | 86P, 120P | La [détection de proximité à plusieurs niveaux](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984) revient sur le 86P. Signalé : le 120P ne distingue toujours que [deux états, proche ou loin](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                                       |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Ajoute Matter Bridge et partage les appareils Zigbee avec Home Assistant via MQTT. Signalé : après un redémarrage du courtier MQTT, les entités n’affichent plus de valeur jusqu’à leur prochain changement.                                                                                                                                                                                                                                              |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Ajoute un sélecteur d’applications, le choix de l’application d’accueil et le démarrage automatique. Signalé : blocages, redémarrages et reconstruction plus lente du réseau Zigbee.                                                                                                                                                                                                                                                                      |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Ajoute des entités MQTT pour l’écran, le haut-parleur et le niveau de luminosité. Signalé : appuis tactiles difficiles et réinitialisation des programmes de chauffage lors de modifications de la configuration.                                                                                                                                                                                                                                         |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Ajoute le réveil à l’approche, ainsi que l’enregistrement au microphone et la lecture sur le haut-parleur via MQTT. Le 120P ne distingue toujours que deux états, proche ou loin. Signalé : le chauffage ne s’arrête pas à la température de consigne et la détection de proximité provoque des cliquetis. Désactiver les sons tactiles ou la détection de proximité peut faire cesser les cliquetis.                                                     |
| 4.5.1 et 4.5.2                                                                                                              | 86P, 120P | Signalé : redémarrages en boucle toutes les 10 à 60 minutes environ.                                                                                                                                                                                                                                                                                                                                                                                      |
| 4.6.0                                                                                                                       | –         | Ajoute un portail web local.                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 4.7.0                                                                                                                       | –         | Signalé : [des appareils secondaires perdent la connexion](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) après la mise à jour. Un redémarrage a rétabli la connexion pour certains, mais pas pour tous.                                                                                                                                                                                                                                   |
| 4.8.0                                                                                                                       | –         | Aucun retour trouvé. Stabilité inconnue.                                                                                                                                                                                                                                                                                                                                                                                                                  |

Si la détection de proximité change après une mise à jour, lancez la configuration guidée de la détection de proximité dans Panel Assistant.

Pour l’Ethernet via USB, [un propriétaire](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) a réussi à faire fonctionner deux adaptateurs sur un 120P, sans préciser la version du firmware. Un adaptateur Ugreen n’a pas fonctionné sur son 86P avec les versions 2.2 et 3.5.

<a id="cdn-url-scheme"></a>

## Structure des URL du CDN

Ces informations ne sont utiles que si vous souhaitez vérifier vous-même une adresse de téléchargement.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Modèle   | SoC      | `<channel>`          | Nom du fichier de mise à jour différentielle |
| -------- | -------- | -------------------- | -------------------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`                    |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip`              |

`<INDEX>` est un numéro de série propre à chaque compilation. Il est impossible de le déduire du numéro de version. Toutes les mises à jour différentielles vers une même version cible partagent le même index.

Pour vérifier une adresse :

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Même après une erreur **403**, la version peut être disponible à une autre adresse.
