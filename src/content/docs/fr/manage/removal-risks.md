---
title: Avant de retirer ha-paneld
description: Les effets du retrait de ha-paneld d’un panneau, les panneaux et micrologiciels qui peuvent perdre l’accès aux paramètres Android, et les vérifications préalables.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Votre panneau :</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Pour retirer ha-paneld, ouvrez le menu **Configurer** du panneau dans Home Assistant, choisissez **Retirer de ce panneau** et lisez l’avertissement avant de valider le formulaire. Dans Panel Assistant 0.9, cette option s’appelle **Retirer ha-paneld de ce panneau**. Sur certains panneaux, le retrait peut faire perdre l’accès aux paramètres Android ou au débogage réseau depuis l’écran d’accueil. Pour réinstaller Panel Assistant, vous devrez peut-être suivre la procédure de récupération du fabricant, par exemple en vous connectant à un compte du fabricant ou en branchant un ordinateur par USB.

Une fois le retrait terminé, le panneau disparaît aussi de Home Assistant. La page de l’appareil correspondant au panneau comporte également un bouton **Retirer de ce panneau**. Il crée une demande de retrait en attente dans **Paramètres → Système → Corrections** et laisse le panneau en l’état. Dans Panel Assistant 1.0.7, la réparation s’intitule **Retirer Panel Assistant de &lt;panel&gt;**. Dans la version préliminaire 1.1, elle s’intitule **Confirmer la suppression de Panel Assistant de &lt;panel&gt;**. Pour annuler la demande, choisissez **Conserver Panel Assistant** dans le menu de la réparation. Pour continuer, choisissez **Retirer Panel Assistant**, lisez l’avertissement puis sélectionnez **Valider**. Si la réparation vous demande d’autoriser Home Assistant sur le panneau, suivez les indications et confirmez de nouveau le retrait lorsque le formulaire de confirmation réapparaît.

La suppression de l’entrée du panneau dans Home Assistant laisse ha-paneld installé. Avant de supprimer cette entrée, utilisez l’option de retrait décrite ci-dessus pour désinstaller l’application.

Si vous avez déjà supprimé l’entrée, ajoutez à nouveau le panneau dans Home Assistant, puis utilisez l’option de retrait décrite ci-dessus.

Lisez la section de votre panneau avant de confirmer.

## Ce que fait le retrait

1. Panel Assistant tente de rendre l’écran d’accueil au lanceur du panneau et de réactiver les applications du fabricant qu’il avait désactivées.
2. Avant la désinstallation, Panel Assistant vérifie qu’un autre lanceur gère l’écran d’accueil. Si la restitution échoue, Panel Assistant s’arrête avant de désinstaller l’application. Certaines applications ou certains réglages du fabricant peuvent déjà avoir changé.
3. Panel Assistant tente de rétablir les réglages du fabricant et les paramètres d’affichage qu’il a modifiés lors de l’installation. S’il ne peut pas les rétablir, il consigne un avertissement et peut tout de même désinstaller ha-paneld. Juste avant la désinstallation, Panel Assistant vérifie de nouveau qu’un autre lanceur gère l’écran d’accueil. La désinstallation supprime les réglages de ha-paneld sur le panneau.
4. Un retrait réussi supprime également l’entrée du panneau de Home Assistant.

