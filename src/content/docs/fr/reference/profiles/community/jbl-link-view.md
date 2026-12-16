---
title: JBL Link View (opal)
description: Caractéristiques matérielles et configuration du profil communautaire à importer pour le JBL Link View (opal) préparé par son propriétaire sous Android Things 8.1.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Ce profil communautaire à importer repose sur une analyse statique du micrologiciel d’appareils JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) préparés par leur propriétaire. Le projet ne l’inclut pas, ne le sélectionne pas automatiquement et ne l’a pas validé sur le matériel. Panel Assistant ne fournit aucun outil de déverrouillage du chargeur d’amorçage, de chargement EDL ou de flashage.
:::

Le JBL Link View (`opal`) est un écran connecté de 8,0 pouces à poser, avec deux haut-parleurs stéréo de 10 W et une caméra frontale de 5 Mpx derrière un obturateur coulissant. Il utilise Android Things 8.1.0 (`OIMK.211005.001`) sur un Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) et un espace utilisateur exclusivement 32 bits en `armeabi-v7a`.

|                                     |                                                                                                                                                                                                          |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Critères d’identification du profil | Modèle `iot_msm8x53_som`, appareil `msm8x53_som` et `ro.oem.product.brand` égal à `jbl`                                                                                                                  |
| SoC                                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), huit cœurs Cortex-A53                                                                                                                                   |
| Android                             | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                         |
| ABI de l’espace utilisateur         | `armeabi-v7a` 32 bits uniquement (`ro.product.cpu.abilist64` est vide)                                                                                                                                   |
| Écran                               | 800×1280 MIPI-DSI en orientation paysage, 8,0 pouces, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                         |
| Accès root                          | Non requis (`su_form: none`, `app_can_su: false`)                                                                                                                                                        |
| Capteurs                            | Luminosité ambiante Android (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                                       |
| Caméra et audio                     | Caméra frontale de 5 Mpx avec obturateur sur le cadre, réseau de deux microphones numériques et deux haut-parleurs stéréo de 10 W (capture non déclarée tant qu’elle n’a pas été testée sur le matériel) |
| Relais et radios                    | Aucun relais intégré ni radio Zigbee ou Thread                                                                                                                                                           |
| Extinction de l’écran               | `brightness-zero` (luminosité à `0` et masque noir plein écran permettant le réveil par appui)                                                                                                           |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Identification de la marque pour `iot_msm8x53_som`

Le JBL Link View partage les propriétés `ro.product.model=iot_msm8x53_som` et `ro.product.device=msm8x53_som` avec les Lenovo Smart Display 8 et 10 (`amber` / `blueberry`). Le profil exige également `ro.oem.product.brand=JBL`. Il exclut ainsi les Lenovo Smart Display et les cartes `iot_msm8x53_som` sans marque.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Particularités d’Android Things `OIMK` et paquets à conserver

- **Extinction de l’écran.** `OIMK.211005.001` rejette les appels Android standard `PowerManager.goToSleep()` et `lockNow()`. Pour éteindre l’écran, `brightness-zero` règle le rétroéclairage à `0` et affiche un masque noir plein écran permettant le réveil par appui.
- **Conservez `com.google.android.things.sparrow.oem` (`sparrow.oem`).** Ce paquet héberge le pilote PIO en espace utilisateur d’Android Things pour le capteur de luminosité ambiante et les boutons physiques. Ne le désactivez jamais. La désactivation de `sparrow.oem` rend le capteur de luminosité ambiante inopérant.
- **Gain des deux microphones numériques dans `mixer_paths.xml`.** Le fichier d’origine `/system/etc/mixer_paths.xml` ne définit ni `DEC1 Volume` ni `DEC2 Volume` sur `speaker-dmic-endfire-TERT_MI2S_TX`. À 0 dB, la capture est trop faible pour le mot d’activation ou les commandes vocales d’Assist. Sur les installations `userdebug` préparées par leur propriétaire, il faut ajouter `DEC1 Volume=108` et `DEC2 Volume=108` pour rétablir un gain utilisable.
- **Base `tzdata` figée en 2021.** Le fichier d’origine `/system/usr/share/zoneinfo/tzdata` applique les règles de 2021. L’heure peut être décalée d’une heure dans les régions dont les règles de changement d’heure ont évolué depuis 2021 si le propriétaire ne met pas les données à jour.

<a id="webview-and-tls-trust"></a>

## WebView et certificats TLS

L’espace utilisateur est exclusivement en `armeabi-v7a` 32 bits et `config_webview_packages.xml` autorise uniquement `com.android.webview` sur l’API 27. Le `com.android.webview` AOSP d’origine est obsolète. Le magasin de certificats système contient `ISRG Root X1` (`6187b673.0`), mais pas `ISRG Root X2` (`8794b4e3.0`). Mettez à jour `com.android.webview` en version `armeabi-v7a` pour l’API 27 (jusqu’à Chromium 138) ou utilisez le moteur de rendu intégré en version `armeabi-v7a`.

<a id="first-activation"></a>

## Première activation

Suivez la [procédure du catalogue communautaire](/fr/reference/profiles/community/) pour importer `docs/profiles/unofficial/community-jbl-link-view.yaml` (dans Panel Assistant 1.1), le valider et l’activer pendant qu’une personne peut voir et toucher l’écran. Après le redémarrage :

1. Vérifiez que la page des profils indique `Unofficial JBL Link View (opal)` comme profil actif et que le système ne revient pas au profil générique.
2. Vérifiez la baisse de luminosité, l’extinction de l’écran via `brightness-zero` et le réveil par appui depuis l’interface du panneau et depuis Home Assistant.
3. Vérifiez que les mesures de luminosité ambiante réagissent aux variations d’éclairage, ce qui confirme que `com.google.android.things.sparrow.oem` reste activé.
4. Testez l’action **Revenir en arrière** avant d’utiliser le profil sans surveillance.
