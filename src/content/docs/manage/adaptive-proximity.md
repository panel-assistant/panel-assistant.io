---
title: Adaptive proximity and wake on wave
description: Set up the panel's proximity sensor, wake the screen with a wave and choose when it sleeps.
---

To wake the screen with a wave, open **Configure** in the [panel's web interface](/home-assistant/custom-integration/). Open **Behaviour** and turn on **Wake on wave**. It is off by default.

It needs a working proximity sensor that the panel has learned. If the web interface does not show it as ready, run guided setup.

Some panels wake as one hand approaches. Others need a double wave. The sensor profile or guided setup decides which.

## Guided setup

1. Open **Configure**, then **Presence & wake**.
2. If offered, choose **Set up proximity on panel**.
3. Follow the instructions on the panel's own screen.
4. Review the result and save it on the panel.

![The panel's guided proximity setup, at step 3 of 7, asking you to walk towards the panel as you normally would while it counts down](/screenshots/proximity-setup-screen-480.gif)

Setup is optional when **Presence** is **Automatic** and the sensor reports distance. A sensor that reports only near or far needs setup, unless its profile has defaults.

**Restore profile defaults** replaces your saved calibration with the sensor profile's defaults, where available.

## Screen sleep

On **Configure**, find the **Auto-sleep** card. With **Auto-sleep** on, the panel turns its screen off when nobody is around. **Presence** chooses how it tells:

- **Automatic** learns a distance sensor from your touches. Other sensors use profile defaults or guided setup.
- **Home Assistant device** uses presence devices in the panel's area.
- **Manual** uses the readings from guided setup.
- **Hybrid** starts from those readings and keeps learning.

While using a presence sensor, the panel waits at least 10 minutes after the last presence or touch. It can learn to wait longer, up to an hour.

If Presence is **Off**, or **Home Assistant device** has no usable device, the screen goes off after **Touch inactivity delay**. The default is 30 seconds without a touch.

### Room lights

**Room lights count as presence** needs Panel Assistant 1.1 and the 1.1 panel app. It is off by default. It works in every Presence mode, only while Auto-sleep is on.

It counts the lights in the panel's area, or the lights you choose. One turning on wakes the screen. One left on counts as someone being there.

When all are off and nobody is sensed, the screen goes off once the wait above ends.

## Home Assistant entities

A panel with a working proximity sensor that it has learned adds:

- `binary_sensor.<panel>_proximity`: near or far.
- `sensor.<panel>_proximity_level`: from 0 (far) to 100 (near). A sensor that reports only near or far gives only 0 or 100.

While the panel is connected, both show **Unknown** without enough evidence or when the sensor is not working properly.

Panel Assistant 1.1 also adds a Touch inactivity delay number entity, created disabled.
