---
title: Notifications
description: Affichez les notifications de Home Assistant sur un panneau sous forme de cartes avec des images, des boutons et un compte à rebours, using the same options as the Companion app.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Cette fonctionnalité arrive avec Panel Assistant 1.1.

Envoyez une notification depuis une automatisation Home Assistant. Elle s’affiche par-dessus le tableau de bord sous la forme d’une carte qui reprend le style du panneau, claire sur un tableau de bord sombre et sombre sur un tableau de bord clair. <span lang="en">The options are the ones the Home Assistant Companion app uses on a phone, so an automation you already wrote for your phone works on a panel by changing only the notify action.</span>

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Carte de notification urgente « Porte du garage ouverte », avec les boutons « Fermer la porte », « Laisser ouverte » et « Supprimer », sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Carte de notification urgente « Porte du garage ouverte », avec les boutons « Fermer la porte », « Laisser ouverte » et « Supprimer », sur un tableau de bord clair">

<a id="turn-it-on"></a>

## Activer les notifications

Sur la page **Configurer** du panneau, ouvrez les réglages avancés et activez **Notifications du panneau** dans la section Système. Le tableau de bord se recharge une fois.

Chaque panneau a sa propre action de notification dans Home Assistant. Son nom commence par `notify.panel_assistant_`, suivi du nom du panneau et d’un code. Pour la trouver, ouvrez **Outils → Actions** et saisissez `panel_assistant`. Les exemples ci-dessous utilisent `notify.panel_assistant_living_room_panel`. Remplacez-la par l’action de votre panneau.

<a id="how-a-message-appears"></a>

## Affichage des messages

Chaque message rejoint la liste **Notifications** de Home Assistant, où vous pouvez le lire ou le supprimer plus tard. Cette liste est partagée. Supprimer un message le retire de tous les tableaux de bord.

Comme sur un téléphone, le niveau d’interruption détermine la visibilité du message.

| Niveau             | Sur le panneau                                                                  |
| ------------------ | ------------------------------------------------------------------------------- |
| `passive` ou aucun | Sans boutons, le message apparaît uniquement dans la liste des notifications    |
| `active`           | Un petit avis pendant 5 secondes, ou une carte si le message contient une image |
| `time-sensitive`   | Une carte pendant 10 secondes                                                   |
| `critical`         | Une carte bordée de rouge pendant 20 secondes                                   |

Un message avec des boutons s’affiche toujours sous forme de carte et reste sur le panneau jusqu’à ce que quelqu’un s’en occupe. Les notifications ne réveillent pas l’écran et n’allument aucune LED. Avec la version 1.1 de l’application du panneau et de l’intégration, les panneaux qui prennent en charge les sons de notification peuvent jouer un signal sonore intégré pour les messages `time-sensitive` et `critical`. Une valeur `push.sound` valide permet de demander le même signal à n’importe quel niveau d’interruption. La lecture suit les réglages audio du panneau.

**Fermer** masque la carte et laisse le message dans la liste des notifications. **Supprimer** retire le message de Home Assistant. **Voir les notifications** ouvre la liste.

<a id="buttons"></a>

## Boutons d’action

Ajoutez jusqu’à trois boutons, comme dans l’application Companion. <span lang="en">The card then stays until someone taps a button or Dismiss, its `timeout` passes, or the message is removed from Home Assistant.</span>

- Une pression déclenche l’événement `mobile_app_notification_action`. Les automatisations qui répondent aux boutons du téléphone répondent donc aussi à ceux du panneau. Le message est ensuite supprimé, sauf si vous avez défini `sticky: true`.
- La suppression déclenche `mobile_app_notification_cleared`.
- Un bouton avec `action: URI` ouvre une page de votre Home Assistant, par exemple `/lovelace/cameras`.
- Un nouveau message portant le même `tag` remplace la carte affichée.

Si les boutons ne tiennent pas sur une seule ligne sur un petit panneau, ils sont répartis à raison de deux par ligne. Si le message ne tient toujours pas, il est tronqué à la fin d’une ligne et suivi de points de suspension. Le texte intégral reste dans la liste des notifications.

<a id="examples"></a>

## Exemples de notifications

<a id="garage-door-left-open"></a>

### Porte du garage restée ouverte

Une carte de niveau `time-sensitive` avec deux boutons. Le premier est l’action principale et une deuxième automatisation y répond en fermant la porte.

```yaml
automation:
  - alias: 'Garage resté ouvert'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Porte du garage ouverte'
          message: 'La porte du garage est ouverte depuis 15 minutes.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Fermer la porte'
              - action: LEAVE_GARAGE
                title: 'Laisser ouverte'

  - alias: 'Fermer le garage depuis le panneau'
    triggers:
      - trigger: event
        event_type: mobile_app_notification_action
        event_data:
          action: CLOSE_GARAGE
    actions:
      - action: cover.close_cover
        target:
          entity_id: cover.garage_door
```

<a id="water-leak"></a>

### Fuite d’eau

Une carte critique est bordée de rouge. `sticky` la maintient à l’écran après une pression sur un bouton. Ainsi, **Mettre en sourdine** ne masque pas une fuite qui reste à traiter. **Supprimer** la retire.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-dark.png" width="480" height="480" alt="Carte de notification critique « Fuite d’eau », bordée de rouge, avec les boutons « Couper l’eau », « Mettre en sourdine » et « Supprimer », sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-light.png" width="480" height="480" alt="Carte de notification critique « Fuite d’eau », bordée de rouge, avec les boutons « Couper l’eau », « Mettre en sourdine » et « Supprimer », sur un tableau de bord clair">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Fuite d’eau'
      message: 'Le capteur sous l’évier de la cuisine est mouillé.'
      data:
        tag: leak
        sticky: true
        push:
          interruption-level: critical
        actions:
          - action: WATER_OFF
            title: 'Couper l’eau'
          - action: LEAK_SILENCE
            title: 'Mettre en sourdine'
