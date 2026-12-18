---
title: 'Amazon Fire HD 10 (11e génération)'
description: "Caractéristiques matérielles et guide de configuration en panneau mural pour l'Amazon Fire HD 10 (11e génération, 2021, KFTRWI / trona) sous Fire OS 7.3.3.1, couvrant Smart Suspend, Doze, les restrictions de l'écran de verrouillage, le mode Show, le placement du capteur à effet Hall, la préservation de la batterie et la maîtrise sûre des paquets constructeur."
vendor: Amazon
model: 'Fire HD 10 (11e gén.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 po, 1200 × 1920'
support: Non testé
root: "Aucun sous Fire OS d'origine (chargeur d'amorçage verrouillé, SELinux en mode Enforcing) ; ADB par USB suffit pour la configuration"
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 sous Fire OS 7.3.3.1'
webview_can_reach: "Verrouillé sur com.amazon.webview.chromium ; les mises à jour proviennent uniquement d'Amazon OTA ou de l'Amazon Appstore (en dessous du seuil moderne Chromium 132 de Home Assistant 2026.12)"
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11e gén.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Non testé.** Tout le contenu de cette page provient d'une analyse statique de Fire OS 7.3.3.1 d'origine (`PS7331.4494N`, Android 9 / API 28) et des spécifications matérielles publiées ; aucun appareil physique n'a encore été testé sur notre banc d'essai. Dans Panel Assistant 1.1, le profil intégré `amazon-fire-hd-10-trona` correspond automatiquement au modèle `KFTRWI` sur la carte `trona`. Il ne correspond pas au Fire HD 10 Plus de 11e génération (`KFTRPWI`) ni aux autres générations de Fire.
:::

L'Amazon Fire HD 10 (11e génération, 2021, modèle `KFTRWI`, nom de code `trona`) est une tablette grand public de 10,1 pouces en 1200×1920 équipée d'un MediaTek MT8183, de 3 Go de RAM, de 32 Go de stockage interne eMMC, d'un capteur de luminosité ambiante, d'un accéléromètre, d'une batterie de 6300 mAh, de deux microphones ainsi que de caméras avant et arrière. Contrairement aux appareils Echo Show sous Fire OS, le Fire OS d'origine du Fire HD 10 propose les Options pour les développeurs et le débogage USB, ce qui permet d'installer Panel Assistant directement par USB sans déverrouiller ni reflasher la tablette.

