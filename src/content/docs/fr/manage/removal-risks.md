---
title: Avant de retirer ha-paneld
description: Les conséquences du retrait de ha-paneld, les panneaux et versions du micrologiciel concernés par le risque de perdre tout accès aux paramètres Android et les vérifications à effectuer au préalable.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Le panneau est en panne ? Cette procédure de retrait nécessite un panneau en état de marche. Consultez [Remplacer un panneau en panne](/fr/manage/replace-a-panel/) avant de supprimer son entrée.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Votre panneau :</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Sur certains panneaux, le retrait rend impossible tout accès aux paramètres Android ou au débogage réseau depuis l’écran d’accueil du panneau. Pour réinstaller ha-paneld, vous devrez alors peut-être passer par une procédure de récupération, par exemple avec un compte du fabricant ou un ordinateur connecté par USB.
:::

1. Lisez la section consacrée à votre panneau : [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) ou [autres panneaux](#other-panels).
2. [Téléchargez une sauvegarde](/fr/manage/install-safety/#backed-up-before-app-updates). La désinstallation supprime les réglages de ha-paneld sur le panneau.
3. Dans Home Assistant, ouvrez **Paramètres → Appareils et services → Panel Assistant** et sélectionnez **Configurer** pour le panneau. Choisissez **Retirer de ce panneau** (**Retirer ha-paneld de ce panneau** dans la version 0.9).
4. Lisez l’avertissement, puis validez le formulaire.

Une fois le retrait terminé, le panneau disparaît de Home Assistant. Pour retirer aussi Panel Assistant, consultez [Retirer l’intégration](#removing-the-integration).

Après le retrait, ne redémarrez pas le panneau tant que vous avez encore besoin du débogage, par exemple pour réinstaller ha-paneld. Le micrologiciel du panneau risque de le désactiver.

La page de l’appareil correspondant au panneau comporte également un bouton **Retirer de ce panneau**. Rien ne change tant que vous n’avez pas [confirmé la correction](/fr/home-assistant/repairs/#retirer-panel-assistant-de-panneau) sous **Paramètres → Système → Corrections**.

Dans la version 1.0.7, la correction s’intitule **Retirer Panel Assistant de &lt;panel&gt;**. Dans la version préliminaire 1.1, elle s’intitule **Confirmer le retrait de Panel Assistant de &lt;panel&gt;**.

La suppression de l’entrée du panneau dans Home Assistant laisse ha-paneld installé. Avant de supprimer cette entrée, utilisez l’option de retrait décrite ci-dessus pour désinstaller l’application.

Si vous avez déjà supprimé l’entrée, ajoutez à nouveau le panneau dans Home Assistant, puis utilisez l’option de retrait décrite ci-dessus.

<a id="find-your-firmware-version"></a>

## Trouver la version de votre micrologiciel

Sélectionnez **Visiter** sur la page de l’appareil correspondant au panneau dans Home Assistant, puis ouvrez **Tableau de bord** et cherchez _Micrologiciel_. Sur un Sonoff, utilisez ce numéro, par exemple 4.0.12, et non celui de la _Version du produit_.

Sur un Shelly Wall Display, _Micrologiciel_ indique le numéro de version de Shelly à partir de la version 1.1.0-rc2 de l’application du panneau. Ce n’est pas le cas dans les versions antérieures. Sur un X2i, ouvrez **Paramètres → Général → À propos de l’appareil** dans l’application Paramètres de Shelly et relevez la **Version du micrologiciel**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

L’écran d’accueil eWeLink ne permet pas d’ouvrir les paramètres Android. La marche à suivre dépend de la [version du micrologiciel](/fr/hardware/panels/sonoff/#firmware-quirks-by-version).

**Micrologiciel 4.0.0 ou ultérieur**

1. Ouvrez F-Droid depuis le menu du panneau et installez un lanceur d’applications. Il s’agit d’une application qui répertorie les autres applications du panneau.
2. Ouvrez le lanceur depuis le même menu et vérifiez qu’il vous permet d’ouvrir les paramètres Android. Si ce n’est pas le cas, essayez un autre lanceur avant de retirer ha-paneld.

**Micrologiciel antérieur à 4.0.0**

Il n’y a ni boutique d’applications ni accès aux paramètres Android depuis le panneau.

- **Panneau lié à eWeLink :** avant le retrait, mettez le panneau à jour dans eWeLink vers la version 4.0.0 ou une version ultérieure, puis suivez les étapes ci-dessus. Si vous avez retiré ha-paneld sans faire la mise à jour, utilisez l’application eWeLink du téléphone pour réactiver le débogage. Dans les paramètres de l’appareil correspondant au panneau, appuyez sur _ID de l’appareil_ jusqu’à ce que le _Mode développeur_ apparaisse, puis activez-y ADB.
- **Panneau non lié ou _Mode développeur_ qui n’apparaît jamais :** il ne reste qu’à démarrer en mode de récupération avec un ordinateur connecté par USB. **Cette opération efface les applications et les paramètres du panneau.** Elle réinstalle aussi le micrologiciel de la partition de récupération, souvent une version plus ancienne.

Lier ultérieurement un panneau à un compte peut échouer. Pour connaître les étapes de récupération, consultez [Obtenir l’accès adb et root](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

L’écran d’accueil Shelly ne permet pas d’ouvrir les paramètres Android.

- **X2i :** avec les versions antérieures du micrologiciel, les options pour les développeurs se déverrouillaient depuis l’application Paramètres de Shelly. Un propriétaire signale que cette méthode ne fonctionne plus avec la version 2.8.4. Consultez [Déverrouiller le mode développeur](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Autres modèles Wall Display :** aucune méthode de ce type n’a été confirmée. Considérez le retrait comme irréversible, sauf si vous savez réactiver le débogage.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Pour ouvrir les options pour les développeurs, appuyez sept fois sur le numéro de version dans l’application Paramètres du panneau. Le débogage USB fonctionne via l’application de diagnostic. Consultez [Obtenir l’accès adb et root](/fr/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Si le débogage réseau a été désactivé, cette étape USB est à refaire.

</div>

<a id="other-panels"></a>

## Autres panneaux

<div class="removal-make" data-make="other">

Avant de retirer ha-paneld, vérifiez comment réactiver le débogage. Si la procédure passe par les paramètres Android, vérifiez que vous pouvez les ouvrir depuis l’écran d’accueil du panneau ou depuis un autre lanceur.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Ouvrir les paramètres Android depuis ha-paneld

Tant que ha-paneld est installé, il peut ouvrir les paramètres Android même si l’écran d’accueil du fabricant ne le permet pas. Ce n’est plus possible une fois ha-paneld retiré.

1. Si la barre de navigation de ha-paneld est masquée, balayez l’écran vers le haut depuis le bord inférieur pour l’afficher.
2. Si la barre ne s’affiche pas ou si le bouton **Lanceur** est absent, ouvrez **Configurer** sur la page de ha-paneld. Réglez **Mode de la barre de navigation** sur **Toujours activée**.
3. Appuyez sur **Lanceur**, le bouton avec le robot Android.
4. Appuyez sur **Paramètres**. Si un autre lanceur s’est ouvert, cherchez-y les paramètres.

Si l’écran d’accueil du fabricant s’ouvre, rétablissez la sélection automatique pour **Application de lancement** dans **Configurer**.

Si le tableau de bord réapparaît tout seul, ouvrez les paramètres avancés dans **Configurer**. Désactivez **Verrouiller Android sur le tableau de bord** (**Verrouillage du kiosque** avant la version 0.9.6).

Sur un Shelly Wall Display, cette procédure nécessite ha-paneld 0.9.9 ou une version ultérieure. Elle n’a été vérifiée que sur un X2i.

Si vous ne parvenez pas à ouvrir les paramètres Android de cette façon, ne désinstallez pas ha-paneld manuellement.

<a id="what-removal-does"></a>

## Ce que fait le retrait

1. Panel Assistant tente de rétablir le lanceur d’origine du panneau et de réactiver les applications du fabricant qu’il avait désactivées.
2. Si aucun autre lanceur n’a repris la gestion de l’écran d’accueil, Panel Assistant s’arrête avant la désinstallation. Certaines applications ou certains réglages du fabricant peuvent déjà avoir changé.
3. Panel Assistant tente de rétablir les réglages du fabricant et les paramètres d’affichage qu’il a modifiés lors de l’installation. En cas d’échec, il peut tout de même désinstaller ha-paneld.
4. Panel Assistant vérifie à nouveau l’écran d’accueil, puis désinstalle ha-paneld.

À partir de 1.1.0-rc2, la suppression annule aussi toute mise à jour du moteur du navigateur installée avec l’application du panneau 1.1.0-rc2 ou ultérieure. Les autres mises à jour restent sur le panneau. Le micrologiciel du panneau peut désactiver le débogage réseau par la suite, notamment après un redémarrage.

Si le retrait s’interrompt en cours de route, suivez les indications du message d’erreur avant de réessayer.

<a id="reinstalling-this-panel"></a>

## Réinstallation de ce panneau

1. Réactivez le débogage. Consultez la section consacrée à votre panneau ci-dessus et la page [Préparer un panneau](/fr/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Suivez les instructions de la page [Ajouter un panneau](/fr/install/installing-ha-paneld/).
3. [Restaurez vos réglages](/fr/manage/install-safety/#backed-up-before-app-updates) à partir de la sauvegarde que vous avez téléchargée.

Panel Assistant 1.0 supprime ses sauvegardes lors du retrait du panneau. Panel Assistant 1.1 conserve les sauvegardes du panneau pendant 30 jours après son retrait.

Dans la version 1.1, un administrateur peut restaurer une sauvegarde une fois le panneau ajouté à nouveau. Dans la barre latérale de Panel Assistant, ouvrez **Tous les panneaux**, puis **Sauvegardes** et **Restaurer à partir d’un autre panneau**.

<a id="removing-the-integration"></a>

## Retirer l’intégration

1. Retirez d’abord ha-paneld de tous les panneaux. La désinstallation de l’intégration ne retire pas l’application des panneaux.
2. Dans Panel Assistant 1.1, ouvrez **Sauvegardes** dans la barre latérale de Panel Assistant et supprimez les sauvegardes que vous ne souhaitez pas conserver. S’il ne reste aucun panneau, cette entrée de la barre latérale disparaît après un redémarrage.
3. Dans Home Assistant 2026.11 ou une version ultérieure, ouvrez Panel Assistant sous **Paramètres**, puis **Marketplace**, et choisissez **Désinstaller** dans le menu à trois points. Dans les versions antérieures, ouvrez Panel Assistant dans HACS et choisissez **Supprimer** dans ce menu.
4. Redémarrez Home Assistant.

Certains fichiers de paramètres restent dans le dossier de configuration de Home Assistant avec les sauvegardes que vous avez conservées. Vous pouvez supprimer l’utilisateur **Panel Assistant** que la version 1.1 a pu créer.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Panneau inconnu';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, micrologiciel ${fw}` : name;
    let verdict = 'Consultez la section de votre panneau ci-dessous.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Le menu de ce micrologiciel propose F-Droid. Avant de retirer ha-paneld, installez un lanceur d’applications depuis F-Droid et vérifiez qu’il permet d’ouvrir les paramètres Android.'
          : 'Ce micrologiciel ne permet pas d’ouvrir les paramètres Android depuis le panneau. Pour réactiver le débogage, utilisez l’application mobile eWeLink si le panneau est déjà lié à un compte, ou démarrez en mode de récupération avec un ordinateur, ce qui efface le contenu du panneau. Si le panneau est lié à un compte, mettez-le d’abord à jour vers la version 4.0.0 ou une version ultérieure.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
