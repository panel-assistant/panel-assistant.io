---
title: Meta Portal+ (2e gén.)
description: Caractéristiques matérielles et liens de configuration du Meta Portal+ (2e gén.), le Portal de 14 pouces de 2021, non testé avec Panel Assistant.
vendor: Meta
model: Portal+ (2e gén.)
soc: Non publié
android: '10'
screen: 14 pouces, 2160 × 1440
support: Non testé
root: Aucun accès root nécessaire, le réglage ADB de Meta devrait suffire
webview_ships_with: 'Non établi pour ce modèle'
webview_can_reach: 'Non établi. Le micrologiciel accepte uniquement la WebView de Meta, donc seul Meta peut en proposer une version plus récente. Cette conclusion repose sur l’analyse du micrologiciel et n’a pas encore été vérifiée sur un appareil'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2e gén.)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Non testé avec Panel Assistant.**

Suivez les étapes du [Portal 10 pouces (2e gén.)](/fr/hardware/panels/meta/portal-10-gen2/), qui a été testé. Elles devraient aussi convenir à ce modèle, car les deux utilisent le même logiciel Meta sous Android 10.

<a id="setup-and-use"></a>

## Configuration et utilisation

1. Lisez [Avant d’acheter](/fr/hardware/panels/meta/portal-10-gen2/#before-you-buy). Le compte Meta doit rester connecté et, par défaut, ADB se désactive au redémarrage.
2. [Activez ADB](/fr/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Installez Panel Assistant](/fr/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Facultatif, avec le profil de la gamme Meta Portal : sur la page **Configurer**, dans les paramètres avancés de **Système**, activez **Maintenir ADB actif via USB**. Après un redémarrage, cette option peut réactiver le débogage USB, mais pas le débogage réseau.
5. [Envoyez-nous le nom de code de l’appareil](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) indiqué par votre Portal. Nous n’avons pas encore pu l’observer nous-mêmes sur ce modèle.

L’application [choisit automatiquement son profil](/fr/hardware/panels/meta/#how-to-tell-which-model-you-have). Si votre Portal+ indique `cipher` ou `omni`, elle utilise le profil de la gamme Meta Portal. Sinon, elle utilise le profil générique.

Les recherches de la communauté indiquent `cipher` pour ce modèle. Avant la version 1.1.0-rc2, Panel Assistant ne désactive pas la vérification des applications par Meta sur `cipher`. Les mises à jour des applications peuvent donc être refusées.

En dernier recours, la [réinitialisation aux paramètres d’usine](/fr/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) du modèle 10 pouces devrait aussi fonctionner sur ce modèle. Elle efface tout et vous devrez vous reconnecter à votre compte Meta pour reconfigurer l’appareil.

<a id="hardware"></a>

## Matériel

|                 | Portal+ (2e gén.)                                                           |
| --------------- | --------------------------------------------------------------------------- |
| Écran           | 14 pouces, 2160×1440, format paysage, pied inclinable                       |
| SoC             | Non publié                                                                  |
| Caméra          | 12 Mpx, champ de vision de 131°                                             |
| Audio           | Quatre microphones, deux haut-parleurs et un caisson de basses              |
| Confidentialité | Bouton de désactivation de la caméra et du microphone, cache-caméra intégré |
| Réseau          | Wi-Fi bibande, Bluetooth 5.1                                                |

Pour comparer, consultez les [caractéristiques du modèle 10 pouces](/fr/hardware/panels/meta/portal-10-gen2/#specifications). Le modèle à écran rotatif de 15,6 pouces est le [Portal+ (1re gén.)](/fr/hardware/panels/meta/portal-gen1/).

<a id="firmware"></a>

## Micrologiciel

Le [catalogue des micrologiciels](/fr/hardware/firmware/builds/meta-portal-plus-gen2/) répertorie les versions et les liens de téléchargement.

Les recherches de la communauté citent le micrologiciel `4051355900018050`, avec le noyau `4.9.227-perf+`, parmi les configurations sur lesquelles l’exploitation de la faille CVE-2026-43499 a été testée. Panel Assistant n’a pas besoin de cet exploit et nous ne l’avons pas testé. Consultez [ses limites et sa source](/fr/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Sources

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) et [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) : écran, caméra, commandes de confidentialité et interfaces radio.
- [Meta for Developers : configuration du Portal pour les applications Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) : version d’Android et procédure d’activation d’ADB.
