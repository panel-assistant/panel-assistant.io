---
title: Format des profils et compatibilité
description: Présentation des champs, des valeurs et des limites des profils de panneau de schéma 2, ainsi que des règles de correspondance et de compatibilité appliquées par l’application du panneau.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Partez de l’[exemple communautaire minimal](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) et modifiez les champs ci-dessous. Vérifiez ensuite le fichier sur le panneau qui l’utilisera :

- **Panel Assistant 1.1 avec la version 1.1 de l’application du panneau :** ouvrez **Tous les panneaux** → **Profils**. Choisissez le panneau sous **Vérifier sur**, puis sélectionnez **Vérifier**.
- **Application du panneau 1.0 :** ouvrez la page **Profil** du panneau et sélectionnez **Valider le YAML**.

Effectuez la vérification avec la version de l’application qui activera le profil. Cette page donne une vue d’ensemble. Le schéma et le catalogue des pilotes de cette version définissent tous les champs et les valeurs autorisées. Pour connaître la procédure complète, consultez [Profils de panneau utilisés à l’exécution](/fr/reference/profiles/).

Si la vérification échoue, accédez au chemin du champ et à la ligne indiqués dans le message d’erreur. Consultez [Impossible d’importer le YAML](/fr/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Règles de rédaction

- Les noms de champs utilisent le `snake_case` en minuscules. Les valeurs sont sensibles à la casse, sauf indication contraire du champ.
- Les champs inconnus de l’application du panneau, les clés en double, les alias et les clés récursives sont des erreurs.
- Les balises YAML ne peuvent pas créer d’objets. Les expressions régulières ne sont pas prises en charge.
- Les champs obligatoires ne peuvent pas valoir null. Omettez les champs facultatifs dont vous ignorez la valeur.
- Une chaîne, une liste ou un dictionnaire vide, zéro et `false` peuvent avoir un effet différent de l’omission du champ.

<a id="syntax-and-storage-quotas"></a>

### Quotas de syntaxe et de stockage

| Périmètre                                       | Limite                                                          |
| ----------------------------------------------- | --------------------------------------------------------------- |
| Une révision YAML brute                         | 128 KiB en UTF-8.                                               |
| Nombre de documents YAML                        | Exactement un. Une entrée vide est invalide.                    |
| Alias YAML                                      | Zéro.                                                           |
| Imbrication                                     | Au plus 20 niveaux de collections.                              |
| Travail d’analyse                               | Au plus 20 000 événements d’analyse.                            |
| Un dictionnaire ou une liste                    | Au plus 512 entrées. Certains champs en autorisent moins.       |
| Une chaîne                                      | Au plus 16 384 caractères. Certains champs en autorisent moins. |
| Profils importés sur un panneau                 | Au plus 128 révisions.                                          |
| Un identifiant de profil importé sur un panneau | Au plus 16 révisions.                                           |
| Stockage du YAML importé sur un panneau         | Au plus 4 MiB au total.                                         |

Les trois dernières limites ne s’appliquent pas à la bibliothèque Home Assistant. Pour libérer de l’espace sur un panneau, consultez [Le catalogue local de profils est plein](/fr/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Identité et versions

Choisissez un `id` qui ne changera pas. Si un nom de modèle risque d’entrer en conflit avec un autre, ajoutez un préfixe, par exemple `org.example.wallpanel-x1`.

Incrémentez `version` lorsque le profil change. Laissez `schema` à `2`. Si vous partagez le profil, utilisez le versionnage sémantique :

- correctif : aucun changement de correspondance ni de comportement ;
- version mineure : ajout de capacités, nouvelle variante de micrologiciel compatible ou recommandation plus sûre ;
- version majeure : changement des critères d’identification, des pilotes ou des privilèges requis, ou toute autre modification nécessitant une migration.

<a id="fields"></a>

## Champs

Les clés indiquées comme « Obligatoire » doivent être présentes, dans chaque élément pour un champ `[]`. La mention « Facultatif » seule indique l’absence de valeur par défaut. Pour la plupart des champs facultatifs, null équivaut à omettre la clé.

« Texte brut » désigne une chaîne non vide qui ne contient pas uniquement des espaces et ne comporte aucun caractère de contrôle C0 ou DEL.

Les champs facultatifs suivants ne peuvent pas valoir null :

- `metadata.maturity` ;
- `field` et `op` d’un prédicat ;
- `desired_state` et `importance` d’un paquet.

Les entiers doivent être représentables sur 32 bits signés. Les autres nombres doivent être des flottants finis de 32 bits lorsque le champ utilise ce type.

<a id="root-fields"></a>

### Champs racine

| Champ          | Présence                    | Type et validation                                                                                                                                                                                                                                                                       |
| -------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obligatoire                 | Entier de valeur `2` exactement.                                                                                                                                                                                                                                                         |
| `id`           | Obligatoire                 | Chaîne de 1 à 128 caractères composée de lettres ASCII minuscules ou de chiffres, avec `.` ou `-` seulement à l’intérieur. `..` est interdit.                                                                                                                                            |
| `version`      | Obligatoire                 | Exactement trois composantes séparées par des points, chacune valant `0` ou comportant 1 à 9 chiffres sans zéro initial. Identifiants de préversion facultatifs séparés par des points et composés de lettres ASCII, de chiffres et de `-`. Aucun suffixe de métadonnées de compilation. |
| `display_name` | Obligatoire                 | Chaîne de 1 à 100 caractères contenant au moins un caractère autre qu’un espace blanc.                                                                                                                                                                                                   |
| `soc_class`    | Obligatoire                 | Libellé de la grande famille de puces. Chaîne de 1 à 100 caractères contenant au moins un caractère autre qu’un espace blanc.                                                                                                                                                            |
| `soc`          | Facultatif                  | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `metadata`     | Obligatoire                 | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `requires`     | Obligatoire                 | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `match`        | Obligatoire                 | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `platform`     | Obligatoire                 | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `hardware`     | Obligatoire                 | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `sensors`      | Facultatif, par défaut `{}` | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `identity`     | Facultatif, par défaut `{}` | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `input`        | Facultatif, par défaut `{}` | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `cpu`          | Facultatif, par défaut `{}` | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `display`      | Facultatif, par défaut `{}` | Dictionnaire.                                                                                                                                                                                                                                                                            |
| `provisioning` | Obligatoire                 | Dictionnaire.                                                                                                                                                                                                                                                                            |

<a id="metadata-and-requires"></a>

### `metadata` et `requires`

| Champ                       | Présence                       | Type et validation                                                                                                                                                                                                                                                                                                                                                               |
| --------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obligatoire                    | Chaîne de 1 à 100 caractères contenant au moins un caractère autre qu’un espace blanc.                                                                                                                                                                                                                                                                                           |
| `metadata.source`           | Facultatif                     | URL HTTPS absolue d’au plus 500 caractères, avec un hôte non vide et sans composante d’informations utilisateur.                                                                                                                                                                                                                                                                 |
| `metadata.links`            | Facultatif, par défaut `[]`    | Liste d’au plus huit liens destinés uniquement à l’affichage. Les URL et les libellés doivent être uniques. Aucun lien ne peut reprendre `metadata.source`.                                                                                                                                                                                                                      |
| `metadata.links[].label`    | Obligatoire                    | Chaîne de 1 à 48 caractères contenant au moins un caractère autre qu’un espace blanc, sans caractères de contrôle ni de formatage Unicode.                                                                                                                                                                                                                                       |
| `metadata.links[].url`      | Obligatoire                    | Mêmes règles que pour `metadata.source`.                                                                                                                                                                                                                                                                                                                                         |
| `metadata.license`          | Obligatoire                    | Un ou plusieurs identifiants de type SPDX de 1 à 64 caractères correspondant à `[A-Za-z0-9][A-Za-z0-9.+-]*`, séparés uniquement par `AND` ou `OR`. Ni parenthèses, ni `WITH`, ni texte libre.                                                                                                                                                                                    |
| `metadata.maturity`         | Facultatif, par défaut `draft` | `draft`, `experimental` ou `verified`.                                                                                                                                                                                                                                                                                                                                           |
| `metadata.tested_firmware`  | Facultatif, par défaut `[]`    | Liste d’au plus 32 chaînes de 120 caractères maximum chacune, contenant chacune au moins un caractère autre qu’un espace blanc.                                                                                                                                                                                                                                                  |
| `metadata.limitations`      | Facultatif, par défaut `[]`    | Liste d’au plus 32 chaînes de 500 caractères maximum chacune, contenant chacune au moins un caractère autre qu’un espace blanc.                                                                                                                                                                                                                                                  |
| `requires.min_core_version` | Facultatif                     | Numéro de version d’au plus 64 caractères, composé de 1 à 4 parties numériques de 1 à 6 chiffres chacune, séparées par des points. Le suffixe de préversion facultatif se compose de groupes de caractères alphanumériques ASCII ou de `-` séparés par des points. La version de l’application du panneau doit être égale ou supérieure, compte tenu de l’ordre des préversions. |
| `requires.drivers`          | Obligatoire                    | Liste d’identifiants de pilotes du cœur. Les identifiants inconnus sont des erreurs. Un pilote inutilisé produit un avertissement. Consultez [le tableau des pilotes](#conditional-driver-requirements).                                                                                                                                                                         |

Les métadonnées ne peuvent influer ni sur la correspondance, ni sur les pilotes, ni sur les accès, ni sur le comportement.

### `soc`

N’ajoutez que des faits étayés par une source publique ou des observations matérielles.

| Champ                          | Présence                         | Type et validation                                                                                                                  |
| ------------------------------ | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obligatoire si `soc` est présent | Texte brut de 1 à 100 caractères.                                                                                                   |
| `soc.introduced_year`          | Facultatif                       | Entier de 1970 à 2100. Indiquez l’année du SoC, pas celle du panneau.                                                               |
| `soc.cpu_cores`                | Facultatif, par défaut `[]`      | Au plus huit groupes d’architecture et 256 cœurs au total. Une liste vide signifie que la configuration du processeur est inconnue. |
| `soc.cpu_cores[].architecture` | Obligatoire                      | Texte brut de 1 à 64 caractères, unique sans distinction de casse.                                                                  |
| `soc.cpu_cores[].count`        | Obligatoire                      | Entier de 1 à 128.                                                                                                                  |

### `match`

Un profil correspond si au moins un groupe de `match.any` correspond. Chaque prédicat (test d’un champ) de la liste `all` d’un groupe doit être satisfait. Une seule des valeurs de `values` suffit pour satisfaire un prédicat.

Écrivez les valeurs en minuscules, car l’application du panneau convertit d’abord les données de compilation du panneau en minuscules.

Sur un panneau en version 1.0 utilisant Generic, [Générer un brouillon pour l’appareil](/fr/reference/profiles/#starting-from-generic) enregistre les valeurs propres au panneau. Dans Panel Assistant 1.1, ouvrez **Tous les panneaux** → **Profils** et choisissez le panneau sous **Outils du panneau**. La version du produit, le modèle et l’appareil s’affichent.

| Champ                      | Présence                        | Type et validation                                                                                                                                                                                                                                                                                                                                 |
| -------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obligatoire                     | Entier de 0 à 1000. Départage les profils après comparaison des priorités des groupes.                                                                                                                                                                                                                                                             |
| `match.fallback`           | Obligatoire                     | Booléen. `true` n’est valide que pour le profil intégré `generic`.                                                                                                                                                                                                                                                                                 |
| `match.any`                | Obligatoire                     | Liste d’au plus 64 objets groupe. Seul le profil Generic intégré peut utiliser une liste vide.                                                                                                                                                                                                                                                     |
| `match.any[].priority`     | Obligatoire                     | Entier de 0 à 1000. Cette priorité est comparée avant celle du profil.                                                                                                                                                                                                                                                                             |
| `match.any[].all`          | Obligatoire                     | Liste de 1 à 8 objets prédicat.                                                                                                                                                                                                                                                                                                                    |
| `match.any[].all[].field`  | Facultatif, par défaut `model`  | `model`, `device`, `product_version` ou `build_display`. L’application du panneau 1.0.10 et les versions ultérieures acceptent aussi `smatek_show_navigationbar`. La version 1.1 accepte également `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` et `product`. |
| `match.any[].all[].op`     | Facultatif, par défaut `equals` | `equals`, `starts_with` ou `contains`. L’application du panneau 1.1 accepte aussi `not_equals`. En 1.1, un groupe doit contenir au moins un prédicat qui n’utilise pas `not_equals`.                                                                                                                                                               |
| `match.any[].all[].values` | Obligatoire                     | Liste de 1 à 32 valeurs en texte brut et en minuscules, chacune d’au plus 100 caractères.                                                                                                                                                                                                                                                          |

Attribuez au groupe qui correspond exactement au produit une priorité supérieure à celle du groupe de repli plus général. Un nom partagé comme `px30`, `rk3326`, `rk3566` ou `rk3576` ne suffit pas à lui seul à justifier des commandes propres au matériel.

<a id="platform-and-hardware"></a>

### `platform` et `hardware`

De nombreux choix de cette section, dont l’extinction de l’écran et les relais, exigent aussi une entrée dans `requires.drivers`. Consultez [le tableau des pilotes](#conditional-driver-requirements).

| Champ                                    | Présence                          | Type et validation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obligatoire                       | `none`, `android` ou `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `platform.app_can_su`                    | Obligatoire                       | Booléen. Doit valoir `false` si `su_form` vaut `none`. Peut valoir `false` avec `android` ou `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.has_recents`                   | Facultatif, par défaut `true`     | Booléen.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `platform.has_native_navbar`             | Facultatif                        | Booléen. Remplace la vérification effectuée par l’application du panneau. Omettez ce champ pour conserver la vérification.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `platform.launcher.vendor_home_packages` | Facultatif, vide par défaut       | Liste d’au plus 8 noms de paquets Android, sans doublons. Répertorie les applications d’accueil du fabricant qui ne sont pas des tiroirs d’applications. Le bouton Lanceur de la barre de navigation les ignore et, si aucune autre application ne convient, ouvre le lanceur du panneau.                                                                                                                                                                                                                                                    |
| `hardware.led`                           | Obligatoire                       | Dictionnaire.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.led.mechanism`                 | Obligatoire                       | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` ou `sysfs-daemon`. À partir de 1.1.0-rc2, `sysfs` est aussi accepté, avec les chemins des LED dans `hardware.led.sysfs`. Les mécanismes réservés au démon sont rejetés si `platform.app_can_su` vaut `true`.                                                                                                                                                                                                                                                                     |
| `hardware.led.transfer`                  | Facultatif, par défaut `identity` | Courbe de transfert, par exemple `identity`, `rk3576-four-bit`, `perceptual`, `gamma` ou `points` mesurés. Le schéma fourni indique les paramètres.                                                                                                                                                                                                                                                                                                                                                                                          |
| `hardware.screen_off`                    | Obligatoire                       | Pilote d’extinction de l’écran, par exemple `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` ou `accessibility-lock` (à partir de la version 1.0.9). `vendor-rpc` exige aussi `platform.launcher.vendor_service`, un dictionnaire contenant l’`activity` de l’application du fabricant (par exemple `com.example.app/.MainActivity`) et le `port` TCP local. Les conditions d’accès et de réveil varient selon le pilote. Consultez le schéma fourni et testez sur le matériel. |
| `hardware.has_button_backlight`          | Facultatif, par défaut `false`    | Booléen. `true` active le rétroéclairage des boutons via l’auxiliaire.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.local_wake`                    | Facultatif                        | Valeurs uniques parmi `touch`, `proximity` (un geste de la main après étalonnage) et `button` (bouton physique). Elles indiquent ce qui réveille un panneau dont l’écran est complètement noir. Omettez ce champ si vous l’ignorez. Une liste vide ou null signifie que seul Home Assistant peut le réveiller.                                                                                                                                                                                                                               |
| `hardware.zigbee_gateway_dir`            | Facultatif                        | Uniquement `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `hardware.relay_base`                    | Facultatif                        | Un des chemins `/sys/class/relay`, `/sys/class/st_relay` ou `/sys/class/strelay`. L’application du panneau 1.0.7 et les versions ultérieures acceptent aussi `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                                   |
| `hardware.relay_base_fallbacks`          | Facultatif, par défaut `[]`       | Liste d’au plus trois chemins distincts parmi ceux autorisés ci-dessus, sans répéter `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.relay_polarity`                | Facultatif, par défaut `normal`   | Application du panneau 1.1 et versions ultérieures. `normal` (1 active le relais) ou `inverted` (0 active le relais). Une valeur incorrecte inverse le fonctionnement de tous les relais.                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.button_led_gpio_base`          | Facultatif                        | Entier de 0 à 4092, premier GPIO d’un bloc de quatre.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.camera`                        | Facultatif                        | Booléen. Omettez ce champ pour utiliser les caméras répertoriées par Android. `true` propose une caméra même si Android n’en répertorie aucune. `false` la masque. La capture exige toujours un indicateur à l’écran. Lorsque l’écran est éteint, elle exige aussi une LED allumée, sinon la capture s’arrête.                                                                                                                                                                                                                               |
| `hardware.microphone`                    | Facultatif                        | `true` déclare un microphone vérifié. `false` le masque. Omettez ce champ pour utiliser celui qu’Android répertorie, après vérification de la capture.                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.camera_lens_offset_px`         | Facultatif                        | Entier indiquant la distance en pixels entre le haut de la zone d’affichage active et le centre de l’objectif situé au-dessus. Positionne le témoin d’utilisation de la caméra. Omettez ce champ si vous n’avez pas pris la mesure. Le témoin utilise alors une valeur par défaut.                                                                                                                                                                                                                                                           |
| `hardware.touch_click_gain`              | Facultatif, par défaut `0.2`      | Nombre de 0.05 à 1.0 inclus. Ajuste le volume du clic tactile.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

<a id="sensors-and-identity"></a>

### `sensors` et `identity`

| Champ                           | Présence                              | Type et validation                                                                     |
| ------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Facultatif                            | Texte brut de 1 à 100 caractères. Déclare un capteur de proximité Android.             |
| `sensors.proximity_gpio`        | Facultatif                            | Entier de 0 à 4095. Nécessite un accès root.                                           |
| `sensors.light_technology`      | Facultatif                            | Texte brut de 1 à 100 caractères. Déclare un capteur de luminosité Android.            |
| `sensors.vi530x`                | Facultatif, par défaut `false`        | Booléen. Capteur de distance à temps de vol VI530x. Exige l’auxiliaire authentifié.    |
| `sensors.cht8305`               | Facultatif, par défaut `false`        | Booléen. Capteur de climat ambiant compatible CHT8305. Exige l’auxiliaire authentifié. |
| `sensors.room_temp_offset_c`    | Facultatif, par défaut `0.0`          | Nombre fini de -30 à 30 °C inclus.                                                     |
| `identity.manufacturer`         | Facultatif                            | Texte brut de 1 à 100 caractères. Détection automatique si le champ est omis.          |
| `identity.model`                | Facultatif                            | Texte brut de 1 à 100 caractères. Détection automatique si le champ est omis.          |
| `identity.model_label_strategy` | Facultatif, par défaut `display-name` | `display-name` ou `nspanel-product-version`.                                           |

`nspanel-product-version` extrait la variante NSPanel et le libellé du micrologiciel de la version du produit indiquée par le panneau.

`sensors.proximity_calibration` peut fournir des valeurs d’étalonnage par défaut issues de mesures pour les sources actives compatibles.

Quatre clés retirées restent acceptées mais sont ignorées : `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` et `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` et `display`

| Champ                               | Présence                                     | Type et validation                                                                                                                                                                                                                |
| ----------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Facultatif, par défaut `[]`                  | Liste d’au plus 32 objets de correspondance evdev. Les paires `(sw, code)` en double sont rejetées même si leurs nœuds diffèrent. Des valeurs `device_name` différentes peuvent partager une paire.                               |
| `input.evdev_buttons[].node`        | Obligatoire sauf si `device_name` est défini | Chaîne correspondant à `/dev/input/eventN`, où `N` comporte de 1 à 3 chiffres.                                                                                                                                                    |
| `input.evdev_buttons[].device_name` | Obligatoire sauf si `node` est défini        | Nom exact du périphérique d’entrée Android, 128 caractères au plus. Les événements de touche passent par l’`AccessibilityService` d’Android, sans l’auxiliaire. Ne peut pas être combiné avec `node`, `grab: true` ou `sw: true`. |
| `input.evdev_buttons[].code`        | Obligatoire                                  | Code d’entrée ou de commutateur Linux, entier de 1 à 767.                                                                                                                                                                         |
| `input.evdev_buttons[].grab`        | Obligatoire                                  | Booléen. true demande l’accès exclusif via `EVIOCGRAB`.                                                                                                                                                                           |
| `input.evdev_buttons[].event_type`  | Obligatoire                                  | Chaîne d’au plus 64 caractères correspondant à `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                              |
| `input.evdev_buttons[].sw`          | Facultatif, par défaut `false`               | Booléen. false sélectionne `EV_KEY`, true sélectionne `EV_SW`.                                                                                                                                                                    |
| `input.evdev_buttons[].release`     | Facultatif, par défaut `false`               | Booléen. true signale aussi le relâchement de la touche sous la forme de la valeur `event_type` suivie de `_RELEASED`.                                                                                                            |
| `cpu.governors`                     | Facultatif                                   | Dictionnaire dont les seules clés autorisées sont `Performance`, `Efficiency` et `Auto`. Chaque valeur est un nom de gouverneur de 1 à 32 caractères correspondant à `[a-z][a-z0-9_-]*`.                                          |
| `display.physical_ppi`              | Facultatif                                   | Entier de 50 à 1000.                                                                                                                                                                                                              |

### `provisioning`

| Champ                                         | Présence                                                     | Type et validation                                                                                                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Retiré                                                       | Accepté et ignoré.                                                                                                                                                                                       |
| `provisioning.software`                       | Facultatif, par défaut `{}`                                  | Dictionnaire.                                                                                                                                                                                            |
| `provisioning.software.webview.artifact`      | Obligatoire si `provisioning.software.webview` est présent   | Un identifiant du tableau ci-dessous.                                                                                                                                                                    |
| `provisioning.software.companion.max_version` | Obligatoire si `provisioning.software.companion` est présent | Même syntaxe et même limite de longueur que `requires.min_core_version`.                                                                                                                                 |
| `provisioning.display.density`                | Facultatif                                                   | Entier de 80 à 640 dpi, ou `nspanel-variant`.                                                                                                                                                            |
| `provisioning.display.font_scale`             | Facultatif                                                   | Nombre fini de 0.5 à 1.5 inclus.                                                                                                                                                                         |
| `provisioning.packages`                       | Facultatif, par défaut `[]`                                  | Liste d’au plus 128 objets paquet.                                                                                                                                                                       |
| `provisioning.packages[].package`             | Obligatoire                                                  | Nom de paquet Android unique correspondant à `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                  |
| `provisioning.packages[].desired_state`       | Facultatif, par défaut `disabled`                            | `disabled`. Indique l’état cible sans autoriser son application.                                                                                                                                         |
| `provisioning.packages[].importance`          | Facultatif, par défaut `optional`                            | `recommended` ou `optional`. Seule la présentation change. L’état cible n’est jamais appliqué par défaut.                                                                                                |
| `provisioning.packages[].tags`                | Facultatif, par défaut `[]`                                  | Liste d’au plus huit étiquettes de 1 à 24 caractères chacune. Chaque étiquette commence par une lettre et ne contient que des lettres ASCII minuscules, des chiffres ou `-`.                             |
| `provisioning.packages[].note`                | Facultatif, chaîne vide par défaut                           | Chaîne d’au plus 500 caractères.                                                                                                                                                                         |
| `provisioning.recipes`                        | Facultatif, par défaut `[]`                                  | Liste d’au plus 32 recettes.                                                                                                                                                                             |
| `provisioning.recipes[].id`                   | Obligatoire                                                  | Identifiant enregistré unique. Le schéma 2 reconnaît `nspanel-pro.watchdog-e2big-repair` et `tpa10.vendor-stack-minimize`. Aucun argument, aucune commande, aucune URL ni définition de flux de travail. |

`nspanel-variant` sélectionne la densité documentée pour le 86P ou le 120P à partir de la version du produit indiquée par le panneau.

`provisioning.software.webview.artifact` accepte les identifiants suivants :

| Identifiant d’artefact | Version compilée                                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`    | LineageOS System WebView `138.0.7204.63`, ABI ARM `armeabi-v7a` et `arm64-v8a`, Android 8–9.             |
| `lineageos-150-arm`    | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a`, Android 10 ou ultérieur.                |
| `lineageos-150-arm64`  | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a` et `arm64-v8a`, Android 10 ou ultérieur. |
| `lineageos-156-arm`    | LineageOS System WebView `156.0.8078.47`, ABI ARM `armeabi-v7a`, Android 10 ou ultérieur.                |

Importer ou activer un profil ne lance pas de mise à jour. Consultez [Mettre à jour le WebView](/fr/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Pilotes requis selon les conditions

Les pilotes sont intégrés à l’application du panneau. Indiquez dans `requires.drivers` chaque pilote sélectionné par les champs du profil. Plusieurs fonctionnent sans accès root.

| Condition du profil                                                      | Pilote requis               |
| ------------------------------------------------------------------------ | --------------------------- |
| `platform.su_form: android` et `platform.app_can_su: true`               | `access.android-su`         |
| `platform.su_form: toolbox` et `platform.app_can_su: true`               | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                     | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                   | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                            | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                   | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 et versions ultérieures)      | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                   | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                        | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                    | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                          | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                    | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                      | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                        | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (à partir de la version 1.0.9) | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` présent                                    | `radio.siliconlabs-host`    |
| `hardware.relay_base` présent ou `relay_base_fallbacks` non vide         | `relay.sysfs`               |
| `hardware.button_led_gpio_base` présent                                  | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                    | `input.button-backlight`    |
| `sensors.proximity_technology` ou `sensors.light_technology` présent     | `sensor.android`            |
| `sensors.proximity_gpio` présent                                         | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                  | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                   | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` présent                                     | `input.evdev`               |
| `input.evdev_buttons[].device_name` présent                              | `input.android-keys`        |
| `provisioning.software.webview` présent                                  | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Capacités et pilotes compilés

Un profil ne peut fournir :

- de commandes shell ni de tableaux d’arguments ;
- de noms de commandes du démon auxiliaire ;
- d’opérations arbitraires de lecture ou d’écriture dans le système de fichiers ;
- de bibliothèques natives, de numéros ioctl ni de charges utiles en octets ;
- d’URL d’APK, d’empreintes de signataire ni de nouveaux artefacts de mise à jour ;
- d’expressions exécutables ayant accès au réseau, au système de fichiers, aux processus, à la réflexion ou à l’horloge ;
- d’identifiants de connexion, de jetons Home Assistant ni de configuration MQTT.

Déclarer une capacité ne prouve pas qu’elle fonctionne.

<a id="match-rules"></a>

## Règles de correspondance

Le panneau retient le premier choix applicable dans cet ordre :

1. un profil valide que vous avez choisi et fixé à une révision précise ;
2. un profil intégré à l’application qui correspond exactement au produit ;
3. un profil de repli intégré assurant la compatibilité ;
4. Generic.

Parmi les profils intégrés qui correspondent, celui dont le groupe correspondant a la priorité la plus élevée l’emporte. `match.priority` départage les profils encore à égalité. Si l’égalité persiste, le panneau utilise Generic.

Le panneau ne choisit jamais automatiquement un profil importé, quelle que soit sa priorité. Vous devez le choisir et ses règles doivent correspondre au panneau.

Dans l’application du panneau 1.0, enregistrez le profil, puis sélectionnez **Activer** sur la page **Profil**. Une personne doit être présente devant le panneau. Consultez [Application du panneau 1.0](/fr/reference/profiles/#panel-app-10).

Dans Panel Assistant 1.1, ouvrez **Tous les panneaux** → **Profils** pour choisir un profil pour un panneau ou un type de panneau. Lorsque vous y enregistrez une modification d’un profil partagé, les panneaux qui l’utilisent sont automatiquement mis à jour.

<a id="compatibility-behaviour"></a>

## Comportement en cas d’incompatibilité

Un profil incompatible n’empêche pas l’application du panneau de démarrer.

- Les révisions de schéma 1 peuvent être répertoriées, exportées et supprimées, mais pas activées.
- Un pilote ou une transformation obligatoire que l’application ne reconnaît pas empêche l’activation.
- Le panneau vérifie à nouveau ses révisions locales après une mise à jour de l’application.
- Si la révision sélectionnée est incompatible, le panneau utilise la dernière révision dont le bon fonctionnement est confirmé, un profil intégré correspondant ou Generic.
- En cas d’échec de l’activation, le panneau revient à la dernière révision dont le bon fonctionnement est confirmé.
- Si aucun profil propre au panneau ne peut fonctionner, le panneau utilise le fichier `generic.yaml` intégré.
- Si ce fichier manque ou est corrompu, les pages de gestion locale restent accessibles sans aucune fonction matérielle.

<a id="compatibility-checklist-for-authors"></a>

## Vérifications de compatibilité pour les auteurs

Avant de partager une nouvelle révision, vérifiez :

- que chaque champ et chaque pilote requis fonctionnent avec la plus ancienne version de l’application du panneau que le fichier déclare prendre en charge ;
- que chaque modèle et chaque famille de micrologiciels annoncés disposent d’un test de correspondance exacte ;
- que le fichier ne correspond pas à un autre produit utilisant le même SoC ;
- que chaque stratégie nommée, comme `nspanel-variant`, a été testée juste en dessous de son seuil de transition, au seuil et juste au-dessus ;
- que chaque groupe de correspondance exacte a une priorité supérieure à celle de son groupe de repli plus général et que les conflits avec d’autres profils ont été testés ;
- que l’absence de matériel ou d’accès facultatifs ne bloque pas le démarrage ;
- que vous pouvez toujours revenir à la révision précédente.
