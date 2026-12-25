---
title: Adaptive proximity and wake on wave
description: How the panel learns its proximity sensor, what it reports to Home Assistant, and how a wave wakes the screen.
---

Proximity sensors on Android wall panels do not share one useful scale. Some report a distance, some report only two values, the polarity can be reversed, and idle readings can drift between units and firmware versions. The panel app uses the active sensor profile's calibrated model, or a model you save through guided setup, to interpret its baseline, near reference and polarity.

![The panel's guided proximity setup, at step 3 of 7, asking you to walk towards the panel as you normally would while it counts down](/screenshots/proximity-setup-screen-480.gif)

## Guided setup

Open **Configure**, then **Presence & wake**, to see whether the active sensor profile has a usable model. Where setup is offered, start the guided proximity setup there and follow the instructions on the panel's own screen. It measures the clear signal and deliberate hand movements; review the result and save it on the panel.

**Restore profile defaults** replaces your saved calibration with the sensor profile's defaults, where available. When **Presence** is **Automatic**, a sensor that reports distance can also learn from your everyday touches, so guided setup is optional; run it if waking by wave does not become ready. A sensor that reports only near or clear needs guided setup before proximity waking is ready, unless its profile already has defaults. Touch to wake remains available on panels with a validated touch-wake route.

## Home Assistant entities

When the learned model is trustworthy and the active hardware profile exposes a usable proximity source, the panel's device in Home Assistant gets:

- `binary_sensor.<panel>_proximity`, learned near or far occupancy; and
- `sensor.<panel>_proximity_level`, a normalised value from 0 (far) to 100 (near) on the same scale for every panel.

While the panel is connected, both entities show **Unknown** when there is not enough evidence or the sensor is unhealthy. The panel does not report a confident-looking value from a model it does not trust. A sensor that only reports two values can still provide occupancy and wake gestures, and its level is then only ever 0 or 100.

## Wake on wave

**Wake on wave** is off by default, and guided setup does not turn it on. Turn it on in **Configure**, under **Behaviour**. It uses the hand approach or wave pattern validated by the sensor profile or guided setup. A single-hand pattern triggers as the hand approaches; a double-wave pattern checks the paired movements before waking. Setup and short idle jitter do not generate wake requests.

It needs a live proximity source and a learned model that is ready. The source can be an ordinary Android sensor or a route chosen by the hardware profile. The panel's web interface and diagnostics show the route actually in use and whether it is ready; a profile declaring a sensor does not by itself make one available.

## Screen sleep

With **Auto-sleep** on, the panel turns its screen off when nobody is around. While it is using a presence sensor, it waits at least 10 minutes after the last presence or touch, and it can learn to wait longer, up to an hour. **Presence** chooses how it tells:

- **Automatic** learns the proximity sensor from your touches. A sensor that reports only near or clear cannot learn this way, and uses its profile's defaults or guided setup instead.
- **Home Assistant device** uses presence devices in the panel's area.
- **Manual** uses the readings from guided setup.
- **Hybrid** starts from those readings and keeps learning.

Touching the screen always counts as someone being there. When Presence is **Off**, or **Home Assistant device** has no usable device, the screen goes off after **Touch inactivity delay** (30 seconds by default) without a touch.

In Panel Assistant 1.1, with the 1.1 panel app, **Room lights count as presence** (off by default) treats a counted light that is on as someone being there, in every Presence mode. Counted lights are the lights in the panel's area, or the lights you choose. A counted light turning on wakes the screen. The setting has no effect while Auto-sleep is off.

When every counted light is off and nothing else sees anyone, the screen goes off, but not while the panel is still waiting after the last touch or presence. That wait is the touch delay when Presence is **Off**, or when **Home Assistant device** has no usable device, and at least 10 minutes otherwise. In Panel Assistant 1.1 the touch delay is also a Touch inactivity delay number entity on the panel's device in Home Assistant, created disabled.
