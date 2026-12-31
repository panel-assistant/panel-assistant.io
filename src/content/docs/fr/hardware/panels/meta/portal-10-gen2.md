---
title: Meta Portal 10" (2e génération)
description: Caractéristiques et conseils d’achat pour le Meta Portal 10 pouces (2e génération), modèle WD50JM, un écran connecté équipé d’un Qualcomm QCS605 sous Android 10, testé sur un appareil physique exécutant Panel Assistant sans root.
vendor: Meta
model: Portal 10" (2e génération), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 pouces, 1280 × 800
support: Préliminaire
root: Sans root, le commutateur ADB de Meta suffit pour la configuration
webview_ships_with: 'WebView de Meta, Chromium 131.0.6778.39 sur le micrologiciel 3051355900018050'
webview_can_reach: 'Chromium 138 — seule Meta peut le mettre à niveau. Meta a mis à jour son WebView vers la version 16.0.1 en novembre 2026. Aucun autre fournisseur n’est accepté. Cette version majeure ne reçoit plus de correctifs de sécurité de Chromium'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2e génération)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Le Portal 10" (2e génération), modèle **WD50JM**, fonctionne comme panneau Home Assistant sans root. Connectez-vous avec Facebook, puis [activez ADB](#enabling-adb) pour permettre à votre ordinateur d’installer l’application. Procédez ensuite à l’[installation par USB](#installing-panel-assistant).

La prise en charge du Portal exige la version 1.0 ou ultérieure de l’application du panneau.

