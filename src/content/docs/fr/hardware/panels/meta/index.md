---
title: Gamme Meta Portal
description: Quels modèles Meta Portal fonctionnent avec Panel Assistant, comment les distinguer et ce qu’il faut savoir avant d’en acheter un d’occasion.
vendor: Meta
panelIndex: true
sidebar:
  label: Vue d’ensemble
  order: 0
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Si vous envisagez un achat, recherchez le **Portal 10" (2e génération)**, référence **WD50JM**, le seul Portal que nous avons testé. Vous devez laisser un compte Meta connecté. Lisez d’abord [Avant l’achat](/fr/hardware/panels/meta/portal-10-gen2/#before-you-buy) car, par défaut, la connexion de débogage utilisée pour la configuration (ADB) est perdue au redémarrage.

<a id="models-and-support"></a>

## Modèles et prise en charge

| Modèle                                                                     | Année de sortie | Écran                                     | Android | Nom de code de l’appareil                | Prise en charge par Panel Assistant                                                                     |
| -------------------------------------------------------------------------- | --------------- | ----------------------------------------- | ------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **[Portal 10" (2e génération)](/fr/hardware/panels/meta/portal-10-gen2/)** | 2019            | 10,1 pouces, 1280×800                     | 10      | `omni` (mesuré)                          | **Préliminaire**. Un appareil testé                                                                     |
| [Portal Mini](/fr/hardware/panels/meta/portal-mini/)                       | 2019            | 8 pouces, 1280×800                        | 10      | `omni` (signalé par un propriétaire)     | Non testé. Profil de la gamme                                                                           |
| [Portal+ (2e génération)](/fr/hardware/panels/meta/portal-plus-gen2/)      | 2021            | 14 pouces, 2160×1440                      | 10      | `cipher` (signalé par la communauté)     | Non testé. Profil de la gamme                                                                           |
| [Portal Go](/fr/hardware/panels/meta/portal-go/)                           | 2021            | 10,1 pouces, 1280×800, sur batterie       | 10      | `terry` (signalé par la communauté)      | Non testé                                                                                               |
| [Portal (1re génération)](/fr/hardware/panels/meta/portal-gen1/)           | 2018            | 10,1 pouces, 1280×800                     | 9       | `aloha` (signalé par des propriétaires)  | Non testé. D’après les témoignages, il dispose d’un capteur de lumière mais pas de capteur de mouvement |
| [Portal+ (1re génération)](/fr/hardware/panels/meta/portal-gen1/)          | 2018            | 15,6 pouces, 1920×1080, pivotant          | 9       | `aloha` (signalé par des propriétaires)  | Non testé                                                                                               |
| Portal TV                                                                  | 2019            | Aucun écran, se branche sur un téléviseur | 9       | `ripley` (signalé par des propriétaires) | **Non pris en charge**, faute d’écran et d’interface tactile intégrés                                   |

Les profils Portal nécessitent la version 1.0 ou ultérieure de l’application du panneau. Les profils de la version 1.1 n’ont pas été confirmés sur un appareil. Les informations sur les modèles non testés proviennent de Meta et de témoignages publics.

<a id="set-up-a-portal"></a>

## Configurer un Portal

:::caution
**Laissez le compte Meta connecté et ne désactivez pas l’application de configuration de Meta.** Après la suppression du compte et la désactivation de cette application, le commutateur ADB a disparu du Portal testé. Seule une [réinitialisation matérielle](/fr/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) a permis de le rétablir, et cette opération efface tout.
:::

Ces étapes ont fonctionné sur le 10" (2e génération). Elles restent à vérifier sur les autres modèles. [Meta documente le commutateur ADB](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) pour tous les modèles.

À l’étape 3, Panel Assistant tente de désactiver le vérificateur de paquets d’Android sur les Portal qui indiquent `omni` ou `aloha`. À partir de la version 1.1.0-rc2, il le fait aussi sur `cipher` et `terry`. Avec les versions antérieures, ces modèles peuvent refuser les mises à jour des applications. Android ne vérifie alors plus la signature Meta des applications et des mises à jour.

La commande **Retirer de ce panneau** tente de rétablir le réglage via ADB sur le réseau, mais la désinstallation peut se poursuivre en cas d’échec.

1. Lors de la configuration, connectez-vous à Meta via Facebook, car WhatsApp n’a pas fonctionné lors de nos essais. Si possible, refusez le téléchargement du micrologiciel, car Meta ne publie aucune procédure pour revenir à la version précédente.
2. Ouvrez **Paramètres › Débogage** et appuyez sur [**ADB activé**](/fr/hardware/panels/meta/portal-10-gen2/#enabling-adb). Si vous y êtes invité, saisissez le code PIN défini pour le compte Meta lors de la configuration.
3. Installez l’application du panneau depuis Home Assistant avec le [programme d’installation USB](/fr/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Identifier votre modèle

Recherchez la référence **WD50JM** sur l’étiquette du 10" (2e génération). Les vendeurs appellent souvent toutes les générations « Portal ». Le Portal plus ancien (1re génération) a la même taille d’écran, mais ne dispose pas du curseur de confidentialité à trois positions.

Pour tout autre modèle, comparez les caractéristiques de l’écran avec celles du [tableau ci-dessus](#models-and-support).

Une fois l’application du panneau installée, son [diagnostic](/fr/manage/troubleshooting/) indique le profil choisi. Le nom de code figure entre crochets à la fin de la ligne `Device=`. D’après les propriétaires, les deux modèles de 1re génération portent le nom de code `aloha`. L’application vérifie donc aussi le nom du matériel.

| Informations fournies par Android                  | Profil                                                                 |
| -------------------------------------------------- | ---------------------------------------------------------------------- |
| Modèle **Portal** et appareil `omni`               | [Portal 10" (2e génération)](/fr/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                            | Portal Go, à partir de la version 1.1                                  |
| Matériel `ohana`                                   | Portal (1re génération), à partir de la version 1.1                    |
| Appareil et matériel `aloha`                       | Portal+ (1re génération), à partir de la version 1.1                   |
| Tout autre `omni`, `aloha` ou `ohana`, ou `cipher` | Gamme Meta Portal                                                      |
| Toute autre valeur, y compris `ripley`             | [Générique](/fr/install/supported-panels/#every-other-android-panel)   |

Le profil de la gamme permet d’éteindre complètement l’écran. L’application du panneau vérifie elle-même la présence de la caméra, du microphone et du capteur de lumière.

Si vous possédez un modèle non testé, [communiquez-nous](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) son nom de code et son profil.

<a id="limits-to-expect"></a>

## Limites à prévoir

- **Aucun accès root n’est nécessaire.** Les Portal dotés du micrologiciel d’origine n’en disposent pas. Lors d’une [mise à jour](/fr/hardware/panels/meta/portal-10-gen2/#updates) de l’application du panneau, si la demande d’installation d’Android reste à l’écran, appuyez sur **Installer**.
- **Affichage à distance** — À partir de la version 1.1, vous pouvez voir le tableau de bord intégré et appuyer sur ses éléments depuis Home Assistant tant qu’il est affiché. Les autres écrans nécessitent un accès root ou Android 11. Le Portal testé ne dispose ni de l’un ni de l’autre.
- **Seule Meta peut mettre à jour WebView** sur le micrologiciel d’origine vérifié. Le Portal testé était livré avec Chromium **131**. Meta l’a mis à jour vers la version **138** en novembre 2026.
- **Chromium 138 ne reçoit plus les correctifs de sécurité de Chromium.** Nous n’avons connaissance d’aucune défaillance du tableau de bord qui lui soit imputable. Les versions de WebView sur les autres modèles restent à vérifier.
- [Meta a cessé de vendre les Portal en 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Attendez-vous à ce que d’autres services de Meta, voire la connexion au compte, cessent de fonctionner. L’application du panneau ne dépend pas de ces services.
- **Seule Meta contrôle le compte** dont dépend le commutateur ADB. La configuration après une réinitialisation d’usine dépend aussi de ce compte.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 et méthode de configuration de la communauté

Panel Assistant n’a pas besoin de cette méthode et ne l’utilise pas. Toute tentative peut bloquer ou faire redémarrer l’appareil.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) est une faille du noyau Linux qui peut permettre à une application malveillante de prendre le contrôle de l’appareil. Sa [gravité est élevée](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), avec un score CVSS 3.1 de **7,8**.

Des [recherches communautaires](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) exploitent cette faille pour obtenir temporairement un accès privilégié sur les Portal. Au 29 octobre 2026, leur auteur [indique avoir testé les builds suivants](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models) :

| Modèle                                  | Build du micrologiciel |
| --------------------------------------- | ---------------------- |
| Portal et Portal+ (1re génération)      | `1041515800015050`     |
| Portal 10" (2e génération), Portal Mini | `3051355900018050`     |
| Portal+ (2e génération)                 | `4051355900018050`     |
| Portal Go                               | `5051355900018050`     |

Nous n’avons pas testé ces builds. La méthode pourrait ne pas fonctionner sur d’autres builds.

- **Le préréglage `kiosk` recommandé par l’auteur remplace Panel Assistant.** Il installe une autre application comme écran d’accueil et propriétaire de l’appareil (Device Owner), supprime les comptes Meta et désactive des services.
- **Cette méthode ne corrige pas la faille.** Ces recherches n’ont pas permis d’établir de méthode pour mettre à niveau WebView.

<a id="firmware"></a>

## Micrologiciels

Builds, téléchargements de Meta et copies conservées sur Internet Archive. Les liens de Meta peuvent expirer.

- [Portal (1re génération)](/fr/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1re génération)](/fr/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2e génération)](/fr/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/fr/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2e génération)](/fr/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/fr/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/fr/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Autres noms commerciaux

Facebook Portal, Portal Plus.
