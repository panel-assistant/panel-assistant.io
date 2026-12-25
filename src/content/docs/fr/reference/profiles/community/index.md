---
title: Profils de panneaux proposés par la communauté
description: Importez un profil communautaire, surtout si votre panneau n’a pas de profil intégré, ou activez une caméra que le profil ne déclare pas.
sidebar:
  label: Vue d’ensemble
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Trouvez votre panneau dans le [catalogue](#catalogue), téléchargez son fichier YAML, puis suivez les étapes correspondant à votre version. Si votre panneau n’y figure pas, vous pouvez [créer un profil](/fr/reference/profiles/).

L’application du panneau ne sélectionne jamais ces profils automatiquement. Un profil peut décrire un panneau modifié ou une seule installation signalée. Sa présence dans le catalogue ne signifie pas que l’application du panneau, ha-paneld, fonctionne sur le panneau tel qu’il est vendu.

<a id="trying-a-community-profile-safely"></a>

## Essayer un profil communautaire en toute sécurité

Ne procédez à l’essai que si quelqu’un peut voir et toucher le panneau. Suivez la [liste de vérification pour tester un profil](/fr/reference/profiles/testing/).

Lisez le YAML avant de l’importer. Le micrologiciel, les modifications et toutes les règles d’un même [groupe de correspondance](/fr/reference/profiles/format/#match) complet doivent correspondre à votre panneau.

Pour consulter les valeurs de votre panneau, ouvrez `http://<panel-ip>:8888/diag`. Le champ `Device` se termine par le modèle, puis le nom de l’appareil entre crochets. `Firmware` correspond à `build_display` et `ha-paneld` à la version de l’application. Pour obtenir une valeur indiquée sous la forme `ro.…` dans le catalogue, exécutez `adb shell getprop` suivi de ce nom.

<a id="released-panel-app-10"></a>

### Version 1.0 publiée de l’application du panneau

1. Dans Home Assistant, ouvrez la fiche du panneau, sélectionnez **Visiter**, puis ouvrez **Profil**. Vous pouvez aussi ouvrir `http://<panel-ip>:8888/profiles` (port par défaut).
2. Exportez la révision active et [faites une sauvegarde complète du panneau](/fr/manage/updates-and-recovery/#make-a-backup).
3. Sélectionnez **Importer**, puis **Valider le YAML**. Ne poursuivez pas si la correspondance d’identité est incomplète, si un pilote requis manque ou si une affectation dangereuse des entrées est signalée.
4. Sélectionnez **Enregistrer la révision**.
5. Sélectionnez **Activer**. L’application du panneau redémarre.
6. Vérifiez la révision active, puis testez les commandes et les entités Home Assistant. Une activation réussie ne prouve pas que toutes fonctionnent.
7. Testez **Revenir en arrière** avant de laisser le panneau sans surveillance. Si l’application ne démarre pas correctement, elle peut rétablir automatiquement le dernier profil fonctionnel.

**Passer en automatique** rétablit le profil intégré du panneau ou le profil Generic si aucun profil intégré ne correspond.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 avec l’application du panneau 1.1

1. [Faites une sauvegarde complète du panneau](/fr/manage/updates-and-recovery/#make-a-backup).

   Dans Home Assistant, ouvrez **Tous les panneaux** → **Profils**, puis le profil actif. Copiez tout son contenu et conservez-le avec le nouveau YAML.

2. Sélectionnez **Nouveau profil** et remplacez le texte de l’éditeur par le nouveau YAML.
3. Choisissez le panneau sous **Vérifier sur** et sélectionnez **Vérifier**. Ne poursuivez pas si un pilote requis manque ou si une affectation dangereuse des entrées est signalée.

   **Vérifier** ne vous avertit pas si le profil est destiné à un autre matériel. Comparez donc vous-même les règles de correspondance.

4. Sélectionnez **Enregistrer le profil**. Si vous modifiez un profil partagé à la place, vous risquez de mettre à jour tous les panneaux auxquels il est affecté.
5. Utilisez le bouton **Essayer sur** qui porte le nom de votre panneau. L’application du panneau redémarre.
6. Vérifiez la révision en cours d’exécution, puis testez les commandes et les entités Home Assistant. Une activation réussie ne prouve pas que toutes fonctionnent.
7. Testez le retour en arrière avant de laisser le panneau sans surveillance. Sous **Vos panneaux**, choisissez **Automatique** ou le profil précédent du panneau.

Quelle que soit la version, si l’écran devient noir ou ne répond plus, suivez [ces étapes de récupération](/fr/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Activer la caméra sur un panneau dont le profil n’en déclare pas

La plupart des panneaux équipés d’une caméra fonctionnelle ne nécessitent aucune modification du profil. Si la caméra n’est pas proposée, ouvrez la fiche du panneau dans Home Assistant, sélectionnez **Visiter**, puis **Configurer**. La carte Caméra indique l’une des raisons suivantes :

- **Le profil masque la caméra.** `hardware.camera: false` indique que le périphérique ne peut pas servir de caméra pour la pièce, par exemple s’il s’agit d’une entrée de capture HDMI. Pour proposer la caméra, supprimez la ligne ou réglez la valeur sur `true`.
- **Android n’a trouvé aucune caméra.** Si le panneau en possède une, définissez `hardware.camera: true` dans son profil.
- **Android n’a pas encore répondu.** Attendez quelques secondes et rechargez **Configurer**.

Pour modifier le profil, créez une copie modifiée et appliquez-la au panneau en suivant les [étapes pour la version 1.1](/fr/reference/profiles/#panel-assistant-11) ou les [étapes pour la version 1.0](/fr/reference/profiles/#panel-app-10). La [référence du format](/fr/reference/profiles/format/#platform-and-hardware) décrit `hardware.camera`.

Si vous déclarez une caméra que le panneau ne possède pas, son ouverture échoue avec l’erreur `no_camera_id`. Lorsque l’écran est éteint, la caméra ne fonctionne que si le panneau dispose d’un voyant LED fonctionnel.

La caméra reste désactivée tant que vous ne l’activez pas. Si vous l’activez via son entité Home Assistant, une demande d’autorisation s’affiche sur l’écran du panneau.

## Catalogue

Tous ces profils sont des brouillons. Les fichiers sans lien individuel se trouvent dans [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) et nécessitent Panel Assistant 1.1 avec l’application du panneau 1.1.

Le déverrouillage, le flashage et la maintenance de la ROM sortent du cadre de ce guide.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 et Echo Spot

Pour les appareils MT8163 sur lesquels le propriétaire a installé LineageOS 18.1. Fire OS d’origine n’est pas pris en charge. Trouvez le nom de code de votre appareil dans le [tableau des modèles](/fr/hardware/panels/amazon/echo-show-5-gen2/#models), puis lisez les [notes factuelles sur les profils](/fr/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) : `cronos`.
- `community-amazon-echo-show-lineageos18.yaml` : `checkers`, `cronos` et `crown`.
- `community-amazon-echo-spot-lineageos18.yaml` : Echo Spot `rook`.

Le brouillon `cronos` accessible via le lien nécessite l’application du panneau 1.1. Avec la version 1.0, utilisez la [version 1.0 du brouillon `cronos`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), qui utilise `brightness-zero` pour éteindre l’écran.

La version 1.0 ne vérifie pas la présence de LineageOS et suppose que les applications disposent d’un accès root. Elle ne reconnaît que le nom de modèle Android exact `AMZN Echo Show 5 (2nd Generation)`.

Dans Panel Assistant 1.1, les trois brouillons :

- exigent `ro.product.system.device` ainsi qu’un identifiant de compilation LineageOS ;
- fonctionnent sans accès root, avec `AccessibilityService` d’Android et sans recours à `su` au niveau de l’application ;
- utilisent `brightness-zero` par défaut pour éteindre l’écran ;
- ne prévoient aucun capteur de proximité sur `rook`, dont le capteur `OPT3001` mesure uniquement la lumière ambiante ;
- maintiennent en lecture seule l’interrupteur du cache de confidentialité de la caméra des Show 5/8.

Le brouillon `cronos` accessible via le lien définit également `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 et S1 Pro

Pour les appareils préparés par leur propriétaire. Les appareils d’origine n’offrent aucun réglage ADB accessible au propriétaire. Leur préparation nécessite FEL (S1) ou MediaTek BROM/fastboot (S1 Pro).

|                      | MagicPad S1                        | MagicPad S1 Pro                              |
| -------------------- | ---------------------------------- | -------------------------------------------- |
| Fichier              | `community-aqara-magicpad-s1.yaml` | `community-aqara-magicpad-s1-pro.yaml`       |
| Modèle               | `lumi.controller.a4acn1`           | `lumi.controller.acn002` / `AIP10A`          |
| Processeur           | Allwinner R311                     | MediaTek MT8788                              |
| Android              | 8.1                                | 9                                            |
| ABI                  | `armeabi-v7a` uniquement           | `arm64-v8a` + `armeabi-v7a`                  |
| Capteur de proximité | `Si1151` `TYPE_PROXIMITY` inversé  | `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` inversé |
| Radio                | UART `EFR32MG21` sur `/dev/ttyS2`  | Pas de radio Zigbee                          |
| Relais               | Aucun                              | Aucun                                        |

### JBL Link View

- `community-jbl-link-view.yaml` : appareils `opal` préparés par leur propriétaire sous Android Things 8.1 (`OIMK.211005.001`).
- Le profil exige que `ro.oem.product.brand` ait la valeur `jbl`, sans distinction de casse. Il ne correspond donc jamais à un Lenovo Smart Display 8/10.
- Il utilise `brightness-zero` pour éteindre l’écran.
- Laissez `com.google.android.things.sparrow.oem` activé. Consultez les [notes factuelles sur le profil](/fr/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml` : appareils `CD-24502F` (`Helios`) préparés par leur propriétaire sous Android 10 Go d’origine.
- Ce profil est destiné à une configuration sans accès root, en mode lanceur ou kiosque 32 bits `armeabi-v7a`. Consultez les [notes factuelles sur le profil](/fr/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 et 10

- `community-lenovo-smart-display-8-10.yaml` : modèles 8 (`amber`) et 10 (`blueberry`) préparés par leur propriétaire sous Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml` : modèles 7 (`ivy`) préparés par leur propriétaire sous `OIMC` uniquement. Ce profil ne correspond pas au système communautaire `ivy-aosp81`.
- Comparez votre numéro de modèle et votre micrologiciel aux indications des [notes factuelles sur les profils](/fr/reference/profiles/community/lenovo-smart-display/).
- Les deux profils prennent uniquement en charge `armeabi-v7a` 32 bits et utilisent `brightness-zero` pour éteindre l’écran.
- Laissez `com.google.android.things.sparrow.oem` activé.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) est destiné aux appareils sur lesquels le propriétaire a installé LineageOS 15.1 (Android 8.1). Il reconnaît `lenovo starview` / `starfire`.

- Il utilise `KEYCODE_SLEEP` pour éteindre l’écran.
- Toucher l’écran ne réveille pas le panneau. Appuyer sur un bouton de volume le réveille.
- Le contributeur a confirmé que Home Assistant permet de réduire la luminosité, d’éteindre l’écran et de réveiller le panneau. Consultez les [étapes de configuration](/fr/reference/profiles/community/lenovo-thinksmart-view/).

Le brouillon accessible via le lien (`0.4.1`) nécessite l’application du panneau 1.1 et exige `ro.lineage.device=starfire`. Avec la version 1.0, utilisez le [brouillon `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) est destiné à la version du [Portworld YC-SM10P](/fr/hardware/panels/portworld/yc-sm10p/) équipée du RK3566 sous Android 11. Les applications doivent disposer d’un accès root. Utilisez le même fichier avec les versions 1.0 et 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) est destiné à KonstaKANG LineageOS (Android 16) avec un écran tactile acheté séparément. Le toucher ne réveille l’écran qu’après l’ajout d’un fichier de configuration des entrées Android pour cet écran. Utilisez le même fichier avec les versions 1.0 et 1.1.

### Sunworld YC-SM55P

Essayez d’abord le profil intégré `sunworld-p76s01`. Depuis la version 1.0.10 de l’application du panneau, il reconnaît le préfixe `P76S01-` dans l’identifiant de compilation affiché sur les YC-SM55P et YC-SM08P. Avec la version 1.1, il lit aussi les données du capteur de mouvement si le panneau en est équipé.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) se fonde sur le YC-SM55P de 5,5 pouces d’un contributeur, équipé d’un RK3576S.

- Ce panneau utilise la carte Portworld P76S01, également présente dans le YC-SM08P de 8 pouces et ses versions commercialisées sous les marques Wiren Board, ALLNET et herry-24.
- Les capteurs facultatifs et la caméra restent désactivés jusqu’à ce qu’ils soient testés sur un panneau réel. Consultez les [notes factuelles sur le profil](/fr/reference/profiles/community/sunworld-yc-sm55p/).
- Le brouillon accessible via le lien nécessite l’application du panneau 1.1. Avec la version 1.0, utilisez la [révision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
