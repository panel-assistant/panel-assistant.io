---
title: Assistant vocal
description: Activez l’assistant vocal d’un panneau pour Assist dans Home Assistant, choisissez les mots d’activation et les pipelines et résolvez les problèmes courants.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Un panneau doté d’un microphone peut recevoir des commandes vocales pour [Assist](https://www.home-assistant.io/voice_control/) dans Home Assistant et énoncer les réponses.

<a id="turn-it-on"></a>

## L’activer

Vous avez besoin d’un pipeline Assist avec reconnaissance et synthèse vocales. Home Assistant appelle un pipeline un assistant, et celui qu’il crée pour vous peut ne disposer ni de l’une ni de l’autre. Pour les ajouter, suivez la [documentation de Home Assistant sur Assist](https://www.home-assistant.io/voice_control/).

1. Sélectionnez **Visiter** sur la page de l’appareil du panneau dans Home Assistant, puis ouvrez **Configurer**.
2. Sur la carte **Voix**, activez **Assistant vocal**. Il peut déjà être activé après une nouvelle installation.
3. Choisissez les mots d’activation :
   - **Si la carte Voix affiche Modifier dans Tous les panneaux**, ouvrez **Tous les panneaux → Paramètres** dans la barre latérale de Panel Assistant. Cochez les mots d’activation sur la carte **Assistant vocal**.
   - **Sinon**, cochez-les sous **Mots d’activation** sur la carte **Voix** du panneau.
4. Pour attribuer à un mot d’activation son propre pipeline, par exemple dans une autre langue, développez les réglages avancés de cette carte. Sur la carte **Voix** du panneau, utilisez **Pipelines des mots d’activation**.

Si l’interrupteur **Assistant vocal** est absent, le panneau ne signale pas de microphone. La [page consacrée au matériel](/fr/hardware/) de votre panneau peut indiquer son microphone et son haut-parleur.

Désactivez **Assistant vocal** pour que le panneau cesse d’écouter les mots d’activation. Une autre fonction, comme le son ambiant capté par la caméra, peut toujours utiliser le microphone.

Pour arrêter toute écoute, utilisez [**Couper le micro**](#settings) (Panel Assistant 1.1 avec la version 1.1 de l’application du panneau). Avec la version 1.0 de l’application du panneau, désactivez **Assistant vocal** et, si l’option est proposée, **Caméra** sur la page **Configurer**.

<a id="wake-words-and-pipelines"></a>

## Mots d’activation et pipelines

Le panneau intègre **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** et **Alexa**. Vous pouvez en utiliser plusieurs à la fois, ou ajouter et [ajuster](/fr/manage/custom-wake-words/#testing-and-tuning) des [mots d’activation personnalisés](/fr/manage/custom-wake-words/). Chaque mot d’activation utilise le pipeline préféré de Home Assistant, sauf si vous en choisissez un autre.

- **Panel Assistant 1.1 avec la version 1.1 de l’application du panneau :** les panneaux dotés d’un microphone partagent une liste de mots d’activation et de pipelines. La liste reprend au départ les mots que ces panneaux utilisent déjà. Un panneau peut donc commencer à écouter un nouveau mot. Une fois la liste créée, les réglages de l’entité Assist ne permettent plus de modifier les mots d’activation.
- **Version 1.0 de l’application du panneau :** chaque panneau conserve ses propres mots d’activation et pipelines sur sa page Configurer.
- **Panel Assistant 1.0 :** vous pouvez aussi modifier les mots d’activation, mais pas leurs pipelines, sous **Paramètres > Assistants vocaux**.

Le panneau détecte lui-même les mots d’activation. Tant que l’assistant vocal attend un mot d’activation, le panneau n’envoie aucun son à Home Assistant.

Après l’activation, il envoie le son jusqu’à la fin de votre commande. Si l’option [**Conserver les extraits d’activation**](#wake-clips) est activée, il envoie aussi les 3 secondes de son qui précèdent l’activation.

À partir de 1.1.0-rc2, l’option **Voix nouvelle génération** de Home Assistant Labs entraîne aussi l’envoi de ces 3 secondes par le panneau. Prononcez alors le mot d’activation et la commande d’une seule traite : le panneau n’émet aucun son d’activation.

Les questions complémentaires, les conversations lancées par une automatisation et le bouton Assist du tableau de bord ne nécessitent pas de mot d’activation. L’enregistrement depuis le tableau de bord et le son ambiant capté par la caméra peuvent aussi utiliser le microphone.

<a id="during-a-conversation"></a>

## Pendant une conversation

Le panneau émet un bref carillon et affiche une ondulation lorsqu’il entend un mot d’activation. Les bords de l’écran pulsent dans une couleur qui identifie le pipeline. Si l’agent pose une question complémentaire, le panneau reprend l’écoute sans que vous ayez à répéter le mot d’activation. Une lueur orange fixe autour de l’écran indique qu’une annonce est en cours de diffusion ou qu’un appel sonne.

Dans Panel Assistant 1.1, le volume des lecteurs multimédias en cours de lecture dans la zone du panneau est baissé ou coupé, puis rétabli après l’échange. Pour empêcher ce réglage automatique, ouvrez l’étape **Voix** des options du panneau dans Home Assistant. Désactivez **Baisser le volume des autres lecteurs de cette zone pendant que le panneau écoute**.

Si deux appareils signalent le même mot d’activation dans un intervalle de deux secondes, un seul répond, même s’ils se trouvent dans des zones différentes. Parmi les panneaux d’une même zone équipés de l’application du panneau 1.1.0-rc2, celui qui a le mieux entendu le mot répond.

Pour choisir lequel répond, attribuez-leur des mots d’activation différents. S’ils partagent la liste **Tous les panneaux**, désactivez **Assistant vocal** sur celui qui ne doit pas répondre.

<a id="announcements-and-starting-a-conversation"></a>

## Annonces et lancement d’une conversation

Pour utiliser ces actions, activez **Assistant vocal** :

- **`assist_satellite.announce`** énonce un message, éventuellement précédé d’un bref carillon.
- **`assist_satellite.start_conversation`** énonce une invite, puis écoute la réponse. L’agent de conversation doit prendre en charge cette fonction, ce que l’agent intégré à Home Assistant ne fait pas.

Sans microphone ou sans assistant vocal, utilisez la [synthèse vocale](/fr/manage/text-to-speech/#use-a-text-to-speech-voice).

À partir de 1.1.0-rc2, la carte **Panel Assistant Annonce** permet de diffuser des annonces sur vos panneaux ou de les appeler. Pour cela, sur un téléphone ou un ordinateur, vous devez ouvrir Home Assistant en HTTPS, même chez vous. Le tableau de bord du panneau lui-même ne nécessite pas HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## Le bouton Assist du tableau de bord

À partir de la version 1.1 de l’application du panneau, le bouton Assist de Home Assistant peut lancer l’assistant vocal du panneau via HTTP ou HTTPS. **Assistant vocal** doit être activé et le microphone utilisable. Sinon, Home Assistant ouvre sa propre boîte de dialogue Assist. Si le microphone est coupé, le panneau indique qu’il ne peut pas écouter.

À partir de la version 1.1 de l’application du panneau, une page du tableau de bord peut enregistrer du son si Home Assistant est chargé via HTTPS. La détection du mot d’activation est suspendue pendant qu’une page enregistre. Pour empêcher l’enregistrement depuis le tableau de bord, désactivez **Micro du tableau de bord** dans Configurer → Tableau de bord.

<a id="settings"></a>

## Réglages

Développez les réglages avancés de la carte **Voix** pour afficher les options suivantes :

- **Sensibilité au mot d’activation :** Faible, Normale ou Élevée. Avec le réglage Élevée, le panneau se réveille plus facilement, mais aussi plus souvent par erreur.
- **Gain du microphone (dB) :** augmentez-le si le panneau se réveille mais comprend mal les commandes prononcées de l’autre côté de la pièce.
- **Source audio :** laissez la valeur **Reconnaissance vocale** sauf indication contraire.

Panel Assistant 1.1 et la version 1.1 de l’application du panneau ajoutent les réglages suivants à la carte Voix :

- **Couper le micro :** désactive toute écoute sur le panneau, y compris la détection du mot d’activation, Assist, le son ambiant capté par la caméra et l’écoute par les pages du tableau de bord. Ce réglage est aussi disponible sous forme d’interrupteur sur l’appareil du panneau dans Home Assistant.
- **Capteur de bruit ambiant** (désactivé par défaut) : fournit un capteur Niveau de bruit ambiant, en décibels au-dessus du niveau de référence du panneau dans le calme. Aucun son n’est enregistré ni envoyé. Le capteur utilise le microphone même lorsque l’assistant vocal est désactivé.
- **Volume vocal adaptatif** (désactivé par défaut) : réduit le volume des réponses et des annonces dans une pièce calme. Le capteur de bruit ambiant doit être activé. **Volume adaptatif en pièce calme (%)** fixe ce niveau à 70 % du volume du panneau par défaut.

<a id="wake-clips"></a>

## Extraits d’activation

**Conserver les extraits d’activation** vous permet d’entendre ce qui a réveillé le panneau. Cette option envoie à Home Assistant les 3 secondes de son qui précèdent chaque activation qui lance une conversation.

Elle nécessite Panel Assistant 1.1 et la version 1.1 de l’application du panneau. Elle apparaît uniquement lorsque le panneau est connecté à Panel Assistant.

1. Sur le panneau lui-même ou sur sa page Configurer dans Panel Assistant, développez les réglages avancés de la carte **Voix**.
2. Choisissez de conserver les extraits pendant 1 heure, 1 jour ou 7 jours. La collecte s’arrête ensuite automatiquement.
3. Sur la page Configurer dans Panel Assistant, écoutez, téléchargez ou supprimez les extraits.

Home Assistant supprime chaque extrait environ 30 jours après sa réception. Les extraits sont exclus des sauvegardes de Home Assistant.

<a id="troubleshooting"></a>

## Dépannage

**Le panneau ne se réveille jamais.** Vérifiez que l’option **Assistant vocal** est activée et que votre mot d’activation est coché. Réglez ensuite la [**Sensibilité au mot d’activation**](#settings) sur Élevée.

**Il se réveille mais ne comprend pas la commande ou affiche « Je n’ai pas compris ».** Vérifiez que le pipeline du mot d’activation dispose à la fois de la reconnaissance et de la synthèse vocales. Augmentez ensuite légèrement le [**Gain du microphone (dB)**](#settings).

**L’entité Assist est indisponible ou désactivée.** Vérifiez que le panneau est connecté à Home Assistant et que l’option **Assistant vocal** est activée. Panel Assistant désactive l’entité lorsqu’un panneau connecté et compatible signale que l’assistant vocal est désactivé.
