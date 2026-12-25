---
title: Troubleshooting
description: The things that usually go wrong with a wall panel, and where to look first.
---

Start with the panel's device in Home Assistant, which has a status sensor and a diagnostics download. Then select **Visit** on its device page to open the panel in the Panel Assistant sidebar. The **Diagnostics dump** (`/diag`) on its **Capabilities** card answers most of the questions below without guesswork. If Home Assistant cannot reach the panel, open the report in a browser at the panel's own address (`http://<panel>:8888/diag` with the default port).

When you need to see what the panel is doing as it happens, open the panel app's live log, which has tokens and passwords redacted. In Panel Assistant 1.0, use the **Logs** tab on the panel's own page. In Panel Assistant 1.1 that tab is gone: open **All panels** in the Panel Assistant sidebar and choose its **Logs** tab, which lists lines from every connected panel and can be filtered by panel, source (App, System or Browser console) and minimum level. While the destination under **Settings** on the same page is Off, the tab shows live lines only while it is open. The tab keeps lines in memory only, so a Home Assistant restart clears them; a destination you choose may keep its own copy.

![The Logs tab of the panel's web interface, streaming the panel app's live log with a filter box and Follow and Pause controls](/screenshots/ui-logs-dark.png)

## The dashboard is blank, half-drawn, or full of script errors

Check the system WebView first. This is the most common first-run failure by a wide margin, and an old WebView produces exactly these symptoms while looking like a fault in the panel app. [Updating the system WebView](/hardware/guides/update-the-webview/) says which update route each panel has.

If Home Assistant can still reach the panel, try **Reload dashboard** on its device page. In Panel Assistant 1.1, if the built-in dashboard stays stuck, [enable and press **Restart dashboard app**](/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app) on a supported panel. This reopens the saved view without rebooting Android. The button is disabled by default and unavailable during app updates.

