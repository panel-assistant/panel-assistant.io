---
title: Repairs
description: What each Panel Assistant Repair means, why it appears and how to resolve it.
---

Open **Settings → System → Repairs** in Home Assistant and choose the Panel Assistant message. Its first link opens the relevant setting or recovery steps. Use **Learn more** for the explanation below.

In Panel Assistant 1.1, if you select **Submit** in a Repair and the page stays open with an error, you can choose **Try again**, **Send to the developer** or **Support report** on that page.

Keep the saved support report while checking a failed installation or update. The **Clear error** action removes that report; it does not change the panel.

Use the existing Repair’s guarded **Try again** only after checking its report and the panel. Do not start a fresh automatic installation, uninstall or reset while the installed state is unknown. See [installation recovery](/manage/troubleshooting/#a-network-install-stopped-partway) and [support reports](/home-assistant/support-report/).

## Find your Repair

- [Remove Panel Assistant from &lt;panel&gt;](#remove-panel-assistant-from-panel)
- [Panel app too old](#panel-app-too-old)
- [Panel still runs the old app](#old-app-needs-090)
- [Panel permissions](#panel-permissions)
- [Finish setting up](#finish-setting-up)
- [Panel proximity setup](#panel-proximity-setup)
- [Dashboard unfiltered](#dashboard-unfiltered)
- [Voice microphone silent](#voice-microphone-silent)
- [Voice microphone no audio](#voice-microphone-no-audio)
- [Voice microphone no audio detail](#voice-microphone-no-audio-detail)
- [Wake word kept](#wake-word-kept)
- [Wake word refused](#wake-word-refused)
- [Volume number removed](#volume-number-removed)
- [Restart required](#restart-required)
- [Panel user mismatch](#panel-user-mismatch)
- [No update route](#no-update-route)
- [Merged panel identity](#merged-panel-identity)
- [Installer failure](#installer-failure)
- [Installer failure: authorization failed](#installer-failure-authorization-failed)
- [Installer failure: preflight rejected](#installer-failure-preflight-rejected)
- [Installer failure: artifact rejected](#installer-failure-artifact-rejected)
- [Installer failure: transport failed](#installer-failure-transport-failed)
- [Installer failure: install failed](#installer-failure-install-failed)
- [Installer failure: launch failed](#installer-failure-launch-failed)
- [Installer failure: health check failed](#installer-failure-health-check-failed)
- [Installer failure: ambiguous mutation](#installer-failure-ambiguous-mutation)
- [Installer failure: verification required](#installer-failure-verification-required)
- [Installer failure: update](#installer-failure-update)
- [Installer failure: retry hold](#installer-failure-retry-hold)
- [Panel address unreachable](#panel-address-unreachable)
- [Panel address unverified](#panel-address-unverified)
- [Panel identity mismatch](#panel-identity-mismatch)
- [Panel link shared](#panel-link-shared)
- [Panel identity confirmation](#panel-identity-confirmation)
- [Installer failure: ADB authorization](#installer-failure-adb-authorization)
- [Adb update authorization](#adb-update-authorization)
- [Home Assistant certificate](#home-assistant-certificate)
- [Panel storage low](#panel-storage-low)
- [Another Home Assistant](#another-home-assistant)

## Remove Panel Assistant from &lt;panel&gt;

**What it means:** Someone pressed **Remove from this panel** on this panel’s device page. The button creates a pending request and leaves the panel as it is.

**Why it happens:** Panel Assistant asks you to confirm before it starts handing back the home screen and tries to uninstall ha-paneld. Successful removal also deletes the panel from Home Assistant.

**How to fix it:** To withdraw the request, choose **Keep Panel Assistant** in the Repair menu. To proceed, choose **Remove Panel Assistant**, read [what removal does and how to reinstall](/manage/removal-risks/), then select **Submit**. If the Repair asks you to allow Home Assistant on the panel, follow the prompts and confirm removal again when the confirmation form returns.

## Panel app too old

**What it means:** Home Assistant cannot see or control the panel through the current connection protocol.

**Why it happens:** The panel app reports no supported connection protocol, or its protocol range does not overlap the one this Panel Assistant can serve.

**How to fix it:** Open Home Assistant Updates and install a compatible app update for this panel if one is offered. Wait for it to reconnect. If none is offered, use the update recovery guide; do not downgrade blindly.

<a id="old-app-needs-090"></a>

## Panel still runs the old app

**What it means:** This panel still runs the old ha-paneld app. Current Panel Assistant cannot move it automatically.

**Why it happens:** Automatic migration from the old ha-paneld app was removed in 1.0.

**How to fix it:** Use the current Panel Assistant to replace the old app. This creates a new Home Assistant device with fresh history. Check any automations that use the old entities.

1. On the old app’s web interface, open **Install** and use **Export settings**. Before 0.9.5, use **Export bundle** on **Configure** instead. Keep the file before removing the app. The export leaves out passwords and tokens by default, so keep any credentials you will need to enter again.
2. Read [what removal can do to your panel](/manage/removal-risks/) before you change the home screen. Some panels, including Shelly Wall Displays and Sonoff NSPanel Pro panels on firmware below 4.0.0, have a home screen that cannot open Android Settings. Keep network ADB enabled on port **5555** so Panel Assistant can install the new app, and do not restart the panel between removing the old app and installing the new one.

   If the panel is not in Panel Assistant, or its old app is older than 0.9.8, you need Android Settings to remove the app. Check now that you can [open Android Settings from the old app](/manage/removal-risks/#opening-android-settings-from-ha-paneld), which works even when the panel’s own home screen cannot open it. If you cannot, stop here and keep using the old app.

   Then, if you used the old app to quieten vendor apps, open its **Install** page and use **Restore the home screen**. Versions before 0.9.8 do not have that button. Select **Re-enable** beside each app under **Vendor packages** instead, which is on **Configure** before 0.9.5.

3. Remove the old app. If the panel is already in Panel Assistant and its old app is 0.9.8 or later, open its **Configure** menu in Home Assistant, choose **Remove from this panel** and select **Submit**. This uninstalls the old app and deletes the panel from Home Assistant.

   Otherwise, or if removal stops with an error you cannot clear, open Android Settings from the old app. Under Apps, first choose another home app as the default, then open ha-paneld and choose **Uninstall**. If you cannot open Android Settings, or there is no other home app to choose, do not uninstall: keep using the old app until you have another way. Do not reset the panel.

4. Remove this panel’s existing entry from Panel Assistant in Home Assistant, if it has one. With the current Panel Assistant installed, [add the panel](/install/installing-ha-paneld/) to install the current app. Finish the linked panel setup page, including its name, Home Assistant address, sign-in and dashboard, then return to Home Assistant and select **Submit**.
5. On the new app’s web interface, open **Install**, choose **Import settings…** and select your export. Review the list of changes before applying them. MQTT settings do not come across. Settings saved at the old app’s defaults can replace the new app’s defaults, so inspect the voice assistant and entity filter on **Configure** afterwards.
6. After importing, open **Configure → Home Assistant connection** and use **Reconnect** next to **Browser sign-in** to sign in again. The import can clear part of the sign-in and cause **Home Assistant sign-in rejected** when the token next refreshes. Verify that the dashboard loads and that the panel connects in Home Assistant, then check your settings and automations.

## Panel permissions

**What it means:** Some panel features cannot work because Android has not granted their permissions. The dashboard remains available.

**Why it happens:** An older installation or changed Android permission can leave a required grant missing. Camera permission matters while the camera is enabled; microphone permission matters while camera or voice is enabled. Unknown feature state keeps the warning until it can be checked.

**How to fix it:** At the physical panel open Android Settings → Apps → Panel Assistant. Allow camera, microphone and notifications where listed. Under Special app access allow Modify system settings and Display over other apps, then enable Panel Assistant under Accessibility. If navigation is Swipe reveal or Always on and overlay permission is missing, swipe up from the dashboard bottom to open Display over other apps, allow it, return and swipe again. Return to the Repair and Submit. Home Assistant must freshly verify every relevant grant; a failed read or app update alone cannot close the Repair.

## Finish setting up

**What it means.** An install or update left the last setup step unfinished. That step applies settings for the panel model and completes any request to make Panel Assistant the home screen. It can also give the panel app device administrator access so it can lock the screen.

**Why it happens.** Panel Assistant needs a fresh response from the right panel, with the panel's own setup complete and a connection that allows it to finish the work. It clears the Repair once the setup checks pass and the panel confirms its home-screen request is no longer pending. If setup requests device administrator access, Android must confirm it. If the Repair shows **What the check found** after you submit, it names the check that stopped this attempt.

**How to fix it.** Make sure the panel is on and connected, finish its setup wizard if needed, and wait for any install or update on that panel to finish. Open the Repair, choose **Finish the setup now** if offered, and select **Submit**. Approve Home Assistant on the panel if it asks. If the check still fails, address the reported reason before trying again.

If the Repair offers **Stop asking**, choose it to clear the Repair and leave the panel as it is. The next install or update you start for that panel runs the setup step again. Panel Assistant 1.0.4 shows **Submit** directly and gives a general error if the panel is still unready.

## Panel proximity setup

**What it means:** The panel cannot wake on a wave until its proximity sensor is set up. Proximity is optional: touching the screen always wakes the panel, and only Wake on wave needs it.

**Why it happens:** Wake on wave is on and the panel reports that its proximity sensor has no saved calibration. Calibration measures this installation and needs a person in front of the panel.

**How to fix it:** To use Wake on wave, open this panel’s Configure page at Presence & wake and choose Set up proximity on panel, then follow the instructions on the panel, taking about a minute. The dashboard’s Open proximity setup action is also an on-panel starting point. The Repair clears itself once the panel reports a saved calibration. If you don’t want to wake the panel with a wave, or setup cannot finish on your panel, turn off its Wake on wave switch or select Ignore on the Repair.

## Dashboard unfiltered

**What it means:** The panel is showing its dashboard with all of Home Assistant's entities instead of only the ones its dashboard uses.

**Why it happens:** While the panel learns which entities its dashboard uses, it waits behind a screen that says what it is waiting for. If that wait lasts longer than 90 seconds, the panel shows the dashboard unfiltered rather than leave you without one. A short spell unfiltered is only a warning in the Home Assistant log; the Repair appears when the dashboard is still unfiltered after 30 minutes. Common causes are a scan Home Assistant did not answer, a sign-in Home Assistant refused, dashboard rules that need your decision, and a browser engine too old to filter. The panel keeps trying behind the dashboard.

**How to fix it:** Open this panel in the Panel Assistant sidebar, then Entities, to see what it is waiting for. Answer a decision about flagged rules there, or sign in again from Configure if Home Assistant refused the sign-in. If Panel Assistant offers a newer browser engine for the panel, install it. The panel returns to the filtered dashboard on its own, and the Repair clears itself.

## Voice microphone silent

**What it means:** The panel is not listening for a wake word because its microphone capture check recorded only silence.

**Why it happens:** The check found only silence or a stationary audio floor.

**How to fix it:** Open this panel in the Panel Assistant sidebar, then Configure → Voice assistant. Turn it off and on to run another check. If it still fails, change Audio source in the same Voice card; its direct link reveals the advanced setting. A working check clears the Repair. Turning voice off also withdraws it because listening is no longer requested.

## Voice microphone no audio

**What it means:** The panel is not listening for a wake word because its microphone capture check received no audio.

**Why it happens:** Android capture delivered no audio, without a more specific error.

**How to fix it:** Open this panel in the Panel Assistant sidebar, then Configure → Voice assistant. Turn it off and on to run another check. If it still fails, change Audio source in the same Voice card; its direct link reveals the advanced setting. A working check clears the Repair. Turning voice off also withdraws it because listening is no longer requested.

## Voice microphone no audio detail

**What it means:** The panel is not listening for a wake word because its microphone capture check received no audio.

**Why it happens:** Android capture returned no audio; the panel-reported detail explains the capture error.

**How to fix it:** Open this panel in the Panel Assistant sidebar, then Configure → Voice assistant. Turn it off and on to run another check. If it still fails, change Audio source in the same Voice card; its direct link reveals the advanced setting. A working check clears the Repair. Turning voice off also withdraws it because listening is no longer requested.

## Wake word kept

**What it means:** This panel kept its own model under the shared wake word id, so it is not using the shared model.

**Why it happens:** The installed model has a different SHA-256 from the shared model and is not a previous shared copy. Panel Assistant preserves an independently imported model instead of overwriting it.

**How to fix it:** Leave the current model alone if that was intentional; automatic sharing never replaces it. If you want the shared model on this panel, open the panel in Panel Assistant, Configure, Wake words, and import its matching .json manifest and .tflite model there. Importing through the sidebar also makes the imported model the shared copy; sharing does not activate wake words. If the panel shows **Change in All panels** instead of an import option, you cannot replace its own model there and need the shared model’s two files; without them, leave this as it is. Give the .json file a new name. Open **All panels → Settings**, then import both files in the advanced settings of the **Voice assistant** card. Both wake words can show the same name, with the old one above the new one. Give the new one the same choice under **Starts**, then untick the old one. When the new one works on your panels, select **Remove** for the old one, which removes it from every panel. If it does not work, tick the old one again and set its choice under **Starts** again.

Importing through the sidebar replaces the shared copy and can update other panels. See [custom wake words](/manage/custom-wake-words/).

## Wake word refused

**What it means:** The shared wake word was not installed on this panel; its other installed wake words remain available.

**Why it happens:** The panel refused the imported model and reported a reason. A model may have an invalid manifest, exceed its limits, fail the wake word engine check, or fail to save. A model accepted by one panel can be refused by another.

**How to fix it:** Use the reported reason to correct or retrain the microWakeWord model. Then open this panel in Panel Assistant, Configure, Wake words, and import its matching .json manifest and .tflite file there. That import displays the panel response and preserves its last good model on refusal. If the panel shows **Change in All panels** instead, open **All panels → Settings**. Give the corrected .json file a new name, then import both files in the advanced settings of the **Voice assistant** card. Both wake words can show the same name, with the old one above the new one. Give the new one the same choice under **Starts**, then untick the old one. When the new one works on this panel and your other panels, select **Remove** for the old one, which removes it from every panel. If it does not work, tick the old one again and set its choice under **Starts** again. If a panel refuses the new files, this Repair returns with the reason. Sharing does not activate the wake word; select it if you want the panel to listen for it. Unsupported older app commands and connection timeouts produce warnings rather than this Repair.

Importing through the sidebar replaces the shared copy and can update other panels. See [custom wake words](/manage/custom-wake-words/).

## Volume number removed

**What it means:** Automations or scripts still refer to a separate volume number that was removed from a panel which now has a media player. Those actions need updating.

**Why it happens:** The panel media player now owns volume. Panel Assistant removes only that panel’s former volume number after Home Assistant starts, and names the automations and scripts that still refer to it.

**How to fix it:** Open Automations or Scripts and find the automations or scripts listed in the Repair. Replace number.set_value actions targeting the removed number with media_player.volume_set targeting the panel’s media player; set volume_level between 0 and 1, for example 0.5 for 50%. Update other references according to their purpose. Save, check the automation or script works, then ignore the Repair. Panel Assistant does not rewrite them automatically.

## Restart required

**What it means:** Home Assistant is still running the previous Panel Assistant version.

**Why it happens:** The installed integration version/build differs from the code already loaded in Home Assistant.

**How to fix it:** Open the Repair, check the installed and running versions, then Submit when ready to restart Home Assistant and load the installed version.

## Panel user mismatch

**What it means:** A panel account request is waiting for your confirmation.

**Why it happens:** A signed-in Home Assistant user asked to connect as this panel. A first binding or a change from its saved account needs your approval.

**How to fix it:** Open the Repair and compare the named panel and user with the account you deliberately set up. Select Submit only if you recognise the request. If the panel already has a different account, confirming the change stops accepting that account. For an unexpected request, close the dialog and ignore the issue: any signed-in user can request a panel connection.

## No update route

**What it means:** Panel Assistant cannot install app updates; the panel stays on its current app version while its other features keep working.

**Why it happens:** The panel no longer offers a usable update route, which can follow firmware changes or a reset.

**How to fix it:** Follow [the guide for a panel that cannot be updated](/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Recovery depends on the model and firmware: restore debugging access or reconnect over USB only when the guide calls for it. The Repair clears once Home Assistant has a working update route.

## Merged panel identity

**What it means:** Several entries claim one identity, preventing safe native ownership.

**Why it happens:** Cloned or historical shared identifiers make a session ambiguous; the integration refuses to choose a panel.

**How to fix it:** Update the app on every affected physical panel so each reports its own identity. Then delete the merged device in Home Assistant and let the panels register again. Review any entities disabled by an earlier release; they are not restored automatically.

## Installer failure

**What it means:** The installation or update did not finish.

**Why it happens:** The failure did not match a more specific Repair reason.

**How to fix it:** Open its Support report to see what happened, then use Try again after resolving the reported cause.

## Installer failure: authorization failed

**What it means:** The install could not connect to Android on the panel.

**Why it happens:** The panel did not accept Home Assistant’s ADB connection.

**How to fix it:** Check the panel’s debugging and approval prompt using Prepare a panel, then use Try again in the Repair.

## Installer failure: preflight rejected

**What it means:** The requested app was not installed.

**Why it happens:** The installer’s checks rejected the panel before installation.

**How to fix it:** Open the Support report, correct the reported check, then use Try again if the panel and selected release still match.

## Installer failure: artifact rejected

**What it means:** The requested app was not installed.

**Why it happens:** The release could not be authenticated or its local staging checks failed, including an unsafe or occupied staging path.

**How to fix it:** Open the Support report to identify the rejected release or staging check, then retry through the Repair after that cause is resolved.

## Installer failure: transport failed

**What it means:** Home Assistant could not finish transferring or installing the app.

**Why it happens:** A transport operation failed; this may be a connection problem or a rejected transfer or install operation.

**How to fix it:** Restore the panel’s connection, then use Try again in the Repair so Panel Assistant checks its current state before continuing.

## Installer failure: install failed

**What it means:** Android rejected the requested installation.

**Why it happens:** The panel’s package installation failed; the Support report contains the result.

**How to fix it:** Read the Support report and address the reported Android error, then use Try again in the Repair.

## Installer failure: launch failed

**What it means:** The app is installed but did not start.

**Why it happens:** The installer could not launch Panel Assistant after installation.

**How to fix it:** Open Panel Assistant from the panel’s app list, then use Try again in the Repair to check and finish the attempt. If it will not open, use its Support report for help.

## Installer failure: health check failed

**What it means:** The app started but has not been confirmed healthy.

**Why it happens:** The installer did not receive the required healthy response.

**How to fix it:** Check the app on the panel, then use Try again in the Repair to check its state. If it remains unhealthy, use the Support report for help.

## Installer failure: ambiguous mutation

**What it means:** Panel Assistant cannot tell whether the failed attempt changed the panel.

**Why it happens:** The install result did not prove the panel’s final package state.

**How to fix it:** Check what is on the physical panel and open the Repair’s Support report. Use its guarded Try again action only after checking the reported state; do not uninstall, clear app data or reset the panel to clear the message.

## Installer failure: verification required

**What it means:** Another installation is held until the panel can be checked.

**Why it happens:** The prior attempt requires verification before any further install.

**How to fix it:** Check the panel and its Support report, then use Try again in the Repair to recheck its current state. Do not uninstall, clear app data or reset the panel to clear the message.

## Installer failure: update

**What it means:** Home Assistant could not confirm that the update completed. The panel app may already be installed while its browser-engine update remains unfinished.

**Why it happens:** The app update or its browser-engine update failed or could not be verified. The Repair retains the report for the whole attempt.

**How to fix it:** Read the Support report, restore the reported connection or installation requirement, then choose **Try again**. If only the browser-engine update remains unfinished and Panel Assistant confirms that the requested app version is installed, it continues that stage without reinstalling the app. If **Allow updates** is offered, use it to approve Home Assistant on the panel first. See the [WebView guide](/hardware/guides/update-the-webview/) if the browser engine cannot be updated.

## Installer failure: retry hold

**What it means:** The retry is paused and has not been authorised to continue.

**Why it happens:** A safety check or unexpected retry error stopped this attempt. The saved report records what was observed; a hold does not grant permission to reinstall.

**How to fix it:** Read the reported retry error and Support report, check that the intended panel and release still match, then use Try again after resolving the cause. Clearing the error only deletes its Repair and saved report.

## Panel address unreachable

**What it means:** Controls remain available through the live connection, but HTTP operations lack a verified reachable address.

**Why it happens:** The stored address stopped answering; automatic recovery had no usable candidate or could not verify one.

**How to fix it:** Restore panel network/HTTP reachability, or add the same panel at its current address; do not bypass the identity check.

## Panel address unverified

**What it means:** Controls remain available through the live connection, but HTTP operations lack a verified reachable address.

**Why it happens:** The stored address stopped answering; automatic recovery had no usable candidate or could not verify one.

**How to fix it:** Restore panel network/HTTP reachability, or add the same panel at its current address; do not bypass the identity check.

## Panel identity mismatch

**What it means:** Panel status and controls are refused at an endpoint with a different identity.

**Why it happens:** An address now answers as another installation, or saved identity evidence cannot safely be reconciled.

**How to fix it:** Check physical panel and address; re-add current known panel if moved. Never approve a different identity solely because it uses the old address.

## Panel link shared

**What it means:** A reinstalled panel cannot be assigned to one existing setup safely.

**Why it happens:** Multiple entries recorded the same legacy device link; address reachability itself is not the fault.

**How to fix it:** Keep live sibling panels; remove only unused entries or add the reinstalled panel separately.

## Panel identity confirmation

**What it means:** Existing panel setups wait for your confirmation after the panels report new device identities.

**Why it happens:** Panel Assistant could not prove automatically that each new identity belongs to its previous setup.

**How to fix it:** Review every panel name and address in the list. Select Submit only if every listed panel belongs to its existing setup. Opening the dialog changes nothing.

## Installer failure: ADB authorization

**What it means:** The failed update cannot continue until this panel allows Home Assistant.

**Why it happens:** ADB trust approval is still required; the failed update report remains available.

**How to fix it:** Choose Allow updates in the Repair and Submit, then tick Always allow from this computer and tap Allow on the named panel. Return to the Repair and use Try again for the failed update.

## Adb update authorization

**What it means:** Home Assistant cannot use ADB to update this panel until the panel permits it.

**Why it happens:** The update route requires explicit trust approval on the panel.

**How to fix it:** Open the Repair and Submit, then on the named panel tick Always allow from this computer and tap Allow. Android may call Home Assistant a computer; the flow continues after approval.

## Home Assistant certificate

> Certificate recovery and local HTTPS come with Panel Assistant 1.1. The guidance below requires a panel app and Home Assistant integration that both support these features.

**What it means.** The panel is signed in, but it cannot verify the certificate at its Home Assistant address. Its dashboard and Home Assistant controls can be unavailable until it reconnects.

**How recovery works.** When Home Assistant serves HTTPS itself, Panel Assistant can send its certificate using an already authorized Android Debug Bridge (ADB) connection. A panel that supports managed network ADB can reopen it after five minutes without a Panel Assistant connection while the certificate error persists. The panel closes managed network ADB again when it reconnects.

**How to fix it.** If the Repair says recovery is underway, give the panel time to reconnect. Otherwise, open the panel’s **Logs** page to check the failed connection. Confirm that the URL on the panel points to your Home Assistant and that the certificate is current and covers that address. If a reverse proxy presents the certificate, configure the proxy with a certificate the panel already trusts, or use a Home Assistant address with a trusted certificate. The Repair clears once the panel reconnects.

### Local HTTPS for new panels

If Home Assistant serves plain HTTP, you can opt in to a separate HTTPS address for panels. Add this to Home Assistant’s `configuration.yaml` (merge it into any existing `panel_assistant` block) and restart Home Assistant.

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant uses TCP port 8124 on Home Assistant’s detected private address. Home Assistant keeps its current HTTP port and existing clients and configured panels keep their URLs. A compatible new panel can receive the HTTPS address and certificate during setup. Complete sign-in on the panel so it can use the delivered certificate.

## Panel storage low

**What it means:** The panel still works, but its next app update may not fit. From 1.1.0-rc2, Panel Assistant does not send an update the panel has no room for, and automatic updates wait until there is room.

**Why it happens:** Installing an update needs free space for several copies of the app at once, and Android keeps some storage for itself. On Android 11, earlier versions of the app could also leave the old copy taking up space after each update until the panel restarted. Version 1.1.0-rc2 stops that, but the update that installs it can leave one last copy behind.

**How to fix it:** Restart the panel, and unlock it if it asks. If the Repair is still there ten minutes later, remove apps you do not use in the panel’s Android settings. Keep Panel Assistant and its data on the panel: clearing the app’s data removes its settings and pairing. The Repair clears by itself once there is enough room.

## Another Home Assistant

**What it means:** Adding the panel here does not change its saved server or account.

**Why it happens:** The panel’s saved Home Assistant address identifies a different server from this one.

**How to fix it:** If you intend this panel to connect here, follow its Repair link to Configure, enter this Home Assistant address, save, then reconnect and sign in as the account you want the panel to use. If it belongs on the other server, leave its settings alone and ignore this Repair. If the sidebar cannot reach it, open Configure directly on the panel’s network.

## Entity filter not converged

> Server-managed entity filtering comes with Panel Assistant 1.1.

The panel has refused or failed the same entity-filter update for at least 30 minutes. Its dashboard keeps using the previous set of entities.

Open **entity settings** from the Repair to review the panel’s filter and connection status. Follow any instructions shown there. The warning clears when the panel accepts the update or reports that the matching set is applied or pending.

## Entity filter analysis unavailable

> Server-managed entity filtering comes with Panel Assistant 1.1.

This is a dashboard analysis status. Panel Assistant can show it when it cannot read or analyse a dashboard. Check that the dashboard opens in Home Assistant. If the status persists, check **Settings → System → Logs** for Panel Assistant errors.
