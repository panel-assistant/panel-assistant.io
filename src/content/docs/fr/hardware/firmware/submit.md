---
title: Soumettre une copie du micrologiciel
description: Recueillez par ADB une copie en lecture seule du micrologiciel Android, avec masquage des données sensibles, et transmettez-la en privé pour aider à ajouter la prise en charge d’un panneau mural.
---

Si Panel Assistant prend encore mal en charge votre panneau mural Android ou que ses capteurs, relais, boutons, voyants ou commandes de luminosité ne sont pas encore associés, vous pouvez partager une copie en lecture seule de son micrologiciel. Nous pourrons ainsi ajouter un profil matériel ou un pilote sans avoir besoin de votre panneau.

Le script de collecte est publié sous licence Apache-2.0. Il s’exécute en lecture seule sur le panneau, exclut le stockage personnel et les partitions propres à l’appareil, et ne transmet aucune donnée à moins que vous lui fournissiez explicitement une clé ou une URL d’envoi. Il se trouve dans le dépôt Android public, et `https://panel-assistant.io/go/dump-firmware` redirige directement vers le script sur GitHub. Vous pouvez lire [tools/dump-android-firmware.sh sur GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) avant de l’exécuter, ou commencer par l’exécuter en mode local et examiner vous-même l’archive `.tar`.

## Confidentialité et données recueillies

Le script lit uniquement les données du panneau via ADB. Il n’écrit aucune donnée sur le panneau, n’installe rien, ne modifie aucun réglage et ne redémarre pas l’appareil.

### Données recueillies

- **Diagnostics (`probe/`).** Le noyau, le SoC, sysfs, `/dev`, la topologie des entrées, de l’audio et du stockage, `pm list packages -s` (paquets système uniquement), `pm list features`, `cmd overlay list`, les sorties de `getprop`, `/proc/cmdline` et `/proc/cpuinfo` après masquage des identifiants, le contenu filtré de `/sys/firmware/devicetree/base` et la sortie brute de `dumpsys` pour `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` et `webviewupdate`. La sortie brute de `dumpsys`, notamment `dumpsys input` et `dumpsys display`, reflète l’état du système au moment de la collecte et peut contenir le nom du paquet de l’application ou le nom de la fenêtre au premier plan.
- **Arborescences et partitions du micrologiciel (`fs/`, `raw_partitions/`).** Les arborescences système sont lues depuis une liste stricte de chemins autorisés (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`, qui contiennent des bibliothèques HAL, des fichiers du framework et des APK système essentiels). Si l’accès root est déjà disponible (`uid=0` ou `su`), le script recueille également les partitions de la chaîne de démarrage figurant sur une liste stricte (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` et leurs variantes du slot `_a`, ainsi que `resource` et `logo`). Il ne recueille la partition brute `super` que si vous fournissez explicitement `--include-super`. Sans accès root, il se limite aux données lisibles par le `shell` ADB standard (`uid=2000`) et n’exécute jamais `adb root`.

### Stockage exclu et données masquées

- **Stockage et partitions exclus.** Pour les données lues dans le stockage, la collecte se limite aux arborescences système et aux partitions de démarrage autorisées ci-dessus (et `super` avec `--include-super`). Elle ne lit pas les emplacements de stockage `/data`, `/sdcard`, `/storage`, `/cache`, ni les APK des applications utilisateur et leurs données, les comptes, les mots de passe Wi-Fi, les identifiants Home Assistant, ni les partitions du fabricant propres à l’appareil ou destinées à la gestion des droits ou à l’étalonnage (par exemple `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` et `metadata`). Comme indiqué dans la liste des diagnostics, le texte de `dumpsys` peut néanmoins mentionner le nom de l’application ou de la fenêtre au premier plan.
- **Identifiants masqués.** Les numéros de série (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), les adresses MAC et les adresses IP, de passerelle et de DNS sont masqués dans `getprop` et `/proc/cmdline` avant la création de l’archive. La valeur de `Serial` dans `/proc/cpuinfo` est remplacée par `<REDACTED>`, mais la ligne reste présente. Les captures de l’arborescence de périphériques excluent les fichiers dont le nom correspond à `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` ou `*ethaddr*`/`*ETHADDR*`.
- **Stockage temporaire et archivage privés.** Les archives envoyées sont déposées dans un espace temporaire accessible uniquement au développeur de Panel Assistant, puis y sont automatiquement supprimées au bout de 60 jours. Le projet peut en conserver une copie dans ses archives privées de micrologiciels afin de maintenir la prise en charge de votre panneau.
- **Aucun envoi par défaut.** Sans `--upload-key` ni `--upload-url`, le script écrit uniquement un fichier `.tar` sur votre ordinateur.

