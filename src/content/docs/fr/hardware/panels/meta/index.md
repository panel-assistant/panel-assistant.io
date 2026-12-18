---
title: Gamme Meta Portal
description: Quels modèles Meta Portal fonctionnent avec Panel Assistant et avec quels résultats, comment l’application du panneau reconnaît chaque modèle et ce qu’il faut savoir avant d’acheter un Portal d’occasion ou encore sous scellés pour en faire un panneau mural Home Assistant.
vendor: Meta
panelIndex: true
sidebar:
  label: Vue d’ensemble
  order: 0
sourceCommit: 08db8a47ec8dc9404eb3d23533cd5779916c3d63
---

Nous n’avons trouvé aucune note de version du fabricant correspondant aux numéros de build Portal indexés. Le catalogue des micrologiciels recense les métadonnées des paquets et les téléchargements archivés. Les annonces de produits de Meta n’indiquent pas ce qui a changé dans un build donné.

:::note
**Un seul modèle a été examiné sur un appareil physique, le [Portal 10" (2e génération)](/fr/hardware/panels/meta/portal-10-gen2/).** Sa page présente les mesures, ce qui fonctionne et ce qui ne fonctionne pas et les étapes importantes de la configuration. L’application du panneau prend en charge les Portal avec leurs deux profils à partir de la version 1.0. Les versions antérieures utilisent le profil Generic. Panel Assistant 1.1 ajoute des profils dédiés aux Portal et Portal+ de 1re génération et au Portal Go. Les informations sur les autres modèles proviennent de la documentation de Meta pour les développeurs et de témoignages publics de propriétaires. Elles n’ont pas été vérifiées sur ces appareils.
:::

Meta (anciennement Facebook) a commercialisé Portal comme écran connecté pour les appels vidéo à partir de 2018, puis a cessé de vendre les modèles grand public en 2022 ([MobileSyrup, juin 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Tous les Portal fonctionnent sous Android avec une interface propre à Meta. La documentation de Meta pour les développeurs indique que tous les modèles disposent d’un commutateur **ADB Enabled** dans **Settings › Debug** ([Meta, configuration de Portal pour les applications Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Ce commutateur permet à Panel Assistant d’installer son application. Portal fait ainsi partie des rares écrans connectés bon marché et faciles à trouver qui peuvent servir de panneau Home Assistant sans accès root.

C’est un achat d’occasion intéressant. On trouve souvent pour une somme modique un écran de 10 pouces bien conçu, avec une caméra, des microphones, un haut-parleur et un curseur de confidentialité. Il faut toutefois tenir compte de contraintes propres au Portal par rapport à un panneau mural conçu pour cet usage. Il faut notamment laisser le compte Meta connecté et rétablir la connexion de débogage après chaque redémarrage. Consultez la [page du modèle 10" (2e génération)](/fr/hardware/panels/meta/portal-10-gen2/#avant-lachat) avant d’acheter.

<a id="also-sold-as"></a>

## Autres noms commerciaux

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go. Le modèle 10" de 2e génération porte la référence WD50JM. Les noms de code des appareils incluent `omni`, `aloha`, `ohana`, `cipher` et `terry`, et les paquets logiciels de Meta utilisent le préfixe `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modèles et prise en charge

| Modèle                                                                | Année de sortie | Écran                                     | Android | Nom de code de l’appareil                | Prise en charge par Panel Assistant                                                                                                                                                                                                                    |
| --------------------------------------------------------------------- | --------------- | ----------------------------------------- | ------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Portal (2e génération)**                                            | 2019            | 10,1 pouces, 1280×800, paysage            | 10      | `omni` (mesuré)                          | **[Préliminaire](/fr/hardware/panels/meta/portal-10-gen2/)**. Un appareil testé, avec son propre profil matériel                                                                                                                                       |
| [Portal Mini](/fr/hardware/panels/meta/portal-mini/)                  | 2019            | 8 pouces, 1280×800                        | 10      | `omni` (signalé par un propriétaire)     | Profil de la gamme. Non testé                                                                                                                                                                                                                          |
| [Portal+ (2e génération)](/fr/hardware/panels/meta/portal-plus-gen2/) | 2021            | 14 pouces, 2160×1440                      | 10      | `cipher` (signalé par la communauté)     | Non testé. Profil de la gamme                                                                                                                                                                                                                          |
| [Portal Go](/fr/hardware/panels/meta/portal-go/)                      | 2021            | 10,1 pouces, 1280×800, sur batterie       | 10      | `terry` (signalé par la communauté)      | Non testé. Profil dédié dans Panel Assistant 1.1, sans validation sur un appareil à ce jour                                                                                                                                                            |
| [Portal (1re génération)](/fr/hardware/panels/meta/portal-gen1/)      | 2018            | 10,1 pouces, 1280×800                     | 9       | `aloha` (signalé par des propriétaires)  | Non testé. Profil dédié dans Panel Assistant 1.1, sans validation sur un appareil à ce jour. Cette plateforme plus ancienne a moins de capteurs. D’après les témoignages, elle détecte la lumière ambiante mais ne dispose pas de capteur de mouvement |
| [Portal+ (1re génération)](/fr/hardware/panels/meta/portal-gen1/)     | 2018            | 15,6 pouces, 1920×1080, pivotant          | 9       | `aloha` (signalé par des propriétaires)  | Non testé. Profil dédié dans Panel Assistant 1.1, sans validation sur un appareil à ce jour                                                                                                                                                            |
| Portal TV                                                             | 2019            | Aucun écran, se branche sur un téléviseur | 9       | `ripley` (signalé par des propriétaires) | **Non pris en charge**, faute d’écran et d’interface tactile intégrés                                                                                                                                                                                  |

Les versions d’Android sont celles indiquées par la documentation de Meta pour les développeurs, qui recense la gamme de 2e génération, le Mini et le Go sous Android 10 et les modèles de 1re génération sous Android 9. Ces deux versions dépassent le minimum requis par Panel Assistant, Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Identifier votre modèle

L’étiquette du **10" (2e génération)** porte la référence **WD50JM**. Cherchez ce numéro dans les annonces d’occasion. Les vendeurs appellent souvent toutes les générations « Portal », alors que la 1re génération repose sur une plateforme différente et plus ancienne.

En mode de sélection automatique du profil, l’application du panneau se fonde sur les informations qu’Android indique sur l’appareil. Le nom imprimé par Meta sur l’emballage n’intervient pas dans ce choix.

- Si Android indique le modèle **Portal** et le nom de code **`omni`**, l’application reconnaît le 10" (2e génération) et charge son [profil dédié](/fr/hardware/panels/meta/portal-10-gen2/), dans lequel la caméra, les microphones et le capteur de lumière sont activés conformément aux mesures.
- Dans Panel Assistant 1.1, un Portal qui signale **`terry`** reçoit le profil dédié au Portal Go. Un Portal de 1re génération dont Android signale **`ohana`** comme identifiant matériel reçoit le profil Portal (1re génération). Si Android signale **`aloha`** à la fois comme identifiant d’appareil et comme identifiant matériel, il reçoit le profil Portal+ (1re génération). Ces trois profils restent à confirmer sur un appareil.
- Tout autre Portal qui signale **`omni`** (la plateforme sous Android 10, que le Mini partagerait), **`aloha`** ou **`ohana`** (la plateforme sous Android 9 des Portal et Portal+ de 1re génération), ou **`cipher`** (signalé sur le Portal+ de 2e génération), reçoit le **profil de la gamme Meta Portal**. Ce profil conserve la véritable extinction de l’écran et la gestion du lanceur Meta. Il laisse le panneau vérifier lui-même la présence de la caméra et du microphone et ne déclare ni capteur de lumière ni densité d’écran. Ces caractéristiques n’ont pas été mesurées sur ces modèles.
- Un Portal qui indique une autre identité, y compris le Portal TV avec `ripley`, utilise le [profil Generic](/fr/install/supported-panels/#tous-les-autres-panneaux-android).

Le diagnostic de l’application du panneau indique quel profil a été choisi. Si vous avez un Portal Mini, un Portal+ ou un Portal Go, vous pouvez [nous communiquer](https://github.com/panel-assistant/android/issues) le nom de code de l’appareil et le profil sélectionné pour aider à vérifier les informations sur ce modèle dans la [liste des panneaux](/fr/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Points communs à la gamme

Ces points proviennent de la documentation de Meta ou du logiciel commun aux modèles. Ils ont été confirmés sur le 10" (2e génération) et devraient s’appliquer aux autres modèles, sur lesquels ils restent à vérifier.

- **ADB se règle dans l’interface de Meta.** Le commutateur se trouve dans **Settings › Debug › ADB Enabled** en dehors des options pour les développeurs Android. La documentation Meta indique de saisir le code PIN s’il est demandé. Sur l’appareil testé, il s’agissait du code PIN défini pour le compte Meta lors de la configuration.
- **La configuration nécessite de se connecter à un compte Meta** avant de pouvoir ouvrir les réglages. Meta propose une connexion via Facebook ou WhatsApp. Seul Facebook a fonctionné lors de nos essais. Laissez ce compte connecté tant que vous utilisez le Portal comme panneau. La [page du modèle 10" (2e génération)](/fr/hardware/panels/meta/portal-10-gen2/#avant-lachat) en explique la raison.
- **Le micrologiciel d’origine ne donne pas accès au root.** Les Portal du commerce sont livrés avec des versions de production verrouillées, sans `su`. Aucune méthode de déverrouillage du chargeur de démarrage n’est connue. Des recherches communautaires signalent désormais qu’une configuration avec des privilèges temporaires est possible sur certains builds. Voir [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant peut fonctionner sans root sur un Portal. Les fonctions qui nécessitent le root, comme la mise à jour autonome et le contrôle à distance par captures d’écran, restent indisponibles. Le Portal testé utilise Android 10, alors qu’Android 11 est nécessaire pour prendre des captures d’écran via les services d’accessibilité sans root.
- **Lors de la configuration, Panel Assistant tente de désactiver le vérificateur de paquets sur les Portal qui indiquent `omni` ou `aloha`.** Lorsque le vérificateur est désactivé, le programme d’installation Android ne vérifie plus la signature Meta des applications et des mises à jour, y compris celles de l’application du panneau. La configuration enregistre le réglage du vérificateur à rétablir. Si le vérificateur est déjà désactivé au premier enregistrement, la configuration retient le réglage d’origine, qui l’active. La commande **Retirer de ce panneau** dans Panel Assistant tente de rétablir le réglage enregistré via ADB réseau. La désinstallation de l’application peut se poursuivre si le rétablissement échoue.
- **WebView propre à Meta.** Le micrologiciel d’origine vérifié n’accepte que le fournisseur WebView de Meta. Seule Meta peut donc le mettre à jour. Le Portal 10 pouces de 2e génération testé était livré avec Chromium **131**. En novembre 2026, l’outil de mise à jour de Meta a installé WebView 16.0.1, basé sur Chromium **138**. Chromium 138 ne reçoit plus de correctifs de sécurité de Chromium, mais aucune défaillance du tableau de bord ne lui a été attribuée. Les recherches communautaires présentées ci-dessous n’ont pas établi de méthode validée pour mettre à niveau WebView. Sur les autres modèles Portal, les versions et les possibilités de mise à niveau restent à vérifier.
- **Meta met progressivement fin à Portal.** Meta a arrêté les ventes de Portal en 2022 et a depuis retiré des fonctions. Attendez-vous à ce que d’autres services Meta, voire certaines méthodes de connexion, cessent de fonctionner au fil du temps. L’application du panneau ne dépend d’aucun de ces services. Meta garde toutefois seule la maîtrise du compte et du commutateur ADB auquel ce compte donne accès.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 et recherches communautaires sur la configuration

**Au 29 octobre 2026.** La [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), publiée le 21 mai 2026, concerne une faille du noyau Linux dans le mécanisme de verrouillage rtmutex/futex. Elle peut permettre à du code déjà exécuté localement d’obtenir des privilèges plus élevés. La [fiche CVE officielle](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) lui attribue une gravité élevée et un score CVSS 3.1 de **7,8**. Du code local non fiable, par exemple celui d’une application malveillante, pourrait en tirer parti pour prendre le contrôle de l’appareil. La faille permet aussi aux propriétaires de modifier des réglages normalement verrouillés.

Des recherches communautaires font état d’un accès temporaire à des privilèges élevés sur certaines versions du micrologiciel Portal. Ces témoignages ne constituent pas une validation indépendante par Panel Assistant et ne permettent pas d’étendre la prise en charge à d’autres versions du micrologiciel. Le Portal TV figure aussi dans ces recherches et reste incompatible avec Panel Assistant.

Panel Assistant utilise toujours la [procédure d’installation USB sur le micrologiciel d’origine](/fr/hardware/panels/meta/portal-10-gen2/#installer-panel-assistant). Il n’intègre pas cet exploit. Toute tentative d’exploitation peut bloquer ou faire redémarrer l’appareil, et les modifications persistantes de configuration ne corrigent pas la faille. Les mesures sur le micrologiciel d’origine et les niveaux de prise en charge indiqués sur ces pages restent valables.

Pour en savoir plus sur ces recherches, consultez la [section correspondante en anglais](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="firmware"></a>

## Micrologiciels

Ces catalogues recensent les builds indexés, les URL de téléchargement d’origine de Meta et les copies conservées sur Internet Archive. Les URL d’origine sont des liens CDN signés qui peuvent expirer.

- [Portal (1re génération)](/fr/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1re génération)](/fr/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2e génération)](/fr/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/fr/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2e génération)](/fr/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/fr/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/fr/hardware/firmware/builds/meta-portal-tv/), non pris en charge comme panneau Panel Assistant.

## Sources

- [Meta pour les développeurs, configuration de Portal pour les applications Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/). Procédure **Settings › Debug › ADB Enabled**, liste des modèles pris en charge et version d’Android de chaque modèle.
- [MobileSyrup, juin 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Retrait des Portal grand public par Meta.
