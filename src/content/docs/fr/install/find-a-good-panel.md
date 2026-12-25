---
title: Quel panneau acheter ?
description: Les points à vérifier avant d’acheter un panneau mural et les modèles sur lesquels Panel Assistant fonctionne avec le micrologiciel d’origine.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Cherchez un panneau mural sous Android 8.0 ou une version ultérieure sur ARM, avec la possibilité d’activer le débogage.** Certains écrans connectés de grandes marques sont verrouillés.

<a id="check-before-you-buy"></a>

## À vérifier avant l’achat

1. **Cherchez le panneau sur [Mon panneau est-il pris en charge ?](/fr/install/supported-panels/)** sous l’un de ses noms. Consultez sa fiche technique pour savoir avec quel micrologiciel il a été testé. Une mise à jour ultérieure peut changer ce que le panneau autorise.
   - Sur les panneaux classés sous **Nécessitent une version d’Android préparée par le propriétaire**, Panel Assistant ne s’installera pas avec le micrologiciel d’origine.
2. **Vérifiez que l’annonce indique Android 8.0 ou une version ultérieure sur ARM.**
3. **Si le panneau n’est pas répertorié, renseignez-vous auprès du vendeur sur le débogage.** Le micrologiciel livré permet-il d’activer le débogage USB ou réseau (ADB) ?
   - La présence des Options pour les développeurs dans les Paramètres ne suffit pas. Le fabricant peut quand même restreindre le débogage.
4. **Vérifiez la boîte d’encastrement.** Les dimensions, par exemple 86 mm ou 120 mm, varient selon le pays. Vérifiez que l’arrière du panneau rentre dans votre boîte.
5. **Vérifiez l’alimentation.** Un même modèle peut être proposé en version secteur, en version alimentée par Ethernet (PoE) ou en version basse tension.
6. **Si vous comptez commuter une charge, vérifiez les caractéristiques nominales des relais.** Le [NSPanel Pro Gen2 86](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/) annonce 5 A par relais et 10 A au total pour des charges résistives.
   - D’autres types de charges peuvent nécessiter une limite inférieure. Les relais ne fonctionnent que si le panneau est alimenté par le secteur.
7. **Choisissez en fonction de votre tableau de bord.** Un petit écran carré convient à quelques commandes. Avec 2 Go de RAM, le panneau est limité lorsqu’il affiche un tableau de bord exigeant.

