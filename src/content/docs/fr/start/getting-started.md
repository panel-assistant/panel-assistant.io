---
title: Premiers pas
description: En quelques minutes, passez d’un panneau mural Android non configuré à votre tableau de bord Home Assistant, guidé à chaque étape par Home Assistant.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Il vous faut Home Assistant 2026.8.3 ou ultérieur et un panneau mural ARM sous Android 8.0 ou une version plus récente, avec un accès au débogage. Vérifiez d’abord votre modèle dans le [guide des panneaux](/fr/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Installer l’intégration

- **2026.11 ou ultérieur :** ouvrez **Paramètres**, puis **Marketplace** et installez Panel Assistant. Redémarrez si vous y êtes invité.
- **2026.8.3 à 2026.10 :** [installez l’intégration via HACS](/fr/home-assistant/custom-integration/), puis redémarrez Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Activer le débogage

1. Sur la plupart des panneaux, ouvrez **Paramètres**, puis **À propos**, et appuyez sept fois sur **Numéro de build**.
2. Dans **Paramètres**, ouvrez **Options pour les développeurs**.
3. Pour l’USB, activez le **débogage USB**. Pour une installation sur le réseau, activez plutôt **ADB via le réseau sur le port TCP 5555**.
4. Sur un Sonoff NSPanel Pro neuf, ouvrez au moins une fois l’application eWeLink intégrée au panneau avant l’installation.

Certains panneaux n’ont pas d’option pour activer ADB via le réseau. Consultez la [fiche technique de votre modèle](/fr/hardware/) pour trouver une autre méthode. Si l’accès réseau est impossible, utilisez l’USB après avoir vérifié que votre modèle prend en charge le débogage USB et dispose d’un port USB de données. Voir [Préparer le panneau](/fr/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Ajouter le panneau

Dans Home Assistant, allez dans **Paramètres**, **Appareils et services**, **Ajouter une intégration**, puis choisissez **Panel Assistant**.

<a id="over-usb"></a>

### Par USB

Vous pouvez configurer un panneau neuf avant de le fixer au mur. Si le panneau est raccordé au secteur, coupez le courant au disjoncteur avant de le décrocher du mur. Laissez le disjoncteur coupé tant que le panneau est connecté à un ordinateur.

Utilisez un ordinateur équipé de Chrome, d’Edge ou d’un autre navigateur basé sur Chromium, ainsi qu’un câble USB de données. Sur un Sonoff NSPanel Pro 120P, l’installation par USB peut effacer les applications et les paramètres du panneau. [Essayez d’abord l’installation sur le réseau](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access).

Avant ou après l’installation, connectez le panneau au Wi-Fi depuis son application Paramètres. Pour obtenir de l’aide, consultez [Installer par USB](/fr/install/install-over-usb/).

Choisissez **Installer par USB sur cet ordinateur**, puis **Ouvrir l’installateur USB**. Conservez la version recommandée et appuyez sur **Continuer**.

<div class="pa-steps" role="region" aria-label="Installer par USB, étape par étape" tabindex="0">
<figure>
<figcaption><span>1</span> Choisissez Installer par USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="L’étape Configurer un panneau dans Home Assistant propose Ajouter un panneau sur votre réseau ou Installer par USB sur cet ordinateur">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="L’étape Configurer un panneau dans Home Assistant propose Ajouter un panneau sur votre réseau ou Installer par USB sur cet ordinateur">
</figure>
<figure>
<figcaption><span>2</span> Branchez le panneau, appuyez sur Trouver mon panneau et sélectionnez-le dans la liste du navigateur</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="L’installateur USB vous demande de brancher le panneau et d’appuyer sur Trouver mon panneau">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="L’installateur USB vous demande de brancher le panneau et d’appuyer sur Trouver mon panneau">
</figure>
<figure>
<figcaption><span>3</span> Autorisez le débogage sur le panneau si cela vous est demandé</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="L’installateur USB attend que vous appuyiez sur Autoriser sur l’écran du panneau">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="L’installateur USB attend que vous appuyiez sur Autoriser sur l’écran du panneau">
</figure>
<figure>
<figcaption><span>4</span> Appuyez sur Installer</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="L’installateur USB prêt à lancer l’installation, avec un seul bouton Installer">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="L’installateur USB prêt à lancer l’installation, avec un seul bouton Installer">
</figure>
<figure>
<figcaption><span>5</span> Terminé</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="L’installateur USB confirme l’installation et ouvre la configuration du panneau">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="L’installateur USB confirme l’installation et ouvre la configuration du panneau">
</figure>
</div>

<a id="on-your-network"></a>

### Sur votre réseau

Utilisez cette méthode si le panneau est déjà au mur. Connectez-le à votre réseau depuis son application Paramètres. Relevez son adresse dans cette application si elle y figure, ou dans la liste des appareils connectés à votre routeur.

<div class="pa-steps" role="region" aria-label="Ajouter un panneau sur votre réseau, étape par étape" tabindex="0">
<figure>
<figcaption><span>1</span> Choisissez Ajouter un panneau sur votre réseau</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="L’étape Configurer un panneau dans Home Assistant propose Ajouter un panneau sur votre réseau ou Installer par USB sur cet ordinateur">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="L’étape Configurer un panneau dans Home Assistant propose Ajouter un panneau sur votre réseau ou Installer par USB sur cet ordinateur">
</figure>
<figure>
<figcaption><span>2</span> Indiquez l’adresse du panneau</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="L’étape Ajouter un panneau, avec l’adresse IP du panneau renseignée">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="L’étape Ajouter un panneau, avec l’adresse IP du panneau renseignée">
</figure>
<figure>
<figcaption><span>3</span> Choisissez une version si cela vous est demandé</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="L’étape Choisir une version, avec la version la plus récente en tête de liste">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="L’étape Choisir une version, avec la version la plus récente en tête de liste">
</figure>
<figure>
<figcaption><span>4</span> Autorisez le débogage si cela vous est demandé</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant attend que vous cochiez Toujours autoriser depuis cet ordinateur et appuyiez sur Autoriser sur le panneau. La procédure se poursuit automatiquement.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant attend que vous cochiez Toujours autoriser depuis cet ordinateur et appuyiez sur Autoriser sur le panneau. La procédure se poursuit automatiquement.">
</figure>
</div>

Si le panneau vous demande d’autoriser le débogage, cochez **Toujours autoriser depuis cet ordinateur** et appuyez sur **Autoriser**. Confirmez ensuite l’installation.

<a id="4-finish-the-setup-wizard"></a>

## 4. Terminer la configuration dans l’assistant

Après une installation sur le réseau, terminez la configuration sur le panneau ou ouvrez le lien de configuration proposé par Home Assistant. Pour ouvrir ce lien, utilisez un navigateur connecté au même réseau que le panneau. Si Home Assistant vous demande de vérifier à nouveau, terminez la configuration, puis sélectionnez **Valider** dans Home Assistant.

Après une installation par USB, suivez les instructions dans la fenêtre de l’installateur.

Le panneau utilise le compte Home Assistant avec lequel vous vous connectez. Si vous êtes déjà connecté à votre compte dans le navigateur, le panneau peut se connecter avec ce même compte. Pour que le panneau ait son propre compte, connectez-vous plutôt avec celui-ci.

<div class="pa-steps pa-steps--panel" role="region" aria-label="L’assistant de configuration du panneau, étape par étape" tabindex="0">
<figure>
<figcaption><span>1</span> Nommez le panneau</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="L’étape Nommer ce panneau, avec les champs ID du panneau et Nom convivial et des exemples d’identifiants d’entité">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="L’étape Nommer ce panneau, avec les champs ID du panneau et Nom convivial et des exemples d’identifiants d’entité">
</figure>
<figure>
<figcaption><span>2</span> Connectez-vous à Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="L’assistant propose de se connecter depuis ce navigateur ou sur le panneau, avec le compte Home Assistant que le panneau doit utiliser">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="L’assistant propose de se connecter depuis ce navigateur ou sur le panneau, avec le compte Home Assistant que le panneau doit utiliser">
</figure>
<figure>
<figcaption><span>3</span> Choisissez le tableau de bord et la pièce</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="L’assistant avec un tableau de bord et une pièce Home Assistant sélectionnés pour le panneau">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="L’assistant avec un tableau de bord et une pièce Home Assistant sélectionnés pour le panneau">
</figure>
<figure>
<figcaption><span>4</span> Activez le filtre d’entités si cela vous est demandé</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="L’assistant recommande le filtre d’entités pour ce panneau et affiche le nombre d’entités Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="L’assistant recommande le filtre d’entités pour ce panneau et affiche le nombre d’entités Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Tout est prêt</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="L’assistant confirme que le panneau est configuré et affiche le tableau de bord">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="L’assistant confirme que le panneau est configuré et affiche le tableau de bord">
</figure>
</div>

Si l’assistant affiche un avertissement concernant le moteur du navigateur du panneau, suivez le [guide WebView](/fr/hardware/guides/update-the-webview/). Vous pouvez aller au bout de l’assistant, mais Home Assistant attend que le panneau puisse afficher votre tableau de bord.
