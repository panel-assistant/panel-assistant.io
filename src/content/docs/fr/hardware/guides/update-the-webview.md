---
title: Mettre à jour le WebView système
description: Mettez à jour Android System WebView s’il est obsolète pour afficher un tableau de bord Home Assistant sur votre panneau mural.
sidebar:
  label: Mettre à jour le WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Si votre tableau de bord est vide, s’affiche mal, présente des cartes manquantes ou indique « navigateur non pris en charge », mettez à jour **Android System WebView** sur le panneau. C’est lui qui affiche le tableau de bord.

<a id="update-from-home-assistant"></a>

## Mettre à jour depuis Home Assistant

1. Ouvrez **Paramètres → Système → Mises à jour** et sélectionnez la mise à jour du panneau. Si **+ WebView** apparaît après le numéro de version, seul le WebView sera mis à jour.
2. Installez la mise à jour. Sur un NSPanel Pro 86P ou 120P, elle peut inclure la WebView. Sur un TPA10 sous `2.6.8-beta.33`, il faut d’abord remplacer la WebView avec l’accès root.
3. Si la mise à jour ne se termine pas, ouvrez **Paramètres → Système → Réparations**. Choisissez **Réessayer** dans la [réparation](/fr/home-assistant/repairs/) liée à la mise à jour du panneau.

Si votre panneau dispose de **Google Play**, mettez à jour _Android System WebView_ depuis le Play Store.

Pour connaître votre version, sélectionnez **Visiter** sur la page de l’appareil dans Home Assistant. Ouvrez **Tableau de bord** et recherchez _WebView système_.

Privilégiez une version du WebView supérieure au [seuil de l’interface moderne](/fr/hardware/guides/home-assistant-frontend-floor/) de Home Assistant. En dessous de ce seuil, le tableau de bord est plus ancien et plus lent, voire impossible à afficher.

<a id="if-the-webview-cannot-be-updated"></a>

## Si la WebView ne peut pas être mise à jour

À partir de la version 1.1.0-rc2, Panel Assistant peut installer sur certains panneaux une application dotée de son propre moteur de navigation, GeckoView. Il le fait automatiquement sur une Fire HD 10 ou lorsque la WebView d’un NSPanel Pro ou d’un TPA10 est trop ancienne et refuse la mise à jour. Le panneau doit disposer d’environ 1.5 GB d’espace de stockage libre. Pour choisir ce moteur, dans **Tous les panneaux**, réglez **Moteur pour la prochaine mise à jour** sur **GeckoView** dans la carte du panneau, si cette option est proposée.

Avec GeckoView, les notifications du panneau ne fonctionnent pas, les appels depuis la carte Annonce ne sonnent pas et les appels vidéo ne transmettent que le son.

<a id="stock-versions-and-known-working-replacements"></a>

## Versions d’origine et solutions de remplacement éprouvées

Si Home Assistant ne propose aucun WebView, suivez la méthode indiquée dans ce tableau. Nous n’avons pas vérifié sur un panneau les entrées marquées « non confirmé ».

