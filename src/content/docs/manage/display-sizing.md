---
title: Display sizing
description: Match the size of a Home Assistant dashboard on a panel to your desktop browser, with density and text size.
---

If cards on your panel are too large, clipped or too small, change the density and text size.

1. Open the same dashboard in a desktop browser.
2. In the panel app, open **Install**, then **Display sizing**.
3. Lower **Logical density (dpi)** until the layout matches. A higher density makes everything larger.
4. Adjust **Text size** until the text matches.

Changes apply live and survive a reboot. **Reset** returns the density to Android's factory base and the text size to 1.0.

## If the card is locked

The app has no supported way ready to change these settings. If the panel uses the [built-in renderer](/manage/built-in-renderer/), change **Zoom (%)** on the **Configure** tab instead.

The card normally needs the vendor's `su` or the [root helper](https://github.com/panel-assistant/android/blob/main/helper/README.md). Without either, it can still work if the panel's firmware allows it.

## Recommended values

Some supported models come with a recommended density, and most of those a text size. On a panel without `su` or the root helper, Panel Assistant may try to apply them during ADB setup. It tries to restore the previous values during removal.
