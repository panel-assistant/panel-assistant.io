---
title: Meta Portal Mini
description: Caractéristiques matérielles du Meta Portal Mini, un Portal de 2e génération de 8 pouces qui partage la plateforme Qualcomm QCS605 du Portal 10 pouces (2e gén.) mesuré, et ce à quoi s’attendre en y utilisant Panel Assistant.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 pouces, 1280 × 800
support: Non testé
root: Aucun accès root nécessaire, le réglage ADB de Meta devrait suffire
webview_ships_with: 'Non établi pour ce modèle'
webview_can_reach: 'Non établi. La restriction d’origine à la seule WebView de Meta a été vérifiée sur le Portal 10 pouces (2e gén.), mais pas sur ce modèle'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**Non testé.** Panel Assistant n’a encore été exécuté sur aucun Portal Mini. Un propriétaire indique que son appareil s’identifie comme `omni`, la même plateforme Android que celle du [Portal 10 pouces (2e gén.)](/fr/hardware/panels/meta/portal-10-gen2/). Il reçoit donc le profil de la gamme Meta Portal.
:::

Le Portal Mini est le plus petit Portal de 2e génération, avec un écran de 8 pouces. Un démontage publié indique le même processeur Qualcomm **QCS605** que sur le modèle 10 pouces (2e gén.) mesuré et la même quantité de mémoire. Hormis l’écran, il devrait donc se comporter comme ce modèle.

|              | Portal Mini                                                      | Portal 10 pouces (2e gén.), mesuré          |
| ------------ | ---------------------------------------------------------------- | ------------------------------------------- |
| Écran        | 8 pouces, 1280×800                                               | 10,1 pouces, 1280×800                       |
| SoC          | Qualcomm QCS605 (démontage de TechInsights)                      | Qualcomm QCS605                             |
| RAM          | 3 Go LPDDR4X                                                     | Environ 3 Go                                |
| Stockage     | 8 Go                                                             | 6,7 Go pour les applications et les données |
| Android      | 10                                                               | 10                                          |
| Connectivité | Wi-Fi 5, Bluetooth 5.0, USB-C derrière la grille du haut-parleur | Wi-Fi, Bluetooth LE, USB-C                  |
| Sortie       | 2019                                                             | 2019                                        |

## Configuration et utilisation

Les informations ci-dessous ont toutes été relevées sur le [Portal 10 pouces (2e gén.)](/fr/hardware/panels/meta/portal-10-gen2/) et devraient aussi s’appliquer ici, puisque ce modèle utilise le même logiciel Meta sur la même plateforme Android 10. Cela n’a pas été vérifié sur ce modèle. Consultez chaque section sur cette page :

- [Avant l’achat](/fr/hardware/panels/meta/portal-10-gen2/#avant-lachat) : le compte Meta doit rester connecté et ADB n’est plus disponible après un redémarrage.
- [Activer ADB](/fr/hardware/panels/meta/portal-10-gen2/#activer-adb) et [installer Panel Assistant](/fr/hardware/panels/meta/portal-10-gen2/#installer-panel-assistant).
- [Ce qui fonctionne](/fr/hardware/panels/meta/portal-10-gen2/#ce-qui-fonctionne) et [limites actuelles](/fr/hardware/panels/meta/portal-10-gen2/#limites-actuelles).
- [Mises à jour](/fr/hardware/panels/meta/portal-10-gen2/#mises-à-jour), [confidentialité](/fr/hardware/panels/meta/portal-10-gen2/#confidentialité) et [réinitialisation d’usine](/fr/hardware/panels/meta/portal-10-gen2/#récupération--réinitialisation-dusine).

Au premier démarrage, l’application du panneau choisit le profil d’après les informations que le Portal indique à son sujet. Consultez [comment l’application du panneau reconnaît un Portal](/fr/hardware/panels/meta/#how-to-tell-which-model-you-have). Le nom de code de l’appareil indiqué par ce modèle est l’information la plus utile que son propriétaire peut [transmettre](https://github.com/panel-assistant/android/issues).

## Firmware

<div lang="en">

Community research reports Portal Mini on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

</div>

Consultez le [catalogue de firmwares du Portal Mini](/fr/hardware/firmware/builds/meta-portal-mini-8/) pour retrouver les builds répertoriés, les URL de téléchargement d’origine de Meta et les copies dans Internet Archive.

## Sources

- [TechInsights, démontage du Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804) : le processeur QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) : écran, mémoire, stockage, version d’Android, connectivité et année de sortie.
