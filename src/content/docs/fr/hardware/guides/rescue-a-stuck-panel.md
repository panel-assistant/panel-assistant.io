---
title: Récupérer un panneau bloqué
description: 'Guide simple de récupération des panneaux muraux Android sans boutons. Commencez par les précautions électriques et les solutions qui préservent les données avant de recourir aux procédures du fabricant.'
sidebar:
  label: Récupérer un panneau bloqué
  order: 4
---

La plupart des guides de récupération Android commencent par « maintenez Volume bas et Alimentation enfoncés ». Ces boutons sont rares sur les panneaux muraux. Face à un écran noir, à un lanceur figé ou à une mise à jour bloquée, on peut facilement croire que le panneau est hors d’usage.

Dans la plupart des cas, il est récupérable. Commencez par les vérifications de sécurité ci-dessous et essayez les solutions qui préservent les données. Recourez à la désinstallation d’une application ou à une procédure de récupération du fabricant seulement si vous ne parvenez plus à joindre le panneau autrement.

:::caution
Ce guide permet au propriétaire de récupérer son panneau à l’aide des outils Android standard, d’un clavier USB ou des modes de récupération du fabricant. Le déverrouillage du chargeur de démarrage, l’obtention d’un accès root et le contournement des protections du fabricant sont hors de son périmètre.
:::

## Vérifier d’abord l’alimentation et les câbles

Vérifiez que l’alimentation ne présente aucun danger et que votre câble USB est adapté avant d’utiliser un outil de récupération.

:::danger
**Coupez le courant au disjoncteur** et retirez le panneau de sa boîte d’encastrement avant d’ouvrir le capot arrière ou de brancher un câble USB à un ordinateur. Ne branchez jamais le panneau sur le secteur et sur le port USB d’un ordinateur en même temps si son port USB se trouve derrière la plaque de fixation secteur.
:::

- **Utilisez un câble USB qui permet le transfert de données.** Les câbles de charge seule sont la cause la plus fréquente lorsqu’un ordinateur ne détecte pas un panneau. En cas de doute, testez le câble avec un téléphone et vérifiez que le transfert de données fonctionne.
- **Utilisez le port OTG.** De nombreux panneaux muraux ont un port USB réservé aux périphériques (mode hôte uniquement) et un port **OTG** distinct (souvent USB-C ou micro-USB en retrait) qui communique avec un ordinateur. Branchez l’ordinateur au port OTG.

## Étape 1 — Récupérer le panneau sans effacer ses données

La plupart des blocages de panneaux muraux sont d’origine logicielle. Un lanceur tiers peut être figé, une mise à jour de WebView défectueuse, l’application d’accueil désactivée ou la taille d’affichage mal réglée. Souvent, Android fonctionne encore. Essayez d’abord les solutions réversibles ci-dessous, qui n’effacent pas les données des applications et ne nécessitent pas de flasher le micrologiciel.

### Option A — Brancher un clavier USB sans ordinateur

Si l’écran tactile est figé ou qu’ADB est désactivé, branchez un clavier USB standard au port USB ou OTG du panneau. Utilisez au besoin un adaptateur USB-A vers USB-C.

- **`Win + I`** ouvre directement les paramètres Android (Android 10 ou version ultérieure).
- **`Win + N`** déroule le volet des notifications. Cliquez ensuite sur la roue dentée pour ouvrir les paramètres.
- **`Alt + Tab`** bascule vers une autre application si celle au premier plan est bloquée.
- **`Esc`** revient en arrière et **`Win + Enter`** affiche l’écran d’accueil.
- **En mode de récupération Android**, utilisez les **flèches Haut et Bas** et la touche **Entrée** pour parcourir les menus si le panneau est dépourvu de boutons de volume et d’alimentation.

### Option B — Récupérer le panneau avec ADB depuis un ordinateur

Installez les outils Android Platform Tools gratuits de Google (`adb`) sur votre ordinateur.

- **Windows.** Téléchargez le [fichier ZIP officiel Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), décompressez-le dans un dossier simple comme `C:\platform-tools` et ouvrez **PowerShell** dans ce dossier.
- **macOS.** Exécutez `brew install --cask android-platform-tools` dans Terminal.
- **Linux (Debian/Ubuntu).** Exécutez `sudo apt install adb fastboot`.

