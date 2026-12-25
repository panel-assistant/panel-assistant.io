---
title: Vendor packages
description: Stop a vendor app from relaunching on boot and drawing over your dashboard, reversibly and only for the packages you choose.
---

If a vendor app starts on boot or draws a floating widget over your dashboard, tame it. One example is `com.eWeLinkControlPanel` on the Sonoff NSPanel Pro 120 after a firmware update.

The panel needs **root or the [root helper](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Without it, the **Vendor packages** card stays locked and explains what access is missing.

## Tame a package

:::caution
Only tame vendor software you recognise. When in doubt, leave it alone. Disabling a vendor launcher (home screen app) you use can leave the panel hard to navigate.

If that happens and you can still open the **Vendor packages** card, use **Re-enable** there.
:::

On a Tuya TPA10, [get adb working and replace its hardware buttons first](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), or you can be locked out.

1. In Home Assistant, open **Panel Assistant** in the sidebar and choose the panel.
2. Open **Install** and find the **Vendor packages** card.
3. Press **Find a package…** and look under **Recommended for this panel** first. A short note on each app explains why it is listed.
4. If the app is not there, look under **Other apps** or **Using the most CPU**, or type its package name.
5. Press **Tame** beside the app. **Tame all recommended**, if shown, tames only the eligible apps with a **recommended** badge.

Your choices apply once first-time setup is complete. The panel app reapplies them to eligible apps each time it starts.

Taming stops the app, stops it starting on boot and blocks it drawing over the dashboard. The app and its data stay on the panel.

You cannot tame the system UI, Settings, telephony, the Android framework or Panel Assistant itself.

## Undo it

Press **Re-enable** beside the app in the **Vendor packages** card. This also tries to restore any permission to draw over the dashboard that the app had before you tamed it.

## Open the panel’s address directly

With panel app 1.0, you can also use `http://<panel-ip>:8888/install` (default port). If Hardened mode is on and you use another device, approve each change on the panel.

Once Panel Assistant 1.1 manages a panel running the 1.1 app, use the sidebar instead. From another device, the address cannot list, tame or re-enable packages unless the panel’s **REST API** setting is on.
