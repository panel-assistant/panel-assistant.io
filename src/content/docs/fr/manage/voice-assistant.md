---
title: Assistant vocal
description: Utiliser le microphone d’un panneau comme assistant vocal pour Assist dans Home Assistant, avec mots de réveil, pipelines, annonces et dépannage.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Un panneau doté d’un microphone peut servir d’assistant vocal pour [Assist](https://www.home-assistant.io/voice_control/) dans Home Assistant. Il écoute un mot de réveil, transmet votre commande à Home Assistant et énonce la réponse par le haut-parleur du panneau. Aucun appareil distinct n’est à ajouter : l’assistant vocal est une entité `assist_satellite.<panel>` sur l’appareil Home Assistant existant du panneau, et l’audio emprunte la connexion déjà utilisée par le panneau.

:::note
La carte Voix est proposée lorsque le profil de l’appareil déclare un microphone, ou lorsqu’Android signale un microphone intégré sur un panneau dont le profil ne le précise pas. Un microphone non vérifié doit réussir le contrôle de capture du panneau avant le début de l’écoute. Un profil déclarant explicitement l’absence de microphone ne propose pas Voix.
:::

## L’activer

La voix est activée par défaut sur une nouvelle installation lorsque le profil de l’appareil déclare un microphone. Les réglages déjà enregistrés sont préservés. Sur les autres panneaux proposant la carte Voix, activez **Assistant vocal** pour l’utiliser. Désactivez-le si vous ne souhaitez pas que le panneau écoute un mot de réveil.

1. Sélectionnez **Visiter** sur la page de l’appareil du panneau dans Home Assistant, puis ouvrez **Configurer** (par exemple, `http://<panel>:8888/` avec le port par défaut).
2. Sur la carte **Voix**, activez **Assistant vocal**.
3. Cochez chaque mot que le panneau doit écouter sous **Mots d’activation**.
4. Sous **Pipelines des mots d’activation**, choisissez le pipeline Assist à utiliser pour chaque mot coché.

Lorsque l’assistant vocal est désactivé, ses réservations du microphone sont libérées. Lorsqu’un panneau connecté et compatible signale que l’assistant vocal est désactivé, l’intégration Panel Assistant désactive l’entité Assist de ce panneau dans Home Assistant. Une autre fonction activée, comme l’audio de la pièce pour la caméra, peut toujours utiliser le microphone.

## Mots de réveil et pipelines

Le panneau intègre quatre mots de réveil : **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** et **Alexa**. Plusieurs peuvent être actifs simultanément, chacun associé à un pipeline Assist différent : un mot peut ainsi répondre dans une autre langue ou transmettre la commande à un autre agent de conversation. Laisser le réglage par défaut d’un mot utilise le pipeline actuellement préféré par Home Assistant. Si un pipeline affecté est supprimé ultérieurement, le mot de réveil revient aussi au pipeline préféré.

Vous pouvez également changer les mots de réveil actifs depuis Home Assistant : les réglages de l’entité Assist, sous **Paramètres > Assistants vocaux** ou sur la page de l’appareil du panneau, affichent la même liste et transmettent les modifications au panneau. Le pipeline de chaque mot de réveil se règle sur la page Configurer du panneau.

La détection du mot de réveil s’exécute sur le panneau, et non dans le cloud ou sur votre serveur Home Assistant. Le panneau commence à envoyer de l’audio à Home Assistant uniquement après avoir entendu un mot de réveil, et seulement tant que la reconnaissance vocale reçoit encore votre commande ; l’envoi cesse dès que Home Assistant signale la fin de la commande. Lorsque **Conserver les extraits d’activation** est activé, le panneau envoie aussi les 3 secondes de son précédant chaque activation qui lance une conversation. Vous pouvez ainsi entendre ce qui l’a déclenchée. Voir [Extraits d’activation](#extraits-dactivation).

Vous souhaitez un mot de réveil absent de cette liste ? Voir [Mots de réveil personnalisés](/fr/manage/custom-wake-words/).

## Ce que le panneau affiche

Un bref carillon et une ondulation marquent la détection d’un mot de réveil. Pendant l’écoute, la réflexion ou la réponse, les bords de l’écran prennent une teinte douce qui pulse lentement. La couleur identifie le pipeline qui répond : Panel Assistant attribue une couleur à chaque pipeline lors de sa première utilisation par un panneau et conserve cette association, pour qu’un même pipeline ait la même apparence sur tous les panneaux de la maison. Vous n’avez rien à configurer ici.

Si l’agent de conversation du pipeline pose une question complémentaire, le panneau reprend l’écoute automatiquement, sans qu’il soit nécessaire de répéter le mot de réveil.

Dans Panel Assistant 1.1, lorsque Home Assistant diffuse la réponse vocale en continu, le panneau peut commencer à parler dès qu’il reçoit les premiers sons, sans attendre la réponse complète. Si l’agent pose une question complémentaire, le panneau reprend l’écoute une fois la réponse terminée.

## Annonces et lancement d’une conversation

Une fois l’assistant vocal activé, `assist_satellite.announce` énonce un message sur le panneau depuis toute automatisation ou tout script, éventuellement précédé d’un bref carillon. `assist_satellite.start_conversation` énonce une invite puis écoute la réponse ; Home Assistant ne l’autorise qu’avec un agent de conversation capable de démarrer lui-même une conversation, ce que l’agent Home Assistant intégré ne permet pas. Ces deux services nécessitent que l’assistant vocal soit activé. Sur un panneau sans microphone, ou si l’assistant vocal est désactivé, utilisez le lecteur multimédia du panneau avec la voix de synthèse de votre choix. Voir [Synthèse vocale](/fr/manage/text-to-speech/#utiliser-une-voix-de-synthèse-vocale).

## Autres lecteurs dans la pièce

Dans Panel Assistant 1.1, l’étape **Voix** des options du panneau dans Home Assistant propose **Baisser le volume des autres lecteurs de cette zone pendant que le panneau écoute**, activé par défaut. Le volume des lecteurs multimédias de toute intégration en cours de lecture dans la zone du panneau est baissé ou coupé pendant l’échange, puis rétabli. Seul le panneau retenu pour répondre au mot de réveil baisse le volume dans la pièce.

## Plusieurs assistants dans une même pièce

Si deux appareils signalent le même mot de réveil à Assist sur la même instance Home Assistant dans un intervalle de deux secondes, Assist ignore le second signalement. Cela vaut même si les appareils se trouvent dans des zones différentes. Attribuez-leur des mots de réveil différents pour choisir à la voix lequel répond.

<a id="the-dashboards-own-assist-button"></a>

## Le bouton Assist du tableau de bord

À partir de la version 1.1 de l’application du panneau, un appui sur le bouton Assist de Home Assistant peut lancer l’assistant vocal du panneau via HTTP ou HTTPS si **Assistant vocal** est activé et que le microphone peut être utilisé. Si le panneau ne propose pas Assist en mode natif, Home Assistant ouvre sa propre boîte de dialogue Assist.

Pour enregistrer dans le navigateur, Home Assistant doit être chargé via HTTPS. Seules les pages de la même origine que Home Assistant peuvent utiliser le microphone. Les sites d’une autre origine ne peuvent donc pas enregistrer, même s’ils sont intégrés au tableau de bord. Lorsqu’une page enregistre du son, la détection du mot de réveil est suspendue et reprend à la fin de l’enregistrement.

Pour empêcher le navigateur d’enregistrer, désactivez **Micro du tableau de bord** dans Configurer → Tableau de bord. Ce réglage s’applique uniquement à l’enregistrement dans le navigateur.

## Réglages

La carte Voix propose quelques options de réglage en plus de la liste des mots de réveil :

- **Sensibilité au mot d’activation :** Faible, Normale ou Élevée. Élevée abaisse le seuil du modèle de mot de réveil : le panneau se réveille plus facilement, mais risque aussi davantage de se réveiller sur une fausse correspondance ; Faible exige une correspondance plus nette.
- **Gain du microphone (dB) :** amplifie uniquement l’audio envoyé à Home Assistant pour la transcription, jamais celui analysé par l’écoute du mot de réveil. Augmentez-le si le mot de réveil est détecté de façon fiable mais que les commandes prononcées de l’autre côté de la pièce sont manquées ou mal comprises.
- **Source audio :** la source audio Android utilisée pour capturer le microphone. Laissez sa valeur par défaut (`voice_recognition`) sauf indication contraire.

Panel Assistant 1.1 et la version 1.1 de l’application du panneau ajoutent les réglages suivants à la carte Voix.

- **Couper le micro** désactive toute écoute sur le panneau, y compris la détection du mot de réveil, Assist, le son ambiant de la caméra et l’écoute par les pages du tableau de bord. Un appel en cours sur le tableau de bord, par exemple via une carte d’interphone, reste connecté et ne transmet que du silence. Android peut donc encore indiquer que le microphone est utilisé. Ce réglage est aussi un interrupteur sur l’appareil du panneau dans Home Assistant, ce qui permet de couper le micro par automatisation. La commande Android pour couper le microphone, si le panneau en dispose, est indépendante.
- **Capteur de bruit ambiant** (désactivé par défaut) transmet à Home Assistant le **Niveau de bruit ambiant**, en décibels au-dessus du niveau de référence du panneau dans le calme. Seule la valeur numérique quitte le panneau. Aucun son n’est enregistré ni envoyé. Si l’assistant vocal est désactivé, ce réglage n’ouvre le microphone que pour la mesure.
- **Volume vocal adaptatif** (désactivé par défaut) utilise cette mesure pour réduire le volume des réponses et des annonces dans une pièce calme, jusqu’à retrouver le volume du panneau dans une pièce bruyante. Le capteur de bruit ambiant doit être activé. La musique et les autres médias restent au volume du panneau. **Volume adaptatif dans une pièce calme (%)** fixe le niveau dans le calme, à 40 % du volume du panneau par défaut.

## Extraits d’activation

**Conserver les extraits d’activation** enregistre les 3 secondes de son qui précèdent chaque activation lançant une conversation et les envoie à Home Assistant. Vous pouvez ainsi entendre le déclencheur, par exemple lors d’une activation involontaire ou lorsque vous [entraînez un mot de réveil](/fr/manage/custom-wake-words/#tests-et-réglages). Ce réglage nécessite Panel Assistant 1.1 et la version 1.1 de l’application du panneau. Il est proposé uniquement lorsque le panneau est connecté à Panel Assistant.

Sur la carte Voix, définissez quand la collecte s’arrêtera en choisissant 1 heure, 1 jour ou 7 jours. La collecte s’arrête automatiquement à l’échéance. Home Assistant supprime chaque extrait 30 jours après son enregistrement. Les extraits sont exclus des sauvegardes de Home Assistant. Sur la page Configurer du panneau dans Panel Assistant, vous pouvez écouter ou supprimer chaque extrait, ou les télécharger ou les supprimer tous. Chaque extrait indique le mot de réveil, le score et si une commande a suivi. Seul le propriétaire du panneau peut activer cette collecte. Panel Assistant, les profils et les réglages importés ne peuvent pas l’activer.

## Dépannage

**Le panneau ne se réveille jamais.** Vérifiez que **Assistant vocal** est activé et que le mot prononcé est coché sous **Mots d’activation**. Essayez **Sensibilité au mot d’activation : Élevée**, et parlez depuis l’endroit où vous utilisez normalement le panneau, plutôt que juste à côté du microphone.

**Il se réveille mais ne comprend pas la commande.** Augmentez légèrement le **Gain du microphone (dB)** et réessayez ; cela n’affecte que l’audio envoyé pour transcription et ne facilite donc pas à lui seul le réveil du panneau. Si vous entraînez votre propre mot de réveil, le journal du panneau enregistre aussi les détections proches du seuil avec leur score : c’est le moyen le plus direct de savoir si un mot manqué était proche du seuil ou très loin. Voir [Mots de réveil personnalisés](/fr/manage/custom-wake-words/#tests-et-réglages).

**L’entité Assist est indisponible ou désactivée.** Vérifiez que le panneau est connecté à Home Assistant et que **Assistant vocal** est activé. À partir de la version 1.0.0 de l’application du panneau et de l’intégration, réactiver l’entité Assist dans Home Assistant peut réactiver l’assistant vocal sur un panneau connecté et compatible. Cela fonctionne lorsque l’intégration a désactivé l’entité parce que l’assistant vocal était désactivé. Vous pouvez aussi activer **Assistant vocal** depuis la page **Configurer** du panneau si l’option y est disponible.