Connectez-vous ensuite au panneau et enregistrez son identifiant exact dans `TARGET` (ou `$TARGET` dans PowerShell). Chaque commande cible ainsi uniquement ce panneau, même si un autre appareil Android est connecté. Pour votre ordinateur, utilisez **soit** le bloc de commandes réseau, **soit** le bloc USB-OTG.

**macOS et Linux (Terminal), par le réseau.** ADB réseau est déjà activé au démarrage sur le Smatek S9E, le Sunworld YC-SM55P sous Android 14 V0.02, le ZHICAI SMT1019 V2.0 et le Sonoff NSPanel Pro dont le mode développeur est activé.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS et Linux (Terminal), par USB-OTG.** Exécutez d’abord `adb devices` pour lire le numéro de série USB du panneau, puis définissez `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell, dans `C:\platform-tools`), par le réseau.**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell, dans `C:\platform-tools`), par USB-OTG.** Exécutez d’abord `.\adb.exe devices` pour lire le numéro de série USB du panneau, puis définissez `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Vérifiez que votre cible est répertoriée avec l’état `device` (et non `unauthorized`). Si l’état est `unauthorized`, regardez l’écran du panneau et appuyez sur **Autoriser**. Si la liste est vide, vérifiez de nouveau le câble et le port OTG.

Dès que le panneau répond, exécutez uniquement la commande réversible qui correspond à votre problème. Dans PowerShell sous Windows, utilisez `.\adb.exe -s $TARGET` et `$VAR = "value"` à la place de `adb -s "$TARGET"` et `VAR=value`. Toutes ces commandes préservent les données des applications.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Désinstaller une application ou une mise à jour WebView autonome défectueuse (efface les données de cette application)

:::caution
`adb uninstall` **efface définitivement les réglages et données locales de l’application concernée**. Essayez d’abord `pm disable-user` ci-dessus. Réservez la désinstallation aux applications tierces ou aux mises à jour WebView autonomes défectueuses dont vous n’avez pas besoin de conserver les données. Pour retirer Panel Assistant lui-même, utilisez **Retirer de ce panneau** dans Home Assistant (voir [Avant de retirer ha-paneld](/fr/manage/removal-risks/)).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Étape 2 — Utiliser les procédures de récupération du fabricant

Suivez ces procédures seulement si vous n’avez pas pu joindre le panneau à l’étape 1. Une restauration d’usine ou le flashage d’une image complète efface les données utilisateur du panneau.

### Configurer les outils Rockchip (panneaux Rockchip uniquement)

La plupart des panneaux ci-dessous utilisent un processeur Rockchip. Ces outils servent uniquement quand ADB ne peut pas joindre le panneau et que vous restaurez une image officielle du micrologiciel d’usine par USB-OTG.

- **Windows.** Installez le pilote Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), puis **redémarrez Windows**. La détection du périphérique USB Rockchip par Windows reste peu fiable avant le redémarrage. Une fois Windows redémarré, lancez `RKDevTool` (`v3.30`) et cherchez `Found One LOADER Device` (ou `Found One MASKROM Device`) dans la barre d’état en bas de la fenêtre.
- **macOS et Linux.** Installez `rkdeveloptool` (`brew install rkdeveloptool` ou `sudo apt install rkdeveloptool`) et vérifiez la détection avec `rkdeveloptool ld`, qui affiche `Loader` ou `Maskrom` quand le panneau est connecté.

Une fois le micrologiciel restauré, attendez **3 à 5 minutes** pour le premier démarrage d’Android sans couper l’alimentation. Une coupure pendant ce premier démarrage peut relancer une boucle de récupération sur les cartes Sonoff et Smatek. Débranchez le câble USB de l’ordinateur avant de remonter le panneau sur sa boîte d’encastrement.

### Récupération par modèle de panneau

