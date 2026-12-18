---
title: Trouver un bon panneau
description: Un guide d’achat si vous n’avez pas encore de panneau mural. Pourquoi un panneau d’un fabricant peu connu est souvent un meilleur achat qu’un écran connecté de grande marque, quelles inquiétudes sont fondées et quoi vérifier avant de payer.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Au quotidien, le panneau le plus simple à utiliser vient souvent d’un fabricant dont vous n’avez jamais entendu parler.** L’annonce donne peu de détails, le panneau est vendu sous plusieurs marques et il est généralement livré sans documentation. Mais il est conçu pour être fixé au mur et tourne souvent sous un Android standard qui laisse l’accès au débogage ouvert. C’est ce dont Panel Assistant a besoin pour s’installer.

Avec un écran connecté d’une grande marque, le pari est inverse. Le matériel est bien conçu, mais le fabricant garde la main grâce au logiciel. Certains appareils s’ouvrent à certaines conditions. Sur d’autres, Panel Assistant ne peut pas fonctionner avec le micrologiciel d’origine.

<a id="two-kinds-of-panel"></a>

## Deux types de panneaux

|                      | Un panneau d’un fabricant peu connu                                                                                                                                                                                                                         | Un écran connecté de grande marque                                                                                                                                                                                                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Avant l’achat        | Peu d’informations. Nos [fiches techniques](/fr/hardware/) indiquent ce que contient chaque panneau que nous connaissons et sous quels [autres noms](/fr/install/supported-panels/#prise-en-charge-des-panneaux-et-retours-des-propriétaires) il est vendu. | Beaucoup d’informations auprès du fabricant et dans les essais et avis.                                                                                                                                                                                                                                          |
| Installation         | Sur la plupart des panneaux de la page [Choisir un panneau](/fr/install/supported-panels/), Panel Assistant s’installe avec le micrologiciel d’origine.                                                                                                     | L’[Aqara Panel Hub S1 Plus](/fr/hardware/panels/aqara/panel-hub-s1-plus/), l’[Echo Show](/fr/hardware/panels/amazon/echo-show-5-gen2/) sous Fire OS et le [Lenovo ThinkSmart View](/fr/hardware/panels/lenovo/thinksmart-view/) sont livrés verrouillés et nécessitent un Android préparé par leur propriétaire. |
| Conditions           | Le fabricant n’impose aucune condition une fois Panel Assistant installé.                                                                                                                                                                                   | Panel Assistant s’installe sur un [Meta Portal](/fr/hardware/panels/meta/), mais la session d’un compte Meta doit rester ouverte et la connexion de débogage est perdue à chaque redémarrage.                                                                                                                    |
| Usage prévu          | Au mur, avec montage dans une boîte d’encastrement. Certains modèles ont des relais, des LED, des boutons et des capteurs climatiques.                                                                                                                      | Sur une table, avec l’assistant du fabricant et les appels vidéo.                                                                                                                                                                                                                                                |
| Moteur du navigateur | Souvent ancien à la livraison. Sur de nombreux modèles, [il peut être mis à jour](/fr/hardware/guides/update-the-webview/).                                                                                                                                 | Celui qu’autorise le fabricant. Sur le Portal 10" (2e génération), c’est Chromium 138, qui ne reçoit plus de correctifs de sécurité.                                                                                                                                                                             |
| Où l’acheter         | Neuf, auprès de vendeurs sur des places de marché en ligne.                                                                                                                                                                                                 | Souvent seulement d’occasion. Meta a arrêté de vendre le Portal en 2022.                                                                                                                                                                                                                                         |

<a id="panels-that-run-on-their-own-firmware"></a>

## Panneaux qui fonctionnent avec leur micrologiciel d’origine

Panel Assistant a fonctionné sur chacun de ces panneaux avec le micrologiciel du fabricant. Les panneaux sont regroupés selon que leur fiche documente ou non la première étape, l’activation du débogage. Le niveau de prise en charge est celui des [fiches techniques](/fr/hardware/#panneaux).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configuration avec le micrologiciel d’origine et étapes documentées

| Panneau                                                                                                                       | Prise en charge   | À vérifier en premier                                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/fr/hardware/panels/sonoff/nspanel-pro-86p/) et [120P](/fr/hardware/panels/sonoff/nspanel-pro-120p/) | full              | À partir de la version 1.4 du micrologiciel, le mode développeur a disparu des paramètres. Le [tableau des versions](/fr/hardware/panels/sonoff/#firmware-quirks-by-version) indique ce que permet chacune.                                   |
| [Tuya TPA10](/fr/hardware/panels/tuya/tpa10/)                                                                                 | full              | L’accès au débogage et le moteur du navigateur dépendent de la version du micrologiciel. La fiche indique les versions signalées par les propriétaires.                                                                                       |
| [Shelly Wall Display X2i](/fr/hardware/panels/shelly/wall-display-x2i/)                                                       | full              | La possibilité de déverrouiller le mode développeur [dépend du micrologiciel](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                         |
| [Meta Portal 10" (2e génération)](/fr/hardware/panels/meta/portal-10-gen2/)                                                   | preliminary       | La session d’un compte Meta doit rester ouverte, et il faut réactiver le débogage après chaque redémarrage. Lisez [Avant l’achat](/fr/hardware/panels/meta/portal-10-gen2/#avant-lachat).                                                     |
| [Smatek S9E](/fr/hardware/panels/smatek/s9e/)                                                                                 | community-tested  | ADB réseau sur le port 5555 est activé au démarrage dans les deux versions examinées. Vérifiez si vous achetez la version secteur ou PoE/CC.                                                                                                  |
| [Electron WF2489T](/fr/hardware/panels/electron/wf2489t/), également vendu sous les noms Apolosign WF2489T et ZHICAI SMT1019  | community-tested  | Sous `V1.0A` d’origine, utilisez les options pour les développeurs standard d’Android 14. Sous `V2.0` du fournisseur, le débogage USB et réseau sur le port 5555 sont activés au démarrage. L’accès root diffère entre les deux versions.     |
| [Sunworld YC-SM55P](/fr/hardware/panels/sunworld/yc-sm55p/)                                                                   | community-tested  | Le débogage USB et réseau sur le port 5555 sont activés au démarrage sur la version Android 14 examinée. Les annonces proposent aussi Android 11 ou 13. Vérifiez la version avant l’achat.                                                    |
| [Sonoff NSPanel Pro Gen2 86](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | owner report only | La procédure d’activation du mode développeur eWeLink est la même dans les micrologiciels 4.8.0 à 4.9.6 examinés. Les retours sur du matériel en fonctionnement portent toujours sur deux exemplaires d’un propriétaire, sous 4.6.0 et 4.7.0. |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Panneaux fonctionnels dont la première étape reste à documenter

Demandez au vendeur comment activer le débogage USB avec le micrologiciel livré sur le panneau et vérifiez que le port USB permet le transfert de données.

| Panneau                                                                                                      | Prise en charge   | À vérifier en premier                                                                                   |
| ------------------------------------------------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/fr/hardware/panels/electron/wf1589t/)                                                    | full              | Comment activer le débogage. Toutes les étapes suivantes sont documentées.                              |
| [Electron SMT156](/fr/hardware/panels/electron/smt156/)                                                      | community-tested  | Comment activer le débogage.                                                                            |
| [Portworld YC-SM10P](/fr/hardware/panels/portworld/yc-sm10p/), également vendu sous le nom Sunworld YC-SM10P | community-tested  | Deux versions sont vendues sous ce nom. Les retours concernent celle équipée du RK3566 et d’Android 11. |
| [Electron SMT97T](/fr/hardware/panels/electron/smt97t/)                                                      | owner report only | Le retour d’un seul propriétaire.                                                                       |

<a id="where-you-live"></a>

## Ce qui dépend de votre lieu de résidence

Trois éléments dépendent de l’endroit où vous vivez.

- **La boîte d’encastrement.** Ses dimensions varient selon le pays. Le [Sonoff NSPanel Pro](/fr/hardware/panels/sonoff/) est vendu sous les noms 86P et 120P, d’après les dimensions des boîtes de 86 mm et de 120 mm. Le [NSPanel Pro Gen2 86](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/) est conçu pour la boîte de 86 mm utilisée dans l’UE. Vérifiez que l’arrière du panneau rentre dans votre boîte.
- **L’alimentation et les relais.** Un même modèle peut être proposé en version secteur, en version alimentée par Ethernet ou en version basse tension. Le [Smatek S9E](/fr/hardware/panels/smatek/s9e/) est vendu pour une alimentation de 100–240 V CA et, sous le nom S9PE-NZ, pour du PoE ou du 9–24 V CC. Vérifiez les caractéristiques nominales des relais par rapport à la charge que vous souhaitez commuter. Le NSPanel Pro Gen2 86 annonce 5 A par relais et 10 A au total pour des charges résistives. D’autres types de charges peuvent nécessiter une limite inférieure. Les relais ne fonctionnent que si le panneau est alimenté par le secteur. Sur le [Shelly Wall Display X2i](/fr/hardware/panels/shelly/wall-display-x2i/), ils sont inactifs lorsque le panneau est alimenté par USB.
- **Le nom dans l’annonce.** L’[Aqara Panel Hub S1 Plus](/fr/hardware/panels/aqara/panel-hub-s1-plus/) a un identifiant de modèle pour l’Europe, les États-Unis, l’Australie et la Corée et un autre pour la Chine. Le [Tuya T6E](/fr/hardware/panels/tuya/t6e/) est aussi vendu par Smatek, Zemismart, Avatto et MOES. La page [Choisir un panneau](/fr/install/supported-panels/) répertorie tous les noms que nous connaissons. Chacun renvoie à la même fiche pour le matériel concerné.

<a id="what-about-a-tablet"></a>

## Et une tablette ?

Nous déconseillons toujours de fixer une tablette au mur. Il faut y amener un câble d’alimentation, difficile à dissimuler. La batterie reste branchée pendant des années, et une batterie au lithium présente un risque potentiel d’incendie. Une vieille tablette paraît bon marché, mais elle ne reçoit souvent plus de mises à jour de sécurité et peine à afficher un tableau de bord moderne. Un panneau mural s’installe dans une boîte d’encastrement, s’alimente depuis le mur sans batterie à charger et s’intègre discrètement.

<a id="the-fears-honestly"></a>

## Quelles craintes sont fondées ?

La plupart des mauvaises expériences se résument à quelques problèmes. Certains sont réels. La plupart sont déjà résolus.

<a id="real-so-check-before-you-buy"></a>

### Les problèmes réels à vérifier avant l’achat

- **Les terminaux de point de vente font illusion, mais c’est le choix le plus risqué.** Un terminal de caisse ou de commande (EPOS) peut ressembler à un panneau mural élégant. Il s’agit presque certainement des appareils Android les plus verrouillés que vous puissiez acheter et de ceux qui ont le moins de chances de faire fonctionner Panel Assistant.
- **Certains panneaux sont verrouillés.** Quelques panneaux sont livrés avec le débogage désactivé et sans réglage pour l’activer. Ils figurent sous [Nécessitent un Android préparé par le propriétaire](/fr/install/supported-panels/) dans « Choisir un panneau ». Panel Assistant ne peut pas s’y installer avec le micrologiciel d’origine. Les appareils conçus pour un autre usage, comme le [Lenovo ThinkSmart View](/fr/hardware/panels/lenovo/thinksmart-view/) destiné aux salles de réunion, sont les plus susceptibles d’être verrouillés.
- **Certains panneaux Tuya de 4 pouces sont des modèles Linux visuellement identiques.** Les annonces « 4-inch Tuya Smart Control Panel » mélangent les modèles Rockchip PX30 sous Android 8.1 (dont les [Tuya T6E](/fr/hardware/panels/tuya/t6e/), [Smatek S6E](/fr/hardware/panels/smatek/s6e/) et Sznaner 86M, FX et F7, avec 1 à 2 Go de RAM et 8 Go d’eMMC) et les séries `TPP01-Z` et Smatek `P6EL` Linux sur Rockchip RK3308 (256 MB de RAM, 256 MB de NAND SPI, Linux 5.10). Seuls les panneaux PX30 sous Android 8.1 exécutent Panel Assistant. Les `TPP01-Z` sous Linux sur RK3308 ne peuvent pas exécuter les applications Android. Avant de commander, vérifiez sur l’annonce exacte la présence d’Android 8.1, du PX30, d’au moins 1 Go de RAM et de 8 Go de stockage.
- **L’accès dépend du micrologiciel.** [Certaines versions du micrologiciel du Sonoff NSPanel Pro](/fr/hardware/panels/sonoff/) masquent le réglage de débogage. Sur le Shelly Wall Display X2i, le [déverrouillage dépend du micrologiciel](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Chaque fiche indique avec quel micrologiciel le panneau a été vérifié.
- **Le fabricant peut changer la donne plus tard.** Une mise à jour peut changer ce que le panneau autorise. La page du NSPanel Pro documente [chaque version du micrologiciel](/fr/hardware/panels/sonoff/#firmware-quirks-by-version). Meta ne publie aucune méthode pour revenir à une version précédente après une mise à jour du Portal. C’est pour cela que [sa fiche](/fr/hardware/panels/meta/portal-10-gen2/#avant-lachat) suggère de refuser le téléchargement pendant la configuration.
- **Certains moteurs de navigateur ne peuvent pas être mis à jour.** Seul Meta peut mettre à jour le moteur du Portal 10" (2e génération), passé à Chromium 138 en novembre 2026. Les panneaux sous Android 8 et 9 s’arrêtent à Chromium 138, qui ne reçoit plus de correctifs de sécurité. Une version plus récente d’Android laisse davantage de marge.
- **La mémoire limite les petits panneaux.** Avec 2 Go de RAM, le panneau est limité lorsqu’il affiche un tableau de bord exigeant. Le [comparatif des performances](/fr/hardware/#performance-comparison) présente côte à côte un panneau d’entrée de gamme, un de milieu de gamme et un haut de gamme.

<a id="mostly-solved"></a>

### Problèmes en grande partie résolus

- **« Le tableau de bord est vide » ou « Navigateur non pris en charge ».** C’est généralement dû à un WebView système ancien. Panel Assistant peut installer un WebView vérifié pendant la configuration sur les panneaux pris en charge. Le guide [Mettre à jour le WebView système](/fr/hardware/guides/update-the-webview/) couvre les autres cas.
- **« Mon modèle n’est sur aucune liste. »** Panel Assistant fonctionne aussi sur un panneau non répertorié s’il répond aux [prérequis](/fr/install/supported-panels/#ce-dont-un-panneau-a-besoin). Il lui faut Android 8.0 ou une version ultérieure sur ARM et l’accès au débogage. Le profil Generic couvre le tableau de bord, la luminosité et l’extinction de l’écran, l’audio et les capteurs standard.
- **« Personne ne documente ces panneaux. »** Nos [fiches techniques](/fr/hardware/) indiquent ce que contient chaque panneau, d’où viennent les informations et sous quels noms il est vendu.
- **« Je vais devoir le rooter. »** Pour l’installation, il suffit d’avoir accès au débogage Android par USB ou par le réseau. L’accès root ne sert qu’à quelques fonctions supplémentaires sur certains modèles. Chaque fiche précise lesquelles.
- **« Il lui faut une adresse fixe sur mon réseau. »** Panel Assistant retrouve le panneau quand son adresse change.

<a id="check-before-you-buy"></a>

## À vérifier avant l’achat

1. **Android 8.0 ou une version ultérieure sur ARM.** L’annonce précise généralement la version d’Android. Pour les panneaux Tuya de 4 pouces (`T6E`, `S6E`, `86M`), vérifiez aussi qu’ils sont équipés d’un PX30, de 1 à 2 Go de RAM et de 8 Go de stockage afin d’éviter un `TPP01-Z` visuellement identique sous Linux sur RK3308.
2. **Cherchez-le sur [Choisir un panneau](/fr/install/supported-panels/)** sous l’un de ses noms. S’il y figure, lisez sa fiche en vérifiant avec quel micrologiciel il a été testé. S’il appartient au groupe des appareils que le propriétaire doit préparer, Panel Assistant ne s’installera pas avec le micrologiciel d’origine.
3. **S’il n’est pas répertorié,** demandez au vendeur si le micrologiciel livré permet d’activer le débogage USB ou réseau (ADB). La présence des Options pour les développeurs dans les Paramètres ne suffit pas. Le fabricant peut restreindre la connexion de débogage dont se sert le programme d’installation.
4. **Vérifiez le montage et l’alimentation.** Contrôlez les dimensions de la boîte d’encastrement, le type d’alimentation (secteur, PoE ou courant continu) et les caractéristiques nominales du relais si vous comptez commuter une charge.
5. **Choisissez en fonction de votre tableau de bord.** Un petit écran carré convient à quelques commandes. Un écran de 10 pouces avec plus de RAM convient à un tableau de bord complet.
6. **Vous achetez un écran connecté de grande marque d’occasion ?** Consultez d’abord sa fiche pour connaître les conditions du fabricant. Sur un Meta Portal, par exemple, la session d’un compte Meta doit rester ouverte.

À la réception du panneau, la page [Préparer le panneau](/fr/install/prepare-a-panel/) vous guide dans les deux vérifications à faire avant de l’ajouter.
