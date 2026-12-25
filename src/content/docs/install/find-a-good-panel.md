---
title: Which panel to buy
description: What to check before you buy a wall panel, and which panels run Panel Assistant on their own firmware.
---

**Look for a wall panel with Android 8.0 or newer on ARM, and debugging you can turn on.** Some big-name smart displays are locked.

## Check before you buy

1. **Look it up on [Is my panel supported?](/install/supported-panels/)** under any of its names. Read which firmware its hardware page was checked on; a later update can change what the panel allows.
   - Panels under **Requires owner-prepared Android** will not install on their stock firmware.
2. **Check the listing says Android 8.0 or newer, on ARM.**
3. **If the panel is not listed, ask the seller about debugging.** Can USB or network debugging (ADB) be turned on with its shipped firmware?
   - Seeing Developer options in Settings is not enough: vendors can still restrict debugging.
4. **Check the wall box.** Sizes, such as 86 mm and 120 mm, differ between countries, so check the panel's back fits yours.
5. **Check the power.** One model can come in mains, Power over Ethernet (PoE) and low-voltage versions.
6. **Check the relay rating if you will switch a load.** The [NSPanel Pro Gen2 86](/hardware/panels/sonoff/nspanel-pro-gen2-86/) advertises 5 A per relay and 10 A in total, for resistive loads.
   - Other loads can need a lower figure. Relays need the panel on its mains power.
7. **Choose for your dashboard.** A small square screen suits a few controls, and 2 GB of RAM limits a heavy dashboard.

When it arrives, [prepare the panel](/install/prepare-a-panel/).

## Panels that run on their own firmware

Panel Assistant has run on each of these. The hardware page explains the [support levels](/hardware/#panels).

### Set up from the maker's firmware, with the steps recorded

| Panel                                                                                                                    | Support           | Check first                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/hardware/panels/sonoff/nspanel-pro-86p/) and [120P](/hardware/panels/sonoff/nspanel-pro-120p/) | Full              | Try developer mode in the eWeLink phone app. If it is missing, the [other steps](/hardware/panels/sonoff/#gaining-adb-and-root-access) need a computer and a USB cable.   |
| [Tuya TPA10](/hardware/panels/tuya/tpa10/)                                                                               | Full              | Debugging access and the browser engine depend on the firmware version; its page lists reported versions.                                                                 |
| [Shelly Wall Display X2i](/hardware/panels/shelly/wall-display-x2i/)                                                     | Full              | Whether developer mode can be unlocked [depends on the firmware](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Its relays do nothing on USB power. |
| [Meta Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/)                                                       | Preliminary       | Read the Meta Portal warning below.                                                                                                                                       |
| [Smatek S9E](/hardware/panels/smatek/s9e/)                                                                               | Community-tested  | Network debugging (port 5555) is on at boot on both examined builds. Check which you are buying: mains or PoE/DC.                                                         |
| [Electron WF2489T](/hardware/panels/electron/wf2489t/), also sold as the Apolosign WF2489T and the ZHICAI SMT1019        | Community-tested  | Stock V1.0A: Android 14 Developer options. Supplier V2.0: USB and port 5555 debugging on at boot. The builds differ on root.                                              |
| [Sunworld YC-SM55P](/hardware/panels/sunworld/yc-sm55p/)                                                                 | Community-tested  | USB and port 5555 debugging are on at boot on the examined Android 14 build. Check yours: listings also offer 11 or 13.                                                   |
| [Sonoff NSPanel Pro Gen2 86](/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                               | Owner report only | Same eWeLink Developer Mode steps on examined 4.8.0–4.9.6 firmware. Live reports are from two owner units on 4.6.0 and 4.7.0.                                             |

### Running, but the first step is not yet recorded

Ask the seller how to turn on USB debugging on the shipped firmware, and whether the USB port carries data.

| Panel                                                                                          | Support           | Check first                                                      |
| ---------------------------------------------------------------------------------------------- | ----------------- | ---------------------------------------------------------------- |
| [Electron WF1589T](/hardware/panels/electron/wf1589t/)                                         | Full              | The debugging step; everything after it is recorded.             |
| [Electron SMT156](/hardware/panels/electron/smt156/)                                           | Community-tested  | The debugging step.                                              |
| [Portworld YC-SM10P](/hardware/panels/portworld/yc-sm10p/), also sold as the Sunworld YC-SM10P | Community-tested  | Two versions exist; reports are from the RK3566, Android 11 one. |
| [Electron SMT97T](/hardware/panels/electron/smt97t/)                                           | Owner report only | One owner's report.                                              |

## Think twice about these

- **4-inch Tuya panels.** Identical-looking Linux ones cannot run Android apps. Confirm Android 8.1 or newer, PX30, and at least 1 GB RAM and 8 GB storage on the exact listing.
  - The Android ones include the [Tuya T6E](/hardware/panels/tuya/t6e/), [Smatek S6E](/hardware/panels/smatek/s6e/) and Sznaner 86M. Panel Assistant is not yet confirmed on any.
  - Avoid the Linux `TPP01-Z` and Smatek `P6EL` (RK3308, 256 MB RAM, 256 MB storage).
- **Locked smart displays.** The [Aqara Panel Hub S1 Plus](/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/hardware/panels/amazon/echo-show-5-gen2/) on Fire OS and [Lenovo ThinkSmart View](/hardware/panels/lenovo/thinksmart-view/) need owner-prepared Android.
- **A [Meta Portal](/hardware/panels/meta/) needs a Meta account that stays signed in.** Debugging turns off at every restart. The panel app's **Keep USB ADB on** setting can turn USB debugging back on, but not network debugging.
  - Meta publishes no way back from an update, so [decline the download during setup](/hardware/panels/meta/portal-10-gen2/#enabling-adb) if you can.
- **Checkout terminals (EPOS).** They can look like wall panels, but are almost certainly locked down and the least likely to run Panel Assistant.
- **Android 8 and 9 panels.** Their browser engine stops at Chromium 138, which no longer receives security fixes. The Portal 10" (2nd gen) is also on Chromium 138, and only Meta can update it.
- **Tablets.** We advise against putting one on the wall. A lithium battery plugged in for years is a potential fire hazard.

## Common worries

- **Blank dashboard or "browser not supported":** usually the system WebView is old. Panel Assistant can install a verified one on supported panels during setup. On many other models you can [update it yourself](/hardware/guides/update-the-webview/).
- **Model not listed.** It still runs Panel Assistant if it meets [the requirements](/install/supported-panels/#what-a-panel-needs).
- **Root.** Installing does not need it. [A few extras](/hardware/guides/root-access/) on some models do.
