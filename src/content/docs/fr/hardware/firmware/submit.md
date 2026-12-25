---
title: Soumettre une copie du micrologiciel
description: Recueillez via ADB une copie en lecture seule du micrologiciel Android et transmettez-la en privé pour aider à ajouter la prise en charge d’un nouveau panneau mural.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Envoyez-nous le micrologiciel de votre panneau Android si Panel Assistant ne prend pas en charge ce panneau. Faites de même si ses capteurs, relais, boutons, voyants ou commandes de luminosité sont absents.

Le script se limite à lire les données de votre panneau et n’y modifie rien. Il ignore vos fichiers personnels, vos mots de passe et vos comptes, et supprime les numéros de série et les adresses réseau qu’il reconnaît. Certains numéros et adresses peuvent lui échapper, et ses rapports peuvent mentionner le nom de l’application ouverte sur le panneau.

Par précaution, [vérifiez le fichier avant l’envoi](#check-the-file-before-you-upload).

Seul le développeur de Panel Assistant peut ouvrir le fichier envoyé. Le service de stockage le supprime au bout de 60 jours, mais le développeur peut en conserver une copie privée.

<a id="1-get-a-submission-key"></a>

## 1. Obtenir une clé d’envoi

Envoyez un message privé au développeur de Panel Assistant sur [Discord](https://panel-assistant.io/go/discord) en indiquant la marque et le modèle de votre panneau. Par défaut, la clé que vous recevez est valable **7 jours** et permet **5 tentatives d’envoi**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Connecter le panneau via ADB

[Activez le débogage ADB](/fr/install/prepare-a-panel/), puis [connectez le panneau par USB ou via le réseau](/fr/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Avant d’ouvrir le panneau ou de brancher un câble USB, coupez le courant au disjoncteur qui alimente le panneau.** Ne branchez jamais le panneau simultanément sur le secteur et sur le port USB d’un ordinateur. Sur un Sonoff NSPanel Pro 120P, utilisez le réseau, car la connexion USB peut effacer ses applications et ses réglages.

Sous macOS ou Linux, [installez d’abord `adb`](/fr/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

Sous Windows, exécutez d’abord ces commandes dans PowerShell :

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Ouvrez ensuite **Git Bash** depuis le menu Démarrer et utilisez-le pour toutes les commandes ci-dessous. N’utilisez ni PowerShell ni l’invite de commandes. Le script de l’étape 3 fonctionne aussi dans le Sous-système Windows pour Linux (WSL).

Vérifiez que votre panneau figure dans la liste :

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Exécuter le script

Remplacez `<KEY>` par votre clé. Le script enregistre un fichier `.tar` dans le dossier depuis lequel vous l’exécutez, affiche son chemin complet, puis l’envoie :

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Le fichier peut faire de 500 Mio à 2 Gio. Si votre connexion est lente, envoyez un ensemble réduit de données d’environ 100 à 250 Mio :

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Si l’envoi échoue, [renvoyez le fichier enregistré](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Vérifier le fichier avant l’envoi

Terminez d’abord l’étape 2. Cette commande enregistre un seul fichier `.tar` sur votre ordinateur et n’envoie rien :

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Extrayez l’archive en utilisant le nom de votre fichier :

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Lisez les fichiers `.txt` du dossier `probe`. Ils contiennent les informations relevées sur votre panneau. Les archives des dossiers `probe` et `fs` contiennent la description du matériel et les fichiers système du panneau. Ensuite, [envoyez le fichier enregistré](#upload-a-saved-file).

Si l’accès root est déjà disponible sur le panneau, [le script](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) copie également les partitions de démarrage.

<a id="upload-a-saved-file"></a>

## Envoyer un fichier enregistré

Utilisez le nom de votre fichier et votre clé :

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Cette commande relance l’envoi sans recopier les données du panneau. Vous pouvez utiliser la même clé. Chaque nouvel essai compte pour une tentative d’envoi.
