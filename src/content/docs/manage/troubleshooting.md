---
title: Troubleshooting
description: The things that usually go wrong with a wall panel, and where to look first.
---

If no section below matches your problem, open the panel's own report:

1. In Home Assistant, open **Settings → Devices & services → Panel Assistant**. Open the panel's device page and check its status sensor.
2. Select **Visit**.
3. On the **Capabilities** card, open **Diagnostics dump** (`/diag`).

If Home Assistant cannot reach the panel, check the panel's power and network. Then open `http://<panel-address>:8888/diag` in a browser.

## The dashboard is blank, half-drawn, or full of script errors

1. Check the system WebView, which draws the dashboard; an old one is the most common cause. [Update the WebView](/hardware/guides/update-the-webview/) shows your panel's update route.
2. Press **Reload dashboard** on the panel's device page.
3. In Panel Assistant 1.1, [enable and press **Restart dashboard app**](/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app) if the built-in dashboard stays stuck. Only supported panels have it.

If the WebView is current, see [startup and recovery](/manage/built-in-renderer/#startup-and-recovery).

## The dashboard is slow

See [Performance](/manage/performance/) for what to measure and what tends to help.

## The installer cannot reach the panel

Over the network:

1. Check the panel's address in your router's device list.
2. In the panel's Settings, check that network debugging (network ADB on TCP port 5555) is still on. Some panels turn it off after a reboot.
3. If the panel asks to authorise the connection, accept.

Over USB:

1. Use Chrome, Edge or another Chromium-based browser on the computer the cable is connected to.
2. Check that USB debugging is on, then try another cable.

[Prepare the panel](/install/prepare-a-panel/) and the [hardware pages](/hardware/) explain how to turn debugging on. If the panel will not accept a network connection, [install over USB](/install/install-over-usb/).

## A network install stopped partway

Do not uninstall Panel Assistant, clear its data or reset the panel.

Find your message below and follow its steps.

Is the panel already added, and were you allowing updates in **Configure** or a Repair? Then retry there. Do not add the integration again, even where a step says so.

### No APK was installed

The message says that nothing was installed, or that the app or APK (its install file) was not. Or it says that no panel change was made.

1. Check that the panel is on, and on your network at the same address.
2. Add the Panel Assistant integration again and enter that address.
3. If it stops there again and Panel Assistant is on the panel, follow the next section. If not, [ask for help](#the-install-may-have-changed-the-panel).

### Installed but not started or checked

The message says that Panel Assistant is installed, but Home Assistant could not start, reach or finish checking it.

1. Open Panel Assistant from the panel's app list and wait for its setup screen or dashboard. If neither appears, do not retry the automatic install: [ask for help](#the-install-may-have-changed-the-panel).
2. Add the Panel Assistant integration again with the same address. When the app answers, Home Assistant installs nothing.
3. If you see "Finish setting up this panel", choose **Open the setup wizard** and complete it.
4. If you see "Panel Assistant is installed but not connected", choose **Connect to Home Assistant**.

Home Assistant may say the panel already has a different build. If so, open the app on the panel, close the dialog and add the panel again.

### The install may have changed the panel

The message says that the installation stopped partway, may not have finished, or could not be confirmed as finished. In older versions, the installer "stopped with an unrecognised result" or cannot prove it is safe to continue.

Do not retry the automatic install yet. In a Repair, choose **Try again** only after checking the panel and the [support report](/home-assistant/support-report/). Look at the panel:

- **Panel Assistant is showing, or opens from the app list:** follow [the section above](#installed-but-not-started-or-checked) to connect it.
- **Panel Assistant is not on the panel:** ask in the [integration issues](https://github.com/panel-assistant/ha-integration/issues). Include the panel model, the version you chose, the full message and the Home Assistant log lines containing `panel_assistant`.

## The panel's hardware is missing from Home Assistant

The [hardware pages](/hardware/) say what each panel exposes.

## The panel is stuck on a black screen or frozen app

Follow [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/). Read its electrical safety advice first. If the panel cannot be rescued, see [Replace a broken panel](/manage/replace-a-panel/).

## HTTPS and Let's Encrypt certificate errors

This applies if only the panel reports an untrusted certificate. Check whether your reverse proxy serves an ECDSA-only `ISRG Root X2` chain without the `ISRG Root X1` cross-sign. If so, set the proxy or ACME client to serve the default `ISRG Root X1`-chained certificate.

The archived full-ROM wall panels have these roots:

- **ISRG Root X1 (`6187b673.0`):** present on all of them.
- **ISRG Root X2 (`8794b4e3.0`):** present on Android 14 panels, such as Sunworld P76S01 and ZHICAI SMT1019. Also present on Shelly Wall Display firmware 2.8.5 and newer. Absent on all other archived Android 8.1, 9, 10 and 11 panels.

In Panel Assistant 1.1, the `[tls-trust]` line in the panel's `/diag` report shows which of them the panel trusts.

## The panel's clock or timezone is wrong

In Panel Assistant 1.1, with the 1.1 panel app, check that **Use Home Assistant time and timezone** is on. The panel checks Home Assistant's time every five minutes.

If the clock is too far out for a secure connection, you may need to set it by hand.

## See the panel's live log

- **Panel Assistant 1.1:** open **All panels** in the Panel Assistant sidebar and choose **Logs**.
- **Panel Assistant 1.0:** use the **Logs** tab on the panel's own page.

In 1.1, keep the tab open: unless you set a log destination, it shows lines only while open. A Home Assistant restart clears it.

## Something else

Ask in the [integration issues](https://github.com/panel-assistant/ha-integration/issues), or the [ha-paneld issues](https://github.com/panel-assistant/android/issues) for the panel app itself. Include the panel model, plus the version and diagnostics download from the panel's device page.

Read the diagnostics before you post. Remove anything that identifies your panel, network or Home Assistant setup.
