---
title: Mots d’activation personnalisés
description: Importez un modèle microWakeWord sur vos panneaux, testez-le, ajustez-le ou entraînez votre propre modèle.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Il vous faut deux fichiers. Le premier est le manifeste, un petit fichier `.json` qui décrit le modèle. Le second est le modèle [microWakeWord](https://github.com/kahrendt/microWakeWord) quantifié et compatible avec le traitement en continu, au format `.tflite`.

Téléchargez les deux fichiers correspondants depuis une source de confiance, par exemple dans `models/v2/` du [dépôt des modèles de mots d’activation ESPHome](https://github.com/esphome/micro-wake-word-models). Vous pouvez aussi [entraîner votre propre modèle](#training-a-model).

<a id="importing-the-model"></a>

## Importer le modèle

Sur un panneau équipé d’un microphone, ouvrez **Configurer**. Si la carte **Voix** affiche **Modifier dans « Tous les panneaux »**, importez le modèle pour tous les panneaux. Sinon, importez-le sur un seul panneau.

<a id="on-all-panels-panel-assistant-11"></a>

### Sur tous les panneaux (Panel Assistant 1.1)

1. Dans la barre latérale de Panel Assistant, ouvrez **Tous les panneaux → Paramètres**.
2. Développez les paramètres avancés de la carte **Assistant vocal**. Sous **Ajouter un mot d’activation**, choisissez **Importer un mot d’activation déjà entraîné…**, puis appuyez sur **Ajouter**.
3. Sélectionnez ensemble les fichiers `.json` et `.tflite`.
4. Vérifiez que le nouveau mot est coché sous **Mots d’activation**, puis choisissez son [pipeline](/fr/manage/voice-assistant/#wake-words-and-pipelines) sous **Démarre** sur la même carte.

Panel Assistant envoie le modèle aux panneaux compatibles équipés d’un microphone qui utilisent les réglages vocaux partagés, à mesure qu’ils se connectent.

L’identifiant du mot d’activation vient du nom du fichier `.json`. Si des fichiers différents sont déjà associés à cet identifiant, suivez les instructions de la section [Remplacer un mot d’activation partagé](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### Sur un seul panneau

L’importation depuis la barre latérale de Panel Assistant partage aussi le modèle avec les autres panneaux compatibles équipés d’un microphone. Elle peut remplacer un modèle partagé portant le même identifiant. Pour importer le modèle sur ce panneau uniquement, ouvrez directement le panneau à l’adresse `http://<panel>:8888`.

1. Sur la page **Configurer** du panneau, cherchez **Importer un mot d’activation entraîné** dans les paramètres avancés de la carte **Voix**.
2. Sélectionnez ensemble les fichiers `.json` et `.tflite`, puis appuyez sur **Importer**. Si vous avez ouvert directement un panneau en mode renforcé depuis un autre appareil, approuvez l’importation sur ce panneau.
3. Cochez le mot d’activation sous **Mots d’activation** et choisissez son pipeline sous **Pipelines des mots d’activation**. En version 1.0, répétez cette étape sur chaque panneau qui doit l’utiliser.

Ici, l’identifiant vient du nom du fichier `.tflite`. Il doit commencer par une lettre et ne peut pas reprendre l’identifiant d’un mot d’activation intégré. Une nouvelle importation avec le même identifiant remplace la copie précédente, sauf si le panneau ne peut pas exécuter le nouveau modèle.

Le manifeste est limité à 16 Kio et le modèle à 2 Mio.

<a id="if-a-panel-does-not-take-the-model"></a>

### Si un panneau n’accepte pas le modèle

Dans les réparations de Home Assistant, cherchez [Mot d’activation conservé](/fr/home-assistant/repairs/#wake-word-kept) ou [Mot d’activation refusé](/fr/home-assistant/repairs/#wake-word-refused). Si le panneau n’est pas connecté, il se peut qu’aucune réparation ne s’affiche.

<a id="replacing-a-shared-wake-word"></a>

### Remplacer un mot d’activation partagé

Dans Panel Assistant 1.1 :

1. Renommez le fichier `.json`. Renommer uniquement le fichier `.tflite` ne suffit pas.
2. Ouvrez **Tous les panneaux → Paramètres**, puis importez les deux fichiers dans les paramètres avancés de la carte **Assistant vocal**.
3. Sous **Démarre**, choisissez pour le nouveau mot la même option que pour l’ancien, puis décochez l’ancien. Si les deux portent le même nom, l’ancien figure au-dessus du nouveau.
4. Lorsque le nouveau mot fonctionne sur vos panneaux, choisissez **Supprimer** pour l’ancien. Il sera supprimé de tous les panneaux. Si le nouveau mot ne fonctionne pas, recochez l’ancien et rétablissez son réglage sous **Démarre**.

<a id="testing-and-tuning"></a>

## Tests et réglages

1. Dans Panel Assistant 1.1, ouvrez **Tous les panneaux → Journaux** et filtrez les entrées pour afficher le journal **Application** du panneau. En version 1.0, ouvrez `http://<panel>:8888/logs`.
2. Affichez les messages **Info**, puis prononcez le mot d’activation pendant que l’assistant vocal écoute.
3. Cherchez une détection proche du seuil, c’est-à-dire un score juste en dessous du seuil. Par exemple, `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Les scores sont souvent juste en dessous du seuil :** augmentez la **Sensibilité au mot d’activation** sur la carte **Voix**. Vous pouvez aussi réduire légèrement `probability_cutoff` dans le manifeste.

**L’assistant se réveille par erreur :** réduisez la **Sensibilité au mot d’activation** ou augmentez `probability_cutoff`. Dans Panel Assistant 1.1, écoutez les [extraits d’activation](/fr/manage/voice-assistant/#wake-clips) pour savoir quel son a déclenché le réveil.

**Aucune détection proche du seuil n’apparaît :** vérifiez que le microphone fonctionne et que le mot d’activation est sélectionné. Les scores très faibles ne sont pas consignés dans le journal.

**La reconnaissance reste médiocre :** entraînez à nouveau le modèle avec des échantillons plus variés.

Après avoir modifié le manifeste ou le modèle, importez à nouveau les deux fichiers. Pour un mot d’activation partagé en version 1.1, suivez les instructions de la section [Remplacer un mot d’activation partagé](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Entraîner un modèle

Suivez le [notebook d’entraînement de microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) de Kevin Ahrendt. Vous définissez votre phrase, puis le notebook génère des échantillons parlés, entraîne le modèle et exporte un fichier `.tflite`. Ensuite, [écrivez son manifeste](#writing-the-manifest).

Le notebook présente les modèles entraînés avec ses jeux de données d’exemple comme adaptés à un usage personnel et non commercial.

<a id="writing-the-manifest"></a>

## Écrire le manifeste

Adaptez cet exemple, le manifeste Hey Jarvis intégré, à votre modèle :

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

| Champ                 | Valeur                                                                                                                                                                     |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                                    |
| `model`               | Le nom du fichier `.tflite`, sans chemin de répertoire.                                                                                                                    |
| `probability_cutoff`  | De 0 à 1. Une valeur plus élevée réduit les réveils intempestifs, mais augmente les réveils manqués. Les modèles intégrés utilisent des valeurs de `0.9` à `0.97`.         |
| `feature_step_size`   | Nombre entier de millisecondes, de 1 à 30 en version 1.1. Les modèles intégrés utilisent 10.                                                                               |
| `sliding_window_size` | Nombre de scores dont on calcule la moyenne, de 1 à 1 000 en version 1.1. Une petite fenêtre permet de réagir plus vite. Une grande fenêtre filtre mieux les bruits brefs. |
| `wake_word`           | Facultatif. Nom affiché dans les paramètres. Par défaut, l’identifiant.                                                                                                    |
| `tensor_arena_size`   | Facultatif, jusqu’à 1 Mio.                                                                                                                                                 |

`author`, `website`, `trained_languages` et `version` sont également facultatifs. `minimum_esphome_version` est une métadonnée ESPHome. Pour commencer, utilisez les valeurs de seuil et de taille de fenêtre suggérées par la documentation du modèle ou obtenues lors de l’exécution de votre notebook.
