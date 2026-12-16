---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Caractéristiques matérielles et configuration du profil communautaire à importer pour la Lenovo Smart Clock 2 (CD-24502F, Helios) sous Android 10 Go d’origine.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Ce profil communautaire à importer repose sur une analyse statique du micrologiciel d’origine de la Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). Le projet ne l’inclut pas, ne le sélectionne pas automatiquement et ne l’a pas validé sur le matériel. Panel Assistant ne fournit aucun outil de déverrouillage du chargeur d’amorçage, de chargement BROM ou EDL, ou de flashage.
:::

La Lenovo Smart Clock 2 (`LenovoCD-24502F`, carte `Helios`) est un réveil connecté de 4,0 pouces à poser. Elle utilise Android 10 Go d’origine (`QP1A.190711.020`, `ro.config.low_ram=true`) avec 1 Go de RAM et un espace utilisateur exclusivement 32 bits en `armeabi-v7a`. Le boîtier de série ne présente aucun port USB (les données USB passent par les contacts à ressort arrière du socle magnétique). Comme le micrologiciel d’origine `user/release-keys` ne fournit pas `su`, ce profil vise uniquement une configuration de lanceur et de mode kiosque préparée par le propriétaire, sans accès root.

|                                    |                                                                                                                                                                       |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Critère d’identification du profil | Modèle `lenovocd-24502f`                                                                                                                                              |
| SoC                                | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                      |
| Android                            | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                              |
| ABI de l’espace utilisateur        | `armeabi-v7a` 32 bits uniquement (`ro.product.cpu.abilist64` est vide)                                                                                                |
| Écran                              | 480×800 WVGA, 4,0 pouces, `ro.sf.lcd_density=240`                                                                                                                     |
| RAM                                | 1 Go (`low_ram`)                                                                                                                                                      |
| Accès root                         | Aucun (`su_form: none`, `app_can_su: false`)                                                                                                                          |
| Capteurs                           | Luminosité ambiante et proximité Android à deux sources (`stk3x1x` / `ltr559`), et accéléromètre détectant les tapotements pour répéter l’alarme (`mc3416` / `da213`) |
| Commandes physiques                | Boutons de volume et interrupteur arrière de coupure du micro actif à l’état bas (`KEY_MICMUTE`, code de touche 248)                                                  |
| Caméra, relais et radios           | Aucune caméra frontale (`camera: false`), aucun relais intégré ni radio Zigbee ou Thread                                                                              |
| Extinction de l’écran              | `brightness-zero` (choix prudent par défaut. La mise en veille Android standard est également disponible avec Android 10 Go d’origine)                                |

<a id="memory-webview-and-tls-trust"></a>

## Mémoire, WebView et certificats TLS

Avec 1 Go de RAM et les restrictions d’Android 10 Go sur les appareils à mémoire limitée, un tableau de bord Home Assistant chargé ou l’utilisation simultanée de WebView et d’un flux de caméra peuvent entraîner l’arrêt de processus faute de mémoire. Utilisez des tableaux de bord légers, par exemple une horloge de chevet ou des cartes de type tuile compactes adaptées à l’écran de 480×800.

Tous les APK, les paquets du moteur de rendu intégré et les utilitaires natifs doivent fournir des binaires `armeabi-v7a`, car les binaires 64 bits `arm64-v8a` ne peuvent pas s’exécuter. Le `com.android.webview` AOSP d’origine est obsolète sur l’API 29. Le magasin de certificats système contient `ISRG Root X1` (`6187b673.0`), mais pas `ISRG Root X2` (`8794b4e3.0`). Mettez à jour `com.android.webview` en version `armeabi-v7a` (évitez les anciennes versions de Bromite touchées par des régressions avec les proxys inverses) ou utilisez le moteur de rendu intégré en version `armeabi-v7a`.

<a id="vendor-packages"></a>

## Paquets du fabricant

Si le propriétaire a choisi Panel Assistant comme lanceur, les paquets d’origine suivants peuvent être désactivés ou bridés sans risque :

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (récepteur Cast)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` et `AsseccoryOTA` (mises à jour OTA du socle)

Conservez `com.google.oem` activé, sauf si vous avez vérifié qu’il est inutilisé sur l’appareil concerné.

<a id="first-activation"></a>

## Première activation

Suivez la [procédure du catalogue communautaire](/fr/reference/profiles/community/) pour importer `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml` (dans Panel Assistant 1.1), le valider et l’activer pendant qu’une personne peut voir et toucher le réveil. Après le redémarrage :

1. Vérifiez que la page des profils indique `Unofficial Lenovo Smart Clock 2 (CD-24502F)` comme profil actif et que le système ne revient pas au profil générique.
2. Vérifiez la baisse de luminosité, l’extinction et le réveil depuis l’interface du panneau et depuis Home Assistant.
3. Vérifiez que les mesures de luminosité ambiante et de proximité réagissent aux changements réels et testez les boutons de volume et l’interrupteur arrière du micro.
4. Testez l’action **Revenir en arrière** avant d’utiliser le profil sans surveillance.
