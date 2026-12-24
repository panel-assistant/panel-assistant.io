---
title: Meta Portal (1st gen) and Portal+ (1st gen)
description: Hardware facts for the 2018 Facebook Portal and Portal+, the first-generation Portals on Meta's Android 9 platform, how the two differ, and what is known about running Panel Assistant on them.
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

:::note
**Untested.** No 1st-generation Portal has been run with Panel Assistant yet. Owners report that both models identify as `aloha`, Meta's Android 9 platform. In Panel Assistant 1.1 each model has its own profile, not yet confirmed on a unit: the panel app picks the Portal (1st gen) profile when Android reports hardware `ohana`, and the Portal+ (1st gen) profile when it reports device and hardware `aloha`. A 1st-gen Portal that matches neither gets the Meta Portal family profile. Installation and hardware controls still need testing on these models. The [Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/) uses a different platform.
:::

Facebook announced the Portal and the Portal+ together in October 2018 as its first video-calling smart displays. They went on sale in the United States in November at $199 and $349. They share a camera, microphones and privacy controls, and run the same Meta software built on Android. Their screens and sound differ. Sellers often list every generation simply as "Portal", so check the release year and screen before buying.

## How the two differ

|              | Portal (1st gen)                                                               | Portal+ (1st gen)                                                  |
| ------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Screen       | 10.1 in, 1280×800, landscape                                                   | 15.6 in, 1920×1080 (1080p), rotates between landscape and portrait |
| Speakers     | Two full-range drivers, 10 W                                                   | Two tweeters and a 4 in woofer                                     |
| Camera       | 12 MP, 140° field of view, automatic framing and zoom                          | Same                                                               |
| Microphones  | Four                                                                           | Same                                                               |
| Privacy      | A button that disconnects the camera and microphones, and a clip-on lens cover | Same                                                               |
| Radios       | Wi-Fi and Bluetooth                                                            | Same                                                               |
| Android      | 9                                                                              | 9                                                                  |
| Processor    | Qualcomm Snapdragon 835 (MSM8998)                                              | Same                                                               |
| Launch price | $199                                                                           | $349                                                               |

## What this means for a panel

- **ADB.** Meta’s developer documentation lists the 1st-generation models alongside the later ones for its **Settings › Debug › ADB Enabled** switch. The switch is documented for these models, and installing the panel app on them remains untested. See [enabling ADB](/hardware/panels/meta/portal-10-gen2/#enabling-adb) for the steps as measured on a 2nd-generation unit.
- **Android 9** is above Panel Assistant's minimum of Android 8.0.
- **Sensors.** Owners report an ambient light sensor and no motion sensor, so waking on movement, as Meta's software does on the 2nd generation, is not expected.
- **The Portal+ stand.** The Portal+ screen pivots on a fixed base, which makes it a desk or shelf device rather than one for a wall.
- **The Meta account, ADB after a restart and factory reset.** The observations in [before you buy](/hardware/panels/meta/portal-10-gen2/#before-you-buy) are from the 10" (2nd gen). Check those behaviours separately on a 1st-generation unit.

If you own one, the device codename and Android version it reports, from the panel app's diagnostics, are the most useful things to [send in](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Firmware

Community research reports both 1st-generation models on `aloha`, firmware `1041515800015050`, kernel `4.4.153+`, as tested targets for CVE-2026-43499. See [the family security and provisioning note](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

Each model has a firmware catalogue with indexed builds, original Meta download URLs and Internet Archive copies:

- [Portal (1st gen) firmware](/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1st gen) firmware](/hardware/firmware/builds/meta-portal-plus-gen1/).

## Sources

- [TechCrunch, October 2018](https://techcrunch.com/2018/10/08/facebook-portal/): launch, prices, camera, microphones, the Portal+ rotating screen and woofer, the privacy button and cover, and the Android base.
- [GearBrain review](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): screen sizes and resolutions, camera, speakers and Bluetooth.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): the ADB procedure and each model's Android level.
