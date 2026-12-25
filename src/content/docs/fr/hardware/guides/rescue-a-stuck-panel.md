---
title: Récupérer un panneau bloqué
description: Procédure de récupération d’un panneau mural Android bloqué, en commençant par les précautions électriques et les solutions qui préservent vos données.
sidebar:
  label: Récupérer un panneau bloqué
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Écran noir, écran d’accueil figé ou mise à jour bloquée ? Lisez d’abord les consignes de sécurité ci-dessous.

Branchez un clavier USB et essayez l’[option A](#option-a-plug-in-a-usb-keyboard). En cas d’échec, passez à l’[option B](#option-b-recover-over-adb) avec un ordinateur.

<a id="safety-and-cables-first"></a>

## Sécurité et câbles avant tout

:::danger
**Coupez le courant au disjoncteur** et retirez le panneau de sa boîte d’encastrement avant d’ouvrir le capot arrière ou de brancher un câble USB à un ordinateur. Ne branchez jamais le panneau sur le secteur et sur le port USB d’un ordinateur en même temps si son port USB se trouve derrière la plaque de fixation reliée au secteur.
:::

- **Utilisez un câble USB qui permet le transfert de données.** Un ordinateur ne peut pas détecter un panneau avec un câble réservé à la charge.
- **Utilisez le port OTG pour brancher un ordinateur.** Il s’agit souvent d’un port USB-C ou d’un port micro-USB en retrait.

<a id="stage-1-rescue-without-wiping"></a>

## Étape 1 — Récupérer le panneau sans effacer ses données

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Option A — Brancher un clavier USB

Branchez un clavier USB standard au port USB ou OTG du panneau, avec un adaptateur si nécessaire.

- **`Win + I`** ouvre les paramètres Android (Android 14 ou version ultérieure).
- **`Win + N`** déroule le volet des notifications sur les anciens panneaux. Cliquez ensuite sur la roue dentée pour ouvrir les paramètres.
- **`Alt + Tab`** bascule vers une autre application si celle au premier plan est bloquée.
- **`Win + Backspace`** et **`Win + Enter`** correspondent respectivement à Retour et Accueil.
- **Les flèches Haut et Bas** et **Entrée** permettent de parcourir les menus du mode de récupération Android.

<a id="option-b-recover-over-adb"></a>

### Option B — Récupérer le panneau avec ADB

ADB envoie des commandes au panneau depuis un ordinateur. Installez Android Platform Tools (`adb`) sur votre ordinateur.

- **Windows** — Téléchargez le [fichier ZIP de Platform Tools](https://developer.android.com/tools/releases/platform-tools). Décompressez-le dans `C:\platform-tools`, puis ouvrez **PowerShell** dans ce dossier.
- **macOS** — Exécutez `brew install --cask android-platform-tools` dans Terminal.
- **Linux (Debian/Ubuntu)** — Exécutez `sudo apt install adb fastboot`.

Si l’option **Maintenir ADB désactivé** est activée dans les paramètres du panneau lui-même, désactivez-la. Tant que le panneau est connecté à Home Assistant, cette option bloque ADB sur le réseau comme par USB.

Exécutez **un seul** des blocs ci-dessous, selon votre ordinateur et votre connexion. Il définit `TARGET`, que les commandes suivantes utilisent. Vous trouverez l’adresse IP du panneau dans la liste des appareils de votre routeur.

ADB par le réseau est déjà activé au démarrage sur les panneaux suivants.

- Smatek S9E en version `1.0.2` et `1.1.0`
- Sunworld YC-SM55P sous Android 14 `V0.02` (ADB par USB est également activé)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro avec le mode développeur activé

Sur tout autre panneau, ouvrez les paramètres avec l’[option A](#option-a-plug-in-a-usb-keyboard), puis [activez le débogage](/fr/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS et Linux, par le réseau**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS et Linux, par USB-OTG**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, par le réseau**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, par USB-OTG**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Votre panneau devrait apparaître avec l’état `device`. Si l’état est `unauthorized`, appuyez sur **Autoriser** sur l’écran du panneau. Si la liste est vide, vérifiez de nouveau le câble et le port OTG.

Exécutez uniquement le groupe de commandes qui correspond à votre problème. Aucune de ces commandes n’efface les données des applications.

Sous Windows, utilisez `.\adb.exe -s $TARGET` à la place de `adb -s "$TARGET"` et `$VAR = "value"` à la place de `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Désinstaller une application défectueuse ou une mise à jour autonome de WebView

La désinstallation **efface définitivement les paramètres et les données locales de l’application concernée**. Essayez d’abord `pm disable-user` ci-dessus. Ne désinstallez qu’une application tierce défectueuse ou une mise à jour autonome de WebView défectueuse dont vous n’avez pas besoin de conserver les données.

Pour retirer Panel Assistant lui-même, utilisez plutôt **Retirer de ce panneau** dans Home Assistant. Consultez d’abord les [points à vérifier avant le retrait](/fr/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Étape 2 — Utiliser les procédures de récupération du fabricant

Suivez ces procédures seulement si vous n’avez pas pu joindre le panneau à l’étape 1. **Une restauration d’usine ou le flashage d’une image complète efface les données utilisateur du panneau.**

Sur un Sonoff, un Smatek S9E ou un Tuya TPA10, ADB peut encore répondre. Si c’est le cas, exécutez `adb -s "$TARGET" reboot recovery` ou `adb -s "$TARGET" reboot loader`. Sinon, recherchez votre panneau ci-dessous.

Une fois le micrologiciel restauré, attendez **3 à 5 minutes** pour le premier démarrage d’Android sans couper l’alimentation. Une coupure pendant ce premier démarrage peut relancer une boucle de récupération sur les cartes Sonoff et Smatek. Débranchez le câble USB de l’ordinateur avant de remonter le panneau sur sa boîte d’encastrement.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P et Gen2 86

- **Si ADB ne répond pas**, interrompez **5 démarrages** en coupant l’alimentation pour lancer une restauration d’usine. **Cette opération efface tout le contenu du panneau, y compris Panel Assistant et ses paramètres.** Le panneau revient au micrologiciel de sa partition de récupération, souvent la version plus ancienne livrée avec l’appareil.
  1. Laissez le boîtier fermé et le câble USB débranché. Coupez l’alimentation pendant l’affichage du logo de démarrage, avant qu’Android ait fini de se charger.
  2. Attendez 5 secondes, puis rétablissez l’alimentation.
  3. Répétez 5 fois.
- **Récupération par USB (86P ou 120P uniquement)** — Débranchez l’alimentation secteur, branchez l’USB-OTG et suivez les [notes sur le micrologiciel par panneau](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes). N’utilisez `rkdeveloptool` sur aucun de ces panneaux.
- **N’effacez jamais** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` ou `misc`.
- **Ne flashez jamais** de fichiers radio `.gbl` du MG21 de 1re génération sur un panneau Gen2 à MG24.

En savoir plus sur les [panneaux Sonoff](/fr/hardware/panels/sonoff/).

### Smatek S9E

- **En version `1.0.2` uniquement**, couper l’alimentation 5 fois pendant le démarrage lance la récupération. **La version `1.1.0` supprime cette possibilité.**
- Avant de brancher l’USB-OTG, **vérifiez si le panneau est alimenté** sur secteur (`100–240 V`) ou par PoE/CC (`S9PE-NZ`).
- **Si ADB ne répond pas**, débranchez l’alimentation secteur et restaurez une image d’usine complète `.img` par USB-OTG avec [`RKDevTool` sous Windows](#setting-up-rockchip-tools-rockchip-panels-only). Demandez à l’assistance Smatek l’image correspondant exactement à votre modèle.
- **En version `1.1.0`, gardez au moins 100 Mo libres sur `/data`.** En dessous de ce seuil, `storage_detection.sh` peut effacer `/data` si le démarrage ne se termine pas dans les 180 secondes.
- **N’effacez jamais** `vendor_storage`, `security`, `trust` ou `baseparameter`.

En savoir plus sur le [Smatek S9E](/fr/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T et SMT156

**N’effacez jamais la partition `updatekey` et ne la formatez jamais.**

1. Configurez les [outils Rockchip](#setting-up-rockchip-tools-rockchip-panels-only).
2. Si ADB répond encore, cliquez sur **Basculer** dans `RKDevTool` ou exécutez `adb -s "$TARGET" reboot loader`.
3. Sinon, maintenez le **bouton de mise à niveau encastré** enfoncé à travers le petit trou avec un trombone ou un outil d’éjection de carte SIM pendant que vous branchez l’USB-OTG à l’ordinateur. Relâchez-le quand `RKDevTool` affiche `Found One LOADER Device` ou quand `rkdeveloptool ld` affiche `Loader`.
4. Sous Windows, utilisez `RKDevTool` (`Upgrade Firmware`) pour flasher l’image d’usine complète `.img` de votre fournisseur pour ce modèle précis.

En savoir plus sur l’[Electron WF2489T](/fr/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Si ADB répond, vous pouvez [restaurer votre propre sauvegarde](/fr/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Sinon, aucune procédure de récupération n’est connue.

### Sunworld / Portworld YC-SM55P

- **Si ADB ne répond pas**, débranchez l’alimentation et ouvrez le capot arrière. Maintenez l’interrupteur interne `RECOVERY` enfoncé pendant que vous alimentez le panneau par USB-OTG pour entrer en mode Loader/Recovery. L’interrupteur `MASKROM` sert à la récupération Rockchip de bas niveau.
- **Les APK 32 bits ne s’installent pas.** C’est normal, car Android 14 `V0.02` prend uniquement en charge `arm64-v8a`.

En savoir plus sur le [Sunworld YC-SM55P](/fr/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **N’appuyez pas sur le bouton encastré dans le petit trou.**
- **Pour accéder au mode de récupération Android**, maintenez le **bouton physique en bas à droite** enfoncé pendant la mise sous tension via la **plaque de fixation murale**.
- **Pour accéder au mode Rockchip Loader**, retirez le panneau de la plaque de fixation murale. Maintenez le même bouton enfoncé pendant que vous branchez **uniquement l’alimentation USB-C**. Utilisez ensuite `RKDevTool` via USB-C OTG ou [restaurez votre propre sauvegarde](/fr/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **N’effacez jamais `vendor_storage`.** Ne mélangez jamais des images `boot`, `dtbo` et `vbmeta` provenant de révisions matérielles différentes.
- **Avant d’accepter une mise à jour du fabricant**, consultez la [fiche du TPA10](/fr/hardware/panels/tuya/tpa10/). Les mises à jour `2.9.604` et `3.x` du fabricant remplacent la version `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Famille Shelly Wall Display

- **Si le panneau est connecté au réseau**, utilisez la procédure de réinitialisation Shelly sur le panneau ou la requête HTTP locale `POST /rpc/Shelly.FactoryReset`.
- **Si ADB répond**, désactivez ou retirez l’application défectueuse et réactivez `cloud.shelly.stargate`.
- **Avec les micrologiciels `2.8.6` et `2.8.7`**, une réinitialisation d’usine ne ramène **pas** `/system/priv-app` à la version `2.8.5`. `Shelly.UninstallAllUpdates` a été supprimé.
- Shelly ne publie aucune image d’usine officielle complète pour la récupération Rockchip ou MediaTek.
- **V2 / X2i** — Cinq démarrages interrompus par une coupure d’alimentation ne lancent **pas** la récupération.
- **Ne copiez jamais** les partitions `security` ou `trust` d’un appareil à un autre.

En savoir plus sur les [panneaux Shelly Wall Display](/fr/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Famille Meta Portal

**Ne rétablissez pas les paramètres d’usine d’un Meta Portal qui fonctionne** sans avoir vérifié que les serveurs de connexion de Meta activent encore votre compte. Une réinitialisation efface la configuration initiale et bloque le panneau sur l’écran de connexion en ligne à Meta.

Redémarrez le panneau ou récupérez-le avec ADB via USB-C (`Settings → Debug → ADB enabled`). Le chargeur de démarrage est verrouillé, vous ne pouvez donc pas flasher d’image.

En savoir plus sur le [Meta Portal](/fr/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View et Amazon Echo Show (LineageOS)

Uniquement pour les appareils qui exécutent déjà LineageOS.

1. Maintenez **Volume haut** (ou **Volume bas**, selon le modèle) à la mise sous tension pour entrer en mode de récupération LineageOS.
2. Choisissez **Appliquer une mise à jour → Appliquer depuis ADB**.
3. Exécutez `adb -s "$TARGET" sideload lineage.zip`. Cette commande répare le système sans effacer vos données.

En savoir plus sur le [Lenovo ThinkSmart View](/fr/hardware/panels/lenovo/thinksmart-view/) et l’[Amazon Echo Show](/fr/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Configurer les outils Rockchip (panneaux Rockchip uniquement)

- **Windows** — Installez le pilote Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), puis **redémarrez Windows**. Ouvrez [`RKDevTool`](/fr/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) et cherchez `Found One LOADER Device` ou `Found One MASKROM Device`.
- **Debian ou Ubuntu** — Exécutez `sudo apt install rkdeveloptool`.
- **macOS** — Compilez l’outil en suivant les instructions de la section [Configurer rkdeveloptool](/fr/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

Sous macOS et Linux, `rkdeveloptool ld` affiche `Loader` ou `Maskrom` quand le panneau est connecté. Cet outil ne permet pas d’installer une image d’usine complète. Pour cela, utilisez `RKDevTool` sous Windows.

Avant d’écrire sur la moindre partition, lisez le guide [Sauvegarde et restauration du micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/). N’effacez jamais les partitions `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` ou `updatekey` et ne les flashez jamais à partir d’un autre panneau.

Si aucune de ces procédures ne fonctionne, consultez [Remplacer un panneau défectueux](/fr/manage/replace-a-panel/).
