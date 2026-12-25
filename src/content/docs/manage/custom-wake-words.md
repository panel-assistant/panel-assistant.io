---
title: Custom wake words
description: Import a microWakeWord model on your panels, test it, tune it or train your own.
---

You need two files. One is the manifest, a small `.json` file that describes the model. The other is its quantised, streaming [microWakeWord](https://github.com/kahrendt/microWakeWord) model, a `.tflite` file.

Download a matching pair from a source you trust, such as `models/v2/` in the [ESPHome wake-word models](https://github.com/esphome/micro-wake-word-models). Or [train your own](#training-a-model).

## Importing the model

On a panel with a microphone, open **Configure**. If the **Voice** card shows **Change in All panels**, import for all panels. Otherwise, import on one panel.

### On all panels (Panel Assistant 1.1)

1. In the Panel Assistant sidebar, open **All panels → Settings**.
2. Expand the advanced settings of the **Voice assistant** card. Under **Add a wake word**, choose **Import a trained wake word…** and press **Add**.
3. Select the `.json` and `.tflite` files together.
4. Check that the new word is ticked under **Wake words**, then choose its [pipeline](/manage/voice-assistant/#wake-words-and-pipelines) under **Starts** in the same card.

Panel Assistant sends the model to compatible microphone panels that follow the shared voice settings, as they connect.

The wake word's ID comes from the `.json` filename. If that ID already has different files, follow [Replacing a shared wake word](#replacing-a-shared-wake-word).

### On one panel

Importing through the Panel Assistant sidebar also shares the model with other compatible microphone panels. It can replace a shared model with the same ID. To import on this panel only, open the panel directly at `http://<panel>:8888`.

1. On the panel's **Configure** page, find **Import trained wake word** in the **Voice** card's advanced settings.
2. Choose the `.json` and `.tflite` files together, then press **Import**. If you opened a panel in Hardened mode directly from another device, approve the import on that panel.
3. Tick the wake word under **Wake words** and choose its pipeline under **Wake word pipelines**. In 1.0, do this on every panel that should use it.

Here the ID comes from the `.tflite` filename. It must start with a letter and cannot match a bundled wake word. Importing the same ID again replaces the earlier copy, unless the panel cannot run the new model.

The manifest can be up to 16 KiB and the model up to 2 MiB.

### If a panel does not take the model

Look in Home Assistant's Repairs for [Wake word kept](/home-assistant/repairs/#wake-word-kept) or [Wake word refused](/home-assistant/repairs/#wake-word-refused). A panel that is not connected may show no Repair.

### Replacing a shared wake word

In Panel Assistant 1.1:

1. Rename the `.json` file. Renaming only the `.tflite` file is not enough.
2. Open **All panels → Settings**, then import both files in the advanced settings of the **Voice assistant** card.
3. Give the new one the same choice under **Starts** as the old one, then untick the old one. If both show the same name, the old one is above the new one.
4. When the new one works on your panels, select **Remove** for the old one, which removes it from every panel. If it does not work, tick the old one again and set its **Starts** choice again.

## Testing and tuning

1. In Panel Assistant 1.1, open **All panels → Logs** and filter to the panel's **App** log. In 1.0, open `http://<panel>:8888/logs`.
2. Show **Info** messages, then say the wake word while the voice assistant is listening.
3. Look for a near miss, which is a score below the cutoff. An example is `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Scores often fall just short:** raise **Wake sensitivity** on the **Voice** card. Or slightly lower `probability_cutoff` in the manifest.

**It wakes by mistake:** lower **Wake sensitivity**, or raise `probability_cutoff`. In Panel Assistant 1.1, use [wake clips](/manage/voice-assistant/#wake-clips) to hear what set it off.

**No near miss appears:** check that the microphone works and the wake word is selected. Very low scores are not logged.

**Recognition is still poor:** train again with more varied samples.

After changing the manifest or model, import both files again. For a shared wake word in 1.1, follow [Replacing a shared wake word](#replacing-a-shared-wake-word).

## Training a model

Follow the [microWakeWord training notebook](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) by Kevin Ahrendt. You set your phrase, and the notebook makes spoken samples, trains the model and exports a `.tflite` file. Then [write its manifest](#writing-the-manifest).

The notebook describes models trained with its example datasets as suitable for personal, non-commercial use.

## Writing the manifest

Change this example, the bundled Hey Jarvis manifest, to suit your model:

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

| Field                 | Value                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `type`                | `micro`                                                                                                            |
| `model`               | The `.tflite` filename, with no directory path                                                                     |
| `probability_cutoff`  | 0 to 1. Higher means fewer false wakes but more missed ones. Bundled models use `0.9` to `0.97`.                   |
| `feature_step_size`   | Whole milliseconds, 1 to 30 in version 1.1. Bundled models use 10.                                                 |
| `sliding_window_size` | How many scores are averaged, 1 to 1,000 in version 1.1. Smaller reacts faster; larger ignores brief noise better. |
| `wake_word`           | Optional. The name shown in settings; defaults to the ID.                                                          |
| `tensor_arena_size`   | Optional, up to 1 MiB                                                                                              |

`author`, `website`, `trained_languages` and `version` are also optional. `minimum_esphome_version` is ESPHome metadata. Start with the cutoff and window values suggested by the model's documentation or your notebook run.
