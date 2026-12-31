---
title: Voice assistant
description: Turn on a panel's voice assistant for Home Assistant Assist, choose wake words and pipelines, and fix common problems.
---

A panel with a microphone can take spoken commands for Home Assistant [Assist](https://www.home-assistant.io/voice_control/) and speak the answers.

## Turn it on

You need an Assist pipeline with both speech-to-text and text-to-speech. Home Assistant calls a pipeline an assistant, and the one it creates for you may have neither. To add them, follow [Home Assistant's Assist documentation](https://www.home-assistant.io/voice_control/).

1. Use **Visit** on the panel's device page in Home Assistant, then open **Configure**.
2. On the **Voice** card, turn on **Voice assistant**. It may already be on after a new installation.
3. Choose the wake words:
   - **If the Voice card shows Change in All panels**, open **All panels → Settings** in the Panel Assistant sidebar. Tick the wake words on the **Voice assistant** card.
   - **Otherwise**, tick them under **Wake words** on the panel's **Voice** card.
4. To give a wake word its own pipeline, such as another language, expand that card's advanced settings. On the panel's **Voice** card, use **Wake word pipelines**.

If there is no **Voice assistant** switch, the panel does not report a microphone. Your panel's [hardware page](/hardware/) may list its microphone and speaker.

Turn **Voice assistant** off to stop the panel listening for a wake word. Another feature, such as camera room audio, may still use the microphone.

To stop all listening, use [**Microphone mute**](#settings) (Panel Assistant 1.1 with the 1.1 panel app). With panel app 1.0, turn off **Voice assistant** and, if shown, **Camera** on the **Configure** page.

## Wake words and pipelines

The panel ships with **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** and **Alexa**. You can use several at once, or add and [tune](/manage/custom-wake-words/#testing-and-tuning) [custom wake words](/manage/custom-wake-words/). A wake word uses Home Assistant's preferred pipeline unless you choose another.

- **Panel Assistant 1.1 with the 1.1 panel app:** panels with a microphone share one list of wake words and pipelines. It starts with the words those panels already use, so a panel may begin listening for a new word. Once the list exists, the Assist entity's settings can no longer change wake words.
- **Panel app 1.0:** each panel keeps its own wake words and pipelines on its Configure page.
- **Panel Assistant 1.0:** you can also change wake words, but not their pipelines, under **Settings > Voice assistants**.

The panel detects wake words itself. While the voice assistant waits for one, it sends no audio to Home Assistant.

After the wake, it sends audio until your command ends. [**Keep wake clips**](#wake-clips), if on, also sends the 3 seconds before the wake.

From 1.1.0-rc2, **Next-generation voice** in Home Assistant Labs also makes the panel send those 3 seconds. Then say the wake word and the command in one breath: the panel plays no wake sound.

Follow-up questions, conversations an automation starts and the dashboard's Assist button need no wake word. Dashboard recording and camera room audio can also use the microphone.

## During a conversation

The panel chimes and shows a ripple when it hears a wake word. The screen edges pulse in a colour that identifies the pipeline. If the agent asks a follow-up question, the panel listens again without the wake word. A steady orange glow around the screen means a Broadcast is playing or a call is ringing.

In Panel Assistant 1.1, media players playing in the panel's area are lowered or muted, then put back afterwards. To stop this, open the **Voice** step of the panel's options in Home Assistant. Turn off **Lower other players in this area while the panel listens**.

If two devices report the same wake word within two seconds, only one answers, even in different areas. Among panels in one area with panel app 1.1.0-rc2, that is the one that heard it best.

To choose which answers, give them different wake words. If they share the **All panels** list, turn **Voice assistant** off on the one that should not answer.

## Announcements and starting a conversation

These actions need **Voice assistant** on:

- **`assist_satellite.announce`** speaks a message, with an optional chime first.
- **`assist_satellite.start_conversation`** speaks a prompt, then listens for the reply. The conversation agent must support this, and Home Assistant's built-in one does not.

Without a microphone or the voice assistant, use [text-to-speech](/manage/text-to-speech/#use-a-text-to-speech-voice).

From 1.1.0-rc2, the **Panel Assistant Broadcast** card can broadcast to your panels or call them. A phone or computer must open Home Assistant over HTTPS for this, at home too. A panel's own dashboard needs no HTTPS.

## The dashboard's own Assist button

From panel app 1.1, Home Assistant's own Assist button can start the panel's voice assistant over HTTP or HTTPS. **Voice assistant** must be on and the microphone usable. Otherwise, Home Assistant opens its own Assist dialog. If the microphone is muted, the panel says it can't listen.

From panel app 1.1, a dashboard page can record if Home Assistant is loaded over HTTPS. The wake word pauses while a page records. To stop dashboard recording, turn off **Dashboard microphone** under Configure → Dashboard.

## Settings

Expand the **Voice** card's advanced settings to see these:

- **Wake sensitivity:** Low, Normal or High. High wakes more readily, but also more often by mistake.
- **Microphone gain (dB):** raise it if the panel wakes but mishears commands from across the room.
- **Audio source:** leave it at **Voice recognition** unless you have been told otherwise.

Panel Assistant 1.1 and the 1.1 panel app add these to the Voice card:

- **Microphone mute:** stops all listening on the panel: the wake word, Assist, the camera's room audio and dashboard pages. It is also a switch on the panel's device in Home Assistant.
- **Room noise sensor** (off by default): reports a Room noise level sensor, in decibels above the panel's own quiet level. No sound is recorded or sent. The sensor uses the microphone even with the voice assistant off.
- **Adaptive voice volume** (off by default): speaks replies and announcements more softly in a quiet room. It needs the room noise sensor on. **Adaptive volume in a quiet room (%)** sets how soft, 70% of the panel volume by default.

## Wake clips

**Keep wake clips** lets you hear what set the panel off. It sends Home Assistant the 3 seconds of sound before each wake that starts a conversation.

It needs Panel Assistant 1.1 and the 1.1 panel app. It appears only while the panel is connected to Panel Assistant.

1. On the panel itself, or on its Configure page in Panel Assistant, expand the **Voice** card's advanced settings.
2. Choose to keep clips for 1 hour, 1 day or 7 days. Collection then stops by itself.
3. On the Configure page in Panel Assistant, play, download or delete the clips.

Home Assistant deletes each clip about 30 days after receiving it. Clips are not part of Home Assistant backups.

## Troubleshooting

**The panel never wakes.** Check that **Voice assistant** is on and your wake word is ticked. Then set [**Wake sensitivity**](#settings) to High.

**It wakes but does not understand, or shows Didn't catch that.** Check that the wake word's pipeline has both speech-to-text and text-to-speech. Then raise [**Microphone gain (dB)**](#settings) a little.

**The Assist entity is unavailable or disabled.** Check that the panel is connected to Home Assistant and **Voice assistant** is on. Panel Assistant disables the entity when a connected, compatible panel reports that voice is off.
