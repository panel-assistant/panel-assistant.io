---
title: 'Amazon Fire HD 10 (11e génération)'
description: "Configuration de l'Amazon Fire HD 10 (11e génération, 2021, KFTRWI / trona) sous Fire OS 7.3.3.1 comme panneau mural et caractéristiques matérielles."
vendor: Amazon
model: 'Fire HD 10 (11e gén.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 po, 1200 × 1920'
support: Non testé
root: "Aucun sous Fire OS d'origine (chargeur d'amorçage verrouillé, SELinux en mode Enforcing). ADB par USB suffit pour la configuration"
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 sous Fire OS 7.3.3.1'
webview_can_reach: "Verrouillé sur com.amazon.webview.chromium. Mises à jour uniquement via Amazon OTA ou l'Amazon Appstore (version inférieure au minimum de Chromium 132 requis pour l'interface moderne de Home Assistant 2026.12)"
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11e gén.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Suivez ces étapes avant de fixer la tablette au mur. **Non testé :** nous n'avons pas essayé cette tablette. Ces informations proviennent du firmware Fire OS 7.3.3.1 d'origine et des spécifications publiées.

Panel Assistant 1.1 reconnaît automatiquement le modèle `KFTRWI` et utilise le profil `amazon-fire-hd-10-trona`. Ce profil ne correspond ni au Fire HD 10 Plus (`KFTRPWI`) ni aux autres générations de Fire.

<a id="set-up-the-tablet"></a>

## Configurer la tablette

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Installer Panel Assistant par USB

1. Ouvrez **Paramètres › Options de l'appareil › À propos de la tablette Fire** et appuyez sept fois sur **Numéro de série**.
2. Ouvrez **Paramètres › Options de l'appareil › Options pour les développeurs** et cochez l'option **Activer ADB** (débogage USB).
3. Connectez la tablette à votre ordinateur avec un câble de données USB-C et acceptez la demande de débogage.
4. Installez Panel Assistant avec l'[installeur USB](/fr/install/install-over-usb/).

Un redémarrage désactive le débogage réseau. Si une mise à jour de l'application échoue ensuite, [reconnectez-vous par USB](/fr/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Désactiver Smart Suspend

Dans **Paramètres › Batterie**, désactivez **Smart Suspend**. Cette fonction coupe le Wi-Fi lorsque la tablette est inactive et pendant la nuit.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Exclure Panel Assistant de l'optimisation de la batterie

