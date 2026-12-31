---
title: Tuya TPA10
description: Activez ADB et remplacez le WebView obsolète du Tuya TPA10, un panneau mural Rockchip rk3566 de 10,1 pouces, et vérifiez ce qui fonctionne avec chaque micrologiciel.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 pouces, 1920 × 1200
support: Complète
root: 'Selon le firmware. Le contrôle complet du matériel a été vérifié avec l’utilitaire root sur 2.6.8-beta.33. Des propriétaires signalent l’absence d’accès root sur 3.6.023, où l’application fonctionne sans cet accès.'
webview_ships_with: 'Chromium 83 sur la version 2.6.8-beta.33 testée, 141.0.7390.111 sur 3.6.023 (selon un propriétaire)'
webview_can_reach: 'Chromium 156.0.8078.47 vérifié sur la version 2.6.8-beta.33 après un remplacement avec root et une mise à jour du même signataire. Aucune limite supérieure définitive établie.'
released: '2023-08 (est.)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Nom dans le catalogue Tuya'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Nom utilisé dans le commerce et sur la fiche FCC'
  - brand: Tuya
    name: 'T2E'
    note: 'Nom du modèle dans les catalogues professionnels et sur les places de marché'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Fiche commerciale MOES, référence CCP-TY10. Un propriétaire indique que le panneau fourni est un TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Vérifiez la version du micrologiciel du panneau avant de commencer. Ces étapes ont été testées sur un appareil Android 11 [rooté](/fr/hardware/guides/root-access/) sous `2.6.8-beta.33`.