| Panneau                                                       | ABI                        | WebView d’origine                                                                                                                    | Méthode de mise à jour                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                                        | arm64-v8a                  | Chromium **107.0.5304.105** sur les micrologiciels 1.5.0 et 3.5.1, **131.0.6778.200** sur 4.0.12                                     | **Installation manuelle** de [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), vérifiée                                  |
| NSPanel Pro 120P (RK3326-S)                                   | arm64-v8a                  | Chromium **129.0.6668.70** sur le micrologiciel 4.0.12, version non établie pour les autres micrologiciels                           | **Installation manuelle** de [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), vérifiée                                                                                                                                                                                                                             |
| Smatek T6E / S6E et Sznaner 86M (PX30)                        | arm64-v8a + armeabi-v7a    | `com.android.webview` sous Android 8.1                                                                                               | **Installation manuelle** de [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (non confirmé)                                                                                                                                                                                                                        |
| Lenovo ThinkSmart View (LineageOS 15.1)                       | **armeabi-v7a uniquement** | `com.android.webview` sous Android 8.1                                                                                               | **Installation manuelle** de [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (non confirmé)                                                                                                                                                                                                                        |
| Aqara Panel Hub S1 Plus (R818)                                | **armeabi-v7a uniquement** | Chromium **74.0.3729.186** (trop ancien)                                                                                             | **Installation manuelle** de [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) uniquement si le panneau utilise déjà votre propre version d’Android (non confirmé)                                                                                                                                               |
| Amazon Echo Show 5/8 de 1re et 2e génération (LineageOS 18.1) | **armeabi-v7a uniquement** | `com.android.webview` sous Android 11                                                                                                | **Installation manuelle** de [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Tenez compte de la limite de 1 Go de RAM (non confirmé)                                                                                                                                                                          |
| Tuya TPA10 (rk3566)                                           | armeabi-v7a                | **Chrome 83** (trop ancien) sur 2.6.8-beta.33, **141.0.7390.111** sur 3.6.023 (selon un propriétaire)                                | Sur 2.6.8-beta.33, [remplacement unique avec accès root](/fr/hardware/panels/tuya/tpa10/#webview-update-this-first) par [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). L’installation directe de l’APK est refusée. Une mise à jour du même signataire a ensuite permis de passer à la version 156.0.8078.47 |
| Electron WF1589T (rk3576)                                     | arm64-v8a                  | WebView Google Play                                                                                                                  | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                               |
| ZHICAI SMT1019 / WF2489T (rk3576)                             | arm64-v8a                  | `com.google.android.webview` **124.0.6367.179** sous Android 14                                                                      | **Google Play**. N’installez pas `com.android.webview` manuellement, car le panneau pourrait ne pas le sélectionner                                                                                                                                                                                                                                                                                           |
| ZX-SMT156 (RK3566_T)                                          | arm64-v8a                  | Google WebView **149.0.7827.164** (version signalée par un propriétaire)                                                             | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                               |
| Sunworld YC-SM55P (P76S01)                                    | **arm64-v8a uniquement**   | `com.google.android.webview` sous Android 14                                                                                         | **Google Play**. N’installez jamais `com.android.webview` manuellement, car Android l’ignore                                                                                                                                                                                                                                                                                                                  |
| Shelly Wall Display d’origine (MT6580)                        | armeabi-v7a                | **Inconnu** (Android 7)                                                                                                              | [ZIP officiel de Shelly](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (non confirmé). Appliquez-le **avant** `2.8.x` ou réappliquez `2.8.x` ensuite pour conserver le certificat `ISRG Root X2`. Voir [WebView de Shelly](/fr/hardware/panels/shelly/#webview)                                               |
| Shelly Wall Display X2 (SC7731E)                              | armeabi-v7a                | **Inconnu** (Android 8.1)                                                                                                            | Non établie                                                                                                                                                                                                                                                                                                                                                                                                   |
| Shelly Wall Display X2i (RK3326-S)                            | arm64-v8a                  | Chromium **131.0.6778.200** sur le micrologiciel d’usine 2.5.4                                                                       | Avant la version 2.8.5, le WebView reste à la version **131** et seul le fabricant peut le mettre à jour. Le micrologiciel 2.8.5 permet au propriétaire de choisir le WebView dans les paramètres, mais les fournisseurs proposés restent à vérifier                                                                                                                                                          |
| Shelly Wall Display X1i                                       | arm64-v8a                  | **Inconnu** (Android 11)                                                                                                             | Non établie                                                                                                                                                                                                                                                                                                                                                                                                   |
| Shelly Wall Display XL                                        | arm64-v8a                  | Google WebView **131.0.6778.105** (version signalée par un propriétaire)                                                             | Non établie                                                                                                                                                                                                                                                                                                                                                                                                   |
| Smatek S9E (rk3566)                                           | **arm64-v8a**              | Chromium **83.0.4103.120** sur le micrologiciel 2024-07, **131.0.6778.200** sur le micrologiciel 2025-12                             | Non établie                                                                                                                                                                                                                                                                                                                                                                                                   |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2                      | arm64-v8a + armeabi-v7a    | `com.facebook.portal.webview`, Chromium **131.0.6778.39** sur le micrologiciel 3051355900018050 du modèle 10 pouces de 2e génération | **Mises à jour de Meta uniquement**. L’outil de mise à jour de Meta a installé WebView 16.0.1 (Chromium **138.0.7204.180**) sur un modèle 10 pouces de 2e génération testé. Les autres modèles n’ont pas été vérifiés                                                                                                                                                                                         |
| Amazon Fire HD 10 (11e gén., `KFTRWI`)                        | arm64-v8a + armeabi-v7a    | `com.amazon.webview.chromium`, Chromium **120** sous Fire OS 7.3.3.1 (`PS7331.4494N`)                                                | **Amazon OTA ou Amazon Appstore uniquement**. N’installez manuellement ni `com.android.webview` ni `com.google.android.webview`                                                                                                                                                                                                                                                                               |

Chromium 138 est la dernière version majeure pour Android 8 et 9 et ne reçoit plus de correctifs de sécurité. La version d’Android seule ne permet pas de savoir si un panneau accepte un WebView plus récent. Si la ligne de votre panneau indique **Non établie**, nous ne connaissons aucun remplacement fonctionnel. N’en installez donc pas manuellement.

Si votre panneau ne figure pas dans le tableau, nous n’avons confirmé aucun remplacement.

<a id="provider-regimes"></a>

## Règles de sélection des fournisseurs WebView

Android ignore ou refuse tout WebView que votre micrologiciel n’accepte pas. Installez uniquement le paquet indiqué à la ligne de votre panneau.

<a id="vendor-locked-panels"></a>

### Panneaux verrouillés par le fabricant

Meta Portal et Fire HD 10 n’acceptent que le WebView de leur fabricant respectif. Seule une mise à jour du fabricant peut le remplacer.

### Shelly Wall Display V2

Sur les panneaux V2 (X1i, X2i, XL, U1 et D1) équipés du micrologiciel 2.8.5 ou ultérieur, utilisez les paramètres WebView du micrologiciel.

<a id="manual-fallback"></a>

## Solution de repli manuelle

Suivez ces étapes uniquement si le tableau indique **Installation manuelle**. Vous avez besoin d’un ordinateur équipé de l’outil Android `adb`. [Activez le débogage](/fr/install/prepare-a-panel/) sur le panneau, puis [installez `adb` et connectez-le au panneau](/fr/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Installer manuellement et vérifier

1. Téléchargez la version proposée en lien sur la ligne de votre panneau.

   Si vous choisissez une autre version d’**Android System WebView**, son nom de paquet doit être **`com.android.webview`**. Son ABI doit correspondre à celle du tableau et elle doit être signée avec la même clé que le WebView installé. Les versions 150 nécessitent Android 10 ou ultérieur.

   Cromite 147 bloque la lecture automatique. Les flux des caméras Home Assistant ne démarrent donc pas automatiquement.

2. Installez la version en utilisant le nom du fichier téléchargé :

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match` : le panneau ne peut pas accepter cette version. Arrêtez-vous ici. La méthode de remplacement avec accès root utilisée sur le TPA10 ne s’applique pas à tous les autres panneaux.
   - `INSTALL_FAILED_NO_MATCHING_ABIS` : l’ABI du fichier est incorrecte.

3. Vérifiez le WebView actif et sa version à la ligne `Current WebView package` :

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Si l’ancien WebView est toujours actif, ouvrez **Options pour les développeurs → Implémentation WebView**. Si plusieurs WebView sont proposés, sélectionnez le nouveau ou exécutez :

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
