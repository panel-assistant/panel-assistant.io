---
title: Find a good panel
description: A buyer's guide for people with no wall panel yet. Why a panel from a little-known maker is often the better buy than a big-name smart display, which fears are real, and what to check before you pay.
---

**The panel that is easiest to live with is often one from a maker you have never heard of.** Its listing is thin, it is sold under several brand names and it usually comes with no documentation. But it is built for the wall, and it often runs an ordinary Android with debugging left open, which is what Panel Assistant needs to install.

A smart display from a household name is the opposite bet: well-made hardware, with software built to keep it the maker's own. Some open up with conditions attached; some cannot run Panel Assistant at all on the firmware they ship with.

## Two kinds of panel

|                  | A panel from a little-known maker                                                                                                                                                            | A big-name smart display                                                                                                                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Before you buy   | Little to go on. Our [hardware pages](/hardware/) record what is inside each one we know and the [other names](/install/supported-panels/#panel-support-and-owner-reports) it is sold under. | A lot to go on, from the maker and from reviews.                                                                                                                                                                                                                        |
| Installing       | Most of the panels on [Choose a panel](/install/supported-panels/) install from their stock firmware.                                                                                        | The [Aqara Panel Hub S1 Plus](/hardware/panels/aqara/panel-hub-s1-plus/), the [Echo Show](/hardware/panels/amazon/echo-show-5-gen2/) on Fire OS and the [Lenovo ThinkSmart View](/hardware/panels/lenovo/thinksmart-view/) ship locked and need owner-prepared Android. |
| Conditions       | None from the maker once it is installed.                                                                                                                                                    | A [Meta Portal](/hardware/panels/meta/) installs, but only with a Meta account that stays signed in, and its debugging connection is lost at every restart.                                                                                                             |
| Built for        | The wall: wall-box mounting, and on some models relays, LEDs, buttons and climate sensors.                                                                                                   | A table, with the maker's assistant and video calls.                                                                                                                                                                                                                    |
| Browser engine   | Often old when it arrives. On many models [it can be updated](/hardware/guides/update-the-webview/).                                                                                         | Whatever the maker allows. On the Portal 10" (2nd gen) that is Chromium 138, which no longer receives security fixes.                                                                                                                                                   |
| Where you buy it | New, from marketplace sellers.                                                                                                                                                               | Often second-hand only. Meta stopped selling the Portal in 2022.                                                                                                                                                                                                        |

## Panels that run on their own firmware

Panel Assistant has run on each of these on its maker's own firmware. They are split by whether their hardware page records the first step, turning debugging on. The support level is the one used on the [hardware pages](/hardware/#panels).

### Set up from the maker's firmware, with the steps recorded

| Panel                                                                                                                    | Support           | Check first                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------ | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/hardware/panels/sonoff/nspanel-pro-86p/) and [120P](/hardware/panels/sonoff/nspanel-pro-120p/) | Full              | How you turn debugging on depends on the firmware. Try developer mode in the eWeLink phone app first; if it is not offered for your panel, the [other steps](/hardware/panels/sonoff/#gaining-adb-and-root-access) need a computer and a USB cable. |
| [Tuya TPA10](/hardware/panels/tuya/tpa10/)                                                                               | Full              | Debugging access and the browser engine both depend on the firmware version; its page lists the versions owners have reported.                                                                                                                      |
| [Shelly Wall Display X2i](/hardware/panels/shelly/wall-display-x2i/)                                                     | Full              | Whether developer mode can be unlocked [depends on the firmware](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                                               |
| [Meta Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/)                                                       | Preliminary       | It needs a Meta account that stays signed in, and debugging must be switched on again after every restart; read [Before you buy](/hardware/panels/meta/portal-10-gen2/#before-you-buy).                                                             |
| [Smatek S9E](/hardware/panels/smatek/s9e/)                                                                               | Community-tested  | Network debugging on port 5555 is on at boot on both examined builds; check which power version (mains or PoE/DC) you are buying.                                                                                                                   |
| [Electron WF2489T](/hardware/panels/electron/wf2489t/), also sold as the Apolosign WF2489T and the ZHICAI SMT1019        | Community-tested  | Standard Android 14 Developer options on stock V1.0A, or USB and port 5555 debugging on at boot on supplier V2.0; stock and supplier builds differ on root.                                                                                         |
| [Sunworld YC-SM55P](/hardware/panels/sunworld/yc-sm55p/)                                                                 | Community-tested  | USB and port 5555 debugging are on at boot on the examined Android 14 build, but listings also offer Android 11 or 13; check which one you are buying.                                                                                              |
| [Sonoff NSPanel Pro Gen2 86](/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                               | Owner report only | Uses the same eWeLink Developer Mode flow on examined 4.8.0–4.9.6 firmware; live hardware reports are still from two owner units on 4.6.0 and 4.7.0.                                                                                                |

### Running, but the first step is not yet recorded

Ask the seller how to turn on USB debugging for the firmware the panel ships with, and check that its USB port carries data.

| Panel                                                                                          | Support           | Check first                                                                             |
| ---------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------- |
| [Electron WF1589T](/hardware/panels/electron/wf1589t/)                                         | Full              | The debugging step; everything after it is recorded.                                    |
| [Electron SMT156](/hardware/panels/electron/smt156/)                                           | Community-tested  | The debugging step.                                                                     |
| [Portworld YC-SM10P](/hardware/panels/portworld/yc-sm10p/), also sold as the Sunworld YC-SM10P | Community-tested  | Two versions are sold under this name; the reports are from the RK3566, Android 11 one. |
| [Electron SMT97T](/hardware/panels/electron/smt97t/)                                           | Owner report only | One owner's report.                                                                     |

## Where you live

Three things depend on where you live.

- **The wall box.** Box sizes differ between countries. The [Sonoff NSPanel Pro](/hardware/panels/sonoff/) is sold as the 86P and the 120P, named for the 86 mm and 120 mm boxes, and the [NSPanel Pro Gen2 86](/hardware/panels/sonoff/nspanel-pro-gen2-86/) is made for the EU 86 mm box. Check the panel's back fits your box.
- **Power and relays.** One model can come in mains, Power over Ethernet and low-voltage versions: the [Smatek S9E](/hardware/panels/smatek/s9e/) is sold for AC 100–240 V, and as the S9PE-NZ for PoE or DC 9–24 V. Check relay ratings against what you will switch: the NSPanel Pro Gen2 86 advertises 5 A per relay and 10 A in total, for resistive loads; other kinds of load can need a lower figure. Relays need the panel on its mains power; on the [Shelly Wall Display X2i](/hardware/panels/shelly/wall-display-x2i/) they do nothing while it runs from USB.
- **The name on the listing.** The [Aqara Panel Hub S1 Plus](/hardware/panels/aqara/panel-hub-s1-plus/) has one model ID for Europe, the US, Australia and Korea and another for China, and the [Tuya T6E](/hardware/panels/tuya/t6e/) is also sold by Smatek, Zemismart, Avatto and MOES. [Choose a panel](/install/supported-panels/) lists every name we know, and each leads to the one page for that hardware.

## What about a tablet?

We still advise against putting a tablet on the wall. Its power cable has to run to it, and is hard to hide. Its battery stays plugged in for years, and a lithium battery is a potential fire hazard. An old tablet looks cheap, but it has often stopped getting security updates and struggles with a modern dashboard. A wall panel fits a wall box, takes its power from the wall with no battery to charge, and looks clean and sleek.

## The fears, honestly

Most horror stories come down to a few problems. Some are real; most are already solved.

### Real, so check before you buy

- **Some 4-inch Tuya panels are Linux lookalikes, not Android.** Marketplace listings for "4-inch Tuya Smart Control Panel" mix Android 8.1 Rockchip PX30 panels (such as the [Tuya T6E](/hardware/panels/tuya/t6e/), [Smatek S6E](/hardware/panels/smatek/s6e/) and Sznaner 86M, with 1–2 GB RAM and 8 GB eMMC) with visually identical `TPP01-Z` and Smatek `P6EL` Linux batches built on Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). The Android version with a PX30 is the one to look for, but we have not yet confirmed Panel Assistant on any of these panels. RK3308 Linux `TPP01-Z` units cannot run Android apps at all. Confirm Android 8.1 or newer, PX30 and at least 1 GB RAM / 8 GB storage on the exact listing before ordering.
- **Point-of-sale terminals look the part, but are the worst bet.** A checkout or ordering terminal (EPOS) can look like a sleek wall panel, but these are almost certainly the most locked-down Android devices you can buy, and the least likely to run Panel Assistant.
- **Some panels are locked.** A few ship with debugging switched off and no setting to turn it on. They are grouped under [Requires owner-prepared Android](/install/supported-panels/) on Choose a panel; on the firmware they ship with, Panel Assistant cannot install. Devices built for another job, such as the meeting-room [Lenovo ThinkSmart View](/hardware/panels/lenovo/thinksmart-view/), are the likeliest to be locked.
- **Firmware decides access.** [Some Sonoff NSPanel Pro firmware](/hardware/panels/sonoff/) hides the debugging switch, and on the Shelly Wall Display X2i the [unlock depends on firmware](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Each hardware page records the firmware it was checked on.
- **The maker can change things later.** An update can change what the panel allows. The NSPanel Pro page keeps [a record of each firmware version](/hardware/panels/sonoff/#firmware-quirks-by-version), and Meta publishes no way back from a Portal update, so [its page](/hardware/panels/meta/portal-10-gen2/#before-you-buy) suggests declining the download during setup.
- **Some browser engines cannot be updated.** On the Portal 10" (2nd gen) only Meta can update the engine, which it last raised to Chromium 138 in November 2026, and Android 8 and 9 panels stop at Chromium 138, which no longer receives security fixes. A newer Android version leaves more room.
- **Memory is the limit on small panels.** 2 GB of RAM limits a heavy dashboard; the [performance comparison](/hardware/#performance-comparison) shows an entry-level, a mid-range and a high-end panel side by side.

### Mostly solved

- **"The dashboard is blank" or "browser not supported".** Usually an old system WebView. Panel Assistant can install a verified WebView on supported panels during setup, and [Updating the system WebView](/hardware/guides/update-the-webview/) covers the rest.
- **"My model is not on any list."** A panel that is not named still runs Panel Assistant if it meets [the requirements](/install/supported-panels/#what-a-panel-needs): Android 8.0 or newer on ARM, with debugging access. The Generic profile covers the dashboard, brightness, screen-off, audio and the standard sensors.
- **"Nobody documents these panels."** The [hardware pages](/hardware/) do: what is inside each panel, where the facts came from, and every name it is sold under.
- **"I will have to root it."** Installing needs Android's debugging access over USB or the network, not root. Root matters only for a few extras on some models; the [root access guide](/hardware/guides/root-access/) explains what it is for.
- **"It needs a fixed address on my network."** It does not. Panel Assistant follows a panel whose address changes.

## Check before you buy

1. **Android 8.0 or newer, on ARM.** The listing usually says which Android version it has. On 4-inch Tuya panels (`T6E`, `S6E`, `86M`), also verify PX30 and 1–2 GB RAM / 8 GB storage so you do not receive a non-Android RK3308 Linux `TPP01-Z` lookalike.
2. **Look it up on [Choose a panel](/install/supported-panels/)** under any of its names. If it is there, read its hardware page, including the firmware it was checked on. If it is in the owner-prepared group, it will not install on its stock firmware.
3. **If it is not listed,** ask the seller whether USB debugging or network debugging (ADB) can be turned on, on the firmware the panel ships with. Seeing Developer options in Settings is not enough on its own, because vendors can restrict the debugging connection the installer uses.
4. **Check the fit and the power:** the wall-box size, mains, PoE or DC, and the relay rating if you will switch a load.
5. **Choose for your dashboard.** A small square screen suits a few controls; a 10 in screen with more RAM suits a full dashboard.
6. **Buying a big-name display second-hand?** Read its hardware page for the maker's conditions first. A Meta Portal, for example, needs a Meta account that stays signed in.

When it arrives, [Prepare the panel](/install/prepare-a-panel/) takes you through the two things to check before you add it.
