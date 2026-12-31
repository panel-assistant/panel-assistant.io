---
title: Repairs
description: How to resolve each Panel Assistant Repair in Home Assistant.
---

Open **Settings → System → Repairs** in Home Assistant and choose the Panel Assistant message. **Learn more** opens the matching section below. If there is none, follow the instructions in the Repair.

If no Repair explains the problem, see [Troubleshooting](/manage/troubleshooting/).

## Remove Panel Assistant from &lt;panel&gt;

Nothing on the panel changes until you confirm.

- **To keep the app:** choose **Keep Panel Assistant**.
- **To remove it:** choose **Remove Panel Assistant**, read [what removal does and how to reinstall](/manage/removal-risks/), then select **Submit**.

Successful removal also deletes the panel from Home Assistant. If the Repair asks you to allow Home Assistant on the panel, do so, then confirm removal again.

## Panel app too old

Open **Settings → System → Updates** in Home Assistant, install the app update for this panel and wait for it to reconnect. If none is offered, follow the [guide for a panel that cannot be updated](/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Do not guess by installing an older version.

<a id="old-app-needs-090"></a>

## Panel still runs the old app

Panel Assistant 1.0 and later cannot move the old ha-paneld app automatically. Replacing it makes the panel a new Home Assistant device with fresh history.

1. On the old app’s web interface, open **Install** and use **Export settings**. Before 0.9.5, use **Export bundle** on **Configure** instead.

   Keep the file before removing the app. It leaves out passwords and tokens by default, so note any you will need again.

2. Read [what removal can do to your panel](/manage/removal-risks/) before you change the home screen. Keep network ADB enabled on port **5555** so Panel Assistant can install the new app.

   Do not restart the panel between removing the old app and installing the new one. Some home screens cannot open Android Settings. These include Shelly Wall Displays and Sonoff NSPanel Pro panels on firmware below 4.0.0.

   You need Android Settings if the panel is not in Panel Assistant, or its old app is older than 0.9.8. Check now that you can [open Android Settings from the old app](/manage/removal-risks/#opening-android-settings-from-ha-paneld). If you cannot, stop here and keep using the old app.

   If you used the old app to quieten vendor apps, open its **Install** page and use **Restore the home screen**. Before 0.9.8, select **Re-enable** beside each app under **Vendor packages** instead (on **Configure** before 0.9.5).

3. Remove the old app. If the panel is in Panel Assistant with old app 0.9.8 or later, open its **Configure** menu in Home Assistant.

   Choose **Remove from this panel** and select **Submit**. This uninstalls the old app and deletes the panel from Home Assistant.

   Otherwise, or if removal stops with an error you cannot clear, open Android Settings from the old app. Under Apps, first choose another home app as the default. Then open ha-paneld and choose **Uninstall**.

   If you cannot open Android Settings, or there is no other home app to choose, do not uninstall. Keep using the old app. Do not reset the panel.

4. Remove any entry this panel still has in Panel Assistant. Then [add the panel](/install/installing-ha-paneld/) with the current Panel Assistant. When it asks for a version, choose the newest 1.0 version. App version 1.1.0-rc2 and newer cannot import the old app’s settings.

   Finish the linked panel setup page, then return to Home Assistant and select **Submit**.

5. On the new app’s web interface, open **Install**, choose **Import settings…** and select your export. Review the changes before applying them.

   MQTT settings do not come across. The old app’s defaults can replace the new ones, so check the voice assistant and entity filter on **Configure**.

6. Open **Configure → Home Assistant connection** and use **Reconnect** next to **Browser sign-in**. The import can clear part of the sign-in.

   Check that the dashboard loads and the panel connects in Home Assistant. Then update automations that use the old entities.

## Panel permissions

Some panel features cannot work until Android allows them. The dashboard still works.

1. At the panel, open Android Settings → Apps → Panel Assistant. Allow camera, microphone and notifications where listed.
2. Under Special app access, allow Modify system settings and Display over other apps.
3. Enable Panel Assistant under Accessibility.
4. Return to the Repair and select **Submit**.

Camera permission is needed while the camera is on. Microphone permission is needed while the camera or voice is on.

## Finish setting up

1. Make sure the panel is on and connected. Finish its setup wizard if needed.
2. Wait for any install or update on that panel to finish.
3. Open the Repair, choose **Finish the setup now** if offered, and select **Submit**.
4. Approve Home Assistant on the panel if it asks. If Android asks for device administrator access, confirm it so the app can lock the screen.

If it still fails, fix the reason under **What the check found** in the Repair, then try again.

To leave the panel as it is, choose **Stop asking** if offered. The next install or update you start for that panel runs the setup step again.

## Panel proximity setup

The panel cannot wake on a wave until its proximity sensor is set up. Touch still wakes panels that support it.

1. Open this panel’s **Configure** page at **Presence & wake** and choose **Set up proximity on panel**.
2. Stand at the panel and follow its instructions.

If you do not want this, or setup cannot finish, turn off **Wake on wave** or **Ignore** the Repair.

Auto-sleep can need the same setup when **Presence** is **Automatic**, **Manual** or **Hybrid**. It pauses until the sensor is calibrated. On some panels, **Automatic** and **Hybrid** can learn from your touches.

## Dashboard unfiltered

The panel is loading all of Home Assistant’s entities instead of only the ones its dashboard uses.

1. Open this panel in the Panel Assistant sidebar, then **Entities**, to see what it is waiting for.
2. Answer any decision about flagged rules there.
3. If Home Assistant refused the sign-in, sign in again from **Configure**.
4. If Panel Assistant offers a newer browser engine for the panel, install it.

The panel then returns to the filtered dashboard and the Repair clears itself.

## Voice microphone silent

The panel is not listening for a wake word because its microphone check recorded only silence or steady background noise.

1. Open this panel in the Panel Assistant sidebar, then **Configure → Voice assistant**.
2. Turn it off and on to run another check.
3. If it still fails, change **Audio source**, an advanced setting in the same card.

A working check clears the Repair. Turning voice off also clears it.

## Voice microphone no audio

The panel is not listening for a wake word because its microphone check received no audio. Follow the steps in [Voice microphone silent](#voice-microphone-silent).

## Voice microphone no audio detail

The microphone check received no audio, and the Repair shows the error the panel reported. Follow the steps in [Voice microphone silent](#voice-microphone-silent).

## Wake word kept

This panel has its own model under the same wake word ID, so it is not using the shared one. If you meant that, leave it alone.

To use the shared model, open the panel in Panel Assistant, then **Configure**, **Wake words**. In 1.1, show the **Voice** card’s advanced settings first.

Import the shared model’s matching .json manifest and .tflite file there. This replaces the shared copy and can update other panels.

If the panel shows **Change in All panels** instead, follow [replacing a shared wake word](/manage/custom-wake-words/#replacing-a-shared-wake-word). You need both files and a new name for them. Without the files, leave this as it is.

## Wake word refused

This panel refused the shared wake word. Its other wake words still work.

1. Use the reason in the Repair to correct or retrain the microWakeWord model.
2. Open this panel in Panel Assistant, then **Configure**, **Wake words**.
3. In 1.1, show the **Voice** card’s advanced settings first. Import the matching .json manifest and .tflite file. This replaces the shared copy and can update other panels.
4. Select the wake word if you want the panel to listen for it.

If the panel shows **Change in All panels** instead, follow [replacing a shared wake word](/manage/custom-wake-words/#replacing-a-shared-wake-word) with the corrected files. Keep the old wake word until the new one works, because removing it takes it off every panel.

## Volume number removed

The panel’s media player now controls its volume, and the separate volume number is gone.

1. Open Automations or Scripts and find the ones listed in the Repair.
2. Replace number.set_value actions for the removed number with media_player.volume_set for the panel’s media player.
3. Set volume_level between 0 and 1, for example 0.5 for 50%.
4. Update any other references to the old number, save and check that each one works. Then ignore the Repair.

## Restart required

Home Assistant is still running the previous Panel Assistant version. Open the Repair and select **Submit** when you are ready to restart Home Assistant.

## Panel user mismatch

A signed-in Home Assistant user asked to connect as this panel. Select **Submit** only if you set up the user named in the Repair for this panel. If you did not expect the request, close the dialog and ignore the Repair.

If the panel already has a different account, confirming stops that account being accepted.

## No update route

Follow [the guide for a panel that cannot be updated](/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Restore debugging access or reconnect over USB only when the guide calls for it.

The panel keeps working on its current app version.

## Merged panel identity

Several panels report the same identity, so Home Assistant cannot tell them apart.

1. Update the app on every affected panel so each reports its own identity.
2. Delete the merged device in Home Assistant. This also deletes its controls, sensors, storage history and wake recordings, but not the panel’s app or its settings.
3. Add each panel again separately.
4. Review any entities disabled by an earlier release. They are not restored automatically.

## Installer failure

Open the Repair’s [support report](/home-assistant/support-report/#copy-the-report-instead), fix the cause it gives, then choose **Try again**.

Until you know what is installed, do not start a new automatic installation, uninstall or reset. See [installation recovery](/manage/troubleshooting/#a-network-install-stopped-partway).

**Clear error** deletes the report and does not change the panel.

## Installer failure: authorization failed

The installation stopped before anything on the panel was changed. Add the panel again with the same address, and approve Home Assistant on the panel if it asks. If that fails, send a [support report](/home-assistant/support-report/).

## Installer failure: preflight rejected

The app was not installed because the panel did not pass a check. Fix the problem named in the [support report](/home-assistant/support-report/#copy-the-report-instead). Check that the panel and release are still the ones you want, then choose **Try again**.

## Installer failure: artifact rejected

The app was not installed because the release could not be verified or prepared. Fix the problem named in the [support report](/home-assistant/support-report/#copy-the-report-instead), then retry through the Repair.

## Installer failure: transport failed

Home Assistant could not finish transferring or installing the app. Restore the panel’s connection, then choose **Try again**. Panel Assistant checks the panel before it continues.

## Installer failure: install failed

Android rejected the installation. Fix the Android error in the [support report](/home-assistant/support-report/#copy-the-report-instead), then choose **Try again**.

## Installer failure: launch failed

The app is installed but did not start. Open Panel Assistant from the panel’s app list, then choose **Try again**. If it will not open, read the [support report](/home-assistant/support-report/#copy-the-report-instead).

## Installer failure: health check failed

Home Assistant got no answer from the app on TCP port 8888.

1. Check that the panel is on and connected to its usual network, then open Panel Assistant on it.
2. Check in your router that the panel’s address is the one you entered in Home Assistant.
3. If it is, let Home Assistant reach the panel on TCP port 8888 in your firewall or network rules.
4. Add the panel again with its current address.
5. If the Repair is still there afterwards, choose **Clear error**.

## Installer failure: ambiguous mutation

Panel Assistant cannot tell whether the failed attempt changed the panel. Do not uninstall, clear app data or reset the panel to clear the message.

Read the Repair’s [support report](/home-assistant/support-report/#copy-the-report-instead).

If Panel Assistant is on the panel and opens, choose **Try again**. Otherwise, [ask for help](/manage/troubleshooting/#the-install-may-have-changed-the-panel) before you try again.

## Installer failure: verification required

Panel Assistant must check the panel before it installs anything else.

Do not uninstall, clear app data or reset the panel to clear the message. Read the [support report](/home-assistant/support-report/#copy-the-report-instead).

If Panel Assistant is on the panel and opens, choose **Try again**. Otherwise, [ask for help](/manage/troubleshooting/#the-install-may-have-changed-the-panel) before you try again.

## Installer failure: update

Home Assistant could not confirm that the update completed. The app may already be updated while its browser engine (WebView) is not. Do not uninstall or reset the panel while you are unsure.

1. If the Repair offers **Allow updates**, use it to approve Home Assistant on the panel.
2. Read the [support report](/home-assistant/support-report/#copy-the-report-instead) and fix the connection or installation problem it gives.
3. Choose **Try again**. If only the browser engine is left and the app version is confirmed, the app is not reinstalled.

If the browser engine cannot be updated, see the [WebView guide](/hardware/guides/update-the-webview/).

## Installer failure: retry hold

A safety check or unexpected error paused the retry. Do not reinstall, uninstall or reset while you are unsure what is installed.

Fix the cause given in the [support report](/home-assistant/support-report/#copy-the-report-instead). Check that the panel and release are still the ones you want, then choose **Try again**.

## Panel address unreachable

Home Assistant can still control the panel, but the panel’s saved address stopped answering. Reconnect the panel to your network, or [add the same panel again](/install/installing-ha-paneld/) at its current address. Do not approve a different panel at that address.

## Panel address unverified

Home Assistant can still control the panel, but it could not verify the panel’s address. Reconnect the panel to your network, or [add the same panel again](/install/installing-ha-paneld/) at its current address. Do not approve a different panel at that address.

## Panel identity mismatch

A different panel or installation may be answering at this panel’s address, so its status and controls are refused.

Check the panel and its address. If the panel moved, add it again at its current address. Never approve a different identity only because it uses the old address.

## Panel link shared

Panel Assistant cannot tell which existing entry a reinstalled panel belongs to. Keep the entries of panels you still use. Remove only unused entries, or add the reinstalled panel separately.

## Panel identity confirmation

Panel Assistant could not match panels with new identities to their existing setups. Check every panel name and address in the list. Select **Submit** only if every listed panel belongs to its existing setup.

## Installer failure: ADB authorization

1. Choose **Allow updates** in the Repair and select **Submit**.
2. On the named panel, tick **Always allow from this computer** and tap **Allow**.
3. Return to the Repair and choose **Try again**.

## Adb update authorization

Home Assistant cannot update this panel until the panel allows it. Open the Repair and select **Submit**. On the named panel, tick **Always allow from this computer** and tap **Allow**.

## Home Assistant certificate

The panel is signed in, but it cannot verify the certificate at its Home Assistant address. Certificate recovery needs Panel Assistant 1.1 and a panel app that supports it.

1. If the Repair says recovery is underway, give the panel time to reconnect.
2. Otherwise, check that the address on the panel points to your Home Assistant.
3. Check that the certificate is current and covers that address.
4. If a reverse proxy presents the certificate, give the proxy one the panel already trusts. You can also use a Home Assistant address with a trusted certificate.

Some panels can reopen managed network ADB for certificate recovery after five minutes without a connection. They close it again when they reconnect.

### Local HTTPS for new panels

If Home Assistant serves plain HTTP, you can add a separate HTTPS address for new panels. This needs Panel Assistant 1.1.0-rc2 or newer and a panel app that supports it.

1. In Home Assistant, open **Settings → Devices & services → Panel Assistant** and choose **Configure** on any panel.
2. Choose **Local HTTPS**, turn on **Enable local HTTPS for new panels** and select **Submit**.

The address uses TCP port 8124 on Home Assistant’s detected private address. Your current HTTP port, existing clients and configured panels stay as they are.

Complete sign-in on a new panel so it can use the address and certificate.

## Panel storage low

The panel still works, but its next app update may not fit.

1. Restart the panel, and unlock it if it asks.
2. If the Repair is still there ten minutes later, remove apps you do not use in the panel’s Android settings.

Keep Panel Assistant and its data on the panel. Clearing the app’s data removes its settings and pairing.

## Another Home Assistant

This panel is set up for a different Home Assistant. Adding it here does not change its saved server or account.

If it belongs on the other server, leave its settings alone and ignore this Repair. To connect it here instead:

1. On the panel’s own screen, open **Configure**, then **Home Assistant connection**.
2. Enter this Home Assistant address and save.
3. Reconnect and sign in as the account you want the panel to use.

## Entity filter not converged

The panel has not accepted the same entity-filter update for at least 30 minutes. Its dashboard keeps using the previous set of entities. This Repair comes with Panel Assistant 1.1.

If something on the dashboard is missing or out of date, restart the panel. Unlock it if it asks. The Repair clears when the panel accepts the update.

## Entity filter analysis unavailable

Panel Assistant could not read or analyse a dashboard. Check that the dashboard opens in Home Assistant. If the status stays, check **Settings → System → Logs** for Panel Assistant errors.

This status comes with Panel Assistant 1.1.

## Panel storage writes

The panel still works. Lately it has written so much to its storage that the storage could wear out early. The Repair shows how much it writes a day and the limit for this panel.

1. Install any app update that Home Assistant offers for this panel. Newer versions of the app write less.
2. Remove apps you do not use in the panel’s Android settings. Keep Panel Assistant and its data on the panel.
3. If the Repair is still there a week later, open it, choose **Ask the developer**, leave **Automatic** selected and select **Submit**.

One busy day, such as an app update, does not usually cause this Repair. It needs a high average over three to seven days, and clears by itself once that average falls. That can take several days.

To see sooner whether a change helped, check **Written to storage per day** on the panel’s device page. It covers the last day.

This Repair comes with Panel Assistant 1.1.

## Home screen kept

Android on this panel keeps its own launcher as the home screen. Panel Assistant still runs and setup is finished. Select **Ignore**.

## Root access lost

Restart the panel to get root access back. Home Assistant can restart it from the Repair if it has no screen lock. Otherwise restart it by hand and unlock it.
