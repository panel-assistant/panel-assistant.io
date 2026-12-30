---
title: Meta Portal (1re génération) et Portal+ (1re génération)
description: Les Facebook Portal et Portal+ de 2018 sous Android 9, leurs différences et comment essayer Panel Assistant.
vendor: Meta
model: Portal (1re gén.), Portal+ (1re gén.)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 pouces, 1280 × 800 ; Portal+ 15,6 pouces, 1920 × 1080
support: Non testé
root: Aucun root documenté ; Meta documente un commutateur ADB, et l’installation n’a pas été testée
webview_ships_with: 'Non établi pour ce modèle'
webview_can_reach: 'Meta uniquement : le micrologiciel n’accepte que le WebView de Meta. Cette restriction ressort de l’analyse du micrologiciel et n’a pas encore été vérifiée sur un appareil. La version la plus récente proposée par Meta pour ce modèle reste inconnue'
released: '2018'
sold_as_note: 'Écran paysage de 10,1 pouces, 1280×800 ; deux haut-parleurs large bande'
covers:
  - name: 'Portal+ (1st gen)'
    note: 'Écran de 15,6 pouces, 1920×1080, qui pivote entre paysage et portrait ; deux tweeters et un haut-parleur de graves de 4 pouces'
evidence: [documented]
sidebar:
  label: Portal (1re génération)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Non testé.** Personne n’a encore fait fonctionner Panel Assistant sur un Portal ou un Portal+ de première génération (2018). L’installation et les commandes matérielles doivent encore être testées.

<a id="if-you-want-to-try-one"></a>

## Si vous souhaitez essayer l’un de ces modèles

1. Avant l’achat, vérifiez [l’année de sortie et l’écran](/fr/hardware/panels/meta/#models-and-support). Le modèle 10 pouces (2e génération) a un écran de même taille, mais porte une étiquette **WD50JM** et dispose d’un curseur de confidentialité à trois positions.
2. Consultez la section [Avant l’achat](/fr/hardware/panels/meta/portal-10-gen2/#before-you-buy) pour en savoir plus sur le compte Meta et ADB après un redémarrage, ainsi que les étapes de [réinitialisation d’usine](/fr/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Ces indications concernent le modèle 10 pouces (2e génération), dont le matériel est différent. Vérifiez donc chaque point sur votre appareil.
3. Pour permettre à votre ordinateur d’installer l’application, activez **Paramètres › Débogage › ADB activé**. Meta documente cette option pour les deux modèles. Suivez les [étapes d’activation d’ADB](/fr/hardware/panels/meta/portal-10-gen2/#enabling-adb), vérifiées sur un appareil de deuxième génération.
4. Essayez [l’installation par USB](/fr/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), qui n’a pas été testée sur ces modèles.
5. [Envoyez un rapport sur le matériel](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) en précisant le nom de code de l’appareil et la version d’Android indiqués dans les diagnostics de l’application du panneau.

<a id="how-the-two-differ"></a>

## Différences entre les deux modèles

|                 | Portal (1re génération)                                                                     | Portal+ (1re génération)                                 |
| --------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Écran           | 10,1 pouces, 1280×800, paysage                                                              | 15,6 pouces, 1920×1080, pivote entre paysage et portrait |
| Haut-parleurs   | Deux haut-parleurs large bande, 10 W                                                        | Deux tweeters et un haut-parleur de graves de 4 pouces   |
| Caméra          | 12 MP, champ de vision de 140°                                                              | Identique                                                |
| Microphones     | Quatre                                                                                      | Identique                                                |
| Confidentialité | Un bouton qui déconnecte la caméra et les microphones, et un cache à clipser sur l’objectif | Identique                                                |
| Radios          | Wi-Fi et Bluetooth                                                                          | Identique                                                |
| Processeur      | Qualcomm Snapdragon 835 (MSM8998)                                                           | Identique                                                |

Le socle fixe du Portal+ convient à une installation sur un bureau ou une étagère, mais pas à une fixation murale.

<a id="what-to-expect"></a>

## À quoi s’attendre

- **Android.** Les deux modèles fonctionnent sous Android 9, une version supérieure au minimum requis par Panel Assistant (8.0).
- **Capteurs.** Les propriétaires signalent un capteur de lumière ambiante et l’absence de capteur de mouvement. Ne vous attendez donc pas à ce que l’écran se réveille en cas de mouvement.
- **Profils.** Panel Assistant 1.1 propose un profil pour chaque modèle. Ces profils n’ont pas encore été vérifiés sur un appareil. D’après leurs propriétaires, les deux modèles s’identifient comme `aloha`. L’application du panneau vérifie donc aussi le nom du matériel :

| Informations fournies par Android                       | Profil                   |
| ------------------------------------------------------- | ------------------------ |
| Matériel `ohana`                                        | Portal (1re génération)  |
| Appareil et matériel `aloha`                            | Portal+ (1re génération) |
| Aucun des deux cas sur un Portal de première génération | Gamme Meta Portal        |

<a id="firmware"></a>

## Micrologiciel

Versions et téléchargements pour chaque modèle :

- [Portal (1re génération)](/fr/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1re génération)](/fr/hardware/firmware/builds/meta-portal-plus-gen1/)

Des recherches communautaires font état d’un exploit, CVE-2026-43499, testé sur les deux modèles avec le micrologiciel `1041515800015050`. Panel Assistant n’en a pas besoin, ne l’utilise pas et ne l’a pas testé. Consultez [les versions, les risques et la source](/fr/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Sources

- [TechCrunch, octobre 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [Essai de GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta : configuration de Portal pour les applications Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