| Famille de panneaux                                                                                                                                       | Boutons ou interrupteurs                                                                        | Accès à la récupération sans boutons habituels                                                                                                                                                                                                                                                                               | Chargeur de démarrage ou restauration d’usine                                                                                                                                                                                                                                                                             | Avertissements importants                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P et Gen2 86](/fr/hardware/panels/sonoff/)**                                                                                | Aucun en façade                                                                                 | **5 démarrages interrompus.** Coupez l’alimentation pendant l’affichage du logo de démarrage, avant qu’Android ait fini de se charger, attendez 5 secondes puis rétablissez l’alimentation. Répétez 5 fois pour entrer en mode de récupération.                                                                              | Si ADB répond, utilisez `adb -s "$TARGET" reboot recovery` ou `adb -s "$TARGET" reboot loader`. Sinon, débranchez l’alimentation secteur, branchez l’USB-OTG et utilisez les outils Rockchip ou consultez les [notes sur le micrologiciel par panneau](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | N’effacez jamais `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` ou `misc`. Ces partitions contiennent les numéros de série, les clés, les adresses MAC et l’état enregistré des relais du Gen2. Ne flashez jamais de fichiers radio `.gbl` du MG21 de 1re génération sur un panneau Gen2 à MG24.                                                                        |
| **[Smatek S9E](/fr/hardware/panels/smatek/s9e/)**                                                                                                         | Quatre boutons de fonction en façade, sans combinaison Volume/Alimentation pour la récupération | **ADB réseau (`:5555`) est activé à chaque démarrage** en `1.0.2` comme en `1.1.0`. Essayez d’abord `adb connect "$TARGET"`. La version `1.0.2` conserve aussi le déclenchement de la récupération après 5 démarrages interrompus. La version **`1.1.0` le supprime**.                                                       | Si ADB répond, utilisez `adb -s "$TARGET" reboot recovery` ou `adb -s "$TARGET" reboot loader`. Sinon, débranchez l’alimentation secteur et restaurez l’image d’usine `.img` par USB-OTG avec `RKDevTool` ou `rkdeveloptool`.                                                                                             | Vérifiez si votre appareil est alimenté par le secteur (`100–240 V`) ou par PoE/CC (`S9PE-NZ`) et débranchez l’alimentation secteur avant de brancher l’USB-OTG. En `1.1.0`, gardez au moins 100 Mo libres sur `/data` pour éviter que `storage_detection.sh` ne déclenche un effacement automatique de `/data`. N’effacez jamais `vendor_storage`, `security`, `trust` ou `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T et SMT156](/fr/hardware/panels/electron/wf2489t/)**                                                                   | **Bouton de mise à niveau encastré**, accessible par un petit trou                              | Maintenez le bouton enfoncé avec un outil d’éjection de carte SIM ou un trombone pendant que vous branchez l’USB-OTG à l’ordinateur. Relâchez-le quand `RKDevTool` affiche `Found One LOADER Device` (ou quand `rkdeveloptool ld` affiche `Loader`).                                                                         | En mode Loader, flashez l’image d’usine complète `.img` avec `RKDevTool` (`Upgrade Firmware`) ou `rkdeveloptool`. Si ADB répond encore, cliquez sur **Switch** dans `RKDevTool` ou exécutez `adb -s "$TARGET" reboot loader`.                                                                                             | **N’effacez et ne formatez jamais la partition `updatekey`.** Elle contient l’étalonnage d’usine du capteur de proximité et les fichiers de licence du DSP du microphone. Sous Windows, redémarrez après l’installation de `DriverAssitant_v5.1.1`.                                                                                                                                         |
| **[Sunworld / Portworld YC-SM55P](/fr/hardware/panels/sunworld/yc-sm55p/)**                                                                               | Interrupteurs internes sur la carte (`RECOVERY`, `MASKROM`, `RESET`)                            | **ADB par USB et par le réseau (`:5555`) est activé au démarrage** sous Android 14 `V0.02`. Essayez d’abord l’étape 1.                                                                                                                                                                                                       | Débranchez l’alimentation, ouvrez le capot arrière et maintenez l’interrupteur `RECOVERY` de la carte pendant que vous alimentez le panneau par USB-OTG pour entrer en mode Loader/Recovery (ou maintenez `MASKROM` pour une récupération Rockchip de bas niveau).                                                        | Android 14 `V0.02` est exclusivement 64 bits (`arm64-v8a` uniquement). L’échec d’installation d’un APK 32 bits est normal et ne signifie pas que le panneau est hors d’usage.                                                                                                                                                                                                               |
| **[Tuya TPA10](/fr/hardware/panels/tuya/tpa10/)**                                                                                                         | Boutons `vol-up` et Alimentation sur le côté                                                    | Maintenez le **bouton physique en bas à droite** pendant la mise sous tension via la **plaque de fixation murale** pour entrer en mode de récupération Android. Pour entrer en mode Rockchip Loader, maintenez-le pendant que vous branchez **uniquement l’alimentation USB-C**, avec le panneau séparé de la plaque murale. | Utilisez `adb -s "$TARGET" reboot recovery` ou `adb -s "$TARGET" reboot loader` si ADB répond, ou `RKDevTool` / `rkdeveloptool` via USB-C OTG.                                                                                                                                                                            | N’effacez jamais `vendor_storage` et ne mélangez jamais des images `boot`, `dtbo` et `vbmeta` incompatibles entre révisions matérielles. Les mises à jour fournisseur `2.9.604` et `3.x` remplacent la version `2.6.8`. Consultez la [fiche du TPA10](/fr/hardware/panels/tuya/tpa10/) avant d’accepter une mise à jour du fournisseur.                                                     |
| **[Famille Shelly Wall Display](/fr/hardware/panels/shelly/)**                                                                                            | Aucun, sauf 4 boutons latéraux sur le XL                                                        | Si le panneau est joignable sur le réseau, utilisez la procédure de réinitialisation Shelly sur le panneau ou la requête HTTP locale `POST /rpc/Shelly.FactoryReset`. Si ADB répond, désactivez ou retirez l’application défectueuse et réactivez `com.shelly.walldisplay`.                                                  | Shelly ne publie pas d’image d’usine officielle complète pour la récupération Rockchip ou MediaTek. Les micrologiciels V2 / X2i ne prévoient pas de récupération par 5 démarrages interrompus.                                                                                                                            | **Avertissement pour les micrologiciels `2.8.6` et `2.8.7`.** `Shelly.UninstallAllUpdates` a été supprimé et une réinitialisation d’usine ne ramène **pas** `/system/priv-app` à la version `2.8.5`. Ne copiez jamais les partitions `security` ou `trust` d’un appareil à un autre.                                                                                                        |
| **[Famille Meta Portal](/fr/hardware/panels/meta/)**                                                                                                      | Boutons physiques Volume haut, Volume bas et Alimentation/Coupure micro                         | En cas de blocage logiciel, utilisez ADB via USB-C (`Settings → Debug → ADB enabled`) ou redémarrez avec le bouton physique.                                                                                                                                                                                                 | Chargeur de démarrage verrouillé. Le propriétaire ne dispose d’aucune méthode pour flasher une image.                                                                                                                                                                                                                     | **Ne réinitialisez pas un Meta Portal qui fonctionne** sans avoir vérifié que les serveurs de connexion en ligne de Meta activent encore votre compte. Une réinitialisation d’usine efface la configuration initiale et bloque le panneau sur l’écran de connexion en ligne à Meta.                                                                                                         |
| **[Lenovo ThinkSmart View](/fr/hardware/panels/lenovo/thinksmart-view/) et [Amazon Echo Show](/fr/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Boutons physiques Volume haut et Volume bas                                                     | Maintenez **Volume haut** (ou **Volume bas**, selon le modèle) à la mise sous tension pour entrer en mode de récupération LineageOS.                                                                                                                                                                                         | Choisissez **Apply update → Apply from ADB** puis exécutez `adb -s "$TARGET" sideload lineage.zip` pour réparer le système sans effacer vos données.                                                                                                                                                                      | Uniquement pour les appareils qui exécutent déjà LineageOS, installé par leur propriétaire. Les appareils avec le micrologiciel d’origine verrouillé ne sont pas concernés.                                                                                                                                                                                                                 |

## Sauvegarder et restaurer des partitions

Si vous envisagez de sauvegarder ou de restaurer des partitions individuelles sur un panneau Rockchip compatible qui démarre encore, lisez d’abord le guide [Sauvegarde et restauration du micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/). Si vous restaurez des partitions individuelles au lieu d’une image d’usine complète, n’effacez jamais les partitions `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` ou `updatekey` et ne les flashez jamais d’un appareil à un autre.
