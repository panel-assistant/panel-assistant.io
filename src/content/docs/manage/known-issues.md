---
title: Known issues
description: Known limitations of Panel Assistant and the panel app, and what to do about each.
---

Report anything else in the [issue tracker](https://github.com/panel-assistant/ha-integration/issues), with the panel model and what you saw.

## Voice can start switched on

To stop the panel listening for a wake word, open its [**Configure** page](/manage/voice-assistant/#turn-it-on) and turn off **Voice assistant** under **Voice**. Voice starts on if Panel Assistant already knows the panel has a microphone, unless you had already turned it off.

## The panel may ask for its PIN when it wakes

Remove the screen lock PIN if the panel should wake directly to its dashboard. Some panels can lock when their screen turns off.

## A panel without root can skip restored settings

Check the restore result for skipped settings or failures. A rooted panel's backup can hold settings that a [panel without root](/hardware/guides/root-access/#routes-by-panel) cannot apply. The restore lists those it skips and applies the supported ones.
