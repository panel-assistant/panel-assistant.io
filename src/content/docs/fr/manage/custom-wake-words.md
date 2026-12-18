---
title: Mots de réveil personnalisés
description: Entraîner votre propre mot de réveil avec microWakeWord, l’importer sur un panneau, le déployer sur plusieurs panneaux et l’ajuster.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Les quatre mots de réveil intégrés sont des modèles [microWakeWord](https://github.com/kahrendt/microWakeWord). L’[assistant vocal](/fr/manage/voice-assistant/) d’un panneau peut aussi utiliser des modèles microWakeWord quantifiés et compatibles avec le traitement en continu. Cette page décrit l’entraînement, le manifeste, l’importation des fichiers et les tests.

## Entraîner un modèle

microWakeWord est un projet open source distinct sous licence Apache-2.0, créé par Kevin Ahrendt ; son [notebook d’entraînement](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) décrit tout le processus et constitue la référence canonique. En voici les grandes lignes :

1. **Choisir une phrase et générer des échantillons synthétiques.** Vous définissez la phrase cible, et le notebook utilise [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) pour en synthétiser jusqu’à 1 000 exemples parlés avec différentes voix.
2. **Augmenter les échantillons.** Le notebook applique des effets à l’audio synthétique (égalisation, distorsion, changement de hauteur, convolution par réponse impulsionnelle de pièce et mélange avec des bruits de fond et de la musique issus de jeux d’exemples audio), afin que le modèle n’apprenne pas seulement à reconnaître un enregistrement propre.
3. **Entraîner.** Le modèle s’entraîne pendant un nombre configurable d’étapes, puis est converti d’un modèle non continu vers la forme en continu réellement exécutée par le panneau. Le notebook indique lui-même que l’entraînement dans Google Colab est possible mais nettement plus lent que sur un GPU local.
4. **Exporter.** Le modèle entraîné est exporté sous forme de fichier TensorFlow Lite quantifié en continu. C’est le fichier `.tflite` à importer.

Si un modèle prêt à l’emploi couvre déjà votre phrase, téléchargez son manifeste JSON et le modèle correspondant depuis une source de confiance. Le [dépôt des modèles de mots de réveil ESPHome](https://github.com/esphome/micro-wake-word-models), sous licence Apache-2.0, publie des paires de fichiers dans `models/v2/`. Le panneau vérifie quand même que son moteur peut exécuter le modèle. Le notebook présente les modèles entraînés avec ses jeux d’exemples comme adaptés à un usage personnel et non commercial.

## Écrire le manifeste

Chaque mot de réveil nécessite un petit manifeste JSON à côté de son fichier `.tflite`. Prenez le format microWakeWord version 2 d’ESPHome comme point de départ. Un manifeste dans ce format doit tout de même respecter les limites du panneau.

- `"type"` : toujours `"micro"`.
- `"model"` : le nom du fichier `.tflite` (sans barre oblique).
- `"micro"` contient `probability_cutoff` (de 0 à 1), `feature_step_size` (un entier positif en millisecondes) et `sliding_window_size` (un entier positif). L’application du panneau et l’intégration en version 1.1 limitent respectivement ces deux derniers paramètres à 1 à 30 ms et à 1 à 1 000 scores. Les modèles intégrés utilisent un pas de 10 ms.

Champs facultatifs : `wake_word` (la phrase affichée dans l’interface ; à défaut, l’identifiant du mot de réveil), `author`, `website`, `trained_languages`, `version` et `micro.tensor_arena_size` (jusqu’à 1 Mio). Dans l’exemple, `minimum_esphome_version` est une métadonnée ESPHome.

Voici le manifeste Hey Jarvis intégré, comme exemple de structure :

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

### Choisir `probability_cutoff` et `sliding_window_size`

Ces deux paramètres équilibrent les réveils intempestifs et les réveils manqués ; aucune valeur ne convient à tous les modèles :

- **`probability_cutoff`** est le seuil de confiance que le modèle doit dépasser pour signaler une détection. L’augmenter réduit les réveils sur des sons qui ressemblent seulement à votre phrase, mais augmente aussi le risque de manquer une vraie phrase prononcée plus doucement ou plus naturellement. Le diminuer produit le compromis inverse. Les modèles intégrés utilisent environ `0.97` ; le notebook d’entraînement conseille d’ajuster le seuil d’après les performances réelles du modèle entraîné, plutôt que de supposer qu’une valeur unique lui conviendra.
- **`sliding_window_size`** contrôle le nombre de scores consécutifs du modèle dont la moyenne est calculée avant que le panneau déclenche un réveil. Une fenêtre plus petite réagit plus vite, mais est plus sensible à un pic de bruit isolé ; une plus grande lisse ces pics au prix d’un réveil légèrement plus lent.

Partez des valeurs suggérées par la documentation de votre modèle ou votre exécution du notebook, importez-le, puis ajustez-les à partir du journal des détections proches du seuil décrit dans [Tests et réglages](#tests-et-réglages).

## Importer le modèle

### Depuis la page Configurer du panneau

Utilisez cette méthode sur un panneau équipé d’un microphone dont vous gérez les mots de réveil localement. Dans **Configurer**, cherchez **Importer un mot d’activation entraîné** sur la carte **Voix**. Développez les paramètres avancés s’ils sont repliés. Si **Configurer** affiche **Modifier dans « All panels »**, importez plutôt sous **Tous les panneaux → Paramètres**. Sélectionnez ensemble le manifeste `.json` et le fichier `.tflite`, puis appuyez sur **Importer**. Avec la version 1.0.7 de l’application, une importation ouverte à distance directement sur un panneau en mode renforcé doit être approuvée sur ce panneau. Le panneau valide le modèle avec son propre moteur. Si la validation échoue, toute copie précédemment importée portant le même identifiant reste en place. Le manifeste est limité à 16 Kio et le modèle à 2 Mio.

Cette méthode tire l’identifiant du nom du fichier `.tflite`. Elle prend le nom de base en minuscules et remplace les groupes de caractères autres que a–z et 0–9 par des traits de soulignement. Elle retire les traits de soulignement initiaux et finaux et utilise jusqu’à 64 caractères. L’identifiant doit commencer par une lettre. Il ne peut pas reprendre un identifiant intégré. Une importation réussie avec le même identifiant remplace la copie précédemment importée sur le panneau.

Une importation locale ajoute le mot de réveil à la sélection. Cochez-le dans **Mots d’activation** et choisissez son pipeline dans **Pipelines des mots d’activation**. Lorsque Home Assistant reçoit la configuration vocale mise à jour du panneau, le modèle apparaît aussi dans le sélecteur de mots de réveil de l’entité Assist du panneau.

### Sur plusieurs panneaux

**Avec l’intégration en version 1.1 et des applications de panneau compatibles.** Dans la barre latérale Panel Assistant, ouvrez **Tous les panneaux → Paramètres** et cherchez la carte **Assistant vocal**. Développez ses paramètres avancés. Sous **Ajouter un mot d’activation**, choisissez **Importer un mot d’activation déjà entraîné…**, puis **Ajouter**. Sélectionnez ensemble les fichiers `.json` et `.tflite`. Cette méthode tire l’identifiant du nom du fichier `.json`. Donnez le même nom de base aux deux fichiers si vous utilisez aussi l’importation locale.

Panel Assistant vérifie l’envoi et conserve la copie partagée dans Home Assistant. Il transmet le modèle à leur connexion aux panneaux compatibles équipés d’un microphone qui suivent les réglages vocaux partagés. Chaque panneau valide le modèle avec son propre moteur. Panel Assistant ajoute également le mot de réveil à la sélection centrale s’il y reste de la place. Vérifiez qu’il est sélectionné sous **Mots d’activation** et choisissez son pipeline sur la même carte. Si Panel Assistant conserve déjà des fichiers différents sous cet identifiant, supprimez d’abord le mot de réveil partagé ou importez une paire avec un nouvel identifiant.

**Avec l’application du panneau et l’intégration en version 1.0.7.** Une importation effectuée directement sur un panneau reste sur ce panneau. Pour partager le modèle, sélectionnez un panneau dans la barre latérale Panel Assistant et ouvrez **Configurer**. Une fois le modèle validé par ce panneau, Panel Assistant conserve une copie partagée et l’envoie aux autres panneaux compatibles dotés d’un microphone. Une importation plus récente depuis la barre latérale peut remplacer une copie déjà partagée si elle utilise le même identifiant. Sélectionnez séparément le mot de réveil et son pipeline sur chaque panneau.

Si Panel Assistant trouve un modèle différent sous l’identifiant partagé qu’il ne reconnaît pas comme une ancienne copie partagée, il le laisse en place et ouvre une [réparation pour le mot de réveil conservé](/fr/home-assistant/repairs/#wake-word-kept). Si le panneau refuse le modèle pendant l’installation, cherchez la [réparation pour le mot de réveil refusé](/fr/home-assistant/repairs/#wake-word-refused) et lisez le motif. Une connexion absente ou une commande d’installation non prise en charge peut se limiter à un avertissement.

## Tests et réglages

Sélectionnez **Visiter** sur la page de l’appareil dans Home Assistant et ouvrez **Journaux**. Si le panneau est directement accessible sur le port par défaut, utilisez `http://<panel>:8888/logs`. Dans Panel Assistant 1.1, vous pouvez aussi ouvrir **Tous les panneaux → Journaux** et filtrer les entrées du panneau sur **Application**. Vérifiez que le journal affiche les messages **Info**. Prononcez un mot de réveil sélectionné pendant que l’assistant vocal écoute. L’application peut consigner une détection proche du seuil comme `wake word my_wake_word heard at 0.86, short of its cutoff`, avec le score moyen le plus élevé de cette tentative. Si les scores restent juste en dessous du seuil, essayez de réduire légèrement `probability_cutoff` dans le manifeste ou d’augmenter **Sensibilité au mot d’activation** sur la carte **Voix** du panneau. Si aucune détection proche du seuil n’apparaît, vérifiez le microphone et la sélection du mot de réveil. Les scores inférieurs au seuil de diagnostic ne produisent pas de ligne de détection proche du seuil. Si la reconnaissance reste médiocre, essayez des échantillons d’entraînement plus variés. Dans Panel Assistant 1.1, les [extraits d’activation](/fr/manage/voice-assistant/#extraits-dactivation) permettent d’écouter le son qui a précédé une activation et de télécharger les extraits au format WAV avec leur mot de réveil et leur score.
