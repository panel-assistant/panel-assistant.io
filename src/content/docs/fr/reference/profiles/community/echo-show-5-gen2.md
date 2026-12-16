---
title: Echo Show 5 Gen 2 (rapport d’un propriétaire sous LineageOS)
description: Les observations d’un propriétaire sur un Echo Show 5 de 2021 sous LineageOS 18.1, les points qui restent à vérifier et les panneaux à envisager pour Home Assistant.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Un contributeur indique que ha-paneld fonctionnait bien sur son Echo Show 5 de 2021 (deuxième génération, `cronos`) avec une image communautaire de LineageOS 18.1. Panel Assistant n’a pas encore confirmé ce résultat sur un appareil. Fire OS d’origine n’est pas pris en charge. Si vous achetez un écran pour votre tableau de bord Home Assistant, nous recommandons un autre appareil. [Rapport du contributeur](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Si vous en possédez déjà un

Le rapport porte sur un seul appareil qui fonctionnait déjà sous LineageOS 18.1 (Android 11). Les rapports de juillet 2026 indiquent que ha-paneld fonctionnait avec le profil Generic et qu’un profil intégré préliminaire a ensuite reconnu l’appareil. Ils ne vérifient ni la connexion à Home Assistant, ni le fonctionnement du tableau de bord et du tactile, ni la variation de luminosité, la mise en veille, le réveil ou les mesures de lumière ambiante, ni le brouillon de profil actuel. Les autres modèles d’Echo Show et l’édition Kids restent également à vérifier. [Premier rapport](https://github.com/panel-assistant/android/issues/28), [diagnostic complémentaire](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [observations brutes](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="périmètre-du-profil"></a>

Si votre appareil fonctionne déjà sous LineageOS 18.1, vous pouvez essayer le [brouillon YAML](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) pour `cronos` en suivant la [procédure d’importation manuelle](/fr/reference/profiles/community/). Le brouillon 1.0 pour `cronos` utilise déjà `brightness-zero` pour éteindre l’écran. Il précède les vérifications d’identité de LineageOS et la configuration sans accès root. Dans Panel Assistant 1.1, trois profils disponibles uniquement par importation couvrent la famille MT8163. `community-cronos-lineageos18.yaml` (révision `1.2.0`) ajoute `setting_defaults.dashboard_zoom: 85` pour la zone d’affichage 960×480 de `cronos`. `community-amazon-echo-show-lineageos18.yaml` (révision `1.1.0`) couvre les trois modèles Echo Show 5/8 avec Solteam `JSA1214`, `checkers`, `cronos` et `crown`. `community-amazon-echo-spot-lineageos18.yaml` (révision `1.0.0`) couvre l’Echo Spot de 1re génération (`rook`) et son écran circulaire de 2,5 pouces en 480×480, sans service de cache de caméra et avec capteur de lumière ambiante TI `OPT3001` uniquement (`sensors.proximity: false`). Les trois profils exigent `ro.product.system.device` et une identité de version LineageOS correspondante (`ro.build.display.id` ou `ro.lineage.device`) afin d’exclure toute correspondance sur le Fire OS d’origine. Ils fonctionnent sans accès root (`platform.su_form: none`, `platform.app_can_su: false`) et utilisent le service Android `AccessibilityService` pour simuler un toucher à distance, prendre des captures d’écran et contrôler la barre de navigation sans `su` applicatif. L’extinction de l’écran utilise `brightness-zero` par défaut en attendant des essais sur un appareil réel pour déterminer si le réveil après `accessibility-lock` se fait au toucher ou exige un bouton de volume. Le cache de confidentialité physique de la caméra des Show 5/8 reste strictement en lecture seule. Le nom de code `rook` désigne l’Echo Spot de 1re génération et ne s’applique pas à l’Echo Show 8 de 2e génération. Après redémarrage, vérifiez le profil actif, la connexion à Home Assistant et chacune des fonctions d’affichage dont vous avez besoin avant de vous y fier sans surveillance.

<a id="limites"></a>

Le nœud et les valeurs de rétroéclairage signalés n’établissent ni la prise en charge d’un pilote de luminosité ni des limites matérielles sûres.

Sous Fire OS d’origine, utilisez l’appareil comme un Echo ou choisissez un autre panneau pour Home Assistant. Le projet ne prend en charge aucune méthode de passage de Fire OS d’origine à LineageOS. La maintenance des ROM communautaires et la récupération de l’appareil sont également hors du périmètre de prise en charge du projet.

<a id="amazons-platform"></a>

## La plateforme d’Amazon

<a id="verified-facts"></a>

### Faits vérifiés

Amazon annonce des mises à jour de sécurité pour l’Echo Show 5 de 2021 jusqu’au 31 décembre 2029 au moins. Amazon répertorie aussi ce modèle parmi les appareils capables de piloter une maison connectée via Matter. Tenez compte de l’écran de 5,5 pouces et du gigaoctet de mémoire vive de l’exemplaire signalé si vous prévoyez un tableau de bord très chargé. [Liste des mises à jour de sécurité d’Amazon](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [compatibilité Matter selon Amazon](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [rapport sur l’appareil](https://github.com/panel-assistant/android/issues/28).

Amazon vend des emplacements sponsorisés sur les écrans d’accueil des Echo Show. Selon son aide, les propriétaires peuvent désactiver la personnalisation des annonces, mais des annonces sponsorisées peuvent encore s’afficher. [Annonce d’Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [paramètres publicitaires d’Amazon](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Avis de la communauté

Certains propriétaires d’Echo contestent l’affichage d’annonces payantes sur des appareils qu’ils ont déjà achetés et y voient une façon de continuer à en tirer des revenus. Des utilisateurs qui cherchent à réutiliser le matériel Echo estiment que les restrictions les enferment dans l’écosystème d’Amazon. [Discussion entre propriétaires d’Echo](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [discussion sur la réutilisation](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### Le point de vue de Panel Assistant

Nous privilégions les appareils dont les propriétaires disposent d’une méthode documentée pour installer et exécuter leurs propres logiciels. Nous jugeons abusifs les changements unilatéraux des conditions après l’achat et la collecte à grande échelle de données sur le foyer. Pour un tableau de bord Home Assistant, nous accordons davantage de poids à une méthode d’installation documentée et à un fonctionnement confirmé sur le micrologiciel que vous pouvez réellement utiliser.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## De meilleures options pour un tableau de bord Home Assistant

Le [guide des panneaux](/fr/install/supported-panels/) permet de comparer les observations et essais disponibles pour chaque modèle. Vérifiez le modèle et le micrologiciel exacts avant l’achat. L’Echo est un écran à poser. Les panneaux muraux peuvent nécessiter un boîtier adapté, un raccordement au secteur et l’intervention d’un installateur. Incluez ces coûts dans votre comparaison.

Les annonces britanniques ci-dessous ont été consultées le 22 novembre 2026. L’Echo Show 5 de 2021 d’occasion était affiché à **44,98 £, livraison comprise**, en bon état. Un Echo Show 5 Gen 3 **neuf** était affiché à **69,99 £**, avec une livraison standard selon le code postal. Cette annonce Gen 3 sert uniquement de repère de prix et ne renseigne pas sur la compatibilité du Gen 2. Aucun des deux panneaux muraux neufs avec un prix indiqué ci-dessous n’était moins cher que l’Echo d’occasion. [Annonce Gen 2 d’occasion](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [annonce Gen 3 neuf](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panneau                                                                                                                              | Dans quels cas l’envisager                                                                                                                                                                                                                                          | Prix relevé                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/fr/hardware/panels/sonoff/nspanel-pro-86p/)                                                                | Un panneau mural compact pour quelques commandes. Vérifiez l’accès au débogage sur le micrologiciel et tenez compte de l’écran plus petit. Il s’agit du 86P d’origine.                                                                                              | **75 £ neuf**, livraison standard incluse dans l’annonce. [Boutique SONOFF](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                            |
| [Shelly Wall Display X2i](/fr/hardware/panels/shelly/wall-display-x2i/)                                                              | Un panneau mural plus grand, avec une méthode sans root testée sur des versions précises du micrologiciel. Vérifiez le premier accès au débogage pour la version que vous recevrez. Les observations concernant le X2i lui sont propres au sein de la gamme Shelly. | **159,99 £ neuf**, TVA comprise et livraison standard gratuite au Royaume-Uni selon les conditions du vendeur. [Boutique Shelly](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/fr/hardware/panels/tuya/tpa10/)                                                                                        | Un panneau mural de 10,1 pouces pour un tableau de bord plus grand. Avant de commander, vérifiez les exigences de micrologiciel avec accès root et de WebView.                                                                                                      | Aucun prix vérifié pour un appareil disponible, livré au Royaume-Uni.                                                                                                                              |
| [Sonoff NSPanel Pro 120P](/fr/hardware/panels/sonoff/nspanel-pro-120p/) et [Electron WF1589T](/fr/hardware/panels/electron/wf1589t/) | Deux autres modèles testés par le projet. Comparez leur format et la méthode d’installation propre au micrologiciel sur la page de chaque appareil.                                                                                                                 | Aucun prix indiqué.                                                                                                                                                                                |