Panel Assistant ne modifie ni le débogage réseau ni les éventuelles mises à jour du moteur du navigateur. Le micrologiciel du panneau peut toutefois désactiver le débogage par la suite. Pour retirer aussi Panel Assistant de Home Assistant, consultez la section [Retirer l’intégration](#retirer-lintégration).

Si le retrait s’interrompt en cours de route, suivez les indications du message d’erreur avant de réessayer. Panel Assistant vérifie l’état actuel du panneau lors de la tentative suivante.

## Réinstallation de ce panneau

Rétablissez d’abord le débogage en vous aidant de la section consacrée à votre panneau ci-dessous et de [Préparer un panneau](/fr/install/prepare-a-panel/#1-les-options-pour-les-développeurs-et-le-débogage-sont-activés). Suivez ensuite [Ajouter un panneau](/fr/install/installing-ha-paneld/) pour réinstaller Panel Assistant. Le retrait efface les paramètres de l’application. La réinstallation seule ne les restaure pas. [Téléchargez vous-même une sauvegarde](/fr/manage/install-safety/#backed-up-before-app-updates) avant de retirer l’application.

Panel Assistant 1.1 conserve aussi les sauvegardes dont il dispose pour le panneau pendant 30 jours après son retrait. Une fois le panneau ajouté à nouveau, un administrateur peut ouvrir **Tous les panneaux** → **Sauvegardes** dans la barre latérale de Panel Assistant et choisir une sauvegarde sous **Restaurer à partir d’un autre panneau**. Panel Assistant 1.0 supprime ses sauvegardes lors du retrait du panneau.

## Pourquoi un panneau peut se retrouver bloqué

Si la persistance d’ADB réseau est activée et prise en charge, ha-paneld peut la rétablir après un redémarrage. Après son retrait, cette aide disparaît, et le micrologiciel du fabricant peut désactiver le débogage, notamment après un redémarrage.

Si le débogage réseau est désactivé, la façon de le rétablir dépend du panneau et de son micrologiciel. L’ouverture des paramètres Android peut faire partie de la procédure. Certains panneaux nécessitent une application du fabricant ou une connexion USB.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

L’écran d’accueil eWeLink ne permet pas d’ouvrir les paramètres Android : la version du micrologiciel détermine donc la difficulté à rétablir le débogage.

- **Micrologiciel 4.0.0 ou ultérieur :** Sonoff a ajouté une entrée F-Droid au menu du panneau, et les applications installées depuis celle-ci s’ouvrent depuis ce menu. Avant de retirer ha-paneld, installez un lanceur d’applications depuis F-Droid. Il s’agit d’une application qui répertorie les autres applications du panneau. Ouvrez le lanceur et vérifiez qu’il vous permet d’ouvrir les paramètres Android pour pouvoir réactiver le débogage plus tard. Si ce n’est pas le cas, essayez un autre lanceur avant de retirer ha-paneld.
- **Micrologiciel antérieur à 4.0.0 :** il n’y a ni boutique d’applications ni accès aux paramètres Android depuis le panneau. Si le panneau est déjà lié à un compte eWeLink, le débogage se réactive depuis l’application eWeLink du téléphone : appuyez sur _Device ID_ dans les paramètres de l’appareil du panneau jusqu’à l’apparition de _Developer mode_, puis activez ADB à cet endroit. Lier ultérieurement un panneau à un compte peut échouer : sur un panneau, le code d’association restait grisé, en attente. Si aucun compte n’est lié ou si _Developer mode_ n’apparaît jamais, il ne reste qu’à démarrer en mode de récupération avec un ordinateur connecté par USB. **Cette opération efface les applications et les paramètres du panneau** et réinstalle le micrologiciel de sa partition de récupération. Il s’agit souvent de la version plus ancienne livrée avec le panneau. Voir [Obtenir l’accès adb et root](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access). Si le panneau est lié à eWeLink, mettez-le à jour vers 4.0.0 ou une version ultérieure avant de retirer ha-paneld.

Le numéro de micrologiciel à comparer est celui qu’affichent l’application eWeLink et Panel Assistant, comme 4.0.12, et non le `ro.product.version` interne. Voir [Particularités du micrologiciel par version](/fr/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

L’écran d’accueil Shelly ne permet pas d’ouvrir les paramètres Android. Sur le X2i, les options pour les développeurs se déverrouillent depuis l’application Paramètres de Shelly : voir [Déverrouiller le mode développeur](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Sur les autres modèles Wall Display, aucune méthode de ce type n’a été confirmée : considérez donc le retrait comme irréversible, sauf si vous savez réactiver le débogage.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Les options pour les développeurs s’ouvrent depuis l’application Paramètres du panneau (appuyez sept fois sur le numéro de version), et le débogage USB fonctionne via l’application de diagnostic : voir [Obtenir l’accès adb et root](/fr/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Si le débogage réseau a été désactivé, cette étape USB est à refaire.

</div>

## Autres panneaux

<div class="removal-make" data-make="other">

Avant de retirer ha-paneld, vérifiez comment réactiver le débogage sur votre panneau avec son micrologiciel. Si la procédure passe par les paramètres Android, vérifiez que vous pouvez encore les ouvrir depuis l’écran d’accueil du panneau ou depuis un autre lanceur.

</div>

## Vérifications avant le retrait

- **Trouvez votre version de micrologiciel.** Panel Assistant l’affiche en haut de cette page lorsqu’il y renvoie. Sélectionnez **Visiter** sur la page de l’appareil du panneau dans Home Assistant pour ouvrir la page de ha-paneld (par exemple, `http://<panel>:8888` avec le port par défaut), où elle figure sous _Micrologiciel_.
- **Sachez comment rétablir le débogage** pour votre panneau et votre micrologiciel, d’après la section ci-dessus.
- **Conservez un lanceur qui ouvre les paramètres Android** si l’écran d’accueil du fabricant ne le permet pas.
- **Ne redémarrez pas le panneau** entre le retrait de ha-paneld et toute opération qui nécessite encore le débogage.

## Retirer l’intégration

1. Retirez d’abord ha-paneld de tous les panneaux comme indiqué en haut de cette page. La désinstallation de l’intégration ne retire pas l’application des panneaux.
2. Dans Panel Assistant 1.1, ouvrez **Sauvegardes** dans la barre latérale de Panel Assistant et supprimez les sauvegardes que vous ne souhaitez pas conserver. Faites-le avant de redémarrer Home Assistant. S’il ne reste aucun panneau, l’entrée de la barre latérale ne réapparaît pas après le redémarrage. Une fois désinstallée, l’intégration ne peut plus supprimer les anciennes sauvegardes à votre place.
3. Dans Home Assistant 2026.11 ou version ultérieure, ouvrez Panel Assistant sous **Paramètres** → **Marketplace** et choisissez **Désinstaller** dans le menu à trois points. Dans les versions antérieures, ouvrez HACS et choisissez **Supprimer** dans le menu à trois points de Panel Assistant.
4. Redémarrez Home Assistant.

Certains fichiers de paramètres de Panel Assistant restent dans le dossier de configuration de Home Assistant avec les sauvegardes que vous avez conservées. Panel Assistant 1.1 peut aussi avoir créé un utilisateur Home Assistant nommé **Panel Assistant**. Ce compte reste en place et vous pouvez le supprimer.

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
          : 'Ce micrologiciel ne permet pas d’ouvrir les paramètres Android depuis le panneau. Rétablir le débogage nécessite l’application eWeLink du téléphone avec le panneau déjà lié à un compte, ou un démarrage en récupération avec un ordinateur. Le démarrage en mode de récupération efface les applications et les paramètres du panneau. S’il est lié, mettez-le d’abord à jour vers 4.0.0 ou une version ultérieure.';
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
