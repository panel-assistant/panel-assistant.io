---
title: Préparer le panneau
description: Activez le débogage avant d’ajouter un panneau et vérifiez que son WebView peut afficher votre tableau de bord.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Consultez d’abord la [page consacrée au matériel](/fr/hardware/) de votre panneau. Les étapes dépendent du modèle et du micrologiciel.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Les options pour les développeurs et le débogage sont activés

1. Sur la plupart des panneaux, ouvrez **Paramètres**, puis **À propos**. Appuyez sept fois sur **Numéro de build** jusqu’à ce que le panneau indique que vous êtes développeur.
2. Dans les paramètres, ouvrez **Options pour les développeurs**.
3. Pour installer avec un câble (la [méthode USB](/fr/install/install-over-usb/)), activez **Débogage USB**. Pour installer via votre réseau, activez **ADB réseau sur le port TCP 5555**.
4. Si l’écran du panneau vous demande d’autoriser la connexion, cochez **Toujours autoriser depuis cet ordinateur**, puis appuyez sur **Autoriser**. Home Assistant pourra ainsi installer et mettre à jour l’application du panneau.

Certains fabricants masquent ou renomment ces paramètres. Certaines versions du micrologiciel du Sonoff NSPanel Pro nécessitent d’abord [l’application mobile eWeLink ou un ordinateur avec adb](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access).

La page consacrée au matériel de votre modèle indique s’il dispose d’un interrupteur ADB réseau. Si l’accès réseau est indisponible, utilisez la méthode USB. Si la page indique que l’accès USB n’a pas non plus été vérifié, demandez des instructions au fournisseur avant l’installation.

Sur un Sonoff NSPanel Pro 120P, l’utilisation de l’USB peut effacer les applications et les paramètres du panneau. [Essayez donc d’abord la méthode réseau](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access).

La fonction Débogage sans fil d’Android avec association est un autre mode de connexion, que cet installateur ne prend pas en charge.

Vous n’avez besoin ni d’un accès root ni d’une adresse fixe pour l’installation. Panel Assistant suit le panneau même si son adresse change.

<a id="withdraw-the-approval"></a>

### Révoquer l’autorisation

Le panneau conserve l’autorisation même si vous supprimez l’application. Les versions récentes d’Android peuvent la supprimer après sept jours sans utilisation. Si Home Assistant a de nouveau besoin de cette autorisation, il vous la demandera.

Pour la révoquer sur la plupart des panneaux, ouvrez les **Options pour les développeurs** et sélectionnez **Révoquer les autorisations de débogage USB**. Cette action révoque les autorisations de tous les ordinateurs.

<a id="2-the-system-webview-is-current"></a>

## 2. Le WebView système est à jour

Le WebView système affiche votre tableau de bord. Une ancienne version peut laisser le tableau de bord vide ou partiellement affiché. L’assistant de configuration vous avertit si la version est trop ancienne.

Les installateurs réseau et USB peuvent tous deux demander une mise à jour vérifiée et compatible sur les panneaux pris en charge. Si la mise à jour n’aboutit pas, vous pouvez tout de même aller au bout de l’assistant de configuration du panneau. Home Assistant attend alors que le panneau puisse afficher votre tableau de bord. Pour réessayer, dans Home Assistant, accédez à **Paramètres**, **Système**, **Réparations**, ouvrez la réparation liée à la mise à jour du panneau et choisissez **Réessayer**.

Si la mise à jour ne peut pas s’installer, suivez le guide [Mettre à jour le WebView système](/fr/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Avant de rooter ou de reflasher un panneau

Panel Assistant ne roote ni ne reflashe les panneaux. Si vous le faites manuellement, certaines modifications sont irréversibles. Lisez d’abord les pages sur la [sauvegarde et la restauration du micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/) et sur [ce qui peut être sauvegardé](/fr/manage/updates-and-recovery/).