:::caution
**Gardez le compte Meta connecté et ne désactivez pas l’application de configuration de Meta (`com.facebook.alohaapps.devicesetup`).** Sans ces deux éléments, le Portal testé a perdu à la fois le commutateur ADB et la fonction de réinitialisation d’usine à l’écran de Meta. Seule la [réinitialisation matérielle](#recovery-factory-reset) a permis de le récupérer, et elle efface tout.
:::

<a id="enabling-adb"></a>

## Activer ADB

Il vous faut un ordinateur équipé de Chrome, d’Edge ou d’un autre navigateur basé sur Chromium, ainsi qu’un câble USB-C de données.

1. Lors de la configuration de Meta, connectez-vous avec Facebook. Refusez si possible le téléchargement du micrologiciel. Meta ne publie aucune procédure pour revenir en arrière.
2. Sur le Portal, ouvrez **Paramètres › Débogage**.
3. Touchez **ADB activé** une seule fois. Lorsque vous y êtes invité, saisissez le code PIN du compte Meta avec lequel vous vous êtes connecté.
4. Connectez le Portal à l’ordinateur par USB-C.
5. La première fois, touchez **Autoriser** sur le Portal. Avec l’installateur USB, le message apparaît lorsque vous appuyez sur **Rechercher mon panneau**.

**Le réglage « ADB activé » a le même aspect dans les deux états. Chaque appui active ou désactive ADB.** Pour vérifier, lancez l’[installateur USB](/fr/install/install-over-usb/) et appuyez sur **Rechercher mon panneau**. Si le Portal ne figure pas dans la liste, touchez **ADB activé** une fois de plus et vérifiez à nouveau.

Si l’application du panneau est déjà installée, remplacez les étapes 2 et 3. Touchez **Lanceur** dans le menu de navigation de l’application, ouvrez **Options pour les développeurs** et activez **Débogage USB**.

Aucune méthode vérifiée ne permet d’activer le débogage réseau (ADB sur votre réseau) sans ordinateur.

<a id="installing-panel-assistant"></a>

## Installer Panel Assistant

1. Lancez l’[installateur USB](/fr/install/install-over-usb/) depuis Home Assistant.
2. Lorsque l’écran de configuration du tableau de bord apparaît sur le Portal, [ajoutez le panneau](/fr/install/installing-ha-paneld/) dans Panel Assistant.

L’installateur définit l’application du panneau comme écran d’accueil et lui accorde les autorisations d’accès au microphone et à la caméra. Il désactive aussi l’économiseur d’écran et la barre de balayage vers le haut de Meta.

Il tente également de désactiver le vérificateur de paquets d’Android. S’il y parvient, le Portal cesse de vérifier que les nouvelles applications sont signées par Meta.

Si le tableau de bord ne s’affiche pas à la bonne taille, modifiez **Zoom (%)** dans les réglages du [moteur de rendu intégré](/fr/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Avant l’achat

- **Il faut un compte Facebook.** Un nouveau compte créé pour le panneau convient. La connexion avec WhatsApp n’a pas fonctionné lors de nos essais.
- **Le compte doit rester connecté.** Sans lui, nous n’avons trouvé aucun moyen de réactiver ADB.
- **ADB ne reste pas activé.** D’après les retours, il se désactive à chaque redémarrage. Nous avons perdu le débogage réseau à chaque redémarrage. Les [mises à jour](#updates) habituelles ne nécessitent ni l’un ni l’autre.
- **Meta abandonne progressivement Portal.** Ses services et, éventuellement, ses méthodes de connexion risquent de cesser de fonctionner.

Pour que le débogage USB se réactive après chaque redémarrage, activez **Maintenir ADB actif par USB**. Cette option se trouve sur la page **Configurer** du panneau, dans les réglages avancés de **Système**.

<a id="what-works"></a>

## Ce qui fonctionne

Nous avons testé un Portal du commerce sans root, sous le micrologiciel `QKQ1.210213.001.3051355900018050` (correctif de sécurité du 2020-08-05). Il est depuis passé au micrologiciel `3051392000021050`, et l’application y fonctionne toujours.

- **Tableau de bord :** l’affichage est fluide.
- **Caméra :** désactivée par défaut. Activez-la depuis la carte **Caméra** de la page Configurer.
- **Voix :** les microphones, le mot de réveil et les réponses vocales fonctionnent avec l’[assistant vocal](/fr/manage/voice-assistant/).
- **Lumière ambiante :** luminosité et couleur.
- **Extinction de l’écran :** le rétroéclairage s’éteint complètement.
- **Réveil :** touchez deux fois l’écran. Un mouvement à proximité le réveille également.

<a id="current-limitations"></a>

## Limites actuelles

- **Laissez la veille automatique désactivée, comme elle l’est par défaut.** L’écran peut s’éteindre alors que vous êtes devant, puis se réveiller, et ainsi de suite.
- **La première réponse vocale peut être silencieuse.** Le volume multimédia peut être à zéro au démarrage. Réglez-le avec l’entité **Lecteur multimédia** du panneau dans Home Assistant.
- **L’application Paramètres de Meta masque celle d’Android.** Pour ouvrir celle d’Android, touchez **Lanceur** dans le menu de navigation de l’application du panneau, puis **Paramètres**.
- **Avant la version 1.1.0-rc2 de l’application du panneau, l’indicateur de caméra que l’application affiche à l’écran ne peut pas être désactivé.**

<a id="updates"></a>

## Mises à jour

Lancez la mise à jour depuis Home Assistant. Si la demande d’installation d’Android reste affichée sur le Portal, touchez **Installer**. À partir de la version 1.0, les mises à jour fonctionnent après un redémarrage, sans root ni débogage réseau.

Si l’application du panneau n’est pas autorisée à installer les mises à jour, Home Assistant affiche une réparation après le redémarrage du Portal. À partir de la version 1.1.0-rc2, une réparation apparaît également si le vérificateur de paquets d’Android refuse une mise à jour. Dans les deux cas :

1. Activez [ADB](#enabling-adb) et connectez le Portal à votre ordinateur par USB.
2. Lancez l’installateur USB depuis Home Assistant, comme décrit dans [Un panneau qui ne peut pas être mis à jour](/fr/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Il réactive le débogage réseau pour permettre la mise à jour.
3. Relancez la mise à jour, puis vérifiez que le Portal ouvre toujours le tableau de bord comme écran d’accueil.

<a id="privacy"></a>

## Confidentialité

Le Portal continue d’exécuter les logiciels de Meta. Nous n’avons pas réalisé d’audit complet.

- **L’analyse des images de la caméra par Meta fonctionne sans allumer le voyant vert.** Pour détecter les mouvements et les présences, Meta surveille la pièce en permanence au moyen d’un flux distinct et réduit.
- **Le voyant vert s’allume chaque fois que l’application du panneau utilise la caméra.** L’application ne peut pas ouvrir le flux de Meta.
- **Les applications de Meta communiquent avec Meta.** Elles ont envoyé environ 3 Mo en 25 minutes environ après une réinitialisation d’usine. Nous n’avons observé aucun envoi de vidéo, mais le test était trop court pour exclure cette possibilité.
- **Meta consigne l’activité,** notamment l’utilisation du curseur de confidentialité et l’état du voyant de la caméra.
- **Le curseur de confidentialité fonctionne pour l’application du panneau.** Lorsque la caméra est couverte, l’application ne reçoit aucune image. Lorsque le curseur était en position « microphones coupés », l’assistant vocal n’a rien entendu.
- **À partir de la version 1.0, l’application signale que le microphone est coupé dans cette position.** Nous ne l’avons pas vérifié dans Home Assistant.
- **Le flux de la caméra de l’application du panneau est disponible sur votre réseau local tant que la caméra est activée.** Il inclut le son de la pièce si l’accès au microphone est autorisé.

<a id="recovery-factory-reset"></a>

## Récupération : réinitialisation d’usine

Cette opération efface tout, y compris l’application du panneau et ses réglages. Elle fonctionne sans les applications de Meta, sans écran fonctionnel et sans ADB. Une nouvelle configuration exige de se connecter à Meta. Ne réinitialisez donc pas un Portal qui fonctionne.

1. Débranchez l’alimentation et **déconnectez tout câble USB relié à un ordinateur**.
2. Maintenez **les deux boutons de volume** enfoncés et rebranchez l’alimentation. Gardez les boutons enfoncés jusqu’à ce que le Portal indique que l’effacement est en cours.
3. Recommencez la configuration de Meta, [activez ADB](#enabling-adb) et [installez Panel Assistant](#installing-panel-assistant).

Si le Portal apparaît sur un ordinateur comme périphérique USB Qualcomm, la réinitialisation n’a pas démarré. Rien n’a changé. Recommencez à l’étape 1.

<a id="specifications"></a>

## Caractéristiques techniques

Également vendu sous les noms Meta Portal, Facebook Portal, Portal (2e génération) et Portal 10". Android indique le modèle `Portal` et l’appareil `omni`.

|                 |                                                                                                                              |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| SoC             | Qualcomm **QCS605**, 8 cœurs                                                                                                 |
| RAM             | Environ **3 Go**                                                                                                             |
| Stockage        | 6,7 Go pour les applications et les données, environ 3,9 Go libres après configuration. Aucun emplacement pour carte mémoire |
| Écran           | **1280×800** en mode paysage, 10,1 pouces                                                                                    |
| Android         | 10 (API 29), arm64-v8a                                                                                                       |
| Capteurs        | Accéléromètre et capteur d’inclinaison. Lumière ambiante avec détection de la couleur. **Aucun capteur de proximité**        |
| Caméra          | **13 MP**. Résolution proposée aux applications : 1280×720                                                                   |
| Audio           | Deux microphones, un haut-parleur                                                                                            |
| Confidentialité | Curseur à trois positions : tout activé, caméra couverte, caméra couverte et microphones coupés                              |
| Boutons         | Volume uniquement. Aucun bouton d’alimentation                                                                               |
| Radios          | Wi-Fi, Bluetooth avec Bluetooth Low Energy                                                                                   |
| Root            | Aucun. Aucune méthode connue pour déverrouiller le chargeur de démarrage                                                     |

<a id="firmware"></a>

## Micrologiciel

Le [catalogue des micrologiciels](/fr/hardware/firmware/builds/meta-portal-10-gen2/) répertorie les versions et les téléchargements. Le chargeur de démarrage est verrouillé, vous ne pouvez donc pas flasher d’image. Pour les recherches de la communauté sur ce micrologiciel, consultez [CVE-2026-43499](/fr/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant n’a pas testé cette méthode.
