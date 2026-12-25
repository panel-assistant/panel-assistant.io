---
title: Vendor packages
description: Stopping an intrusive vendor app from relaunching on boot and drawing over your dashboard, reversibly and only for the packages you choose.
---

A firmware update can leave a vendor app on the panel that relaunches itself on boot and draws a floating widget over your dashboard. On the Sonoff NSPanel Pro 120, for example, a firmware update left `com.eWeLinkControlPanel` starting on boot and laying a control widget over whatever the panel was showing. The panel app can neutralise packages like this, but only the ones you name.

## What it does

The panel app applies three privileged actions in the background. The app waits until first-time setup is complete before applying your selections. On startup, the app reapplies saved selections for eligible packages when root or the root helper is available.

| Step                  | Mechanism                                   | Effect                                                                       |
| --------------------- | ------------------------------------------- | ---------------------------------------------------------------------------- |
| Force-stop            | `am force-stop <pkg>`                       | Stops the app and removes any floating widget it was showing.                |
| Disable boot relaunch | `pm disable-user --user 0 <pkg>`            | Stops it starting again on the next boot. Reversible with `pm enable <pkg>`. |
| Block overlays        | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Removes its permission to draw a floating window over the dashboard.         |

All three are privileged, so the feature needs **root or the [root helper](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. On panels such as the [Tuya TPA10](/hardware/panels/tuya/tpa10/), where the app cannot access root directly, a working helper runs the `STOP`, `DISABLE` and `OVERLAY` commands.

## Using it

Manage vendor packages in the **Install** tab on the panel’s own web interface. You might need it when setting up a panel or after a firmware update.

In Home Assistant, open **Panel Assistant** in the sidebar, choose the panel, then open **Install** and find the **Vendor packages** card. **Visit** on the panel’s device page normally opens the panel in the same sidebar.

With panel app 1.0, you can also open the panel’s address directly, for example `http://<panel-ip>:8888/install` with the default port. Once Panel Assistant 1.1 manages a panel running the 1.1 app, that address still opens the page from another device, but you cannot list, tame or re-enable packages there unless the panel’s **REST API** setting is on. Use the sidebar instead.

Press **Find a package…** to open a list of the apps on the panel you might want to control, grouped to make the choice easier:

- **Recommended for this panel**: firmware apps flagged by the hardware profile. The NSPanel Pro profile includes `com.eWeLinkControlPanel`, which appears when installed and eligible. Each entry carries **tags** (for example `vendor` for the panel maker’s apps, `chipset` for the chip maker’s factory and test apps, `overlay`, or `boot`) and a short **note** from the profile explaining why it is listed.
- **Other apps**: apps on the panel that are not part of core Android. On a panel without a known profile, this is where to look for vendor add-ons with a launcher entry or overlay permission. If a package is not listed, you can enter its name directly.
- **Using the most CPU**: packages currently using the most CPU. Protected packages appear for context with no action button. Only tame a package you recognise.

Choose **Tame** for an eligible package, or type the package name if you know it. If **Tame all recommended** appears, it selects the eligible recommendations installed on your panel. There’s no separate save. The card lists the selected packages, each with a **Re-enable** button. The picker also offers **Re-enable** for eligible packages that were already disabled.

A fresh setup starts with no packages selected. Without root or the helper, the card stays visible but locked, with the missing access explained. On panel app 1.0, if Hardened mode is on and you open the panel’s web address from another device, approve **Tame**, **Tame all recommended** or **Re-enable** on the panel itself.

## Safety

- **Reversible.** Use **Re-enable** to undo the change. Taming leaves the package installed and its app data intact. App or firmware updates can change which packages are present. When the panel app keeps its settings, it also keeps your selections.
- **Critical packages are refused.** The app protects the system UI, Settings, telephony, the Android framework and Panel Assistant itself. The root helper also refuses to stop or disable those packages.
- **Restore keeps saved permissions.** When you re-enable a package the panel app tamed, the app attempts to restore the overlay permission it recorded before taming. It keeps the saved permission if restoration fails so it can try again. If a package was disabled outside the panel app and has no saved overlay permission, **Re-enable** only attempts to enable it.

:::caution
You are choosing packages to disable, so stick to vendor software you recognise. Disabling a vendor launcher you use can leave the panel hard to navigate on its own screen. If you can still reach the panel’s web interface, use **Re-enable** in the **Vendor packages** card. When in doubt, leave the package alone.
:::
