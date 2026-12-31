---
title: Référence des commandes et de Home Assistant
description: Entités et services Home Assistant pour automatiser un panneau, pages propres au panneau et obsolescence de l’API REST.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatisez et surveillez un panneau à l’aide de ses entités et services Home Assistant. [L’API REST est obsolète](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatiser un panneau depuis Home Assistant

- **Lire de l’audio ou faire une annonce.** Appelez `media_player.play_media` sur l’entité Lecteur multimédia avec une URL ou une source multimédia. Définissez `announce: true` pour parler par-dessus la lecture en cours.
- **Contrôler la lecture.** Utilisez `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` et `media_player.volume_mute`.
- **Régler le volume.** Sur un panneau avec haut-parleur, utilisez `media_player.volume_set`. Sur un panneau sans haut-parleur, utilisez `number.set_value` sur l’entité numérique Volume.
- **Commander l’écran et le tableau de bord.** Utilisez la lumière Écran, les entités de texte Naviguer et Tableau de bord d’accueil, et le bouton Recharger le tableau de bord. Pour ouvrir un tableau de bord, appelez `text.set_value` sur Naviguer avec le chemin du tableau de bord, par exemple `/lovelace/cameras`.
- **Surveiller un panneau.** Suivez le capteur État et les [capteurs de diagnostic](#diagnostic-sensors) au lieu d’interroger régulièrement le panneau depuis un script.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Pour lancer la lecture sur plusieurs panneaux, listez chaque entité Lecteur multimédia sous `entity_id`.

Une adresse audio HTTPS nécessite un certificat qui correspond à l’adresse et qu’Android reconnaît comme fiable sur le panneau. Un certificat autosigné est refusé sauf si son autorité de certification (CA) est installée sur le panneau. Le protocole HTTP simple fonctionne pour les sources de confiance de votre propre réseau.

Avec Panel Assistant 1.1 et la version 1.1 de l’application du panneau, le panneau reconnaît aussi comme fiable le certificat de votre propre instance Home Assistant.

<a id="home-assistant-entities"></a>

## Entités Home Assistant

Le panneau n’a aucune entité pour les composants matériels que son profil d’appareil déclare absents.

La plupart des entités de réglage sont créées désactivées. Activez celles qui vous intéressent sur la page de l’appareil du panneau dans Home Assistant. La page Configurer du panneau permet de partager ou de masquer les mesures de nombreux capteurs.

Les identifiants ci-dessous correspondent à Home Assistant en anglais. `<panel>` représente le nom du panneau dans Home Assistant. Si le panneau se trouve dans une zone, le nom de la zone vient en premier. Les entités ajoutées précédemment conservent leurs identifiants. Vérifiez donc chaque identifiant avant de l’utiliser.

| Entité                                                             | Fonction                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Allumage, extinction et luminosité de l’écran (`0` à `255`) selon le schéma JSON des lumières de Home Assistant. Selon le profil, l’extinction coupe le rétroéclairage, met Android en veille (comme sur le Meta Portal) ou réduit la luminosité de l’écran. Un panneau en veille protégé par un code PIN, un schéma ou un mot de passe peut nécessiter un déverrouillage au réveil. Un profil qui utilise la voie `keyevent` réduit plutôt la luminosité d’un tel panneau. |
| `light.<panel>_led`                                                | LED du panneau avec réglage RVB ou de la luminosité seule, et effets sur certains panneaux.                                                                                                                                                                                                                                                                                                                                                                                 |
| `light.<panel>_button_backlight`                                   | Rétroéclairage des boutons à luminosité réglable, si le profil le déclare.                                                                                                                                                                                                                                                                                                                                                                                                  |
| `light.<panel>_button_led_1` à `button_led_4`                      | LED des boutons, si le profil les déclare.                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `switch.<panel>_relay_1` à `relay_4`                               | Relais, si le profil les déclare.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `text.<panel>_navigate`                                            | Envoie un chemin de tableau de bord au moteur de rendu actif, qu’il s’agisse du moteur intégré ou d’une application de tableau de bord distincte qui le reçoit sous forme de lien profond.                                                                                                                                                                                                                                                                                  |
| `text.<panel>_home_dashboard`                                      | Chemin utilisé par les actions de retour au tableau de bord.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `number.<panel>_volume`                                            | Volume des annonces de `0` à `100` % sur le flux musical Android, uniquement sur un panneau sans haut-parleur.                                                                                                                                                                                                                                                                                                                                                              |
| `event.<panel>_button`                                             | Événements des boutons physiques, si la capture via les services d’accessibilité Android est activée ou si le profil déclare une méthode vérifiée de détection des boutons.                                                                                                                                                                                                                                                                                                 |
| `sensor.<panel>_illuminance`                                       | Éclairement ambiant en lux, mesuré par un capteur de lumière Android standard.                                                                                                                                                                                                                                                                                                                                                                                              |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Mesures climatiques d’un capteur mis à disposition par Android.                                                                                                                                                                                                                                                                                                                                                                                                             |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Remplacent les deux entités ci-dessus si le profil déclare un capteur climatique intégré.                                                                                                                                                                                                                                                                                                                                                                                   |
| `binary_sensor.<panel>_proximity`                                  | Détection de présence à proximité ou à distance après étalonnage. L’état reste inconnu tant que l’étalonnage du panneau n’est pas fiable.                                                                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_proximity_level`                                   | Proximité de `0` (référence éloignée étalonnée) à `100` (référence proche étalonnée).                                                                                                                                                                                                                                                                                                                                                                                       |
| `sensor.<panel>_zigbee_gateway_health`                             | État de santé de la passerelle et attributs de diagnostic expurgés sur les panneaux compatibles Zigbee.                                                                                                                                                                                                                                                                                                                                                                     |
| `sensor.<panel>_storage_health`                                    | État de santé du stockage et de SQLite, avec des attributs indiquant l’espace libre, la croissance de la base de données et son intégrité.                                                                                                                                                                                                                                                                                                                                  |
| `camera.<panel>_camera`                                            | Vue en direct et images fixes via RTSP. Désactivée par défaut. Son activation depuis Home Assistant exige une approbation sur le panneau. Sa désactivation n’en exige pas. Nécessite l’autorisation d’accès à la caméra sous Android et un indicateur fonctionnel d’utilisation de la caméra.                                                                                                                                                                               |
| `button.<panel>_reload_dashboard`                                  | Recharge le moteur de rendu intégré ou redémarre l’application de tableau de bord sélectionnée.                                                                                                                                                                                                                                                                                                                                                                             |
| `button.<panel>_reboot`                                            | Redémarre le panneau si l’application dispose d’un accès privilégié pour le faire. Le redémarrage est refusé sur un panneau protégé par un code PIN, un schéma ou un mot de passe, car l’application ne pourrait pas redémarrer tant que personne n’aurait déverrouillé le panneau.                                                                                                                                                                                         |
| `media_player.<panel>_media_player`                                | Haut-parleur du panneau permettant de lancer la lecture, de faire une annonce, de mettre en pause, de reprendre ou d’arrêter la lecture, de régler le volume ou de couper le son.                                                                                                                                                                                                                                                                                           |
| `sensor.<panel>_status`                                            | État du panneau, parmi les valeurs ci-dessous. Les attributs sont `reachable`, `connected`, `build`, `config_hash` et `home_assistant_state`.                                                                                                                                                                                                                                                                                                                               |
| `assist_satellite.<panel>`                                         | [Assistant vocal](/fr/manage/voice-assistant/) sur un panneau avec microphone. L’entité est désactivée tant que l’assistant vocal est éteint. L’activer lorsque le panneau est connecté allume l’assistant vocal. Si vous la désactivez vous-même, elle le reste jusqu’à ce que vous la réactiviez.                                                                                                                                                                         |

<a id="status-values"></a>

### Valeurs d’état

- `online`
- `connected` : la session est active, mais l’adresse enregistrée du panneau ne répond pas.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant` : le panneau est connecté à une autre instance Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted` : à partir de Panel Assistant 1.1, le panneau ne reconnaît pas le certificat de Home Assistant comme fiable.

<a id="diagnostic-sensors"></a>

### Capteurs de diagnostic

Ces capteurs sont créés désactivés. Activez celui qui vous intéresse sur la page de l’appareil du panneau dans Home Assistant. Sélectionnez ensuite l’icône à côté du capteur sur la page Configurer du panneau pour partager ses mesures.

Ils comprennent notamment :

- Heure du dernier démarrage
- Utilisation du CPU, Utilisation de la mémoire et Température du SoC
- Adresse IP, Réseau Wi-Fi, Puissance du signal Wi-Fi et Coupures Wi-Fi (24 h)

Panel Assistant 1.1, avec l’application du panneau 1.1, en ajoute deux autres. Leurs icônes apparaissent sous **Données de diagnostic** sur la page Configurer lorsque les paramètres avancés sont affichés.

- **Heure de démarrage de l’application** change à chaque démarrage de l’application du panneau. Si **Heure du dernier démarrage** reste inchangée, Android a continué de fonctionner.
- **Motif de la dernière fermeture de l’application** nécessite Android 11 ou une version ultérieure. Les valeurs possibles comprennent **Plantage**, **Mémoire insuffisante** ou **Ne répond pas**, et, à partir d’Android 14, **Mise à jour de l’application**. **Inconnu** signifie que l’enregistrement est absent, ambigu ou sans correspondance.

<a id="added-in-panel-assistant-11"></a>

### Nouveautés de Panel Assistant 1.1

Ces entités nécessitent aussi la version 1.1 de l’application du panneau.

| Entité                                                                                                                      | Fonction                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Couper le micro**                                                                                                         | Interrupteur publié par défaut sur les panneaux dotés d’un microphone. Voir [Assistant vocal](/fr/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                             |
| **Niveau de bruit ambiant**                                                                                                 | Capteur publié par défaut. Il ne transmet ses mesures que si **Capteur de bruit ambiant** est activé.                                                                                                                                                                                                                                                                                                                            |
| **Capteur de bruit ambiant**, **Volume vocal adaptatif**                                                                    | Interrupteurs créés désactivés.                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Volume adaptatif dans une pièce calme**                                                                                   | Entité numérique créée désactivée.                                                                                                                                                                                                                                                                                                                                                                                               |
| **Niveau de batterie**, **État de charge de la batterie**, **Température de la batterie**, **État de santé de la batterie** | Capteurs disponibles uniquement en présence d’une véritable batterie.                                                                                                                                                                                                                                                                                                                                                            |
| **Alimentation externe branchée**                                                                                           | Capteur binaire disponible uniquement en présence d’une véritable batterie.                                                                                                                                                                                                                                                                                                                                                      |
| **Espace libre du panneau**                                                                                                 | Capteur de diagnostic qui indique l’espace libre dans le stockage de données. Ses attributs détaillent l’utilisation de l’espace.                                                                                                                                                                                                                                                                                                |
| **Écrit sur le stockage par jour**                                                                                          | Capteur de diagnostic indiquant le volume de données, en MiB, que le panneau a écrites sur son support de stockage au cours des dernières 24 heures. Il apparaît après une journée, uniquement sur les panneaux capables de fournir cette information. Voir [Écritures sur le support de stockage du panneau](/fr/home-assistant/repairs/#panel-storage-writes).                                                                 |
| **Identifier**                                                                                                              | Bouton qui affiche brièvement le nom du panneau en plein écran et fait clignoter sa LED. Un appui sur l’écran arrête l’identification.                                                                                                                                                                                                                                                                                           |
| **Geste**                                                                                                                   | Entité d’événement pour les gestes dont l’action s’exécute dans Home Assistant. Voir le [moteur de rendu intégré](/fr/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                |
| **Proxy Bluetooth**                                                                                                         | Interrupteur créé désactivé et en position arrêt par défaut, également disponible sur la page Configurer. Il transmet les annonces Bluetooth reçues par le panneau à l’intégration Bluetooth de Home Assistant. À partir de 1.1.0-rc2, Home Assistant peut aussi se connecter aux appareils proches du panneau, sauf à ceux qui nécessitent un appairage préalable. Éteindre le proxy ou retirer le panneau supprime le scanner. |
| **Masquer les barres système Android**                                                                                      | Interrupteur de configuration créé désactivé.                                                                                                                                                                                                                                                                                                                                                                                    |
| **Délai d’inactivité tactile**                                                                                              | Entité numérique de configuration en secondes, créée désactivée.                                                                                                                                                                                                                                                                                                                                                                 |
| **Capture d’écran**, **Page actuelle**                                                                                      | À partir de 1.1.0-rc2, une caméra qui affiche une image de l’écran du panneau et un capteur qui indique la page ouverte du tableau de bord. Ces entités sont désactivées à leur création. Toute personne qui peut voir Capture d’écran peut voir l’écran du panneau.                                                                                                                                                             |
| **Zoom du tableau de bord**, **Luminosité automatique maximale**                                                            | À partir de 1.1.0-rc2, deux paramètres numériques exprimés en pourcentage, désactivés à leur création. Le réglage de la luminosité nécessite un capteur de lumière sur lequel se base la luminosité automatique.                                                                                                                                                                                                                 |
| **Redémarrer l’application du tableau de bord**                                                                             | À partir de 1.1.0-rc2, un bouton désactivé à sa création. Consultez les [conditions requises](/fr/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                   |

<a id="the-panels-own-pages-and-endpoints"></a>

## Pages et points d’accès propres au panneau

Sélectionnez **Visiter** sur la page de l’appareil du panneau dans Home Assistant pour ouvrir le panneau dans la barre latérale. Si Home Assistant ne peut pas joindre le panneau, **Visiter** renvoie vers l’adresse du panneau.

Vous pouvez aussi saisir l’adresse du panneau dans un navigateur, par exemple `http://<panel>:8888/`. Le port par défaut est `8888`.

| Chemin                        | Fonction                                                                                                                                                                                                                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | État, capacités, diagnostics et aperçu du tableau de bord. L’attribut `configuration_url` de l’appareil pointe vers cette page uniquement lorsque Home Assistant ne peut pas joindre le panneau.                                                                                                   |
| `/setup`                      | Étapes du premier démarrage et de la réinitialisation : identité, connexion, moteur de rendu, tableau de bord d’accueil et filtre d’entités.                                                                                                                                                       |
| `/configure`                  | Réglages du moteur de rendu et du comportement du panneau.                                                                                                                                                                                                                                         |
| `/profiles`                   | Dans la version 1.0 de l’application du panneau, sélection, inspection et création de profils d’appareil au format YAML. Dans la version 1.1, une requête directe qui atteint cette page reçoit `404`. Avec Panel Assistant 1.1, utilisez **Tous les panneaux** → **Profils** dans Home Assistant. |
| `/entities`                   | Apprentissage des entités, règles et dérogations du moteur de rendu intégré. Renvoie `410` lorsque Panel Assistant 1.1 gère le filtre. Utilisez **Tous les panneaux** → **Filtre d’entités** dans Home Assistant.                                                                                  |
| `/install`                    | Actions liées aux logiciels, à la sauvegarde, à la restauration et à la maintenance.                                                                                                                                                                                                               |
| `/logs`                       | Dans la version 1.0 de l’application du panneau, journaux de l’application expurgés et affichés en direct. Avec Panel Assistant 1.1, utilisez **Tous les panneaux** → **Journaux** dans Home Assistant.                                                                                            |
| `/health` et `/api/v1/health` | [Rapport de santé](#the-health-line) sur une ligne.                                                                                                                                                                                                                                                |
| `/diag` et `/api/v1/diag`     | Rapport de diagnostic en texte brut. Relisez-le avant de le partager.                                                                                                                                                                                                                              |
| `/ui`                         | Socket utilisé par les pages du panneau. Ce n’est pas une interface de script. Il peut changer d’une version à l’autre.                                                                                                                                                                            |

Gardez le service HTTP du panneau sur un réseau de confiance et ne l’exposez pas directement à Internet. Voir la [référence de sécurité](/fr/reference/security/).

Ouvrez le lien de connexion de la page Configurer dans une fenêtre de navigation privée pour éviter de saisir vos identifiants Home Assistant sur le panneau. La connexion doit vous rediriger vers la même adresse du panneau dans les dix minutes.

<a id="the-health-line"></a>

### La ligne de santé

| Champ                                | Signification                                                                                                                                                                                                                                                  |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` ou `connection_lost`. `connection_lost` indique une perte de connexion sans avis d’arrêt.                                                                                                                 |
| `ha_reason=<reason>`                 | Toujours envoyé avec `ha`. Les valeurs possibles sont `restart`, `host_reboot`, `core_update` ou `unknown`.                                                                                                                                                    |
| `ha_net=<verdict>`                   | État mesuré de la connexion à Home Assistant : sain, avertissement ou grave. Pendant les trois premières minutes après le démarrage de l’application, seul `ha_net=settling` est signalé.                                                                      |
| `ha_resp=<healthy\|warning\|severe>` | Rapidité de réponse de Home Assistant. Un avertissement indique que plus de 5 % des réponses, dont au moins deux, ont pris plus de 250 ms. L’état grave suit la même règle avec un seuil de 1 000 ms. Ce champ ne déclenche jamais l’avertissement du panneau. |
| `ha_net_p95=<ms>`                    | 95e centile du temps aller-retour des sondes WebSocket, ou `-1` si aucune n’a reçu de réponse.                                                                                                                                                                 |
| `ha_net_n=<count>`                   | Nombre de sondes dans la fenêtre de mesure.                                                                                                                                                                                                                    |
| `ha_net_miss=<count>`                | Nombre de sondes sans réponse.                                                                                                                                                                                                                                 |
| `ha_net_age=<ms>`                    | Temps écoulé depuis la dernière réponse à une sonde, ou `-1` si aucune n’a reçu de réponse.                                                                                                                                                                    |

Les champs `ha_net` et `ha_resp` apparaissent une fois le panneau authentifié auprès de Home Assistant et restent présents pendant la reconnexion. Ils sont absents lorsqu’aucune fonction du panneau n’a besoin de la connexion ou que le panneau a renoncé à se connecter.

`ha_net` utilise les six dernières rafales de requêtes d’écho ICMP (ping) et tient compte de la latence et de la perte de paquets. Si le ping n’est pas pris en charge ou n’a jamais reçu de réponse, il utilise à la place les sondes WebSocket des cinq dernières minutes :

- **Avertissement :** plus de 5 % des sondes sans réponse, avec au moins deux échecs.
- **État grave :** deux échecs consécutifs.

Les échecs dus à Home Assistant, par exemple à un redémarrage ou à un serveur occupé, ne sont pas comptés comme des pertes.

<a id="network-lines-in-the-diagnostics-report"></a>

### Lignes du rapport de diagnostic consacrées au réseau

| Ligne                                         | Signification                                                                                                                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                | Évaluations de `ha_net` et `ha_resp`, sans l’adresse de Home Assistant, le nom du réseau ni les mesures individuelles.                                                                                              |
| `[ha-path-probe]`                             | Résultat du ping. `state=unsupported` signifie qu’Android n’autorise pas l’application à envoyer de ping. `state=unproven` signifie qu’aucun ping n’a encore reçu de réponse, ce qui ne compte pas comme une perte. |
| `family=ipv4`, `family=ipv6` ou `family=none` | Champ de `[ha-path-probe]` indiquant la famille d’adresses de la connexion à Home Assistant. `none` signifie que la famille est inconnue.                                                                           |

<a id="the-rest-api-is-deprecated"></a>

## L’API REST est obsolète

L’API REST sous `/api/v1` est obsolète. Si un script appelle le panneau à ces adresses, utilisez à la place ses [entités et services Home Assistant](#automating-a-panel-from-home-assistant).

| Réponse | Champ JSON `error` | Condition                              |
| ------- | ------------------ | -------------------------------------- |
| `410`   | `gone`             | Le chemin a été retiré.                |
| `403`   | `rest_api_off`     | Le réglage **API REST** est désactivé. |

Avec la version 1.1 de l’application du panneau, le réglage **API REST** est désactivé par défaut dès que Panel Assistant 1.1 gère le panneau. Le rapport de santé et les diagnostics restent accessibles sous réserve de leurs propres contrôles. Il en va de même pour les requêtes provenant du panneau lui-même et les lectures que Panel Assistant est autorisé à effectuer.

Lorsque le réglage **API REST** est désactivé, les pages intégrées sont en lecture seule depuis un autre appareil. Effectuez les modifications sur le panneau lui-même ou dans la barre latérale de Panel Assistant.

Si la restauration d’une sauvegarde n’aboutit pas, le réglage **API REST** s’active. Si elle aboutit, le réglage reste inchangé. Voir [Si une restauration n’aboutit pas](/fr/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Association et découverte

Le panneau annonce `_ha-paneld._tcp.local.` sur votre réseau avec sa version, ses capacités, sa route et son nom convivial. Les diagnostics signalent un avertissement si l’annonce disparaît et que les nouvelles tentatives échouent.
