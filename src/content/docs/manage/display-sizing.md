---
title: Display sizing
description: Match the size of a Home Assistant dashboard on a panel to your desktop browser, with density and text size.
---

If cards on your panel are too large, clipped or too small, change the density and text size.

1. Open the same dashboard in a desktop browser.
2. In Home Assistant, choose the panel in the Panel Assistant sidebar. Open **Install**, then **Display sizing**.
3. Change **Logical density (dpi)** until the layout matches. A higher density makes everything larger; a lower one makes it smaller.
4. Adjust **Text size** until the text matches. This control changes the text in the dashboard; density changes the whole layout.

Changes apply live and survive a reboot. **Reset** returns the density to Android's factory base and the text size to 1.0.

## If Display sizing is locked

The app cannot currently change these settings on this panel. If the panel uses the [built-in renderer](/manage/built-in-renderer/), change **Zoom (%)** on the **Configure** tab instead.

Display sizing normally needs the vendor's root access (`su`) or the [root helper](https://github.com/panel-assistant/android/blob/main/helper/README.md). Without either, it can still work if the panel's firmware allows it.

## Recommended values

Some supported models come with a recommended density, and most of those a text size. Panel Assistant tries to apply them during ADB setup if a panel without `su` or the root helper reports them. It tries to restore the previous values when it [removes the app](/manage/removal-risks/).