```

<a id="a-card-that-leaves-on-its-own"></a>

### Une carte qui disparaît d’elle-même

Avec `timeout`, exprimé en secondes, le bouton **Supprimer** affiche le décompte du temps restant pour la carte. À zéro, la carte disparaît du panneau et le message reste dans la liste des notifications.

<img class="light:sl-hidden" src="/screenshots/notification-front-door-dark.png" width="480" height="480" alt="Carte de notification urgente « Porte d’entrée déverrouillée », avec le bouton « Verrouiller » et le bouton « Supprimer » dont le décompte part de 4:59, sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-light.png" width="480" height="480" alt="Carte de notification urgente « Porte d’entrée déverrouillée », avec le bouton « Verrouiller » et le bouton « Supprimer » dont le décompte part de 4:59, sur un tableau de bord clair">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Porte d’entrée déverrouillée'
      message: 'La porte d’entrée est déverrouillée depuis 10 minutes.'
      data:
        tag: front_door
        timeout: 300
        push:
          interruption-level: time-sensitive
        actions:
          - action: LOCK_DOOR
            title: 'Verrouiller'
```

<a id="a-camera-picture"></a>

### Une image de caméra

L’image s’affiche dans une vignette à côté du titre. Ici, il s’agit d’un instantané pris par la caméra lors d’une détection.

<img class="light:sl-hidden" src="/screenshots/notification-fox-dark.png" width="480" height="480" alt="Carte de notification « Un renard dehors », avec une image du renard captée par la caméra à côté du titre, sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-light.png" width="480" height="480" alt="Carte de notification « Un renard dehors », avec une image du renard captée par la caméra à côté du titre, sur un tableau de bord clair">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Un renard dehors'
      message: 'La caméra nord a détecté un renard.'
      data:
        image: /api/image_proxy/image.north_camera_fox
        push:
          interruption-level: active
```

L’image doit provenir de votre propre Home Assistant et ne pas dépasser 1024 pixels de chaque côté ni 2 Mio. Une image plus grande, comme une image complète d’une caméra haute résolution, est ignorée et seul le texte s’affiche. Les instantanés de détection comme celui de l’exemple respectent ces limites.

<a id="a-reminder-with-a-button"></a>

### Un rappel avec un bouton

Aucun niveau d’interruption n’est défini, comme dans la plupart des automatisations pour téléphone. La carte s’affiche parce qu’elle contient un bouton. Elle reste visible jusqu’à ce que vous appuyiez sur **Terminé** ou **Supprimer**.

<img class="light:sl-hidden" src="/screenshots/notification-bins-dark.png" width="480" height="480" alt="Carte de notification « Collecte des déchets demain », avec les boutons « Terminé » et « Supprimer », sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-bins-light.png" width="480" height="480" alt="Carte de notification « Collecte des déchets demain », avec les boutons « Terminé » et « Supprimer », sur un tableau de bord clair">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Collecte des déchets demain'
      message: 'Sortez le bac vert ce soir.'
      data:
        tag: bins
        actions:
          - action: BINS_DONE
            title: 'Terminé'
```

<a id="plain-text"></a>

### Texte brut

Un message actif sans image ni bouton s’affiche sous forme de petit avis en bas de l’écran pendant 5 secondes. Touchez-le pour ouvrir la liste des notifications.

<img class="light:sl-hidden" src="/screenshots/notification-laundry-dark.png" width="480" height="480" alt="Petit avis « Lessive terminée » en bas de l’écran, avec un bouton de fermeture, sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-laundry-light.png" width="480" height="480" alt="Petit avis « Lessive terminée » en bas de l’écran, avec un bouton de fermeture, sur un tableau de bord clair">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Lessive terminée'
      message: 'Le lave-linge a terminé son cycle.'
      data:
        push:
          interruption-level: active
```

<a id="on-a-larger-panel"></a>

## Sur un panneau plus grand

Sur un panneau de 10 pouces, la carte conserve sa présentation et sa largeur est limitée à 600 pixels.

<img class="light:sl-hidden" src="/screenshots/notification-water-leak-10in-dark.png" width="640" height="400" alt="Carte « Fuite d’eau » sur un panneau de 10 pouces, sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-water-leak-10in-light.png" width="640" height="400" alt="Carte « Fuite d’eau » sur un panneau de 10 pouces, sur un tableau de bord clair">

<img class="light:sl-hidden" src="/screenshots/notification-front-door-10in-dark.png" width="640" height="400" alt="Carte « Porte d’entrée déverrouillée » sur un panneau de 10 pouces, sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-front-door-10in-light.png" width="640" height="400" alt="Carte « Porte d’entrée déverrouillée » sur un panneau de 10 pouces, sur un tableau de bord clair">

<img class="light:sl-hidden" src="/screenshots/notification-fox-10in-dark.png" width="640" height="400" alt="Carte « Un renard dehors » sur un panneau de 10 pouces, sur un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-fox-10in-light.png" width="640" height="400" alt="Carte « Un renard dehors » sur un panneau de 10 pouces, sur un tableau de bord clair">

<a id="what-a-panel-does-not-do"></a>

## Limites sur le panneau

Un message peut rejoindre la liste des notifications pendant que le panneau est hors ligne, même s’il ne s’est pas affiché sur celui-ci. Le texte de la carte s’affiche tel qu’il a été saisi, sans mise en forme Markdown. <span lang="en">To have a panel speak a message, use [text-to-speech](/fr/manage/text-to-speech/).</span>
