---
title: Meta Portal (1re génération) et Portal+ (1re génération)
description: Caractéristiques matérielles des Facebook Portal et Portal+ de 2018, les premiers Portal sur la plateforme Android 9 de Meta, leurs différences et ce que l’on sait de leur utilisation avec Panel Assistant.
vendor: Meta
model: Portal (1st gen), Portal+ (1st gen)
soc: Non communiqué
android: '9'
screen: 10,1 pouces, 1280 × 800 ; Portal+ 15,6 pouces, 1920 × 1080
support: Non testé
root: Aucun root documenté ; Meta documente un commutateur ADB, et l’installation n’a pas été testée
webview_ships_with: 'Non établi pour ce modèle'
webview_can_reach: 'Non établi. La restriction au seul WebView de Meta sur le micrologiciel d’origine a été vérifiée sur le Portal 10 pouces (2e génération), pas sur ce modèle'
released: '2018'
sold_as_note: 'Écran paysage de 10,1 pouces, 1280×800 ; deux haut-parleurs large bande'
covers:
  - name: 'Portal+ (1re génération)'
    note: 'Écran de 15,6 pouces, 1920×1080, qui pivote entre paysage et portrait ; deux tweeters et un haut-parleur de graves de 4 pouces'
evidence: [documented]
sidebar:
  label: Portal (1re génération)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Non testé.** Aucun Portal de première génération n’a encore été testé avec Panel Assistant. D’après leurs propriétaires, les deux modèles s’identifient comme `aloha`, la plateforme Android 9 de Meta. Dans Panel Assistant 1.1, chaque modèle a son propre profil, qui reste à vérifier sur un appareil. L’application du panneau choisit le profil Portal (1re génération) si Android signale `ohana` comme identifiant matériel et le profil Portal+ (1re génération) s’il signale `aloha` comme identifiant d’appareil et comme identifiant matériel. Un Portal de 1re génération qui ne correspond à aucun de ces deux profils reçoit le profil de la gamme Meta Portal. L’installation et les commandes matérielles doivent encore être testées sur ces modèles. Le [Portal 10" (2e génération)](/fr/hardware/panels/meta/portal-10-gen2/) utilise une autre plateforme.
:::

Facebook a annoncé ensemble le Portal et le Portal+ en octobre 2018 comme ses premiers écrans connectés pour les appels vidéo. Ils ont été commercialisés aux États-Unis en novembre à 199 et 349 dollars. Ils partagent la caméra, les microphones, les commandes de confidentialité et le logiciel de Meta basé sur Android. L’écran et le son diffèrent. Les vendeurs indiquent souvent simplement « Portal » quelle que soit la génération. Vérifiez l’année de sortie et l’écran avant l’achat.

<a id="how-the-two-differ"></a>

## Différences entre les deux modèles

| Caractéristique   | Portal (1re génération)                                                                     | Portal+ (1re génération)                                         |
| ----------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Écran             | 10,1 pouces, 1280×800, paysage                                                              | 15,6 pouces, 1920×1080 (1080p), pivote entre paysage et portrait |
| Haut-parleurs     | Deux haut-parleurs large bande, 10 W                                                        | Deux tweeters et un haut-parleur de graves de 4 pouces           |
| Caméra            | 12 MP, champ de vision de 140°, cadrage et zoom automatiques                                | Identique                                                        |
| Microphones       | Quatre                                                                                      | Identique                                                        |
| Confidentialité   | Un bouton qui déconnecte la caméra et les microphones, et un cache à clipser sur l’objectif | Identique                                                        |
| Radios            | Wi-Fi et Bluetooth                                                                          | Identique                                                        |
| Android           | 9                                                                                           | 9                                                                |
| Processeur        | Non communiqué                                                                              | Non communiqué                                                   |
| Prix au lancement | 199 dollars                                                                                 | 349 dollars                                                      |

<a id="what-this-means-for-a-panel"></a>

## Ce que cela implique pour un usage comme panneau

- **ADB.** La documentation pour développeurs de Meta répertorie les modèles de première génération aux côtés des modèles plus récents pour le commutateur <span lang="en">**Settings › Debug › ADB Enabled**</span>. Ce commutateur est documenté pour ces modèles, mais l’installation de l’application du panneau n’y a pas été testée. Consultez [Activer ADB](/fr/hardware/panels/meta/portal-10-gen2/#activer-adb) pour les étapes vérifiées sur un appareil de deuxième génération.
- **Android 9** dépasse la version minimale requise par Panel Assistant, Android 8.0.
- **Capteurs.** Les propriétaires signalent un capteur de lumière ambiante et l’absence de capteur de mouvement. Il ne faut donc pas s’attendre à ce que l’écran se réveille au mouvement, comme le fait le logiciel de Meta sur la deuxième génération.
- **Le pied du Portal+.** L’écran du Portal+ pivote sur un socle fixe prévu pour poser l’appareil sur un bureau ou une étagère, plutôt que pour le fixer au mur.
- **Le compte Meta, ADB après un redémarrage et la réinitialisation d’usine.** Les observations de la section [Avant l’achat](/fr/hardware/panels/meta/portal-10-gen2/#avant-lachat) proviennent du modèle 10 pouces (2e génération). Vérifiez ces comportements séparément sur un appareil de première génération.

Si vous possédez l’un de ces modèles, les informations les plus utiles à [transmettre](https://github.com/panel-assistant/android/issues) sont le nom de code de l’appareil et la version d’Android indiqués dans les diagnostics de l’application du panneau.

<a id="firmware"></a>

## Micrologiciel

Des recherches communautaires indiquent que les deux modèles de première génération sur `aloha`, avec le micrologiciel `1041515800015050` et le noyau `4.4.153+`, ont servi de cibles de test pour la CVE-2026-43499. La [note sur la sécurité et la configuration de la gamme](/fr/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) indique les avantages possibles, les limites et la source. Panel Assistant n’a pas testé cet exploit de manière indépendante.

Chaque modèle dispose d’un catalogue de micrologiciels avec les builds indexés, les URL de téléchargement d’origine de Meta et les copies conservées par Internet Archive :

- [Micrologiciels du Portal (1re génération)](/fr/hardware/firmware/builds/meta-portal-10-gen1/).
- [Micrologiciels du Portal+ (1re génération)](/fr/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Sources documentaires

- [TechCrunch, octobre 2018](https://techcrunch.com/2018/10/08/facebook-portal/) : lancement, prix, caméra, microphones, écran pivotant et haut-parleur de graves du Portal+, bouton et cache de confidentialité, et base Android.
- [Essai de GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html) : tailles et résolutions d’écran, caméra, haut-parleurs et Bluetooth.
- [Meta for Developers : configuration de Portal pour les applications Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) : procédure ADB et version d’Android de chaque modèle.
