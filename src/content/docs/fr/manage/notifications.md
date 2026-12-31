---
title: 'Notifications'
description: 'Affichez les notifications Home Assistant sur un panneau sous forme de cartes avec des images, des flux de caméras en direct, des boutons et un compte à rebours, en utilisant les mêmes options que dans l’application Companion.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Cette fonctionnalité nécessite Panel Assistant 1.1, la version 1.1 de l’application du panneau et le [moteur de rendu intégré](/fr/manage/built-in-renderer/).

1. Sur la page **Configurer** du panneau, ouvrez les paramètres avancés et activez **Notifications du panneau** dans la section Système.
2. Dans Home Assistant, ouvrez **Outils → Actions** et saisissez `panel_assistant`. Recherchez l’action de votre panneau : `notify.panel_assistant_` suivi du nom du panneau et d’un code.
3. Utilisez cette action dans une automatisation. Si vous avez déjà une automatisation pour l’application Companion, vous pouvez en reprendre le message et les options. Les options non prises en charge, comme une vidéo, une pièce jointe ou un bouton de réponse, font échouer l’action.

<img class="light:sl-hidden" src="/screenshots/notification-garage-dark.png" width="480" height="480" alt="Carte de notification urgente « Porte du garage ouverte » avec les boutons « Fermer », « Laisser ouverte » et « Ignorer », superposée à un tableau de bord sombre">
<img class="dark:sl-hidden" src="/screenshots/notification-garage-light.png" width="480" height="480" alt="Carte de notification urgente « Porte du garage ouverte » avec les boutons « Fermer », « Laisser ouverte » et « Ignorer », superposée à un tableau de bord clair">

<a id="example-with-buttons"></a>

## Exemple avec des boutons

Remplacez `notify.panel_assistant_living_room_panel` par l’action de votre panneau. La deuxième automatisation ferme la porte lorsque quelqu’un appuie sur **Fermer**.

```yaml
automation:
  - alias: 'Garage left open'
    triggers:
      - trigger: state
        entity_id: cover.garage_door
        to: 'open'
        for: '00:15:00'
    actions:
      - action: notify.panel_assistant_living_room_panel
        data:
          title: 'Garage door open'
          message: 'The garage door has been open for 15 minutes.'
          data:
            tag: garage
            push:
              interruption-level: time-sensitive
            actions:
              - action: CLOSE_GARAGE
                title: 'Close it'
              - action: LEAVE_GARAGE
                title: 'Leave open'

  - alias: 'Close the garage from the panel'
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

<a id="choose-how-much-it-interrupts"></a>

## Choisir le niveau d’interruption

Définissez `interruption-level` sous `push`.

| Niveau                                     | Sur le panneau                                  |
| ------------------------------------------ | ----------------------------------------------- |
| `passive`, `active` ou aucun niveau défini | Une carte                                       |
| `time-sensitive`                           | Une carte avec un signal sonore                 |
| `critical`                                 | Une carte bordée de rouge avec un signal sonore |

Seuls les messages `time-sensitive` et `critical` allument un écran éteint. Tout autre message s’affiche si l’écran s’allume avant l’expiration de sa durée de vie (`ttl`), fixée par défaut à 60 secondes.

La carte reste affichée jusqu’à ce que quelqu’un réagisse à la notification, que le délai `timeout` expire ou que Home Assistant supprime le message. Pour qu’un message courant disparaisse de lui-même, définissez `timeout`.

Les notifications n’allument aucun voyant LED. Seuls les panneaux qui prennent en charge les notifications sonores peuvent émettre le signal sonore.

<a id="show-a-live-doorbell-camera"></a>

## Afficher la caméra de la sonnette en direct

La version 1.1.0-rc2 ou ultérieure est requise. Indiquez la caméra avec `entity_id` pour que la carte diffuse son flux.

<img class="light:sl-hidden" src="/screenshots/notification-doorbell-dark.png" width="480" height="480" alt="Carte de notification urgente « Quelqu’un est à la porte » sur un tableau de bord sombre, avec les boutons Déverrouiller et Ignorer et, en plein cadre, l’image en direct d’un visiteur tenant un colis">
<img class="dark:sl-hidden" src="/screenshots/notification-doorbell-light.png" width="480" height="480" alt="Carte de notification urgente « Quelqu’un est à la porte » sur un tableau de bord clair, avec les boutons Déverrouiller et Ignorer et, en plein cadre, l’image en direct d’un visiteur tenant un colis">

```yaml
actions:
  - action: notify.panel_assistant_living_room_panel
    data:
      title: 'Someone is at the door'
      message: 'The doorbell rang.'
      data:
        entity_id: camera.front_door
        tag: doorbell
        timeout: 180
        push:
          interruption-level: time-sensitive
        actions:
          - action: UNLOCK_DOOR
            title: 'Unlock'
```

Le flux de la caméra est diffusé sans son pendant deux minutes maximum. L’écran reste allumé pendant la diffusion. Passé ce délai, ou si le panneau ne peut pas lire le flux, la carte affiche une image fixe régulièrement actualisée portant la mention **Hors direct**.

Si la caméra peut diffuser du son et que le panneau dispose d’un microphone, la carte comporte aussi un bouton **Parler** pour une conversation mains libres de 10 minutes maximum.

## Options

Ajoutez ces options à côté de `tag` dans l’exemple.

| Option         | Fonction                                                                                                                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `actions`      | Ajoute jusqu’à trois boutons. Un appui déclenche l’événement `mobile_app_notification_action`, puis supprime le message. `action: URI` ouvre une page de Home Assistant, par exemple `/lovelace/cameras`. |
| `sticky: true` | Conserve le message après un appui sur un bouton.                                                                                                                                                         |
| `timeout: 300` | Retire la carte au bout de 300 secondes, avec un compte à rebours sur le bouton **Ignorer**. Le message reste dans la liste Notifications.                                                                |
| `tag`          | Un nouveau message portant le même tag remplace la carte.                                                                                                                                                 |
| `entity_id`    | Diffuse sur la carte le flux d’une caméra, par exemple `camera.front_door`.                                                                                                                               |
| `image`        | Affiche une image à côté du titre, par exemple `/api/image_proxy/image.north_camera_fox`.                                                                                                                 |

L’image doit être au format JPEG ou PNG et provenir de votre propre instance de Home Assistant. Elle est ignorée si sa largeur ou sa hauteur dépasse 1024 pixels ou si sa taille dépasse 2 MiB.

La carte affiche le texte tel quel, sans mise en forme Markdown. Les textes longs peuvent être tronqués sur la carte, mais pas dans la liste Notifications.

<a id="close-or-dismiss-a-message"></a>

<a id="dismiss-a-message"></a>

## Fermer un message

**Fermer** supprime le message de tous les tableaux de bord. Si vous avez ajouté des boutons, cette action déclenche aussi l’événement `mobile_app_notification_cleared`.

Pendant qu’il était hors ligne, le panneau peut avoir manqué un message figurant dans la liste.
