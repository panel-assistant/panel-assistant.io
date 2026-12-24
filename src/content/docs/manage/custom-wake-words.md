---
title: Custom wake words
description: Training a microWakeWord model, importing it on a panel or through Panel Assistant, and tuning it.
---

The four bundled wake words are [microWakeWord](https://github.com/kahrendt/microWakeWord) models. A panel's [voice assistant](/manage/voice-assistant/) can also use compatible quantised, streaming microWakeWord models. This page covers training, the manifest, importing the files and testing the result.

## Training a model

microWakeWord is a separate, Apache-2.0-licensed open-source project by Kevin Ahrendt; its [training notebook](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) walks through the whole process and is the canonical reference. In outline:

1. **Pick a phrase and generate synthetic samples.** You set the target phrase, and the notebook uses [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) to synthesize up to 1,000 spoken examples of it in different voices.
2. **Augment the samples.** The notebook layers effects onto the synthetic audio (equalization, distortion, pitch shifting, room-impulse convolution, and mixing in background noise and music from example audio datasets), so the model does not just learn to recognise one clean recording.
3. **Train.** The model trains for a configurable number of steps, then converts from a non-streaming model into the streaming form the panel actually runs. The notebook itself says training in Google Colab is workable but noticeably slower than a local GPU.
4. **Export.** The trained model is exported as a quantised, streaming TensorFlow Lite file. This is the `.tflite` file you will import.

If a ready-made model already covers your phrase, download its JSON manifest and matching model from a source you trust. The Apache-2.0 [ESPHome wake-word model repository](https://github.com/esphome/micro-wake-word-models) publishes pairs under `models/v2/`. A panel still checks whether its engine can run the model. The notebook describes models trained with its example datasets as suitable for personal, non-commercial use.

## Writing the manifest

Each wake word needs a small JSON manifest alongside its `.tflite` file. Use ESPHome's microWakeWord version 2 format as your starting point. A manifest in that format still has to meet the panel's limits.

- `"type"` is `"micro"`.
- `"model"` is the `.tflite` filename, with no directory path.
- `"micro"` contains `probability_cutoff` (0 to 1), `feature_step_size` (a positive integer in milliseconds) and `sliding_window_size` (a positive integer). The 1.1 panel app and integration limit these to 1 to 30 ms and 1 to 1,000 scores respectively. The bundled models use a 10 ms feature step.

Optional fields include `wake_word` (the label shown in the UI, which defaults to the wake word's ID), `author`, `website`, `trained_languages`, `version` and `micro.tensor_arena_size` (up to 1 MiB). `minimum_esphome_version` in the example is ESPHome metadata.

This is the bundled Hey Jarvis manifest, as an example of the shape:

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

### Choosing `probability_cutoff` and `sliding_window_size`

Both trade false wakes against missed wakes, and neither has one right value for every model:

- **`probability_cutoff`** is the confidence threshold the model has to clear to report a detection. Raise it and the panel wakes less often on things that only sound similar to your phrase, but it also becomes more likely to miss a real, quieter or more casual utterance of it. Lower it for the opposite trade. The bundled models sit around `0.97`; the training notebook's own advice is to adjust the cutoff after looking at how your trained model actually performs, rather than assuming one number will suit it.
- **`sliding_window_size`** controls how many consecutive model scores are averaged before the panel commits to a wake. A smaller window reacts faster but is more exposed to a single noisy spike; a larger one smooths that out at the cost of a slightly slower wake.

Start from the values your model's own documentation or notebook run suggests, import it, and tune from there using the panel's own near-miss log described in [Testing and tuning](#testing-and-tuning).

## Importing the model

### From the panel's Configure page

Use this route on a panel with a microphone whose wake words you manage on the panel. In **Configure**, find **Import trained wake word** on the **Voice** card. If the advanced settings are collapsed, expand them. If **Configure** shows **Change in All panels**, use **All panels → Settings** to import instead. Choose the `.json` manifest and the `.tflite` file together, then press **Import**. On the 1.0.7 panel app, a remote import opened directly on a panel in Hardened mode needs approval on that panel. The panel validates the model with its own engine. If validation fails, any earlier imported copy with the same ID stays in place. The file limits are 16 KiB for the manifest and 2 MiB for the model.

This route derives the ID from the `.tflite` filename. It takes the lowercase stem, replaces groups of characters outside a–z and 0–9 with underscores, trims leading and trailing underscores, and uses up to 64 characters. The ID must start with a letter. An import cannot use a bundled ID. A successful import with the same ID replaces the earlier imported copy on that panel.

A local import makes the wake word available for selection. To use it, tick it under **Wake words** and choose its pipeline under **Wake word pipelines**. When Home Assistant receives the panel's updated voice configuration, the model also appears in the wake word selector of the panel's Assist entity.

### On several panels

**With the 1.1 integration and compatible panel apps.** In the Panel Assistant sidebar, open **All panels → Settings** and find the **Voice assistant** card. Expand its advanced settings. Under **Add a wake word**, choose **Import a trained wake word…**, press **Add**, then select the `.json` and `.tflite` files together. This route derives the ID from the `.json` filename. Give the two files the same stem if you also use the panel-local route.

Panel Assistant checks the upload and stores the shared copy in Home Assistant. It sends the model to compatible microphone panels that follow the shared voice settings as they connect. Each panel checks the model with its own engine. It also selects the wake word centrally if there is room among the selected words. Check that it is selected under **Wake words** and choose its pipeline in the same card. If Panel Assistant already keeps different files under that ID, follow [replacing a shared wake word](#replacing-a-shared-wake-word).

**With the panel app and integration at 1.0.7.** An import made directly on a panel stays on that panel. To share one, select a panel in the Panel Assistant sidebar and use **Configure** there. After that panel validates the model, Panel Assistant keeps a shared copy and sends it to other compatible microphone panels. A newer sidebar import under the same ID can replace a previously shared copy. Select the wake word and pipeline separately on each panel to use it.

If Panel Assistant finds a different model under the shared ID and does not recognise it as an earlier shared copy, it leaves that model in place and raises [Wake word kept](/home-assistant/repairs/#wake-word-kept). If the panel rejects the model during installation, look for [Wake word refused](/home-assistant/repairs/#wake-word-refused) and read the reason. A missing connection or unsupported install command may only produce a warning.

### Replacing a shared wake word

Use these steps in Panel Assistant 1.1 to put a corrected or retrained model in place of a wake word that your panels share.

1. Give the `.json` file a new name. The wake word's ID comes from that name, so renaming only the `.tflite` file is not enough.
2. Open **All panels → Settings**, then import both files in the advanced settings of the **Voice assistant** card.
3. Both wake words can show the same name, with the old one above the new one. Give the new one the same choice under **Starts**, then untick the old one.
4. When the new one works on your panels, select **Remove** for the old one, which removes it from every panel. If it does not work, tick the old one again and set its choice under **Starts** again.

## Testing and tuning

Use **Visit** on the panel's device page in Home Assistant and open **Logs**. If you can reach the panel directly on the default port, use `http://<panel>:8888/logs`. In Panel Assistant 1.1 you can also use **All panels → Logs** and filter to the panel's **App** log. Make sure the log shows **Info** messages. Say a selected wake word while the voice assistant is listening. The app can log a near miss such as `wake word my_wake_word heard at 0.86, short of its cutoff`, showing the highest averaged score from that attempt. If scores repeatedly fall just short, try a slightly lower `probability_cutoff` in the manifest or raise **Wake sensitivity** on the panel's **Voice** card. If no near miss appears, check that the microphone is working and the wake word is selected. Scores below the diagnostic threshold do not produce a near-miss line. If recognition is still poor, try more varied training samples. In Panel Assistant 1.1, [wake clips](/manage/voice-assistant/#wake-clips) keep the sound before each wake, so you can hear what set the panel off and download the clips as WAV files with their wake words and scores.
