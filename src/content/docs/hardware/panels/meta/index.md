---
title: Meta Portal family
description: Which Meta Portal models run Panel Assistant, how to tell them apart, and what to know before you buy a used one.
vendor: Meta
panelIndex: true
sidebar:
  label: Overview
  order: 0
---

If you are buying, look for the **Portal 10" (2nd gen)**, model **WD50JM**, the only Portal we have tested. You must keep a Meta account signed in. Read [Before you buy](/hardware/panels/meta/portal-10-gen2/#before-you-buy) first: the debugging connection used for setup (ADB) does not survive a restart by default.

## Models and support

| Model                                                             | Released | Screen                        | Android | Device codename             | Status with Panel Assistant                                    |
| ----------------------------------------------------------------- | -------- | ----------------------------- | ------- | --------------------------- | -------------------------------------------------------------- |
| **[Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/)** | 2019     | 10.1 in, 1280×800             | 10      | `omni` (measured)           | **Preliminary**: one unit tested                               |
| [Portal Mini](/hardware/panels/meta/portal-mini/)                 | 2019     | 8 in, 1280×800                | 10      | `omni` (one owner report)   | Untested. Family profile                                       |
| [Portal+ (2nd gen)](/hardware/panels/meta/portal-plus-gen2/)      | 2021     | 14 in, 2160×1440              | 10      | `cipher` (community report) | Untested. Family profile                                       |
| [Portal Go](/hardware/panels/meta/portal-go/)                     | 2021     | 10.1 in, 1280×800, battery    | 10      | `terry` (community report)  | Untested                                                       |
| [Portal (1st gen)](/hardware/panels/meta/portal-gen1/)            | 2018     | 10.1 in, 1280×800             | 9       | `aloha` (owner reports)     | Untested. Reported to have a light sensor but no motion sensor |
| [Portal+ (1st gen)](/hardware/panels/meta/portal-gen1/)           | 2018     | 15.6 in, 1920×1080, rotating  | 9       | `aloha` (owner reports)     | Untested                                                       |
| Portal TV                                                         | 2019     | none; plugs into a television | 9       | `ripley` (owner reports)    | **Not supported**: no screen or touch input of its own         |

Portal profiles need version 1.0 or later of the panel app. The 1.1 profiles have not been confirmed on a unit. Details of untested models come from Meta and public reports.

## Set up a Portal

:::caution
**Keep the Meta account signed in, and do not disable Meta's setup app.** With the account removed and that app disabled, the tested Portal lost its ADB switch. Only a [hardware reset](/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) recovered it, and that erases everything.
:::

These steps worked on the 10" (2nd gen) and are unproven on other models. [Meta documents the ADB switch](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) for every model.

In step 3, Panel Assistant tries to turn off Android's package verifier on Portals reporting `omni` or `aloha`. From 1.1.0-rc2 it also does so on `cipher` and `terry`; before that, those models may refuse app updates. Android then skips Meta's signature check on apps and updates.

**Remove from this panel** tries to restore the setting over network ADB, but removal can continue if that fails.

1. Sign in to Meta with Facebook during setup, because WhatsApp did not work for us. Decline the firmware download if you can, because Meta publishes no way back.
2. Open **Settings › Debug** and tap [**ADB Enabled**](/hardware/panels/meta/portal-10-gen2/#enabling-adb). If asked, enter the PIN you set for the Meta account during setup.
3. Install the panel app from Home Assistant with the [USB installer](/install/install-over-usb/).

## How to tell which model you have

Look for **WD50JM** on the label of the 10" (2nd gen). Sellers often list every generation as "Portal". The older Portal (1st gen) has the same screen size, but not the three-position privacy slider.

For any other model, compare the screen with [the table above](#models-and-support).

Once installed, the panel app's [diagnostics](/manage/troubleshooting/) show which profile it chose. The codename is in brackets at the end of the `Device=` line. Owners report that both 1st gen models use the codename `aloha`, so the app also checks the hardware name.

| What Android reports                              | Profile                                                         |
| ------------------------------------------------- | --------------------------------------------------------------- |
| Model **Portal** and device `omni`                | [Portal 10" (2nd gen)](/hardware/panels/meta/portal-10-gen2/)   |
| `terry`                                           | Portal Go, from version 1.1                                     |
| Hardware `ohana`                                  | Portal (1st gen), from version 1.1                              |
| Device and hardware `aloha`                       | Portal+ (1st gen), from version 1.1                             |
| Any other `omni`, `aloha` or `ohana`, or `cipher` | Meta Portal family                                              |
| Anything else, including `ripley`                 | [Generic](/install/supported-panels/#every-other-android-panel) |

The family profile supports turning the screen fully off. The panel app checks for the camera, microphone and light sensor itself.

If you own an untested model, [send in](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) its codename and profile.

## Limits to expect

- **No root is needed.** Stock Portals have none. During a panel app [update](/hardware/panels/meta/portal-10-gen2/#updates), if Android's install prompt stays on the screen, tap **Install**.
- **Remote view:** from version 1.1, you can see and tap the built-in dashboard from Home Assistant while it is showing. Other screens need root or Android 11, and the tested Portal has neither.
- **Only Meta can update the WebView** on verified stock firmware. The tested Portal shipped with Chromium **131**, and Meta updated it to **138** in November 2026.
- **Chromium 138 no longer receives Chromium security fixes.** We know of no dashboard failure caused by it. WebView versions on other models are unverified.
- [Meta stopped selling Portals in 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Expect more of Meta's services, and possibly sign-in, to stop working. The panel app does not depend on those services.
- **Only Meta controls the account**, and the ADB switch depends on it. Setup after a factory reset does too.

## CVE-2026-43499 and community provisioning

Panel Assistant does not need or use this. Attempts can hang or reboot the device.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) is a Linux kernel flaw that can let a malicious app take control of the device. It is [rated High](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), CVSS 3.1 **7.8**.

[Community research](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) uses the flaw to gain temporary privileged access on Portals. Its author [reports testing these builds](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models), as of 29 October 2026:

| Model                             | Firmware build     |
| --------------------------------- | ------------------ |
| Portal and Portal+ (1st gen)      | `1041515800015050` |
| Portal 10" (2nd gen), Portal Mini | `3051355900018050` |
| Portal+ (2nd gen)                 | `4051355900018050` |
| Portal Go                         | `5051355900018050` |

We have not tested these. Other builds may not work.

- **Its recommended `kiosk` preset replaces Panel Assistant.** It installs another app as home screen and Device Owner, removes Meta accounts and disables services.
- **It does not fix the flaw.** It has not established a way to upgrade the WebView.

## Firmware

Builds, Meta downloads and Internet Archive copies. The Meta links can expire.

- [Portal (1st gen)](/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1st gen)](/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2nd gen)](/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2nd gen)](/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/hardware/firmware/builds/meta-portal-tv/).

## Also sold as

Facebook Portal, Portal Plus.