Utiliser une tablette Fire comme panneau mural Home Assistant 24 h/24 et 7 j/7 nécessite de contourner plusieurs réglages par défaut de Fire OS concernant l'alimentation, l'écran de verrouillage et le lanceur. Suivez la liste de vérification de [configuration en panneau mural](#wall-panel-setup-on-fire-os-7331) ci-dessous avant de fixer la tablette au mur.

## Résumé matériel

|             |                                                                                                                                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modèle      | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, paquet `com.amazon.trona.android.os`)                                                                                                      |
| SoC         | MediaTek **MT8183**, 8 cœurs (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                                      |
| RAM         | **3 Go** (environ 2,86 Go utilisables, pas de swap)                                                                                                                                                       |
| Stockage    | **32 Go** eMMC (`24 GiB` `/data`, ext4 avec `noatime`, sans `dirsync`, sans `discard`) ; SELinux en mode Enforcing bloque les nœuds sysfs d'usure eMMC, la télémétrie utilise donc `StatFs`               |
| Écran       | IPS LCD **1200×1920** en portrait natif, 10,1 po, densité de base 240 dpi, 60 Hz, rotation automatique prise en charge ; luminosité via `Settings.System` (`3`–`255`, par défaut `77`)                    |
| Android     | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), build `user` de production, SELinux en mode Enforcing, `arm64-v8a` + `armeabi-v7a`                                                                 |
| WebView     | **`com.amazon.webview.chromium` uniquement** (Chromium **120** sur `PS7331.4494N`) ; Google Play et AOSP `com.android.webview` ne peuvent pas être sélectionnés                                           |
| Racines TLS | 134 autorités de certification système incluant **ISRG Root X1** (`6187b673.0`) ; **ISRG Root X2** (`8794b4e3.0`) est absente                                                                             |
| Capteurs    | **Luminosité ambiante** (`TYPE_LIGHT`, MTK), **accéléromètre** (`TYPE_ACCELEROMETER`, MTK), **interrupteur magnétique de couverture à effet Hall**. **Aucun capteur de proximité, gyroscope ni boussole** |
| Caméras     | **Avant 2 MP** (`Camera2 FULL`, 1600×1200, flux caméra ou réveil par détection de mouvement en option) et **arrière 5 MP** (`Camera2 FULL`, 2592×1944, obstruée en montage encastré)                      |
| Audio       | Double microphone intégré, haut-parleurs, prise jack 3,5 mm, audio USB-C et Bluetooth ; **25 paliers de volume multimédia** (`ro.config.media_vol_steps=25`) avec volume de sécurité actif                |
| Batterie    | Li-ion **6300 mAh** exposée via `BatteryManager` (entités niveau, état, température, santé et alimentation externe dans Home Assistant)                                                                   |
| Radios      | Wi-Fi double bande (`wlan0`), Bluetooth / BLE ; Ethernet filaire possible via un répartiteur USB-C OTG Ethernet/PD                                                                                        |
| Connectique | **USB-C** (ADB, charge, OTG, détection de liquide), lecteur microSD, prise audio jack 3,5 mm                                                                                                              |
| Boutons     | Alimentation, Volume +, Volume - ; pas de vibreur haptique                                                                                                                                                |
| Root        | Aucun sous Fire OS d'origine (chargeur d'amorçage verrouillé, `ro.adb.secure=1`, SELinux en mode Enforcing)                                                                                               |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Configuration en panneau mural sous Fire OS 7.3.3.1

### 1. Activer le débogage USB et installer Panel Assistant

1. Ouvrez **Paramètres › Options de l'appareil › À propos de la tablette Fire** (Settings › Device Options › About Fire Tablet) et appuyez sept fois sur **Numéro de série** (Serial Number) pour déverrouiller les Options pour les développeurs.
2. Ouvrez **Paramètres › Options de l'appareil › Options pour les développeurs** (Settings › Device Options › Developer Options) et activez **Activer ADB** (Enable ADB, débogage USB).
3. Connectez la tablette à votre ordinateur avec un câble de données USB-C, acceptez l'invite de débogage à l'écran et installez Panel Assistant avec l'[installeur USB](/fr/install/install-over-usb/).

