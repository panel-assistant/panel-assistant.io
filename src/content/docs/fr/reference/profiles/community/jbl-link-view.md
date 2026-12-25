---
title: JBL Link View (opal)
description: Importez et vérifiez le profil communautaire pour les JBL Link View (opal) sous Android Things 8.1 préparés par leur propriétaire.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Utilisez ce profil communautaire sur un JBL Link View (`opal`) que vous avez déjà préparé vous-même. La présence de cet appareil dans le catalogue ne signifie pas que l’application du panneau fonctionne sur l’écran tel qu’il est vendu. Panel Assistant ne fournit aucun outil de déverrouillage ou de flashage.

Le profil repose sur une analyse statique du micrologiciel `OIMK.211005.001` et le projet ne l’a pas testé sur le matériel.

<a id="try-the-profile"></a>

## Essayer le profil

Effectuez ces étapes quand quelqu’un peut voir et toucher l’écran.

1. Suivez la [procédure du catalogue communautaire](/fr/reference/profiles/community/#trying-a-community-profile-safely) pour importer, valider et activer `community-jbl-link-view.yaml`. Téléchargez ce fichier depuis [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Il nécessite Panel Assistant 1.1.
2. L’application du panneau redémarre. Vérifiez que la page Profils indique `Unofficial JBL Link View (opal)` comme profil actif et qu’elle n’est pas revenue au profil Générique.
3. Vérifiez la baisse de luminosité, l’extinction de l’écran et le réveil par appui depuis l’interface du panneau et depuis Home Assistant.
4. Vérifiez que les mesures de luminosité varient avec l’éclairage. Ne désactivez jamais `com.google.android.things.sparrow.oem` : ce paquet gère le capteur de luminosité et les boutons physiques.
5. Avant de laisser le panneau sans surveillance, vérifiez que vous pouvez annuler la modification. Sur la page Profils, sous **Vos panneaux**, choisissez **Automatique**, vérifiez que le profil change, puis sélectionnez à nouveau ce profil communautaire.

<a id="update-webview"></a>

## Mettre à jour WebView

Mettez à jour le WebView d’origine, qui est obsolète et que le moteur de rendu intégré utilise également. Utilisez une version `armeabi-v7a` de `com.android.webview` pour l’API 27. Ce micrologiciel n’accepte aucun autre paquet. Chromium 138 est la version la plus récente autorisée par ce profil.

Le magasin de certificats système contient `ISRG Root X1` (`6187b673.0`), mais pas `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Problèmes connus

- **Volume des microphones trop faible :** avec les réglages d’origine, le volume est trop faible pour détecter un mot d’activation ou utiliser les commandes vocales d’Assist. Sur une installation `userdebug`, ajoutez `DEC1 Volume=108` et `DEC2 Volume=108` à `speaker-dmic-endfire-TERT_MI2S_TX` dans `/system/etc/mixer_paths.xml`.
- **Heure incorrecte :** le fichier `/system/usr/share/zoneinfo/tzdata` date de 2021. Si les règles de passage à l’heure d’été ont changé depuis dans votre région, mettez-le à jour, sinon l’horloge risque d’afficher un décalage d’une heure.

<a id="hardware-and-profile-facts"></a>

## Caractéristiques du matériel et du profil

|                                      |                                                                                                                                                                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Critères d’identification du profil  | Modèle `iot_msm8x53_som`, appareil `msm8x53_som` et `ro.oem.product.brand` égal à `jbl`                                                                                                                                  |
| Appareils non reconnus par le profil | Lenovo Smart Display 8 et 10 (`amber` / `blueberry`) ou carte `iot_msm8x53_som` sans marque                                                                                                                              |
| SoC                                  | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), huit cœurs Cortex-A53                                                                                                                                                   |
| Android                              | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                                         |
| ABI de l’espace utilisateur          | `armeabi-v7a` 32 bits uniquement (`ro.product.cpu.abilist64` est vide)                                                                                                                                                   |
| Écran                                | 800×1280 MIPI-DSI en orientation paysage, 8,0 pouces, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                                         |
| Accès root                           | Non requis (`su_form: none`, `app_can_su: false`)                                                                                                                                                                        |
| Capteurs                             | Luminosité ambiante Android (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                                                       |
| Caméra et audio                      | Caméra frontale de 5 Mpx avec obturateur de confidentialité, deux microphones, deux haut-parleurs stéréo de 10 W (capture par la caméra et les microphones non déclarée tant qu’elle n’a pas été testée sur le matériel) |
| Relais et radios                     | Aucun relais ni radio Zigbee ou Thread                                                                                                                                                                                   |
| Extinction de l’écran                | `brightness-zero` : rétroéclairage réglé à `0` et couche permettant le réveil par appui, car le micrologiciel refuse la mise en veille d’Android                                                                         |