1. Sur cette version, [activez ADB par USB](#gaining-adb-and-root-access).
2. [Remplacez le WebView](#webview-update-this-first), le moteur du navigateur qui affiche votre tableau de bord. Celui d’origine est trop ancien pour un tableau de bord Home Assistant actuel.
3. [Installez l’application du panneau](/fr/install/installing-ha-paneld/).

Sur le firmware `3.6.023`, la WebView est assez récente et l’accès root est inutile, mais le panneau refuse l’installation d’applications via ADB. À partir de la version 1.1.0-rc2, Panel Assistant [effectue l’installation via l’application Fichiers du panneau](#install-on-firmware-36023) et vous indique où appuyer.

Pour toute autre version, lisez d’abord [Firmware et accès root](#firmware-and-root-access). L’accès root peut être absent, alors que les étapes de mise à jour de la WebView l’exigent.

Vous ne comptez pas rooter le panneau ? Vérifiez [ce qui fonctionne sans root](#using-panel-assistant-without-root) avant l’achat ou l’installation.

Le TPA10 est aussi vendu sous les noms TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX et SmartOS Xinch. Son identifiant FCC est [2A789-TPA10](https://fccid.io/2A789-TPA10), enregistré sous le nom « Control Panel MAX ». Les noms des paquets des applications du fabricant commencent par `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Accéder à adb et obtenir les droits root

Ces étapes ont été vérifiées sur `2.6.8-beta.33`. Il vous faut un ordinateur équipé d’[`adb`](/fr/hardware/tools/) et un câble USB. Le port USB-C peut alimenter le panneau lorsqu’il est détaché de son support mural.

**1. Activer les options pour les développeurs.** Dans les paramètres, ouvrez _À propos_ et touchez sept fois le numéro de build ou de version.

**2. Ouvrir l’application de diagnostic de Tuya** depuis les options pour les développeurs (les textes sont uniquement en chinois). Tant qu’elle est ouverte, ADB par USB fonctionne sans le mot de passe ADB du panneau.

**3. Brancher le câble USB et vérifier l’accès root.** N’appuyez pas sur le bouton encastré à côté du port USB-C.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Arrêtez-vous ici si la deuxième commande n’affiche pas `uid=0`.

**4. Garder ADB activé après un redémarrage.** Enregistrez le script ci-dessous sous le nom `persist-adb.sh`.

Remplacez la ligne `PASTE` par le contenu de `~/.android/adbkey.pub` de chaque ordinateur que vous utiliserez, à raison d’une clé par ligne.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Gardez l’application de diagnostic ouverte et exécutez le script :

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Se connecter en Wi-Fi.** Une fois le panneau connecté au Wi-Fi, exécutez `adb connect <panel-ip>:5555` depuis l’un de ces ordinateurs.

Une réinitialisation d’usine efface cette configuration. Relancez ensuite le script.

La méthode proposée par la communauté pour obtenir le mot de passe « Activer ADB » [n’a pas fonctionné](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) sur l’appareil testé.

:::danger
Désactiver trop tôt les paquets du fabricant `com.smartos.xinch.*` peut vous faire perdre l’accès au panneau. Faites-le en dernier, une fois qu’ADB est fiable et que vous avez une solution pour remplacer les boutons physiques. L’application du panneau propose les actions **Retour** et **Tableau de bord**, ainsi que des entités pour le rétroéclairage des boutons et la LED.
:::

Si ADB fonctionne encore, vous pouvez [réactiver un paquet désactivé](/fr/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) avec `pm enable`.

<a id="webview-update-this-first"></a>

## WebView : commencer par sa mise à jour

La WebView d’origine de `2.6.8-beta.33` est **Chrome 83**. Ces étapes la remplacent par **LineageOS System WebView 150** et nécessitent un accès root. Aucun remplacement sans accès root n’a été vérifié et Panel Assistant ne peut pas effectuer ce premier remplacement à votre place. Ces étapes sont inutiles sur le firmware `3.6.023`, qui intègre WebView 141 selon des propriétaires.

Une simple commande `adb install -r` échoue la première fois avec l’erreur `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Une version de `com.google.android.webview` s’installe mais n’est jamais sélectionnée.

Avant de commencer, [sauvegardez le micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/).

**1. Télécharger le WebView** sur votre ordinateur :

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Se connecter et vérifier l’accès root.** Gardez ce terminal ouvert pendant toute la procédure.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Désactiver verity** une seule fois si le système du panneau n’a jamais été modifié.

Branchez d’abord le câble USB. `adb root` est plus fiable par USB que par le réseau. La commande ci-dessous redémarre le panneau. Répétez ensuite l’étape 2.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Copier le nouveau WebView sur le panneau et sauvegarder les anciens fichiers.** Ne continuez que si les deux sauvegardes ont réussi.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Remplacer le fichier du WebView.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Supprimer l’entrée de l’ancien WebView dans `packages.xml`.** Ne modifiez pas le fichier à la main et arrêtez-vous si le script signale une erreur.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Remettre le fichier en place et redémarrer.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Vérifier le moteur.** Sur le panneau, ouvrez une page qui affiche l’agent utilisateur du navigateur et recherchez `Chrome/150.0.7871.63`.

Les paramètres WebView d’Android peuvent encore afficher `83.0.4103.120` même si le remplacement a réussi.

**En cas de problème**, recopiez les sauvegardes de l’étape 4 à leur emplacement d’origine, puis redémarrez :

- `/data/local/tmp/webview.bak` vers `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` vers `/data/system/packages.xml`

Utilisez les mêmes commandes `mount`, `chown`, `chmod` et `restorecon` qu’aux étapes 5 et 7. Si le panneau ne répond pas, consultez [Dépanner un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).

Les versions ultérieures du WebView de LineageOS s’installent avec `adb install -r`. La mise à jour vers **156.0.8078.47** a fonctionné sur la version testée. [Cromite 147](/fr/hardware/tools/) est une solution de repli, mais il faut alors toucher l’écran pour démarrer les flux des caméras.

L’affichage simultané de plusieurs cartes caméra en direct à 720p peut entraîner des pertes d’images. Utilisez des flux de résolution inférieure ou moins de cartes à lecture automatique.

<a id="firmware-and-root-access"></a>

## Micrologiciel et accès root

Aucune note de version du micrologiciel du fabricant n’a été trouvée pour ce panneau. À l’exception de `2.6.8-beta.33`, les informations de ce tableau proviennent de témoignages de propriétaires.

| Micrologiciel   | Accès root et WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | Version `userdebug` testée avec `su` accessible depuis le shell.                                                                                                                                                                                                                                                                                                                                                                                                              |
| `2.8.0beta9`    | [Un propriétaire](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) utilise cette version sur un panneau rooté. [Un autre](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) décrit un micrologiciel `userdebug` du TPA10 qui inclut `su` mais empêche les applications de l’utiliser.                                                                                                      |
| `2.9.604`       | [La mise à jour du fabricant](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) a supprimé `su`, désactivé `adb root` et rétabli l’ancien WebView d’origine. Les résultats avec Magisk varient entre [accès root rétabli](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346) et [accès root perdu au deuxième démarrage](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [Un propriétaire de TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) signale l’absence de `su`, le rejet de `adb disable-verity` et une incompatibilité de signature du WebView.                                                                                                                                                                                                                                                  |
| Autres `3.x`    | [Un propriétaire de TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) indique que le mot de passe ADB a fonctionné sans donner d’accès root.                                                                                                                                                                                                                                                                                      |
| `3.6.023`       | [Deux propriétaires de TPA10-M2E](https://github.com/panel-assistant/android/issues/249) signalent l’absence d’accès root, la présence de WebView 141.0.7390.111 et l’échec des installations via ADB avec l’erreur `SHELL Not Allowed`. L’application [s’installe depuis l’application Fichiers](#install-on-firmware-36023).                                                                                                                                                |

Si vous avez besoin de l’accès root ou d’un WebView de remplacement, [évitez la mise à jour du fabricant](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540) sauf si vous pouvez confirmer qu’elle les conserve.

Avant de changer de micrologiciel, lisez les [notes sur la sauvegarde et la récupération du TPA10](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes). N’effacez jamais `vendor_storage` et ne mélangez jamais les fichiers `boot`, `dtbo` et `vbmeta` de différentes révisions matérielles, comme M2E et M3.

Un fournisseur indique que les TPA10-M2E et TPA10-M2U sont [compatibles avec les interphones d’immeuble](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Un propriétaire signale que l’interphone vidéo fourni avec son panneau [cesse de fonctionner après un changement de micrologiciel ou une réinitialisation](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Installation sur le firmware 3.6.023

Ce firmware refuse toute installation d’application via ADB avec l’erreur `SHELL Not Allowed`. L’application Fichiers du panneau permet toutefois d’en installer sans accès root. spsneo a découvert cette méthode et Jonnyboyraver l’a utilisée pour installer Panel Assistant 1.0.11, chacun sur son propre TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Nous ne l’avons pas testée nous-mêmes.

Le [guide de spsneo](https://diy.spsneo.com/tpa10-home-assistant/) explique comment activer ADB sur ce firmware et indique le mot de passe. À partir de la version 1.1.0-rc2, une fois ADB activé, [procédez à l’installation comme d’habitude](/fr/install/installing-ha-paneld/) et suivez les instructions du message concernant l’application Fichiers.

Avec une version antérieure ou si Panel Assistant ne parvient pas à ouvrir l’application Fichiers, procédez à l’installation manuellement. Il vous faut un ordinateur équipé d’[`adb`](/fr/hardware/tools/) et un câble USB.

1. Téléchargez le fichier `.apk` de l’application du panneau depuis la [dernière version](https://github.com/panel-assistant/android/releases/latest) et renommez-le `panel-assistant.apk`.
2. Réveillez le panneau, copiez-y le fichier, autorisez l’application Fichiers à installer des applications, puis ouvrez-la :

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Sur le panneau, appuyez sur **☰**, **TPA10**, **Download**, puis sur le fichier, **Installer** et enfin **Ouvrir**. N’utilisez pas le raccourci **Downloads** : rien ne se passe quand vous y touchez le fichier. Si **TPA10** n’apparaît pas, appuyez sur **⋮**, puis sur **Afficher la mémoire de stockage interne**.
4. Accordez à l’application les autorisations nécessaires, dont celle d’installer ses propres mises à jour :

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. Dans les paramètres Android du panneau, accordez à l’application l’autorisation **Afficher par-dessus les autres applications** pour que l’écran puisse devenir entièrement noir. Activez son service d’accessibilité pour les boutons latéraux.
6. Pour terminer, supprimez la copie et retirez à l’application Fichiers l’autorisation d’installer des applications. Nous avons ajouté cette étape, qui ne figure pas dans les témoignages des propriétaires :

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Ajoutez le panneau](/fr/install/installing-ha-paneld/#over-the-network) dans Home Assistant.

Une seule pression sur le panneau devrait ensuite suffire pour chaque mise à jour. Personne n’a encore signalé de mise à jour sur ce firmware. Merci de [nous dire comment se passe la vôtre](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraver confirme le fonctionnement de l’allumage, de l’extinction et du réglage de la luminosité de l’écran, des quatre boutons latéraux, de la détection de proximité, de la mesure de la luminosité ambiante et des captures photo de la caméra. Sur cette version, l’application ne peut contrôler ni la LED ni le rétroéclairage des boutons. Le firmware de Tuya continue aussi de modifier la luminosité et le volume lorsque vous appuyez sur un bouton latéral. Le tableau de bord est réapparu automatiquement après une coupure complète de l’alimentation.

<a id="using-panel-assistant-without-root"></a>

### Utiliser Panel Assistant sans root

Le firmware doit autoriser l’installation d’applications ou permettre à l’application Fichiers de les installer, comme sur [`3.6.023`](#install-on-firmware-36023).

**Le tableau de bord :** la WebView d’origine de `2.6.8-beta.33` est [trop ancienne pour un tableau de bord actuel](/fr/hardware/guides/home-assistant-frontend-floor/) et aucun remplacement sans accès root n’a été vérifié. Selon des propriétaires, celle de `3.6.023` est assez récente. Le tableau couvre les autres fonctionnalités. Certaines versions plus récentes peuvent ne pas proposer tous les capteurs ou toutes les autorisations ci-dessous.

| Fonction                                                             | Sans root                                                                                                                                           |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Proximité et lumière ambiante                                        | Fonctionnent                                                                                                                                        |
| Température et humidité de la pièce                                  | Fonctionnent à partir de la version 1.1 de l’application du panneau                                                                                 |
| Luminosité de l’écran                                                | Nécessite l’autorisation **Modifier les paramètres système**                                                                                        |
| Quatre boutons latéraux et Retour                                    | Nécessitent l’activation de l’accessibilité                                                                                                         |
| Caméra et microphones                                                | Nécessitent les autorisations Android                                                                                                               |
| Extinction complète de l’écran                                       | Nécessite l’autorisation **Afficher par-dessus les autres applications** (selon un propriétaire sur `3.6.023`), sinon l’écran s’assombrit seulement |
| LED RVB et rétroéclairage des boutons                                | Nécessitent le démon auxiliaire root                                                                                                                |
| Événement du commutateur orange (`KEYCODE_MUTE`) dans Home Assistant | Nécessite le démon auxiliaire root                                                                                                                  |

Le démon auxiliaire root, [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), est un petit service qui s’exécute avec les droits root.

<a id="hardware"></a>

## Matériel

| Composant               | Détails                                                                                                                                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Processeur              | Rockchip **rk3566**, applications 32 bits (`armeabi-v7a`)                                                                                                                                                                                                    |
| Écran                   | 10,1 pouces, **1920×1200** en mode paysage, 56 Hz. La densité Android est de **240 dpi**, la valeur recommandée est de 212                                                                                                                                   |
| Audio                   | **Microphones** et **haut-parleur**. Fonctionne avec l’[assistant vocal](/fr/manage/voice-assistant/) à courte distance. La captation à distance et l’écoute en présence de musique n’ont pas été vérifiées                                                  |
| Connexions sans fil     | Wi-Fi, Bluetooth et BLE. **Ni NFC, ni IR, ni réseau cellulaire.** Un propriétaire signale la [présence de Zigbee sur un MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant ne l’utilise pas |
| Réseau filaire          | Ethernet avec PoE, via le paquet `com.smartos.xinch.platform.ethernet` du fabricant                                                                                                                                                                          |
| Proximité               | Evisionics **VI5300** à temps de vol                                                                                                                                                                                                                         |
| Température et humidité | **CHT8305**                                                                                                                                                                                                                                                  |
| Lumière ambiante        | **CG5256**                                                                                                                                                                                                                                                   |
| Caméra                  | GalaxyCore **GC05A2 / GC5035**, 2592×1944, sans flash ni autofocus. Encodeur H.264 matériel, aucun encodeur HEVC matériel                                                                                                                                    |
| Sortie                  | Vers août 2023 (estimation), d’après l’[autorisation FCC ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                                                       |

## LED

La LED RVB frontale est accessible à l’emplacement `/sys/class/leds/avs-pwm-led/`. Utilisez `avsux_animation` pour y écrire. Écrire `custom_animation` dans `avsux_select` peut **redémarrer le panneau**.

<a id="sensors"></a>

## Capteurs

Pour compenser la chaleur produite par le panneau lui-même, réglez **Décalage de température ambiante** dans la vue avancée, sous Configurer > Capteurs.

Pour la proximité, lancez la configuration guidée sur le panneau.

<a id="buttons"></a>

## Boutons

- **Quatre boutons latéraux :** envoient les touches `F1` à `F4`.
- **Bouton orange :** commutateur qui coupe physiquement les microphones.
- **Bouton encastré :** n’appuyez pas dessus. Sa fonction n’est pas confirmée. Ne comptez donc pas sur lui pour récupérer le panneau.

<a id="camera"></a>

## Caméra

La caméra est **désactivée par défaut**. Activez **Caméra** sur la carte Caméra dans Configurer. Elle démarre à 720p, 15 images/s et 2000 kbit/s.

Le flux H.264 est disponible à l’adresse `rtsp://<panel>:8554/live`, avec le son de la pièce si le microphone est disponible et son utilisation autorisée.

Un voyant rouge clignote en haut de l’écran à l’ouverture de la caméra. Les clignotements ralentissent jusqu’à environ un par minute. L’absence de lumière ne signifie donc pas que la caméra est éteinte.

Lorsque l’écran est éteint, la LED RVB s’allume en rouge à la place du voyant. La caméra s’arrête si la LED ne peut pas s’allumer.

N’affichez pas la caméra de ce panneau sur son propre tableau de bord.