À la réception, [préparez le panneau](/fr/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Panneaux qui fonctionnent avec leur micrologiciel d’origine

Panel Assistant a fonctionné sur chacun de ces panneaux. La page consacrée au matériel explique les [niveaux de prise en charge](/fr/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configuration avec le micrologiciel d’origine et étapes documentées

| Panneau                                                                                                                       | Prise en charge                     | À vérifier en premier                                                                                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/fr/hardware/panels/sonoff/nspanel-pro-86p/) et [120P](/fr/hardware/panels/sonoff/nspanel-pro-120p/) | Complète                            | Essayez le mode développeur dans l’application mobile eWeLink. S’il n’apparaît pas, les [autres étapes](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access) nécessitent un ordinateur et un câble USB.                              |
| [Tuya TPA10](/fr/hardware/panels/tuya/tpa10/)                                                                                 | Complète                            | L’accès au débogage et le moteur du navigateur dépendent de la version du micrologiciel. La fiche indique les versions signalées.                                                                                                        |
| [Shelly Wall Display X2i](/fr/hardware/panels/shelly/wall-display-x2i/)                                                       | Complète                            | La possibilité de déverrouiller le mode développeur [dépend du micrologiciel](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Les relais sont inactifs lorsque le panneau est alimenté par USB.                  |
| [Meta Portal 10" (2nd gen)](/fr/hardware/panels/meta/portal-10-gen2/)                                                         | Préliminaire                        | Lisez l’avertissement sur le Meta Portal ci-dessous.                                                                                                                                                                                     |
| [Smatek S9E](/fr/hardware/panels/smatek/s9e/)                                                                                 | Testé par la communauté             | Le débogage réseau (port 5555) est activé au démarrage dans les deux versions examinées. Vérifiez si vous achetez la version secteur ou PoE/CC.                                                                                          |
| [Electron WF2489T](/fr/hardware/panels/electron/wf2489t/), également vendu sous les noms Apolosign WF2489T et ZHICAI SMT1019  | Testé par la communauté             | Sous V1.0A d’origine, utilisez les Options pour les développeurs d’Android 14. Sous V2.0 du fournisseur, le débogage USB et le débogage réseau sur le port 5555 sont activés au démarrage. L’accès root diffère entre les deux versions. |
| [Sunworld YC-SM55P](/fr/hardware/panels/sunworld/yc-sm55p/)                                                                   | Testé par la communauté             | Le débogage USB et le débogage réseau sur le port 5555 sont activés au démarrage sur la version Android 14 examinée. Vérifiez votre version. Les annonces proposent aussi Android 11 ou 13.                                              |
| [Sonoff NSPanel Pro Gen2 86](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Retours de propriétaires uniquement | La procédure d’activation du mode développeur eWeLink est la même dans les micrologiciels 4.8.0 à 4.9.6 examinés. Les retours en conditions réelles concernent deux panneaux de propriétaires sous 4.6.0 et 4.7.0.                       |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Panneaux fonctionnels dont la première étape reste à documenter

Demandez au vendeur comment activer le débogage USB avec le micrologiciel livré sur le panneau et si le port USB permet le transfert de données.

| Panneau                                                                                                      | Prise en charge                     | À vérifier en premier                                                                                   |
| ------------------------------------------------------------------------------------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/fr/hardware/panels/electron/wf1589t/)                                                    | Complète                            | Comment activer le débogage. Toutes les étapes suivantes sont documentées.                              |
| [Electron SMT156](/fr/hardware/panels/electron/smt156/)                                                      | Testé par la communauté             | Comment activer le débogage.                                                                            |
| [Portworld YC-SM10P](/fr/hardware/panels/portworld/yc-sm10p/), également vendu sous le nom Sunworld YC-SM10P | Testé par la communauté             | Deux versions sont vendues sous ce nom. Les retours concernent celle équipée du RK3566 et d’Android 11. |
| [Electron SMT97T](/fr/hardware/panels/electron/smt97t/)                                                      | Retours de propriétaires uniquement | Le retour d’un seul propriétaire.                                                                       |

<a id="think-twice-about-these"></a>

## Modèles à examiner avec prudence

- **Panneaux Tuya de 4 pouces.** Les modèles sous Linux visuellement identiques ne peuvent pas exécuter d’applications Android. Vérifiez sur l’annonce du modèle exact la présence d’Android 8.1 ou d’une version ultérieure, d’un PX30, d’au moins 1 Go de RAM et d’au moins 8 Go de stockage.
  - Les modèles Android comprennent le [Tuya T6E](/fr/hardware/panels/tuya/t6e/), le [Smatek S6E](/fr/hardware/panels/smatek/s6e/) et le Sznaner 86M. Le fonctionnement de Panel Assistant n’est encore confirmé sur aucun d’eux.
  - Évitez les modèles Linux `TPP01-Z` et Smatek `P6EL` (RK3308, 256 Mo de RAM, 256 Mo de stockage).
- **Écrans connectés verrouillés.** L’[Aqara Panel Hub S1 Plus](/fr/hardware/panels/aqara/panel-hub-s1-plus/), l’[Echo Show](/fr/hardware/panels/amazon/echo-show-5-gen2/) sous Fire OS et le [Lenovo ThinkSmart View](/fr/hardware/panels/lenovo/thinksmart-view/) nécessitent une version d’Android préparée par leur propriétaire.
- **Sur un [Meta Portal](/fr/hardware/panels/meta/), la session d’un compte Meta doit rester ouverte.** Le débogage se désactive à chaque redémarrage. Le réglage **Maintenir ADB USB activé** de l’application du panneau peut réactiver le débogage USB, mais pas le débogage réseau.
  - Meta ne publie aucune méthode pour revenir à une version précédente après une mise à jour. Si possible, [refusez le téléchargement pendant la configuration](/fr/hardware/panels/meta/portal-10-gen2/#enabling-adb).
- **Terminaux de caisse (EPOS).** Ils peuvent ressembler à des panneaux muraux, mais ils sont presque certainement verrouillés et ont le moins de chances de faire fonctionner Panel Assistant.
- **Panneaux sous Android 8 et 9.** Leur moteur de navigateur s’arrête à Chromium 138, qui ne reçoit plus de correctifs de sécurité. Le Portal 10" (2nd gen) utilise lui aussi Chromium 138, et seul Meta peut le mettre à jour.
- **Tablettes.** Nous déconseillons de fixer une tablette au mur. Une batterie au lithium qui reste branchée pendant des années présente un risque potentiel d’incendie.

<a id="common-worries"></a>

## Inquiétudes fréquentes

- **Tableau de bord vide ou message « Navigateur non pris en charge ».** En général, le WebView du système est trop ancien. Panel Assistant peut installer un WebView vérifié pendant la configuration sur les panneaux pris en charge. Sur de nombreux autres modèles, vous pouvez [le mettre à jour vous-même](/fr/hardware/guides/update-the-webview/).
- **Modèle non répertorié.** Panel Assistant fonctionne aussi sur ce modèle s’il répond aux [prérequis](/fr/install/supported-panels/#what-a-panel-needs).
- **Accès root.** L’installation n’en a pas besoin. Sur certains modèles, [quelques fonctions supplémentaires](/fr/hardware/guides/root-access/) l’exigent.
