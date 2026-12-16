---
title: Sauvegarde et restauration du firmware
description: Sauvegardez via le réseau chaque partition d’un panneau mural Rockchip disposant d’un accès root, et restaurez une partition en mode Loader avec rkdeveloptool.
sourceCommit: f49bf12954ed3e89e5e32d635b4bbcb06095cf9b
sidebar:
  label: Sauvegarde et restauration du firmware
  order: 3
---

Le Tuya TPA10 et l’Electron WF1589T ne proposent pas la combinaison habituelle des boutons de volume et d’alimentation pour accéder au mode de récupération Android. Les guides standard qui commencent par « maintenez Volume bas et Alimentation enfoncés » ne s’appliquent donc pas : ces panneaux utilisent à la place le protocole Loader de Rockchip. Si votre panneau reste bloqué sur un écran noir, une application figée ou une boucle de démarrage, consultez d’abord [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/) avant d’intervenir sur les partitions.

La sauvegarde d’une partition s’effectue en lecture seule, mais peut être volumineuse. Elle passe par le réseau sans changement de mode, nécessite un accès root et stocke temporairement chaque image sur le stockage partagé du panneau ([Sauvegarder maintenant](#sauvegarder-maintenant)). Avant de commencer, vérifiez que le panneau dispose d’assez d’espace libre pour sa plus grande partition. La restauration est plus complexe, nécessite un câble USB et un ordinateur portable, et reste expérimentale tant qu’une récupération de bout en bout n’a pas été validée sur un appareil de réserve.

La procédure normale en mode Loader utilise `rkdeveloptool`, un outil open source et multiplateforme. Les anciens outils du fabricant (`RKDevTool` et `AndroidTool`) sont des interfaces graphiques réservées à Windows ; `rkdeveloptool` fonctionne sous Linux, macOS ou Windows via WSL2. Le Sonoff NSPanel Pro utilise des outils distincts propres au modèle, décrits dans les [Notes par panneau](#notes-par-panneau).

:::note
Les commandes ci-dessous s’appliquent uniquement aux agencements des TPA10 et WF1589T dotés d’un accès root, consignés dans les [Notes par panneau](#notes-par-panneau). Ne les utilisez pas sur un ZHICAI SMT1019 ou ZX-SMT156 sans accès root, sur un Shelly Wall Display ou sur un profil Generic non caractérisé. Les étapes de restauration n’ont pas fait l’objet d’un test de blocage et de restauration, et la récupération en mode Maskrom n’est pas documentée, car aucun fichier de chargeur vérifié propre au modèle n’a été établi.
:::

## Sauvegarder maintenant

Lisez chaque partition directement depuis le panneau en fonctionnement, via le réseau. Ces commandes n’écrivent pas dans les partitions et ne changent pas le mode de démarrage. Avant de commencer, vérifiez que vous disposez d’un accès root par la méthode `su 0` décrite dans ce guide et que vous pouvez vous connecter à l’adresse du panneau avec [adb](https://developer.android.com/tools/adb) sur le port TCP 5555. Le micrologiciel ou le réglage **Laisser ADB désactivé** (**Keep ADB off** en anglais) peut maintenir ADB réseau désactivé. Si ces conditions sont remplies, la sauvegarde ne nécessite pas de câble USB.

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
[ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
while read -r name dev extra; do
  case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
  [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
done < inventory.txt || exit 1
while read -r name dev; do
  echo "backing up $name ($dev)"
  size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
    || { echo "could not read the size of $name; stop"; exit 1; }
  size=$(printf '%s' "$size" | tr -d '\r\n')
  case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
  adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
    || { echo "reading $name failed; stop"; exit 1; }
  adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
    || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
  [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
    || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
  mv "./$name.img.part" "./$name.img" || exit 1
  adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
    || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
done < inventory.txt || exit 1
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

Conservez le dossier en lieu sûr. Capturez ensuite les 8 premiers MiB de l’eMMC pour compléter les informations sur l’agencement de démarrage. Le fichier local ne prend son nom définitif qu’après la vérification de sa taille. Si la suppression de la copie temporaire sur le panneau échoue après cette vérification, le fichier local reste complet. Ce début brut de la mémoire flash ne convient pas comme MiniLoader Rockchip. Ne le transmettez pas à `rkdeveloptool db`.

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**Ce que vous venez de sauvegarder.** Chaque partition nommée est incluse, avec une taille vérifiée d’après la valeur indiquée par `blockdev --getsize64`. Cela comprend le chargeur de démarrage (`uboot`, `trust`, `security`), le système (`boot`, `recovery`, `super` et les autres partitions) et vos données (`userdata`, qui peut être très volumineuse). Le script crée un nouveau dossier horodaté à chaque exécution et laisse intactes les sauvegardes précédentes. Il refuse tout inventaire incomplet ou dont une entrée ne correspond à aucun périphérique bloc. Il s’arrête à la première partition qu’il ne peut pas lire, transférer ou vérifier par sa taille. Le fichier local en `.part` ne prend son nom définitif qu’une fois sa taille vérifiée. En cas d’échec sur une partition, la copie sur le panneau est conservée si elle existe. Supprimez-la de `/sdcard` après avoir résolu le problème. La sauvegarde des partitions est complète uniquement si le script affiche sa dernière ligne. Ces commandes nécessitent la méthode vérifiée `su 0` sur le TPA10 ou le WF1589T. La famille du SoC ne garantit pas à elle seule un accès root. Le NSPanel Pro utilise des [outils propres au modèle](#notes-par-panneau).
:::

<span id="stop-unwanted-updates"></span>

## Arrêter les mises à jour indésirables

Décidez s’il convient de reporter une mise à jour du fabricant à l’aide des [recommandations sur la sécurité et les capacités du firmware](/fr/hardware/firmware/#firmware-updates-and-capabilities). Une sauvegarde seule ne prouve pas que vous puissiez revenir à une version antérieure ou rétablir l’accès. Si vous choisissez de suspendre les mises à jour automatiques sur un **WF1589T**, la commande ci-dessous désactive son outil de mise à jour ; `pm enable` le réactive :

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
L’application de mise à jour varie selon le panneau. Le **WF1589T** utilise `com.elclcd.otaupdater` ; le **TPA10** n’a pas d’outil de mise à jour dédié, surveillez donc les mises à jour envoyées par Tuya. Consultez les [Notes par panneau](#notes-par-panneau).
:::

## Si vous devez un jour effectuer une restauration

La restauration écrit sur le panneau : contrairement à la sauvegarde, elle nécessite donc un **câble USB relié à un ordinateur** et le programme `rkdeveloptool`. Apportez un ordinateur portable près du panneau ; vous devrez peut-être décrocher le panneau du mur pour accéder au port USB. La configuration initiale, à effectuer une seule fois, est décrite dans [Configurer rkdeveloptool](#configurer-rkdeveloptool). Vérifiez le modèle du panneau et la sauvegarde. Vérifiez aussi si Android démarre encore et si vous pouvez vous connecter via ADB réseau.

1. **Quel panneau ?** Pour un NSPanel Pro 86P ou 120P, utilisez les [outils propres au modèle](#notes-par-panneau) ; `rkdeveloptool` n’est pas la méthode à utiliser dans ce cas. Pour un TPA10 ou un WF1589T, continuez.
2. **Disposez-vous d’une sauvegarde vérifiée**, avec la taille de chaque fichier comparée à la valeur de `blockdev --getsize64` ? Sinon, arrêtez-vous et effectuez-en une d’abord. Suivez les étapes de sauvegarde en lecture seule ci-dessus.
3. **Android démarre-t-il encore ?** Si oui et que vous pouvez vous connecter via ADB réseau, utilisez la procédure prise en charge en mode Loader ci-dessous : `adb reboot loader`, confirmez `Loader` avec `rkdeveloptool ld`, restaurez par nom de partition avec `wlx`, puis redémarrez avec `rd`.
4. **Si Android ne démarre pas**, arrêtez-vous. L’accès au mode Maskrom par le matériel reste à vérifier sur le TPA10 et le WF1589T. Ce guide ne donne donc aucune procédure pour activer ce mode. Un appareil déjà en mode Maskrom apparaît dans la liste de `rkdeveloptool ld`. Toute écriture depuis ce mode nécessite un MiniLoader vérifié pour le modèle et la mémoire de l’appareil. Aucun panneau documenté ici ne dispose d’un tel fichier. Limitez-vous à l’observation. Exécutez `ld` pour confirmer le mode et n’exécutez pas `db`, `wl`, `wlx`, `gpt`, `ul` ou `ef`. L’écriture en mode Maskrom sort du cadre de ce guide, même avec un chargeur validé sur un appareil de réserve.

**Android démarre et vous pouvez vous connecter via ADB réseau.** Passez en mode Loader via cette connexion, puis réécrivez la partition via USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Poursuivez uniquement si `ld` affiche un seul appareil, que cet appareil est bien ce panneau et qu’il est en mode `Loader`. Confirmez aussi le nom de la partition et vérifiez que l’image correspond à la sauvegarde vérifiée de cette partition sur ce même panneau. Redémarrez uniquement si l’écriture réussit. Si elle échoue, laissez le panneau en mode Loader et réessayez avec la même image.

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Le panneau ne démarre pas.** Arrêtez-vous ici. La méthode d’entrée en mode Maskrom reste à vérifier sur le TPA10 et le WF1589T. Si un panneau est déjà dans ce mode, `rkdeveloptool ld` permet de le voir dans la liste. Toute écriture en mode Maskrom nécessite d’abord un MiniLoader valide pour le modèle et la mémoire de l’appareil. Pour ces panneaux, ce fichier reste à obtenir et à tester lors d’une restauration.

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Le fichier brut `idb_head.img` capturé pendant la sauvegarde ne remplace pas un MiniLoader Rockchip. Ne le renommez pas en `loader.bin` et ne le transmettez pas à `rkdeveloptool db`. Tant qu’un chargeur n’a pas été extrait ou obtenu, authentifié et validé sur un appareil de réserve, seule la procédure de restauration ci-dessus en mode Loader, activé par voie logicielle, est documentée.
:::

## Référence

Tout ce qui suit fournit du contexte et des informations de référence ; vous n’en avez pas besoin pour effectuer une sauvegarde.

### Configurer rkdeveloptool

Nécessaire uniquement pour la [restauration](#si-vous-devez-un-jour-effectuer-une-restauration). `rkdeveloptool` est le remplaçant open source des anciens outils Rockchip réservés à Windows. Il communique avec le panneau par USB via [libusb](https://libusb.info), et fonctionne donc sur l’ordinateur portable que vous possédez déjà :

| Votre ordinateur  | Fonctionne ?                                                   | Méthode                                                                                                                                                                                                        |
| ----------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS             | Oui                                                            | `brew install automake autoconf libusb`, puis compilez comme indiqué ci-dessous                                                                                                                                |
| Windows           | Oui, via [WSL2](https://learn.microsoft.com/windows/wsl/about) | Installez [`usbipd-win`](https://github.com/dorssel/usbipd-win), puis utilisez `usbipd bind` et `usbipd attach --wsl` pour confier le périphérique USB à Linux, et compilez comme indiqué ci-dessous dans WSL2 |
| Linux             | Oui, nativement                                                | Compilez comme indiqué ci-dessous ; la règle udev `99-rk-rockusb.rules` accorde l’accès USB                                                                                                                    |
| Windows, en natif | Anciens outils uniquement                                      | L’ancienne interface graphique `RKDevTool.exe` et un pilote spécial. Évitez cette solution et utilisez plutôt WSL2                                                                                             |

Compilez-le avec les mêmes commandes sur toutes les plateformes :

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

#### Docker sur un hôte Linux

Sur un hôte Linux, vous pouvez l’exécuter depuis un conteneur au lieu de le compiler :

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

Docker Desktop sous macOS et Windows ne peut pas accéder à l’USB, car il s’exécute dans une machine virtuelle ; la méthode par conteneur est donc réservée à Linux.

:::note
Avec une connexion ADB réseau opérationnelle sur le port TCP 5555, vous pouvez sauvegarder un panneau doté d’un accès root et passer en mode Loader sans USB. Les étapes avec `rkdeveloptool` nécessitent une connexion USB et un ordinateur portable près du panneau.
:::

### Commandes de rkdeveloptool

D’après l’aide de l’outil lui-même ; exécutez `rkdeveloptool -h` pour confirmer les commandes de votre version compilée :

| Commande                           | Fonction                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | lister les appareils connectés et indiquer si chacun est en mode `Loader` ou `Maskrom`                                    |
| `rfi` / `rid` / `rcb`              | lire les informations sur la mémoire flash, son identifiant et sa capacité                                                |
| `ppt`                              | afficher la table des partitions (noms, [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) de début et taille) |
| `rl <BeginSec> <SectorLen> <File>` | **lire** une plage de LBA dans un fichier (sauvegarde côté hôte)                                                          |
| `wl <BeginSec> <File>`             | écrire un fichier à une adresse LBA brute (avancé)                                                                        |
| `wlx <PartitionName> <File>`       | **écrire** un fichier dans une partition nommée (restauration, le choix le plus sûr)                                      |
| `db <Loader>`                      | charger un chargeur sur un appareil en mode **Maskrom**                                                                   |
| `ul <Loader>`                      | mettre à jour le chargeur stocké en mémoire flash                                                                         |
| `gpt <table>`                      | écrire une table de partitions [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)                                  |
| `ef`                               | effacer la mémoire flash                                                                                                  |
| `rd [subcode]`                     | réinitialiser (redémarrer) l’appareil                                                                                     |

### Pourquoi ces panneaux nécessitent des étapes particulières

Les TPA10 et WF1589T sont des SoC [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (rk3566 et rk3576) qui démarrent depuis une [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Cette description ne s’applique pas à tous les panneaux pris en charge. Sur ces deux modèles, les conseils habituels pour Android ne fonctionnent pas, car :

- **Il n’y a pas de boutons.** Les guides qui indiquent « maintenez Volume bas et Alimentation enfoncés pour accéder à [fastboot](https://en.wikipedia.org/wiki/Fastboot) ou au mode de récupération » ne peuvent pas s’appliquer.
- **Il ne s’agit pas de fastboot.** Rockchip utilise son propre protocole USB, _rockusb_, avec deux [modes de flashage](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) :
  - **Loader**, activé par voie logicielle avec `adb reboot loader`, sans boutons. Les restaurations normales utilisent ce mode.
  - **Maskrom**, un mode de secours dans la ROM de la puce, qui fonctionne même si le chargeur de démarrage a été effacé. Il démarre sans RAM initialisée : un MiniLoader valide propre au modèle est donc nécessaire avant d’accéder aux partitions. Le début brut de l’eMMC n’est pas ce chargeur, et ce guide ne fournit pas de procédure d’écriture depuis Maskrom.

Articulation des modes :

- **Android en fonctionnement.** Avec un accès root et une connexion ADB réseau opérationnelle, vous pouvez sauvegarder les partitions en lecture seule sans changer de mode. Via cette connexion, `adb reboot loader` fait passer le panneau en mode Loader.
- **Mode Loader.** `rkdeveloptool ld` indique `Loader`. `wlx` restaure une partition nommée, et `rkdeveloptool rd` permet de revenir à Android.
- **Mode Maskrom.** Accessible uniquement par voie matérielle : le trou du TPA10 n’est qu’une possibilité et le point de test du WF1589T n’a pas été localisé. `ld` indique le mode et n’écrit rien. Toute écriture (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) nécessite un MiniLoader vérifié propre au modèle, qui n’a pas été obtenu ; elle n’est donc pas documentée ici.

**Loader est le seul mode depuis lequel ce guide permet une restauration.** Pour y accéder par la méthode logicielle décrite ici, Android doit démarrer et la connexion ADB réseau doit fonctionner. Effectuez une sauvegarde pendant que le panneau fonctionne et que vous y avez encore accès. La récupération en mode Maskrom nécessite toujours un fichier de chargeur vérifié qui fait défaut.

<span id="per-panel-notes"></span>

### Notes par panneau

Les tables de partitions ont été lues sur des appareils en fonctionnement.

**Tuya TPA10** (rk3566, Android 11, eMMC de 7.28 GB `mmcblk2`). Accès root avec `su 0`. Port USB-C. Partitions : `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Si ADB est indisponible, détachez le panneau du socle mural, maintenez le **bouton physique en bas à droite** et branchez **uniquement l’alimentation USB-C**. Le panneau passe en mode Loader Rockchip, utilisable avec `rkdeveloptool`. Un port USB insuffisamment alimenté peut faire passer l’appareil en mode Maskrom, écran éteint. Ne comptez pas sur le trou encastré. Maintenez le **bouton physique en bas à droite** en mettant le panneau sous tension depuis le **socle mural** pour ouvrir Android Recovery, d’où `adb reboot fastboot` permet d’accéder à fastboot. N’effacez jamais `vendor_storage` qui contient `tuya.uuid`, `tuya.key`, `tuya.fwkey` et `tuya.cmiit`. Ne flashez jamais un ensemble `boot`, `dtbo` et `vbmeta` incompatible entre révisions matérielles du TPA10, comme M2E et M3.

**Electron WF1589T** (rk3576, Android 14, eMMC de 58.24 GB `mmcblk1`). Accès root avec `su 0`. Outil de mise à jour `com.elclcd.otaupdater`. Point de test Maskrom pas encore localisé. Partitions : `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Smatek S9E** (rk3566, Android 11). ADB réseau sur le port TCP 5555 est activé au démarrage sous `S9_Android_1.0.2` et `S9_Android_1.1.0`. Essayez donc `adb connect <ip>:5555` avant une récupération par USB. U-Boot `1.0.2` conserve le déclencheur de récupération `smatekrepair`/`user_reboot_count` après cinq démarrages interrompus. **U-Boot `1.1.0` supprime `smatekrepair`**. En `1.1.0`, `/system/bin/storage_detection.sh` écrit `--wipe_data` dans `/cache/recovery/command` et redémarre en mode de récupération si l’espace libre sur `/data` reste sous 100 MB et si le démarrage n’aboutit pas sous 180 s. Gardez donc une marge d’espace libre. Débranchez l’alimentation secteur avant de connecter l’USB-OTG. N’effacez jamais `vendor_storage` (qui contient l’état des relais `ralaysave`), `security`, `trust` ou `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`, Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly ne publie pas d’images de récupération complètes et officielles pour Rockchip. L’U-Boot du X2i/V2 ne comporte pas le déclencheur de récupération `smatekrepair` après cinq cycles d’alimentation. **Piège de la lecture à partir de 32 MiB.** En mode Loader Rockchip via USB, le X2i (`Jenna`) renvoie silencieusement des octets de remplissage `0xCC` pour chaque secteur à partir de l’adresse LBA absolue `65536` (`32.0 MiB`) tout en signalant un code de sortie 0. Cela tronque `boot` (qui commence à l’adresse LBA `51200`) après 7 MiB et corrompt les copies de `recovery`, `super`, `stback` et `userdata`. Vérifiez toujours les signatures binaires et la structure des images même si la commande réussit, et n’écrivez jamais `security` ou `trust` d’un appareil sur un autre.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) et **Gen2 86** (RK3326-S, Android 11). Utilisez les outils reconnus de seaky plutôt que `rkdeveloptool` : [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) et [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), qui inclut la restauration du micrologiciel. Les principaux éléments proviennent de l’analyse du micrologiciel et des discussions dans les tickets de seaky.

- **N’effacez jamais les partitions d’identité ou d’étalonnage.** Gardez `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` et le stockage fabricant Rockchip `vendor_storage` (`/dev/vendor_storage`). Dans `vendor_storage`, l’emplacement **7** contient la chaîne de licence (les éléments 4 et 5 sont les deux adresses MAC), l’emplacement **8** l’identifiant produit (`SN-RKPX30-NSP-01`), l’emplacement **11** l’état des relais conservé au démarrage sur la Gen2 et l’emplacement **15** le compteur de cinq démarrages de `smatekrepair`. Effacer `vendor_storage` amène le panneau à démarrer sur l’écran de QR code d’usine en chinois. Ne copiez jamais les partitions à partir de la sortie standard de `adb shell dd`. Le pseudo-terminal transforme `\n` en `\r\n` et corrompt l’image. Écrivez toujours dans un fichier avec `dd`, puis transférez-le avec `adb pull`. Ne flashez jamais de fichiers `.gbl` EFR32MG21 de Gen1 sur une radio EFR32MG24 de Gen2. ([Ticket 1 de roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Récupérer le panneau depuis l’écran QR sans reflasher :** installez un lanceur via adb, connectez-vous au Wi-Fi, rouvrez l’application eWeLink du panneau et appuyez quelques fois sur **Activate**. La licence est à nouveau provisionnée en ligne et le panneau redevient fonctionnel. ([ticket roottool 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Cinq cycles d’alimentation** (coupez l’alimentation à l’apparition du logo de démarrage Sonoff, cinq fois) rétablissent les paramètres d’usine du panneau avec le firmware de sa _partition de récupération_, qui correspond souvent à la version livrée à l’origine. Par exemple, un appareil en version 2.3 revient à la version 1.7, car les mises à niveau à distance ne sont pas écrites dans la partition de récupération. ([tickets roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) et [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Aucun retour à une version antérieure** (une restriction OTA d’Android). **Le mode développeur et l’accès root sont permanents** et persistent après une réinitialisation d’usine ; les appareils disposant d’un accès root enregistrés auprès d’eWeLink perdent également définitivement certaines fonctions cloud. ([ticket roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Signes d’une eMMC hors service :** une boucle de démarrage où le rétroéclairage s’allume puis s’éteint et où le mode de récupération ne répond pas, ou un échec de vérification lors du flashage d’un fichier dont le bon fonctionnement est établi. Chacun de ces signes indique une défaillance de l’eMMC (ou un certificat système supprimé) et la récupération est généralement impossible. ([tickets roottool 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) et [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Un reflashage brut utilise **RKDumper et Rockchip AndroidTool** par USB en mode Maskrom ; le PX30 nécessite un ajustement du pilote USB. En mode de récupération, adb identifie le panneau comme `product/model/device = px30_evb`, affiché sous la forme `rockchipplatform … recovery`. ([ticket roottool 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [ticket tools 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Boucle de redémarrage en mode de récupération sur un NSPanel Pro 86 PW.** Un propriétaire a signalé une boucle après ce qui semblait être une mise à jour automatique. Le panneau connecté en USB apparaissait avec l’état `recovery` dans la sortie de `adb devices -l`. Selon le propriétaire, le panneau est sorti de la boucle après l’exécution de `adb reboot sideload`, puis de `adb sideload nspanel-pro-tools-2.1.0-release.apk`. On ne sait pas si l’environnement de récupération a installé l’APK. ([Témoignage du propriétaire sur la récupération](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Utilisez le micrologiciel prévu pour le modèle exact.** Un propriétaire indique qu’une mise à jour destinée au 120P a passé la vérification sur son NSPanel Pro, qui était apparemment un 86P. Pendant l’installation, l’environnement de récupération a annulé les modifications apportées par la mise à jour. Seaky avertit également que, sur une autre variante du T6E, une mise à jour Sonoff peut échouer à l’installation ou empêcher l’appareil de démarrer. ([Témoignage sur l’annulation de la mise à jour 120P](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [discussion sur le micrologiciel du T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))
- **Mise à jour OTA par le réseau local avec `uncrypt`, panneau au mur.** Puisque `/data` n’est pas chiffré, un panneau doté d’un accès root peut appliquer les ZIP OTA d’origine par ADB réseau sans USB. Exécutez `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, écrivez `--update_package=@/cache/recovery/block.map` dans `/cache/recovery/command`, puis exécutez `reboot recovery`. Le passage de `3.x` à `4.0.12`, puis à `4.9.x`, conserve `/data`, ADB et Panel Assistant. Voir le [guide du micrologiciel du NSPanel Pro](/fr/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).

### Consignes de sécurité

- Restaurez par **nom** de partition (`wlx`), et non par secteur brut, pour éviter les erreurs de décalage manuel. Confirmez le nom exact de la partition, l’image et le modèle du panneau avant toute écriture.
- Évitez les écritures brutes du disque entier (`wl` au secteur 0). Elles se heurtent à une particularité de rockusb liée à un décalage de `0x2000` secteurs ; limitez-vous à `wlx` et `rl` par partition.
- N’écrivez pas `uboot`, `trust`, un chargeur ou une table de partitions sans une sauvegarde vérifiée, un MiniLoader authentifié propre au modèle et un plan de restauration déjà validé sur un appareil de réserve.
- Si vous le pouvez, faites une répétition de la restauration sur un appareil de réserve avant de l’effectuer sur un panneau installé dans un mur.

### Points restant à éclaircir

Votre aide est souhaitée pour :

- Confirmer l’**accès au mode Maskrom** pour chaque panneau : déterminer si le trou du TPA10 sert à la réinitialisation ou au mode Maskrom, et où se trouve le point de test du WF1589T.
- Documenter comment obtenir ou extraire le **fichier de chargeur** pour chaque panneau, l’unique prérequis au secours en mode Maskrom.
- Effectuer, sur un appareil de réserve, un **test de bout en bout où l’appareil est rendu inutilisable puis restauré**, pour valider les étapes de restauration.