If the WebView is current, the [startup and recovery](/manage/built-in-renderer/#startup-and-recovery) section covers what the panel does when a dashboard fails to load and how to see why.

## The dashboard is slow

Some of this is the panel and some of it is the dashboard. [Performance](/manage/performance/) covers what the panel's status page can measure and what tends to help, and the [hardware reference](/hardware/) ranks the supported panels so you can tell whether you are asking too much of the hardware.

## HTTPS and Let's Encrypt certificate errors

If Home Assistant loads over HTTPS in a desktop browser but a wall panel reports an untrusted certificate error, check which Let's Encrypt root chain your reverse proxy serves and compare it with the roots below. In Panel Assistant 1.1, the `[tls-trust]` line in the panel's `/diag` report shows which of them the panel trusts.

- **ISRG Root X1 (`6187b673.0`):** present in Android's system CA trust store across all archived full-ROM wall panels. Standard Let's Encrypt RSA chains and default X1-chained ECDSA certificates validate out of the box on these panels.
- **ISRG Root X2 (`8794b4e3.0`):** across the archived full-ROM wall panels, present in the OS trust store only on Android 14 panels (such as Sunworld P76S01 and ZHICAI SMT1019) and Shelly Wall Display firmware 2.8.5 and newer; absent on all other archived Android 8.1, 9, 10, and 11 panels.

When a panel without `ISRG Root X2` fails TLS validation against a Let's Encrypt reverse proxy while desktop browsers succeed, check whether the proxy is serving an ECDSA-only `ISRG Root X2` chain without the `ISRG Root X1` cross-sign. Configure the reverse proxy or ACME client to serve the default `ISRG Root X1`-chained certificate so every panel validates the certificate chain cleanly without weakening TLS verification.

## The installer cannot reach the panel

Over the network: confirm the panel's address in your router's list of connected devices, and that network debugging (network ADB on TCP port 5555) is still switched on in the panel's own Settings, because some panels turn it off again after a reboot. If the panel raises an authorisation prompt, accept it on the panel's screen. Over USB: make sure you are using a Chromium-based browser, that the cable goes to the computer running the browser, and that USB debugging is on. How to reach developer options and turn debugging on differs per model and is covered in [Prepare the panel](/install/prepare-a-panel/) and the [hardware pages](/hardware/). If the panel simply will not accept a network connection, [install over USB](/install/install-over-usb/) instead: the panel does not need network ADB, while your browser stays connected to Home Assistant for the verified release.

## A network install stopped partway

When Home Assistant stops a network install, its message says how far the install got. Find the sentence that matches yours below. In every case, do not uninstall Panel Assistant, clear its data or reset the panel: the panel's state is what tells you where the install stopped.

Where the steps below tell you to add the integration again, if the panel is already added and this message appeared while allowing updates in **Configure** or a Repair, retry there and do not add the integration again.

### No APK was installed

If the message says that nothing was installed, that the app was not installed, that no APK was installed, or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address. Home Assistant checks the panel again before it changes anything. If the install stops at the same place a second time, look at the panel and follow the next section if Panel Assistant is on it.

### Installed but not started or checked

If the message says that Panel Assistant is installed but Home Assistant could not start, reach or finish checking it, the app is on the panel and only the last step is missing. Open Panel Assistant from the panel's app list and wait for its setup screen. Then add the Panel Assistant integration again with the same address: when the app answers, Home Assistant installs nothing and offers to connect the panel. If it shows "Finish setting up this panel", choose **Open the setup wizard**, and the panel is connected as soon as its setup is done. If the panel's setup is already complete, it shows "Panel Assistant is installed but not connected" instead: choose **Connect to Home Assistant**.

If Home Assistant says the panel already has a different build from the one you chose, it leaves that build in place: once the app is open on the panel, close the dialog and add the panel again to connect it. If Panel Assistant does not open, or its setup screen never appears, do not retry the automatic install: ask for help as the next section describes.

### The install may have changed the panel

If the message says that the installation stopped partway or may not have finished, that Home Assistant could not confirm that it finished, or, in older versions, that the installer "stopped with an unrecognised result" or cannot prove it is safe to continue, Home Assistant could not tell how far the panel got, so it stops rather than guess. Do not retry the automatic install yet. Look at the panel first: if Panel Assistant's setup screen or dashboard is showing, or the app opens from the panel's app list, follow the section above to connect it. If Panel Assistant is not on the panel, ask in the [integration issues](https://github.com/panel-assistant/ha-integration/issues) and include the panel model, the version you chose, the full message and the Home Assistant log lines from the install (search the log for `panel_assistant`).

## The panel's hardware is missing from Home Assistant

If some entities appear and others do not, that is usually the hardware profile for the model rather than a connection problem. The [hardware pages](/hardware/) say what each panel exposes.

## The panel is stuck on a black screen or frozen app

Most wall panels have no physical Volume or Power buttons, so standard Android recovery advice does not apply. [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/) starts with electrical safety and non-destructive fixes before listing each panel's vendor recovery route. If the panel cannot be rescued, see [Replace a broken panel](/manage/replace-a-panel/).

## The panel's clock or timezone is wrong

In Panel Assistant 1.1, with the 1.1 panel app, **Use Home Assistant time and timezone** is on by default. Every five minutes the panel checks Home Assistant's time over its existing connection and applies time and timezone changes where the panel allows it. A large clock error or a timezone mismatch that it cannot fix shows a warning. Android's automatic time settings and any NTP server you set are kept. Turn the setting off to leave timekeeping to Android. A clock that is so far out that the panel cannot make a secure connection may need correcting by hand.

## Something else

If the answer is not on this site or in the reference documentation it links to, ask in the [integration issues](https://github.com/panel-assistant/ha-integration/issues) or, for anything about the panel app itself, the [ha-paneld issues](https://github.com/panel-assistant/android/issues). Include the panel model, the version from the panel's device page and the diagnostics download, because those three are what any answer will start from. The diagnostics are already redacted, but read them through before you post them in public and remove anything left that identifies your panel, your network or your Home Assistant setup.