Sinon, Fire OS peut rapidement mettre la tablette en veille profonde. Modifiez ce réglage dans les paramètres de Fire OS ou exécutez cette commande par USB. [Installez d'abord `adb` sur votre ordinateur](/fr/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Supprimer l'écran de verrouillage et ses publicités

1. Supprimez les offres spéciales (les publicités) depuis votre compte Amazon ou les paramètres de l'appareil.
2. Réglez **Verrouillage de l'écran** sur **Aucun**. Fire OS empêche les autres applications de s'afficher par-dessus l'écran de verrouillage.

Si vous ne pouvez pas supprimer les publicités, réglez la luminosité au minimum (`3` sur `255`) et laissez l'écran allumé. Le [moteur de rendu intégré](/fr/manage/built-in-renderer/#setting-it-up) le maintient allumé tant que l'option **Empêcher la baisse de luminosité en cas d'inactivité** est activée et que la **Mise en veille automatique** est désactivée. Ce sont les réglages par défaut.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Désactiver le mode Show, Alexa et l'écran de veille

Dans les paramètres de Fire OS, désactivez **Alexa mains libres**, **Mode Show** et **Écran de veille / Dreams**. Le mode Show et l'écran de veille peuvent masquer votre tableau de bord lorsque l'alimentation est rétablie ou coupée.

<a id="6-limit-charging-to-80"></a>

### 6. Limiter la charge à 80 %

Maintenir la batterie à 100 % de charge accélère son gonflement. Panel Assistant ne peut pas limiter la charge sous Fire OS d'origine.

1. Branchez le chargeur sur une prise connectée Home Assistant.
2. Dans Panel Assistant 1.1, utilisez l'entité **Niveau de batterie** pour couper la prise à **80 %** et la rallumer à **20 %**.
3. Si la tablette est dans un cadre fermé, surveillez l'entité **Température de la batterie**.

<a id="7-check-the-mount"></a>

### 7. Vérifier le support

- Un aimant près du capteur de fermeture de l'étui éteint l'écran. Utilisez un cadre sans aimants ou testez leur position avec l'écran allumé.
- Gardez le port USB-C au sec et bien ventilé. L'humidité dans le port peut interrompre la charge.

<a id="return-to-the-dashboard-automatically"></a>

## Revenir automatiquement au tableau de bord

Utilisez le [moteur de rendu intégré](/fr/manage/built-in-renderer/#setting-it-up) pour afficher votre tableau de bord Home Assistant. Sa page explique comment vous connecter, choisir un tableau de bord et ouvrir **Configurer**.

Sur la page **Configurer**, activez **Surveillance de l'application** dans les paramètres avancés de **Comportement**. Si vous laissez une autre application ouverte, cette fonction réaffiche le tableau de bord au bout d'environ cinq minutes.

L'option **Verrouiller Android sur le tableau de bord** nécessite un accès root, que Fire OS d'origine ne fournit pas. Elle ne fonctionne donc pas sur cette tablette.

<a id="webview-and-https"></a>

## WebView et HTTPS

N'installez jamais manuellement `com.android.webview` ou `com.google.android.webview`. Android les ignore et Panel Assistant les refuse. Les mises à jour passent uniquement par Fire OS ou l'Amazon Appstore.

Fire OS 7.3.3.1 intègre Chromium 120, qui affiche actuellement les tableaux de bord Home Assistant. Cette version est inférieure au [minimum requis de Chromium 132](/fr/hardware/guides/home-assistant-frontend-floor/) dans Home Assistant 2026.12. Home Assistant fournit donc l’ancienne version de l’interface, plus lente.

À partir de la version 1.1.0-rc2, Panel Assistant installe à la place [son propre moteur de navigation](/fr/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated) si l’espace disponible est suffisant. Si la tablette utilise encore la version 1.0 de l’application, elle recevra le moteur de navigation une mise à jour plus tard.

Si vous utilisez HTTPS avec un certificat Let's Encrypt, sa chaîne de certification doit remonter à **ISRG Root X1**. Fire OS 7.3.3.1 n'inclut pas **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Désactiver les applications Amazon (facultatif)

Ces commandes s'exécutent par USB sous Fire OS 7.3.2.2 et versions ultérieures. Pour annuler l'une d'elles, exécutez `adb shell pm enable <package>`.

Le bloc ci-dessous ne fonctionne pas dans Windows PowerShell. Exécutez plutôt `.\adb.exe shell pm disable-user --user 0 <package>` une fois pour chaque nom de paquet.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```

Laissez ces paquets activés :

- **Nécessaires à la tablette :** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Nécessaire aux mises à jour de WebView via l'Appstore :** `com.amazon.venezia`
- **Protégés par Fire OS :** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Toute tentative de désactivation échoue.

<a id="hardware"></a>

## Matériel

|            |                                                                                                                                                                                                                 |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modèle     | `KFTRWI`, nom de code `trona`                                                                                                                                                                                   |
| Processeur | MediaTek **MT8183**, 8 cœurs (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` et `armeabi-v7a`                                                                                                                       |
| Mémoire    | **3 Go** de RAM, **32 Go** de stockage eMMC (24 Gio pour les applications et les données), lecteur microSD                                                                                                      |
| Écran      | LCD IPS de 10,1 po, **1200×1920** en portrait, 240 dpi, 60 Hz. Montage en portrait ou en paysage                                                                                                                |
| Luminosité | Réglage Android, de `3` à `255`, valeur par défaut `77`                                                                                                                                                         |
| Android    | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                                                            |
| Capteurs   | Luminosité ambiante, accéléromètre, interrupteur magnétique à effet Hall pour l'étui. **Aucun capteur de proximité, gyroscope ni boussole**. Réveillez la tablette en touchant l'écran ou depuis Home Assistant |
| Caméras    | Avant 2 MP (flux en option, désactivé par défaut, sans détection de mouvement). Arrière 5 MP, obstruée si la tablette est montée à plat contre le mur                                                           |
| Audio      | Deux microphones, haut-parleurs, prise jack 3,5 mm, audio USB-C et Bluetooth. 25 paliers de volume                                                                                                              |
| Batterie   | Li-ion 6300 mAh                                                                                                                                                                                                 |
| Réseau     | Wi-Fi double bande, Bluetooth / BLE. Ethernet filaire possible via un répartiteur USB-C pour Ethernet et alimentation                                                                                           |
| Boutons    | Alimentation, Volume +, Volume −. Pas de vibreur                                                                                                                                                                |
| Root       | Aucun sous Fire OS d'origine (chargeur d'amorçage verrouillé, SELinux en mode Enforcing)                                                                                                                        |
