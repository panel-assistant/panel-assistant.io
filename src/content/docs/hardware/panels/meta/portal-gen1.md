---
title: Meta Portal (1st gen) and Portal+ (1st gen)
description: The 2018 Facebook Portal and Portal+ on Android 9, how they differ and how to try Panel Assistant.
vendor: Meta
model: Portal (1st gen), Portal+ (1st gen)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10.1 in, 1280 × 800; Portal+ 15.6 in, 1920 × 1080
support: Untested
root: No root documented; Meta documents an ADB switch, and installation is untested
webview_ships_with: 'Not established for this model'
webview_can_reach: 'Vendor only: the firmware accepts only Meta’s WebView. This is read from the firmware and not yet checked on a unit. The newest version Meta offers for this model is not established'
released: '2018'
sold_as_note: '10.1 in, 1280×800 landscape screen; two full-range speakers'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15.6 in, 1920×1080 screen that rotates between landscape and portrait; two tweeters and a 4 in woofer'
evidence: [documented]
sidebar:
  label: Portal (1st gen)
  order: 5
---

**Untested.** Nobody has yet run Panel Assistant on a 1st-generation (2018) Portal or Portal+. Installation and hardware controls still need testing.

## If you want to try one

1. Before you buy, check the [release year and screen](/hardware/panels/meta/#models-and-support). The 10" (2nd gen) has the same screen size, but a **WD50JM** label and a three-position privacy slider.
2. Read [before you buy](/hardware/panels/meta/portal-10-gen2/#before-you-buy) for the Meta account and ADB after a restart, and the [factory reset](/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) steps. Those notes cover the 10" (2nd gen), which has different hardware, so check each on yours.
3. To let your computer install the app, turn on **Settings › Debug › ADB Enabled**, which Meta documents for both models. Follow the [ADB steps](/hardware/panels/meta/portal-10-gen2/#enabling-adb), checked on a 2nd-generation unit.
4. Try the [USB installation](/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), untested on these models.
5. [Send in a hardware report](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) with the device codename and Android version from the panel app's diagnostics.

## How the two differ

|             | Portal (1st gen)                                                   | Portal+ (1st gen)                                          |
| ----------- | ------------------------------------------------------------------ | ---------------------------------------------------------- |
| Screen      | 10.1 in, 1280×800, landscape                                       | 15.6 in, 1920×1080, rotates between landscape and portrait |
| Speakers    | Two full-range drivers, 10 W                                       | Two tweeters and a 4 in woofer                             |
| Camera      | 12 MP, 140° field of view                                          | Same                                                       |
| Microphones | Four                                                               | Same                                                       |
| Privacy     | Button that disconnects camera and microphones; clip-on lens cover | Same                                                       |
| Radios      | Wi-Fi and Bluetooth                                                | Same                                                       |
| Processor   | Qualcomm Snapdragon 835 (MSM8998)                                  | Same                                                       |

The Portal+ has a fixed base, so it suits a desk or shelf, not a wall.

## What to expect

- **Android.** Both run Android 9, above Panel Assistant's minimum of 8.0.
- **Sensors.** Owners report an ambient light sensor but no motion sensor, so do not expect wake on movement.
- **Profiles.** Panel Assistant 1.1 has a profile for each model, not yet confirmed on a unit. Owners report that both models identify as `aloha`, so the panel app also checks the hardware name:

| Android reports              | Profile            |
| ---------------------------- | ------------------ |
| Hardware `ohana`             | Portal (1st gen)   |
| Device and hardware `aloha`  | Portal+ (1st gen)  |
| Neither, on a 1st-gen Portal | Meta Portal family |

## Firmware

Builds and downloads for each model:

- [Portal (1st gen)](/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1st gen)](/hardware/firmware/builds/meta-portal-plus-gen1/)

Community research reports an exploit, CVE-2026-43499, tested on both models with firmware `1041515800015050`. Panel Assistant does not need or use it, and has not tested it. See [the builds, risks and source](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Sources

- [TechCrunch, October 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [GearBrain review](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
