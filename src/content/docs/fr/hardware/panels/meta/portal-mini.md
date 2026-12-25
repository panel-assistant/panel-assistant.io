---
title: Meta Portal Mini
description: Configurez Panel Assistant sur le Meta Portal Mini de 8 pouces, qui n’a pas encore été testé, et consultez ses caractéristiques matérielles.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 pouces, 1280 × 800
support: Non testé
root: Aucun accès root nécessaire, le réglage ADB de Meta devrait suffire
webview_ships_with: 'Non établi pour ce modèle'
webview_can_reach: 'Non établi. Le firmware n’accepte que la WebView de Meta. Seul Meta peut donc en proposer une version plus récente. Ces informations proviennent de l’analyse du firmware et n’ont pas encore été vérifiées sur un appareil'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Non testé.** Panel Assistant n’a encore été exécuté sur aucun Portal Mini.

Suivez les étapes indiquées pour le [Portal 10 pouces (2e gén.)](/fr/hardware/panels/meta/portal-10-gen2/). Elles devraient aussi fonctionner sur ce modèle.

<a id="set-it-up"></a>

## Configuration

1. Lisez la section [Avant l’achat](/fr/hardware/panels/meta/portal-10-gen2/#before-you-buy). Votre compte Facebook doit rester connecté, sinon vous risquez de ne plus pouvoir réactiver ADB.
2. [Activez ADB](/fr/hardware/panels/meta/portal-10-gen2/#enabling-adb) (débogage USB). Par défaut, ADB se désactive au redémarrage.
3. [Installez Panel Assistant](/fr/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Sur le Portal Mini, le **Zoom (%)** est réglé initialement sur 100 et non sur 85. Modifiez-le uniquement si le tableau de bord s’affiche mal.
4. Facultatif : activez le réglage **Maintenir ADB actif via USB** dans l’application du panneau. Après un redémarrage, ce réglage peut réactiver le débogage USB, mais pas le débogage réseau.

Les [mises à jour](/fr/hardware/panels/meta/portal-10-gen2/#updates) courantes ne nécessitent ni débogage USB ni débogage réseau.

Consultez ensuite les sections [Ce qui fonctionne](/fr/hardware/panels/meta/portal-10-gen2/#what-works), [Limites actuelles](/fr/hardware/panels/meta/portal-10-gen2/#current-limitations) et [Confidentialité](/fr/hardware/panels/meta/portal-10-gen2/#privacy).

Ne procédez à une [réinitialisation d’usine](/fr/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) qu’en dernier recours. Elle efface tout, y compris l’application du panneau et ses réglages. Pour reconfigurer l’appareil, vous devrez vous connecter via Meta.

Un propriétaire indique que son Portal Mini s’identifie comme `omni`. Il reçoit donc le [profil de la gamme Meta Portal](/fr/hardware/panels/meta/#how-to-tell-which-model-you-have). Si vous possédez un Portal Mini, merci de [signaler le nom de code de votre appareil](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

<a id="hardware"></a>

## Matériel

|              | Portal Mini                                                      |
| ------------ | ---------------------------------------------------------------- |
| Écran        | 8 pouces, 1280×800                                               |
| SoC          | Qualcomm QCS605                                                  |
| RAM          | 3 Go LPDDR4X                                                     |
| Stockage     | 8 Go                                                             |
| Android      | 10                                                               |
| Audio        | Haut-parleur, présence de microphones non confirmée              |
| Connectivité | Wi-Fi 5, Bluetooth 5.0, USB-C derrière la grille du haut-parleur |
| Sortie       | 2019                                                             |

## Firmware

Retrouvez les builds dans le [catalogue de firmwares du Portal Mini](/fr/hardware/firmware/builds/meta-portal-mini-8/).

D’après les recherches de la communauté, l’exploitation de la faille [CVE-2026-43499](/fr/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) a été testée sur le firmware `3051355900018050`. Panel Assistant n’a pas besoin de cet exploit et ne l’a pas testé.

## Sources

- [TechInsights, démontage du Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) : le processeur QCS605.
- [Wikipédia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) : écran, mémoire, stockage, version d’Android, connectivité et année de sortie.