## 1. Obtenir une clé d’envoi

Pour transmettre directement l’archive sans dépendre des limites de taille des services de partage de fichiers, envoyez un message privé au développeur de Panel Assistant sur [Discord](https://panel-assistant.io/go/discord), en indiquant la marque et le modèle de votre panneau. Vous recevrez une clé d’envoi temporaire (par exemple `PA-XXXX-XXXX`).

- Chaque clé est valable **7 jours** et permet jusqu’à **5 tentatives d’envoi**. Si votre connexion est interrompue, vous pouvez réessayer avec la même clé.
- Le script crée l’archive locale `.tar` et calcule son empreinte avant de demander une URL d’envoi. Un échec de connexion ADB n’utilise donc aucune tentative.

## 2. Connecter le panneau via ADB

Vérifiez que le débogage ADB est activé sur le panneau et que `adb devices` l’affiche, que la connexion se fasse par USB ou par le réseau. Si vous n’avez encore jamais activé le débogage, consultez [Préparer le panneau](/fr/install/prepare-a-panel/).

## 3. Exécuter le script de collecte

### Linux, macOS et Windows (Git Bash)

Exécutez la commande ci-dessous en remplaçant `<KEY>` par la clé reçue sur Discord.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Connexions lentes (`--lite`)

Une copie complète du micrologiciel peut faire de 500 Mio à 2 Gio selon le panneau. Si votre connexion est lente, ajoutez `--lite` pour recueillir un ensemble réduit d’environ 100 à 250 Mio comprenant les diagnostics matériels, les propriétés système, `etc/`, `framework/`, les HAL, WebView et les APK système essentiels.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Examiner l’archive localement avant l’envoi

Pour examiner l’archive sur votre ordinateur avant tout envoi, lancez le script sans option d’envoi et ajoutez `--split-mb 0`. Il écrira ainsi un seul fichier `.tar`, même si l’archive est volumineuse.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

L’archive `.tar` contient `probe/*.txt` et d’autres archives (`probe/devicetree.tar.gz` et `fs/*.tar.gz` ou `fs/*.tar.zst`). La commande `tar -tf` sur l’archive principale ne liste donc que ces chemins de premier niveau. Extrayez-la dans un répertoire vide pour lire `probe/*.txt` (dont `dumpsys_*.txt`) et lister le contenu des archives imbriquées avant l’envoi.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Une fois le contenu vérifié, envoyez ce fichier `.tar` sans recueillir de nouveau les données du panneau et sans utiliser `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

La même commande `--retry-upload` permet de relancer un envoi qui a échoué à partir de l’archive locale existante, sans refaire la collecte sur le panneau. Chaque nouvel essai compte parmi les 5 tentatives de la clé.

## Configuration sous Windows (Git Bash)

N’exécutez pas `curl ... | bash` directement dans Windows PowerShell ou l’invite de commandes (`cmd.exe`). Windows PowerShell définit `curl` comme un alias de `Invoke-WebRequest` et ne fournit pas `bash`.

1. Installez **Git for Windows** (qui inclut Git Bash et `curl`) et **Android Platform-Tools** (`adb`) depuis une fenêtre PowerShell ou Terminal.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Ouvrez **Git Bash** depuis le menu Démarrer, puis utilisez cette fenêtre au lieu de PowerShell ou de `cmd.exe`.
3. Vérifiez que `adb devices` détecte votre panneau, puis exécutez la commande Linux/macOS/Git Bash indiquée plus haut.

Le Sous-système Windows pour Linux (WSL) fonctionne aussi. Le script utilise automatiquement le programme Windows `adb.exe` si `adb` n’est pas installé dans WSL.
