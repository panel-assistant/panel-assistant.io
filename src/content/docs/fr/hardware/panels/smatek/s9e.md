---
title: Smatek S9E
description: Caractéristiques du Smatek S9E, un panneau encastrable Rockchip RK3566 de 10.1 pouces avec deux relais secteur, quatre boutons rétroéclairés, proximité radar, Zigbee, Ethernet et RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10.1 in, 1920 × 1200
support: Testé par la communauté
root: Relais, LED des boutons, proximité (su applicatif signalé fonctionnel)
webview: Chromium 83 en 2024-07 ; 131 en 2025-12
released: 'pas avant 2021 (est., SoC RK3566)'
sold_as_note: 'Version Zigbee (Tuya) avec deux relais secteur, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Version Android sans passerelle Zigbee : RS485, quatre boutons, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Comme le S9E-NZ, alimenté par Ethernet (PoE) ou DC 9-24 V au lieu du secteur'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
webview_ships_with: 'Chromium 83 avec le firmware de 2024-07 ; 131 avec celui de 2025-12'
webview_can_reach: 'Non établi : root et userdebug ne suffisent pas à confirmer un remplacement'
---

Aucune note de version du fabricant n’a été trouvée pour les deux versions documentées ici. Leur comparaison repose sur ces images.

:::note
Les caractéristiques proviennent de l’annonce Smatek. Les voies de commande proviennent de [seaky/nspanel_pro_tools_apk, ticket 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), du fil de la communauté Home Assistant et de témoignages de propriétaires. Un propriétaire a commuté les relais et les LED des boutons depuis Home Assistant avec le micrologiciel 1.1.0 ([ticket 93](https://github.com/panel-assistant/android/issues/93)). Le profil S9E intégré est expérimental. Les images de micrologiciel et les témoignages confirment des voies individuelles sur les versions indiquées ci-dessous ; ils n’établissent pas une prise en charge complète de tous les S9E.
:::

Un panneau encastrable RK3566 de 10.1 pouces **1920×1200**, de la même famille de SoC que le TPA10, avec **deux relais secteur intégrés**, quatre boutons rétroéclairés par LED, un capteur de proximité radar, et **Zigbee, Ethernet et RS485**.

## Accès initial au débogage

Les deux versions du micrologiciel d’origine examinées (`S9_Android_1.0.2` / `20240712` et `S9_Android_1.1.0` / `20251202`) fournissent Android 11 d’origine (`Launcher3QuickStep` et les paramètres standard, sans verrouillage en mode kiosque par le fabricant) et activent automatiquement **ADB réseau sur le port TCP 5555 à chaque démarrage**. Connectez le panneau au Wi-Fi ou à Ethernet, relevez son adresse IP dans les paramètres Android, puis indiquez `<ip>:5555` à Panel Assistant.

Si vous préférez l’USB, ouvrez **Paramètres → À propos de la tablette → Numéro de build**, appuyez sept fois sur ce numéro, puis ouvrez **Système → Options pour les développeurs → Débogage USB**. Cette procédure standard d’Android 11 fonctionne aussi avec un câble de données et l’[installateur USB](/fr/install/install-over-usb/). L’accès root et l’activation initiale du débogage sont deux questions distinctes. Si le panneau se bloque, consultez [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).

## Également vendu sous les noms

Smatek S9E, Smatek S9, S9E-NZ (sans passerelle Zigbee), S9PE, S9PE-NZ (variante PoE), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 et S9_Android_1.1.0.

:::tip
Les **relais commutent des charges secteur** (sysfs root, fonctionnement signalé par un propriétaire sur le micrologiciel 1.1.0). Le [profil S9E](#buttons-f1-to-f4-keyevents-app-direct) intégré capture les quatre boutons **F1 à F4** via l’auxiliaire root. Vérifiez d’abord WebView : le micrologiciel de 2024-07 fournit **Chromium 83**.
:::

|                 |                                                                                                                                                                                                                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC             | Rockchip **RK3566** (quatre Cortex-A55), même famille de SoC que le TPA10                                                                                                                                                                                                                                     |
| RAM et stockage | **2 GB** de RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                               |
| Écran           | **10.1 pouces**, **1920×1200** multipoint                                                                                                                                                                                                                                                                     |
| Android         | 11                                                                                                                                                                                                                                                                                                            |
| Connectivité    | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485** (une variante PoE, le **S9PE**, existe aussi)                                                                                                                                                                                                      |
| Capteurs        | **radar** de proximité, **lumière** ambiante, **température et humidité**                                                                                                                                                                                                                                     |
| Entrées         | **4 boutons physiques** avec LED individuelles                                                                                                                                                                                                                                                                |
| Relais          | **2 relais secteur intégrés**                                                                                                                                                                                                                                                                                 |
| Root            | l’application du fabricant contient une voie de commande root (`execRootCmd`). Un propriétaire indique que `su` fonctionnait depuis le bac à sable de l’application sur le micrologiciel 1.1.0. L’accès root applicatif et la voie par l’auxiliaire restent non vérifiés sur les autres micrologiciels.       |
| Sortie          | Date incertaine ; la famille de SoC RK3566 n’est arrivée sur le marché que vers 2021, meilleure borne inférieure trouvée pour ce panneau ([article sur la fiche RK3566, CNX Software, décembre 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Les commandes ci-dessous sont des écritures **sysfs root**, et les relais commutent des **charges secteur**. Un propriétaire signale que les relais et les LED des boutons fonctionnent sous 1.1.0. L’analyse des images d’usine confirme qu’en 1.0.2 et en 1.1.0, `boot.img` contient le même pilote Linux 4.19.232 `st_relay`/`st-relay-timer` et `uboot.img` restaure l’état à la mise sous tension par U-Boot à l’aide de `ralaysave` dans `vendor_storage`. Le fonctionnement sous 1.0.2 reste à vérifier sur un appareil réel. Validez ces commandes sur votre S9E avant de vous y fier.
:::

:::tip
Le micrologiciel ancien fournit **Chromium 83**. Celui de 2025-12 fournit Chromium 131. Aucun remplacement de WebView n’a été vérifié sur ce modèle. Root et une version userdebug ne suffisent pas à prouver la compatibilité d’un remplacement. Voir [Mettre à jour le WebView système](/fr/hardware/guides/update-the-webview/).
:::

:::tip
Le S9E a quatre boutons de fonction en façade, mais aucune combinaison alimentation-volume de récupération documentée. ADB réseau sur le port TCP 5555 est activé au démarrage sous 1.0.2 et 1.1.0. **U-Boot 1.1.0 supprime le déclencheur de récupération après cinq démarrages interrompus `smatekrepair`/`user_reboot_count`**, présent dans U-Boot 1.0.2. La version 1.1.0 ajoute `storage_detection.sh`, qui déclenche en mode de récupération un effacement de `/data` si l’espace libre sur `/data` passe sous 100 MB et que le démarrage n’aboutit pas dans un délai de 180 s. Consultez [Sauvegarde et restauration du micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes) avant toute opération sur les partitions.
:::

## Versions du micrologiciel

Deux images d’origine ont été analysées. Ce sont des fichiers OTA `.zip` par blocs au format de partitions dynamiques AOSP : décompressez les `.new.dat.br` avec `brotli -d`, extrayez l’image super avec `lpunpack`, puis recherchez dans `build.prop` et les fichiers init `.rc` avec `strings`. Les deux indiquent `Build.MODEL` **`S9`**, `Build.DEVICE` **`rk3566_r`**, Android 11 ; le code de version du fabricant est dans **`ro.product.version`** :

| Image                              | `ro.product.version` | Version                      | Classe relais         |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**La classe sysfs des relais a changé entre les deux images de micrologiciel documentées.** L’image 1.0.2 utilise `/sys/class/st_relay`, et l’image 1.1.0 utilise `/sys/class/strelay`. Cette dernière apparaît aussi dans [un témoignage de propriétaire](https://github.com/panel-assistant/android/issues/3). L’application sonde les deux noms de classe et utilise celui exposé par le panneau. Voir [Relais](#relais--classe-strelay-ou-st_relay-root).
:::

Les deux images ont été partagées par l’utilisateur depuis Smatek : `S9_1920x1200_20240712_Android_US` (**1.0.2**) et `S9_1920x1200_20251202_Android_US` (**1.1.0**). Les liens de téléchargement Smatek d’origine sur `docs.smatek.store:10001` ne sont plus accessibles ; contactez l’assistance Smatek ou l’auteur du rapport pour en obtenir une copie.

Les deux images ont une version de produit commençant par S9. Le profil intégré utilise ce préfixe comme l’une de ses règles de correspondance. Une correspondance de profil ne valide pas les voies matérielles d’un autre micrologiciel.

## Relais : classe `strelay` ou `st_relay` (root)

L’application expose les deux relais secteur comme `switch.<panel>_relay1` et `switch.<panel>_relay2`, uniquement sur un panneau possédant la classe sysfs relais.

:::note
**Le nom de classe dépend du micrologiciel** (voir [Versions du micrologiciel](#versions-du-micrologiciel)). L’image 1.0.2 documentée utilise `st_relay`, et l’image 1.1.0 documentée utilise `strelay`. L’analyse des images d’usine confirme que les deux versions contiennent le même pilote Linux 4.19.232 `st_relay`/`st-relay-timer` dans `boot.img` et le même mécanisme U-Boot dans `uboot.img` pour restaurer l’état à la mise sous tension à partir de `ralaysave` dans `vendor_storage`. L’application du panneau recherche **les deux** noms de classe. Le fonctionnement sous 1.0.2 reste à vérifier sur un appareil réel.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="boutons--keyevents-f1-à-f4-accès-applicatif-direct"></a>

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

## Boutons : `F1` à `F4` via l’auxiliaire root

Avec le profil S9E expérimental intégré à l’application du panneau 1.0.8 et à l’application de développement 1.1, l’auxiliaire root lit les quatre touches via evdev. Home Assistant reçoit `KEYCODE_F1` à `KEYCODE_F4` sur `event.<panel>_button`, avec un événement `_RELEASED` correspondant au relâchement de chaque touche. Le profil capture les touches de façon exclusive pour éviter de signaler chaque appui une seconde fois via l’accessibilité Android.

## LED : rétroéclairage GPIO par bouton

Chaque bouton possède une LED dans `/sys/class/gpio/gpio<16+keycode>/value`, soit les GPIO **147 à 150** pour F1 à F4. Chacune est monochrome et allumée ou éteinte. L’application les expose de `light.<panel>_button_led1` à `light.<panel>_button_led4` (commutées via `su`), à partir du `hardware.button_led_gpio_base` du profil. Ces LED ne sont **pas** dans `/sys/class/leds`, qui ne contient sur le S9E que la LED de carte SD `mmc2::` ; ce sont des GPIO bruts.

:::note
**Analyse du micrologiciel :** les scripts init n’exportent **que `gpio113`**. Les broches LED **gpio147 à gpio150 ne sont pas exportées au démarrage** : leurs nœuds `/sys/class/gpio/gpioNNN/value` n’existent donc pas avant exportation. L’application exporte chaque broche à la demande et la configure en sortie avant la première écriture ; cela explique le fonctionnement des LED malgré l’absence d’exportation au démarrage.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Le micrologiciel comprend aussi une **LED d’état RGB** (`led_r`, `led_g`, `led_b`), un **moteur de vibration** et des **LED d’activité Ethernet**. L’application n’en expose aucun.
:::

## Capteurs : proximité par GPIO 18, sans `SensorManager`

:::caution
Un capteur de proximité est enregistré dans `SensorManager` avec `Proximity=yes · Binary · 0/1 cm`. Sur le S9E de l’auteur du rapport, il ne produisait aucun événement, tandis que le capteur de lumière fonctionnait (environ 46 lx). L’auteur a confirmé la proximité via `gpio18`. [Rapport complémentaire](https://github.com/panel-assistant/android/issues/5).
:::

Le profil S9E de l’application lit la proximité sur GPIO 18 via l’auxiliaire root.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

Le profil S9E déclare `sensors.proximity_gpio: 18`. L’auxiliaire root garde le descripteur de valeur ouvert et transmet immédiatement les changements si le noyau prend en charge les fronts GPIO. Sinon, il relit le même descripteur deux fois par seconde. La perte du descripteur est signalée explicitement : Home Assistant affiche alors le capteur indisponible jusqu’à ce que le flux rétabli fournisse sa valeur actuelle. Le signal utilise la même configuration guidée et le même étalonnage enregistré que les capteurs Android. La présence étalonnée et les gestes deviennent disponibles après une configuration réussie. Un utilisateur a confirmé que GPIO 18 vaut **0 loin, 1 proche**, et la configuration guidée mesure les extrémités. La lumière ambiante utilise `SensorManager`. Dans le profil intégré, la température et l’humidité de la pièce utilisent la voie directe du capteur I²C de l’auxiliaire root.

## Résumé du modèle d’accès

- **Relais :** `switch.<panel>_relay1` et `switch.<panel>_relay2` via la classe sysfs relais (root) ; `strelay` et `st_relay` sont tous deux sondés.
- **Boutons :** `event.<panel>_button` avec `KEYCODE_F1` à `KEYCODE_F4` et les événements `_RELEASED` correspondants via l’auxiliaire root.
- **LED des boutons :** `light.<panel>_button_led1` à `light.<panel>_button_led4` via `su` (GPIO 147 à 150, exportés à la demande).
- **Proximité :** `binary_sensor.<panel>_proximity` étalonné et `sensor.<panel>_proximity_level` normalisé à partir du flux d’événements `gpio18` maintenu par l’auxiliaire root.
- **Lumière :** `sensor.<panel>_illuminance` via `SensorManager`, dont le fonctionnement a été signalé.
- **Température et humidité de la pièce :** lues par l’auxiliaire root via la voie I²C directe du profil.
- **Extinction de l’écran :** le profil intégré sélectionne `su-blpower` pour éteindre le rétroéclairage tout en laissant Android interactif. L’application essaie d’abord l’auxiliaire root et peut utiliser le `su` applicatif si l’auxiliaire ne répond pas.

## Sources

- [Rapport Smatek S9E sur GitHub](https://github.com/panel-assistant/android/issues/3) : `/diag` de l’utilisateur (chaînes de détection, proximité `SensorManager`), changement de classe relais de `st_relay` à `strelay`, et les deux images de micrologiciel.
- Micrologiciels Smatek S9E d’origine partagés par cet utilisateur : 1.0.2 (20240712) et 1.1.0 (20251202), les deux images analysées. Les liens Smatek d’origine (`docs.smatek.store:10001`) ne sont plus accessibles.
- [seaky/nspanel_pro_tools_apk, ticket 98, « Add Smatek S9E Support »](https://github.com/seaky/nspanel_pro_tools_apk/issues/98) : chemins de commande des relais (`st_relay`), boutons (codes 131 à 134), LED des boutons (GPIO 147 à 150) et proximité (GPIO 18).
- [Communauté Home Assistant : « Smatek S9E Touch Panel »](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244) : mise à jour WebView, scripts de proximité GPIO 18, notes d’intégration.
- [Page produit Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/) et [variante PoE S9PE-NZ](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/) : SoC, RAM et stockage, écran, capteurs, connectivité.
- [Fiche technique Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf) : numérisation composée uniquement d’images, sans extraction de texte possible, mais fiche technique source.