Comme Fire OS d'origine est sans root et réinitialise ADB réseau à chaque redémarrage, prévoyez de vous reconnecter par USB si un redémarrage coupe le débogage réseau avant une mise à jour de l'application (voir [un panneau qui ne peut pas être mis à jour](/fr/manage/updates-and-recovery/#un-panneau-qui-ne-peut-pas-être-mis-à-jour)).

### 2. Désactiver Smart Suspend de Fire OS (évite la coupure Wi-Fi nocturne)

Fire OS active **Smart Suspend** par défaut (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, plage nocturne prédéfinie). Lorsqu'il reste activé, la tablette déconnecte le Wi-Fi pendant les périodes d'inactivité et la nuit, faisant passer le panneau hors ligne dans Home Assistant.

Désactivez Smart Suspend dans **Paramètres › Batterie › Smart Suspend** (Settings › Battery › Smart Suspend). Lorsque ADB l'autorise, vous pouvez également vérifier `smartsuspend_enabled=0` et `smartsuspend_auto_wifi_enabled=0`, ou maintenir la tablette éveillée sur secteur.

### 3. Exempter Panel Assistant de Doze (Fire OS Smart Idle)

Fire OS définit `config_AmazonSmartIdle_bypass_motion=true`, ce qui permet à une tablette fixe montée au mur d'entrer rapidement en Deep Doze même si les capteurs de mouvement sont inactifs. Exemptez Panel Assistant de l'optimisation de la batterie dans les paramètres Fire OS, ou ajoutez-le à la liste d'exemptions Doze via USB ADB :

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Restriction de superposition sur l'écran de verrouillage et publicités Special Offers

Fire OS définit `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, ce qui empêche les applications tierces de s'afficher par-dessus l'écran de verrouillage (`FLAG_SHOW_WHEN_LOCKED`). Les tablettes Fire avec publicités exécutent également Special Offers (`com.amazon.kindle.kso`), qui injecte des annonces sur l'écran de verrouillage et ne peut pas être désactivé avec `pm disable-user` sous Fire OS 7.3.2.2+.

Pour un réveil fiable directement sur le tableau de bord, utilisez un écran de verrouillage sans publicité (supprimez Special Offers depuis votre compte Amazon ou les paramètres de l'appareil) et réglez **Verrouillage de l'écran** (Screen Lock) sur **Aucun** (None). Si vous ne pouvez pas supprimer les publicités de l'écran de verrouillage, maintenez l'écran éveillé sur secteur et réduisez sa luminosité au minimum de Panel Assistant (`3` sur l'échelle `3`–`255` de `Settings.System`) plutôt que de laisser Android se mettre en veille sur l'écran de verrouillage.

### 5. Désactiver le mode Show, Alexa mains libres et l'écran de veille (Dreams)

Fire OS active par défaut l'écran de veille / Dreams lors de la mise sur station d'accueil ou des transitions d'alimentation (`config_dreamsActivatedOnDockByDefault=true`), et le mode Show (`com.amazon.alexa.multimodal.gemini`) peut reprendre le premier plan à Home Assistant lorsque l'alimentation est coupée puis rétablie. Désactivez **Alexa mains libres** (Alexa Hands-Free), le **Mode Show** (Show Mode) et **Écran de veille / Dreams** (Screen Saver / Dreams) dans les paramètres Fire OS, et désactivez éventuellement `com.amazon.alexa.multimodal.gemini` à l'aide de la liste de [maîtrise sûre des applications constructeur](#safe-rootless-vendor-app-taming-fire-os-7322) ci-dessous.

### 6. Éviter les supports magnétiques près du capteur à effet Hall et les ports USB-C en pièce humide

Le Fire HD 10 intègre un **capteur à effet Hall** de couverture magnétique avec `config_lidControlsSleep=true`. Un support mural magnétique placé près du capteur à effet Hall déclenche immédiatement la mise en veille de l'écran et entre en conflit avec les réglages de maintien d'éveil. Testez le positionnement des aimants écran allumé avant le montage définitif, ou utilisez un cadre mural non magnétique.

Fire OS active également la **détection de liquide USB-C** (`com.amazon.feature.liquiddetection`), qui peut suspendre la charge USB-C si de l'humidité est détectée dans le port. Soyez vigilant lors d'une installation dans une salle de bains ou une cuisine humide et gardez le connecteur USB-C sec et bien ventilé.

### 7. Protéger la batterie de 6300 mAh avec une prise connectée (20–80 %)

Fire OS d'origine ne propose aucun contrôle sysfs root de limite de charge ; laisser une tablette Li-ion de 6300 mAh branchée en permanence à 100 % accélère donc le gonflement de la batterie. Dans Panel Assistant 1.1, le profil `amazon-fire-hd-10-trona` déclare la véritable batterie et expose dans Home Assistant les entités **Niveau de batterie**, **État de la batterie**, **Température de la batterie**, **Santé de la batterie** et **Alimentation externe**.

Alimentez le chargeur de la tablette via une prise connectée Home Assistant et automatisez-la pour couper la charge à **80 %** et la réactiver à **20 %**. Surveillez l'entité de température de la batterie dans les cadres muraux fermés.

## Écran, audio, capteurs, WebView et HTTPS

- **Luminosité (`3`–`255`, `Settings.System`) :** la tablette n'expose aucun nœud `/sys/class/backlight`. La luminosité passe par `Settings.System.SCREEN_BRIGHTNESS` d'Android avec un plancher matériel à `3` (par défaut `77`), si bien que le profil définit `min_brightness: 3` et `backlight.route: setting`.
- **Volume multimédia (25 paliers) :** Fire OS configure `ro.config.media_vol_steps=25` au lieu des 15 d'AOSP, avec le volume multimédia de sécurité actif. Panel Assistant interroge dynamiquement `AudioManager.getStreamMaxVolume()` afin que les pourcentages de volume Home Assistant correspondent proprement aux 25 paliers.
- **Capteurs et caméra avant en option :** le capteur de luminosité ambiante (`TYPE_LIGHT`) prend en charge la luminosité adaptative et la remontée en lux dans Home Assistant, et l'accéléromètre prend en charge le montage en portrait ou en paysage. Il n'y a **aucun capteur de proximité matériel**, ni gyroscope, magnétomètre ou vibreur ; utilisez le tactile, des déclencheurs de présence Home Assistant externes, ou la caméra avant 2 MP en option (`Camera2 FULL`, désactivée par défaut dans Configurer) si vous souhaitez un affichage caméra ou des déclencheurs par mouvement.
- **Télémétrie du stockage :** `/data` (`24 GiB`, ext4 sans `dirsync` ni `discard`) présente un risque d'usure flash moindre que les panneaux muraux 8 Go avec `dirsync`. Comme SELinux en mode Enforcing empêche les applications ordinaires de lire `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, Panel Assistant se replie proprement sur l'espace libre et total de `StatFs("/data")` sans journaux d'erreurs répétés. Notez que `/cache` (`519 MiB`) peut rester proche de 98 % d'occupation en raison des images OTA Fire OS mises en attente ; c'est normal sur le firmware d'origine.
- **WebView (`com.amazon.webview.chromium` uniquement) et TLS Let's Encrypt :** `config_webview_packages.xml` autorise **uniquement `com.amazon.webview.chromium`**. Ne tentez jamais d'installer manuellement `com.android.webview` ou `com.google.android.webview` : Android les ignore et Panel Assistant les refuse avec ce profil. Fire OS `7.3.3.1` embarque Chromium **120**, qui affiche les tableaux de bord Home Assistant aujourd'hui mais se situe sous le [seuil d'interface moderne](/fr/hardware/guides/home-assistant-frontend-floor/) de Home Assistant (Chromium 132 dans 2026.12) ; Home Assistant sert donc la version héritée à moins qu'Amazon ne publie une WebView plus récente via OTA ou l'Amazon Appstore. Pour les proxys inverses HTTPS, servez un certificat standard chaîné sur **ISRG Root X1** (`6187b673.0` est présente) ; **ISRG Root X2** (`8794b4e3.0`) est absente du magasin d'autorités de certification de Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Maîtrise sûre sans root des applications constructeur (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 et versions ultérieures (dont 7.3.3.1) appliquent `LauncherHijackPreventer` et `ControlProtectedPackagesCallback` dans `system_server`. Tenter d'exécuter `pm disable-user --user 0` sur les paquets protégés d'Amazon échoue volontairement. Le profil Fire HD 10 de Panel Assistant exclut tous les paquets protégés de ses préréglages de maîtrise afin que la configuration initiale ne rencontre jamais d'échecs factices.

- **Protégés sous Fire OS 7.3.2.2+ (ne tentez pas de les désactiver) :** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Utilisez le mode kiosque avec maintien d'éveil, l'épinglage d'écran (Screen Pinning), la restauration au premier plan par accessibilité ou le provisionnement Device Owner (après une réinitialisation d'usine fraîche avant de vous connecter à un compte Amazon) plutôt que d'essayer de désactiver Fire Launcher.
- **À garder activés (requis pour la stabilité de l'OS, de la WebView et de l'interface) :** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Récents/Aperçu), `com.amazon.platform` et `com.amazon.venezia` (si vous comptez sur l'Amazon Appstore pour les mises à jour de `com.amazon.webview.chromium`).
- **Désactivables en toute sécurité via USB ADB pour un usage dédié en tableau de bord mural (réversible avec `pm enable <pkg>`) :**
  - _Recommandés (Mode Show, Alexa, démonstration magasin et télémétrie) :_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Optionnels (médias grand public, navigateur, applications enfants et bureautique) :_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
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
