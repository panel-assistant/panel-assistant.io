---
title: Sauvegarde et restauration du firmware
description: Sauvegardez via le réseau toutes les partitions sauf userdata d’un Tuya TPA10 ou d’un Electron WF1589T doté d’un accès root, et restaurez une partition avec rkdeveloptool.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Sauvegarde et restauration du firmware
  order: 3
---

Sauvegardez via votre réseau un **Tuya TPA10** ou un **Electron WF1589T** doté d’un accès root, sans câble USB. N’utilisez ces commandes sur aucun autre panneau.

Cette page ne fournit pas de procédure de sauvegarde complète pour les autres panneaux. Les [notes par panneau](#per-panel-notes) indiquent ce que l’on sait du NSPanel Pro, du Smatek S9E et des modèles Shelly. Si le panneau est bloqué, essayez d’abord la procédure [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Sauvegarder maintenant

La sauvegarde exclut `userdata`, qui contient vos applications, vos paramètres et vos fichiers.

1. [Installez adb et connectez-vous au panneau](/fr/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) via le réseau, sur le port TCP 5555. Le firmware ou le réglage **Laisser ADB désactivé** du panneau peut bloquer cette connexion.
2. Exécutez `adb shell su 0 id`. La commande doit afficher `uid=0`, ce qui confirme que vous disposez d’un accès root. Sinon, consultez la page du [TPA10](/fr/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) ou du [WF1589T](/fr/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Vérifiez que le panneau dispose d’assez d’espace libre pour sa plus grande partition, hors `userdata`.
4. Indiquez l’adresse de votre panneau sur la première ligne. Exécutez ensuite le script dans `bash` sous Linux ou macOS (sur Mac, tapez d’abord `bash`). Le script n’a pas été testé sous Windows.

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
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
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. Attendez la dernière ligne, qui commence par `all`. Sans elle, la sauvegarde est incomplète.
6. Conservez le dossier en lieu sûr.

Si le script s’arrête, lisez son dernier message. En cas d’échec de la copie, un fichier `.img` peut rester dans `/sdcard` sur le panneau. Supprimez-le une fois le problème résolu.

<a id="stop-unwanted-updates"></a>

## Arrêter les mises à jour indésirables

Suspendre les mises à jour vous prive aussi des correctifs de sécurité qu’elles contiennent. [Mettez ces correctifs en balance avec les accès que vous risquez de perdre](/fr/hardware/firmware/#firmware-updates-and-capabilities). Une sauvegarde ne garantit pas que vous pourrez revenir à une version antérieure ou rétablir l’accès.

Pour suspendre les mises à jour sur un **WF1589T**, commencez par [installer adb et vous connecter au panneau](/fr/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Désactivez ensuite son outil de mise à jour.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Pour le réactiver, définissez à nouveau `IP` si vous avez ouvert une nouvelle fenêtre de terminal, puis exécutez la commande suivante.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

Les mises à jour du **TPA10** passent par `com.smartos.xinch.hardware` et `com.smartos.xinch.setting`, qui gèrent aussi d’autres fonctions du panneau, notamment les boutons physiques. Laissez les deux activés, sauf si votre connexion adb est fiable et que vous disposez [d’une solution de remplacement pour les boutons](/fr/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Sinon, vous risquez de perdre l’accès au panneau.

Sur un **NSPanel Pro 86P ou 120P** sous `4.0.12`, ouvrez **Paramètres → À propos → Bloquer les mises à jour du firmware** sur le panneau.

Ce site ne fournit pas de procédure pour suspendre les mises à jour sur le NSPanel Pro Gen2 86, le Smatek S9E ou le Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Si vous devez un jour effectuer une restauration

Cette procédure s’applique uniquement au TPA10 et au WF1589T. Vous avez besoin d’un ordinateur portable et d’un câble USB.

:::danger
La restauration reste expérimentale. Personne n’a encore validé une récupération complète sur un panneau de réserve. Si possible, faites d’abord un essai sur un panneau de réserve. N’écrivez jamais `uboot`, `trust`, un chargeur ou une table de partitions, même à partir de votre propre sauvegarde.
:::

1. Vérifiez que vous disposez d’une sauvegarde complète de ce même panneau. Si vous n’en avez pas, [effectuez une sauvegarde](#back-up-now) si Android démarre encore. Si Android ne démarre plus et que vous n’avez pas de sauvegarde, arrêtez-vous.
2. [Configurez rkdeveloptool](#setting-up-rkdeveloptool) sur l’ordinateur portable.
3. Passez le panneau en mode Loader.
   - **Android démarre et ADB fonctionne via le réseau.** Exécutez la commande suivante. Si vous avez ouvert une nouvelle fenêtre de terminal, définissez d’abord `IP` avec l’adresse du panneau.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **Le TPA10 ne démarre pas ou ADB ne fonctionne pas via le réseau.** Détachez le panneau de son socle mural. Maintenez le **bouton physique en bas à droite** enfoncé tout en branchant **uniquement l’alimentation USB-C**. N’appuyez pas sur le bouton encastré dans le petit trou. Un port USB insuffisamment alimenté peut faire démarrer le panneau en mode Maskrom avec un écran noir.
   - **Le WF1589T ne démarre pas ou ADB ne fonctionne pas via le réseau.** Arrêtez-vous ici. Ce guide ne permet pas de passer ce panneau en mode Loader.

4. Une fois le panneau connecté à l’ordinateur portable par USB, vérifiez le mode.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Poursuivez uniquement si la commande affiche ce seul panneau, en mode `Loader`. Si elle indique `Maskrom`, n’exécutez pas `db`, `wl`, `wlx`, `gpt`, `ul` ou `ef`. L’écriture dans ce mode nécessite un fichier de chargeur qui n’a pas encore été trouvé et testé pour ces panneaux.

5. Lisez les [notes](#per-panel-notes) sur votre panneau. Vérifiez le nom de la partition et assurez-vous que l’image provient bien de la sauvegarde de cette partition sur ce même panneau.

   Cet exemple, à exécuter dans le dossier de sauvegarde, restaure `boot`.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Si l’écriture échoue, ne redémarrez pas le panneau. Écrivez toujours par nom de partition avec `wlx`. N’utilisez pas `wl` pour écrire sur le disque entier, car les données risquent de se retrouver au mauvais endroit.

<a id="reference"></a>

## Référence

<a id="setting-up-rkdeveloptool"></a>

### Configurer rkdeveloptool

1. Préparez votre ordinateur.
   - **macOS** — Exécutez `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian ou Ubuntu)** — Exécutez `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows** — Installez [WSL2](https://learn.microsoft.com/windows/wsl/about) et [`usbipd-win`](https://github.com/dorssel/usbipd-win). Transférez la connexion USB du panneau à Linux avec `usbipd bind`, puis `usbipd attach --wsl`. Dans WSL2, exécutez la commande Linux ci-dessus.
2. Compilez l’outil.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Notes par panneau

**Tuya TPA10** (rk3566, Android 11, eMMC de 7,28 Go `mmcblk2`)

- Pour accéder à Android Recovery, maintenez le **bouton physique en bas à droite** enfoncé en mettant le panneau sous tension depuis le **socle mural**.
- N’effacez jamais `vendor_storage`. Cette partition contient `tuya.uuid`, `tuya.key`, `tuya.fwkey` et `tuya.cmiit`.
- Ne mélangez jamais les images `boot`, `dtbo` et `vbmeta` de révisions matérielles différentes, comme M2E et M3.

**Electron WF1589T** (rk3576, Android 14, eMMC de 58,24 Go `mmcblk1`)

- Son point de test Maskrom n’a pas encore été localisé.

**Smatek S9E** (rk3566, Android 11)

- Essayez `adb connect <ip>:5555` avant de passer à l’USB. ADB via le réseau est activé au démarrage sous `S9_Android_1.0.2` et `S9_Android_1.1.0`.
- Sous `1.0.2`, cinq démarrages interrompus ouvrent le mode de récupération. La version `1.1.0` supprime cette possibilité.
- Sous `1.1.0`, gardez plus de 100 Mo d’espace libre sur `/data`. En dessous de ce seuil, le panneau efface `/data` si le démarrage n’aboutit pas dans les 180 secondes.
- Débranchez l’alimentation secteur avant de connecter l’USB.
- N’effacez jamais `vendor_storage`, `security`, `trust` ou `baseparameter`. `vendor_storage` contient l’état enregistré des relais.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 et D1, Android 11)

- Shelly ne publie aucune image de récupération complète et cinq cycles d’alimentation n’ouvrent pas le mode de récupération sur le X2i.
- Ne vous fiez pas à une sauvegarde du X2i obtenue par lecture USB en mode Loader. Au-delà des 32 premiers Mio, la lecture ne renvoie que des octets de remplissage, sans signaler d’erreur.
- N’écrivez jamais `security` ou `trust` à partir d’un autre panneau.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) et **Gen2 86** (RK3326-S, Android 11)

N’utilisez pas `rkdeveloptool`. Sur un 86P ou un 120P qui démarre encore sous Android, [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) de seaky permet d’installer les mises à jour officielles de Sonoff. Son utilisation n’est documentée ni pour la restauration d’une sauvegarde ni pour le Gen2 86.

- **Mise à jour via le réseau** — Sur un panneau doté d’un accès root, suivez la procédure [Flasher un panneau](/fr/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440), testée sur un 120P jusqu’à la version `4.4.0`. Pour une version plus récente, faites d’abord un essai sur un seul panneau que vous pouvez récupérer.
- **Utilisez le firmware prévu pour le modèle exact.** Chez un propriétaire, une mise à jour destinée au 120P a passé la vérification sur ce qui semble avoir été un 86P, puis [le panneau est revenu à la version précédente](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky avertit qu’une mise à jour Sonoff peut échouer à l’installation ou empêcher [une autre variante du T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) de démarrer.
- **Ne passez pas de la version 3.5.0 ou ultérieure à une version antérieure à 3.0.0.** Seaky [met en garde contre cette opération et recommande de ne jamais la tenter](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Ne comptez pas sur le panneau pour refuser un paquet plus ancien.
- **N’effacez jamais** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` ou `vendor_storage`. Ces partitions contiennent des données d’identité et d’étalonnage. Effacer `vendor_storage` bloque le panneau [sur l’écran d’usine en chinois avec un code QR](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Ne flashez jamais un fichier `.gbl` EFR32MG21 de Gen 1** sur une radio EFR32MG24 de Gen 2.
- **Copie d’une partition** — Utilisez `dd` pour écrire dans un fichier sur le panneau, puis `adb pull`. Envoyer directement la sortie de `dd` via `adb shell` corrompt l’image.
- **Le mode développeur et l’accès root sont permanents**, même après une réinitialisation d’usine. Les panneaux dotés d’un accès root et enregistrés auprès d’eWeLink [perdent aussi définitivement certaines fonctions cloud](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Panneau bloqué sur l’écran du code QR** — Installez un lanceur via adb et connectez-vous au Wi-Fi. Rouvrez l’application eWeLink du panneau et [appuyez plusieurs fois sur **Activer**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Couper l’alimentation cinq fois à l’apparition du logo Sonoff rétablit les paramètres d’usine du panneau.** Le panneau revient à son firmware de récupération, souvent la version livrée à l’origine. (tickets roottool [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) et [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Boucle de redémarrage en mode de récupération sur un 86 PW** — Via USB, un propriétaire a exécuté `adb reboot sideload`, puis `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Il [indique que cette opération a débloqué le panneau](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). On ne sait pas si l’environnement de récupération a installé l’application.
- **Échec de la vérification d’une mise à jour** — Vérifiez l’espace libre et assurez-vous que le bon fichier a été copié en entier. Si la vérification échoue toujours avec un fichier correct, il peut s’agir [d’un certificat système supprimé ou d’une défaillance du stockage](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Le panneau redémarre en boucle, le rétroéclairage s’allume puis s’éteint et le mode de récupération ne répond pas.** Le stockage est probablement hors service. La récupération est alors [généralement impossible](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Reflashage brut** — Cette opération utilise RKDumper et Rockchip AndroidTool par USB en mode Maskrom. Le PX30 nécessite un changement de pilote USB. ([ticket roottool 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [ticket tools 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
