---
title: Obtenir l’accès adb et root
description: Comment obtenir l’accès adb et root sur chaque panneau mural documenté et à quoi sert root dans l’application du panneau.
sidebar:
  label: Accès adb et root
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

L’application du panneau s’installe et fonctionne sans accès root. Cet accès donne un contrôle total sur Android, contrairement aux droits des applications ordinaires. Pour les [fonctions supplémentaires qui nécessitent root](#what-root-is-for), effectuez les vérifications ci-dessous, puis suivez les instructions de la [page de votre panneau](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Avant toute modification

:::caution
Assurez-vous qu’adb fonctionne de façon fiable avant de désactiver l’écran d’accueil (lanceur), les paramètres ou toute autre application du fabricant. Sinon, vous risquez de perdre l’accès au panneau.
:::

- **Autorisez la clé adb de votre ordinateur**, idéalement en utilisant adb sur le réseau.
- **Conservez un moyen de navigation.** Si le panneau n’a pas de boutons, utilisez les actions de navigation Retour et Applications récentes de l’application du panneau.
- **Faites une sauvegarde avant de modifier le micrologiciel.** Une fois votre Tuya TPA10 ou Electron WF1589T rooté, [sauvegardez son micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/). Pour un NSPanel Pro, un Smatek S9E ou un Shelly, consultez plutôt les [notes par panneau](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Sachez comment revenir en arrière.** Si le panneau se bloque, suivez les instructions de la page [Dépanner un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).
- **Restez devant le panneau s’il est protégé par un code PIN.** Certaines méthodes nécessitent `adb disable-verity`, qui redémarre le panneau. Ses applications ne peuvent pas démarrer tant que quelqu’un n’a pas saisi le code PIN.
- **Vérifiez les [mises à jour du fabricant](/fr/hardware/firmware/#firmware-updates-and-capabilities) avant de les installer ou de [les suspendre](/fr/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Elles peuvent annuler les modifications d’accès, mais aussi corriger des failles de sécurité.

<a id="routes-by-panel"></a>

## Méthodes par panneau

- **[Sonoff NSPanel Pro](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access)** : pas de mot de passe adb. La version `userdebug` permet d’utiliser `adb root`. L’accès au mode développeur varie selon le micrologiciel eWeLink.
- **[Tuya TPA10](/fr/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)** : adb est protégé par un mot de passe. Sur la version `2.6.8-beta.33` testée, utilisez l’application de diagnostic du panneau via USB. L’accès root (`su`) est déjà présent. Des propriétaires signalent l’absence de `su` sur les versions `2.9.604` et `3.0.605`.
- **[Electron WF1589T](/fr/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)** : la version `userdebug` permet d’utiliser `adb root`. L’application commande la LED sans root.
- **[Electron WF2489T (ZHICAI SMT1019)](/fr/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)** : la version de production commercialisée ne permet pas l’accès root. La version `userdebug` du fournisseur le permet.
- **[SMT156](/fr/hardware/panels/electron/smt156/)** : aucun `su` accessible aux applications sur l’installation signalée. `adb root` par USB, le mode d’ingénierie du fabricant et le déverrouillage persistant n’ont pas été testés.
- **[Smatek S9E](/fr/hardware/panels/smatek/s9e/)** : certains exemplaires sont livrés avec le mode développeur déverrouillé. Un `su` accessible aux applications a été signalé sur le micrologiciel 1.1.0, mais l’accès varie selon l’exemplaire et le micrologiciel.
- **[Shelly Wall Display X2i](/fr/hardware/panels/shelly/wall-display-x2i/)** : sur le micrologiciel d’usine 2.5.4 testé, le débogage USB se déverrouille depuis l’application Paramètres. L’accès root est absent. L’extinction complète de l’écran et les relais fonctionnent sans root.
- **[Autres modèles Shelly Wall Display](/fr/hardware/panels/shelly/)** : non testés. Si vous parvenez à établir une connexion adb, `adb root` pourrait fonctionner sur l’ancien micrologiciel, qui cible une version de base `userdebug`.

<a id="what-root-is-for"></a>

## À quoi sert root

Le tableau de bord, les capteurs standard, le réglage de la luminosité et les fonctions de navigation prises en charge fonctionnent sans root. Selon le panneau, root peut donner accès aux fonctions suivantes :

- **LED, rétroéclairage des boutons et capteurs climatiques**, lorsqu’Android en bloque l’accès aux applications ordinaires.
- **Extinction complète du rétroéclairage.** Sans root, certains panneaux ne peuvent que réduire la luminosité à zéro.
- **Redémarrage du panneau depuis l’application et modification du gouverneur du processeur.** Ces deux opérations nécessitent un accès root.
- **Verrouiller Android sur le tableau de bord**, un réglage de la rubrique Configurer.
- **Relais et lignes GPIO**, lorsque le panneau en réserve l’accès à root.

Sans root, certaines de ces commandes peuvent rester visibles mais ne pas fonctionner.

<a id="potential-routes-on-other-firmware"></a>

## Méthodes possibles sur d’autres micrologiciels

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) est une faille du noyau Linux qui ne constitue qu’une piste de recherche. Panel Assistant ne l’utilise pas.

La version du noyau ne suffit pas à déterminer si cette faille est exploitable sur votre micrologiciel. Les [recherches sur Meta Portal](/fr/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) recensent les versions signalées et les limites connues. L’exploitabilité de la faille n’a pas été établie sur les panneaux Shelly ni sur les versions corrigées par les fabricants.
