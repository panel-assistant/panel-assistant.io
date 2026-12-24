---
title: Voice assistant
description: Turning a panel's microphone into a voice assistant for Home Assistant Assist, wake words, pipelines, announcements and troubleshooting.
---

A panel with a microphone can act as a voice assistant for Home Assistant [Assist](https://www.home-assistant.io/voice_control/). It listens for a wake word, streams your command to Home Assistant, and speaks the answer back through the panel's speaker. There is no separate device to add: it is an `assist_satellite.<panel>` entity on the panel's existing Home Assistant device, and the audio travels over the same connection the panel already uses.

:::note
To see whether your panel has a microphone and speaker, open its [hardware page](/hardware/). If the page does not say, or your panel has no page, install the panel app, open the panel's **Configure** page and look at the **Voice** card. It shows the **Voice assistant** switch if the panel reports a microphone, and tells you if it does not. If nobody has confirmed that microphone yet, the panel checks that it picks up sound before listening starts.
:::

## Turn it on

Before you start, Home Assistant needs an Assist pipeline with both speech-to-text and text-to-speech. Home Assistant calls a pipeline an assistant, and the one it creates for you may have neither. If yours does not have both, follow [Home Assistant's Assist documentation](https://www.home-assistant.io/voice_control/) first. Without them, the panel still wakes but speaks no answer. If its dashboard is showing, a card on it reads **Didn't catch that**.

Voice is on by default on a new installation when Panel Assistant already knows the panel's microphone. Existing saved settings are preserved. On other panels with a microphone, turn **Voice assistant** on to use it. Turn it off if you do not want the panel listening for a wake word.

1. Use **Visit** on the panel's device page in Home Assistant, then open **Configure** (for example, `http://<panel>:8888/` with the default port).
2. On the **Voice** card, turn on **Voice assistant**.
3. Choose the wake words and the Assist pipeline each one should use:
   - **If the Voice card shows Change in All panels** (Panel Assistant 1.1 with the 1.1 panel app), open **All panels → Settings** in the Panel Assistant sidebar. On the **Voice assistant** card, tick the wake words. To choose a pipeline for each one, expand the card's advanced settings.
   - **Otherwise**, stay on the panel's **Voice** card and tick each wake word under **Wake words**. To choose a pipeline for each one, expand the card's advanced settings and find **Wake word pipelines**.

With the voice assistant off, its microphone leases are released. When a connected, compatible panel reports that voice is off, the Panel Assistant integration disables its Assist entity in Home Assistant. Another enabled feature, such as camera room audio, may still use the microphone.

## Wake words and pipelines

The panel ships with four wake words: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** and **Alexa**. You can have several active at once, and each one can point at a different Assist pipeline, so one wake word can answer in a different language, or hand off to a different conversation agent, than another. Leaving a wake word on its default uses whatever pipeline Home Assistant currently treats as preferred. If a pipeline you assigned is later deleted, that wake word falls back to the preferred pipeline as well.

In Panel Assistant 1.1, wake words and their pipelines are set once, under **All panels → Settings**, for every panel with a microphone and the 1.1 panel app. The list starts with the wake words those panels already use, so a panel may begin listening for a word that was only on another panel. The Assist entity's own settings in Home Assistant can no longer change wake words once this list exists. A panel still on the 1.0 app keeps its own wake words and pipelines, which you change on its Configure page.

In Panel Assistant 1.0, you can also change the active wake words from Home Assistant itself: the Assist entity's own settings, under **Settings > Voice assistants** or on the panel's device page, show the same list and write changes back to the panel. Which pipeline each wake word uses is set on the panel's Configure page.

Wake word detection itself runs on the panel, not in the cloud or on your Home Assistant server. The panel only starts sending audio to Home Assistant once it hears a wake word, and only for as long as speech-to-text is still receiving your command; it stops sending as soon as Home Assistant reports the command has ended. The one exception is **Keep wake clips**: while it is on, the panel also sends the 3 seconds of sound before each wake that starts a conversation, so you can hear what set it off (see [Wake clips](#wake-clips)).

Want a wake word that is not in this list? See [custom wake words](/manage/custom-wake-words/).

## What the panel shows

A short chime and a ripple mark the moment the panel hears a wake word. While it is listening, thinking or answering, the screen edges take on a gentle, slowly pulsing tint. The colour identifies which pipeline is answering: Panel Assistant gives every pipeline one colour the first time any panel uses it and keeps that pairing, so the same pipeline looks the same on every panel in the house. There is nothing to configure here.

If the pipeline's conversation agent asks a follow-up question, the panel starts listening again on its own, without needing the wake word repeated.

In Panel Assistant 1.1, when Home Assistant streams the spoken reply, the panel can start speaking as soon as the first audio arrives instead of waiting for the whole reply. If the agent asks a follow-up question, the panel listens again once the reply has finished.

## Announcements and starting a conversation

Once the voice assistant is on, `assist_satellite.announce` speaks a message on the panel from any automation or script, optionally preceded by a short chime. `assist_satellite.start_conversation` speaks a prompt and then listens for the reply; Home Assistant only allows this with a conversation agent that supports starting a conversation itself, which the built-in Home Assistant agent does not. Both services need the voice assistant turned on; on a panel without a microphone, or with the voice assistant off, use the panel's media player with any text-to-speech voice; see [Text-to-speech](/manage/text-to-speech/#use-a-text-to-speech-voice).

## Other players in the room

In Panel Assistant 1.1, the panel's options in Home Assistant have a **Voice** step with **Lower other players in this area while the panel listens**, which is on by default. Media players from any integration that are playing in the panel's area are turned down or muted for the conversation, then put back. Only the panel that won the wake word turns the room down.

## Several assistants in one room

If two devices report the same wake word to Assist on the same Home Assistant instance within two seconds of each other, Assist ignores the second report. This applies even if the devices are in different areas. To choose which device answers, give them different wake words. Panels that share the **All panels** wake words in Panel Assistant 1.1 cannot have different ones, so turn **Voice assistant** off on the panel that should not answer.

## The dashboard's own Assist button

From panel app 1.1, tapping Home Assistant's own Assist button can start the panel's voice assistant over HTTP or HTTPS when **Voice assistant** is on and the microphone is usable. If the panel does not offer native Assist, Home Assistant opens its own Assist dialog.

Browser recording requires Home Assistant to load over HTTPS. Only pages from Home Assistant's own origin can use the microphone, so sites from other origins cannot record even when embedded in the dashboard. While a page records, the wake word pauses and resumes when recording ends.

To stop browser recording, turn off **Dashboard microphone** under Configure → Dashboard. This setting only controls browser recording.

## Settings

The Voice card has a few tuning options beyond the wake word list:

- **Wake sensitivity:** Low, Normal or High. High lowers the wake word model's threshold, so the panel wakes more readily but is also more likely to wake on a false match; Low asks for a clearer match before waking.
- **Microphone gain (dB):** amplifies only the audio sent to Home Assistant for transcription, never the audio the wake word listener itself analyses. Raise it if the wake word reliably triggers but commands spoken from across the room are missed or misheard.
- **Audio source:** the Android audio source used to capture the microphone. Leave this at its default (`voice_recognition`) unless you have been told otherwise.

Panel Assistant 1.1 and the 1.1 panel app add these settings to the Voice card:

- **Microphone mute:** stops all listening on the panel: the wake word, Assist, the camera's room audio and dashboard pages. A call on a dashboard, such as an intercom card, stays connected but sends only silence, so Android may still show the microphone in use. It is also a switch on the panel's device in Home Assistant, so an automation can mute a panel. Android's own microphone mute, where a panel has one, is separate.
- **Room noise sensor** (off by default): reports how loud the room is to Home Assistant as a Room noise level sensor, in decibels above the panel's own quiet level. Only the number leaves the panel; no sound is recorded or sent. When the voice assistant is off, turning this on opens the microphone for the measurement alone.
- **Adaptive voice volume** (off by default): uses the room noise reading to speak replies and announcements more softly in a quiet room, rising to the panel volume in a noisy one. It needs the room noise sensor on. Music and other media stay at the panel volume. **Adaptive volume in a quiet room (%)** sets how soft, 40% of the panel volume by default.

## Wake clips

**Keep wake clips** saves the 3 seconds of sound before each wake that starts a conversation and sends it to Home Assistant, so you can hear what set the panel off, for example when it wakes by mistake or when you are [training a wake word](/manage/custom-wake-words/#testing-and-tuning). It needs Panel Assistant 1.1 and the 1.1 panel app, and is offered only while the panel is connected to Panel Assistant.

It is not a switch but an end time: on the Voice card choose to keep clips for 1 hour, 1 day or 7 days, and collection stops by itself. Home Assistant deletes each clip 30 days after it was recorded, and clips are not part of Home Assistant backups. On the panel's Configure page in Panel Assistant you can play or delete each clip, or download or delete them all; each clip shows the wake word, its score and whether a command followed. Only the panel's owner can turn wake clips on: Panel Assistant, profiles and imported settings cannot.

## Troubleshooting

**The panel never wakes.** Confirm **Voice assistant** is on and the wake word you are saying is ticked. In Panel Assistant 1.1 the wake words can be set for every panel at once instead of on the panel’s own page: step 3 of [Turn it on](#turn-it-on) shows where to look. Try **Wake sensitivity: High**, and speak from where you normally would use the panel, not right next to the microphone.

**It wakes but does not understand the command.** First check that the wake word's pipeline has both speech-to-text and text-to-speech; see [Turn it on](#turn-it-on). Then raise **Microphone gain (dB)** a little and try again; this only affects the audio sent for transcription, so it will not make the panel wake more easily by itself. If you are training your own wake word, the panel's log also records near misses with the score they reached, which is the most direct way to see whether a missed wake word was close or nowhere near. See [custom wake words](/manage/custom-wake-words/#testing-and-tuning).

**The Assist entity is unavailable or disabled.** Check that the panel is connected to Home Assistant and that **Voice assistant** is on. With version 1.0.0 or later of both the panel app and the integration, re-enabling the Assist entity in Home Assistant can turn voice on at a connected, compatible panel. This works when the integration disabled the entity because voice was off. You can also turn on **Voice assistant** from the panel’s **Configure** page if the option is available there.
