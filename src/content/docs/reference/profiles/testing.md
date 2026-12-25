---
title: Testing and troubleshooting profiles
description: How to test a panel profile on real hardware, what to record, and how to recover when it misbehaves.
---

Test a profile in stages, on a panel you can see and touch. Validation checks only that the file is safe to read, not that it describes your panel correctly.

## Before activation

Do not reboot, uninstall or flash a remote panel as part of profile testing. After a reboot, a PIN-locked panel may not start ha-paneld until someone unlocks it.

1. Open the profile controls for your version:
   - **Panel app 1.0:** the panel's **Profile** page.
   - **Panel Assistant 1.1 with the 1.1 panel app:** **All panels** → **Profiles**. Choose the panel under **Panel tools**, then open **Recovery**.
2. Check that the current profile works and which profile you can return to.
3. Keep exact YAML copies of the active revision and the new one.
4. Check that you can open the [panel's local page](/home-assistant/connect-a-panel/#open-the-status-page) and that a normal dashboard is set up.

## Staged test sequence

### Stage 1: identity and matching only

1. Start with metadata, requirements and exact [match rules](/reference/profiles/format/#match-rules). Leave out optional hardware.
2. Check the YAML without activating it.
   - **1.0:** import and validate it.
   - **1.1:** choose the panel under **Check on** and select **Check**.
3. Confirm that your panel matches and similar panels do not, especially those sharing a Rockchip reference model. Give any broad fallback group a lower branch priority, and test that another product's exact rule wins over it.
4. Save the profile, then use it.
   - **1.0:** save an inactive local revision, then activate it.
   - **1.1:** save an independent profile, then assign it to the test panel. Saving changes to a shared profile can update every panel that follows it.
5. Confirm that the intended revision is running and the basic features still work.
6. Prove that you can return to the previous profile.
   - **1.0:** use **Rollback**.
   - **1.1:** find the panel under **Your panels** and choose its earlier profile, or **Automatic**.

In 1.1, **Roll back to last working profile** is unavailable while the panel or panel type has an assigned profile. Use step 6 instead.

### Stage 2: standard Android capabilities

Add display and sensor facts and ordinary Android features. Check brightness, audio, navigation, the dashboard, light and proximity sensors, and the capability report.

### Stage 3: passive candidates and read-only evidence

Add candidate paths or firmware variants that passive diagnostics support. Compare declared and live results. A name found in firmware is not proof; the panel must expose it and permit its use.

### Stage 4: one user-visible hardware control at a time

Test one LED, button, relay or screen control per revision. Keep a way to recover that does not need the new control.

- **Screen off:** first prove that touch or a physical button wakes the panel. Waking it from Home Assistant or by proximity is not enough.
- **Buttons and other inputs:** confirm the event node, type, code and press/release behaviour. Check whether grabbing the input blocks an essential Android action. Never grab a power or navigation input on its event number alone.
- **Relays and mains hardware:** stay with the panel and use an electrically safe test load. Check off as well as on. Never assume a relay exists from sysfs nodes alone.

### Stage 5: authority-dependent behaviour

Test a root or helper route only once everything above works. Check that the route is available. Then test a missing helper, denied `su`, an inaccessible node and a malformed readback; each should fail safely.

### Stage 6: restart, upgrade and recovery

1. Restart ha-paneld by switching to the previous profile and back. Reboot only if you are beside the panel and it is otherwise safe.
2. Confirm that the selected revision returns, lost authority is reported, and the panel's local page survives a failed driver probe.
3. Confirm that changed capabilities add new Home Assistant entities and remove old ones.

## What to record

The diagnostics at `http://<panel-ip>:8888/diag` give the panel's identity, versions and capabilities.

- panel manufacturer, model and exact Android product-version string;
- profile ID, version, revision and content hash;
- ha-paneld version;
- Android version and ABI;
- authority route actually available: standard Android, helper, vendor `su`, or the declared alternate;
- diagnostic facts supporting the driver choice;
- physical result and recovery result;
- firmware versions tested and important versions not tested;
- any absent, denied or degraded capability.

Do not publish panel addresses, panel IDs, Wi-Fi details or MQTT credentials. Leave out Home Assistant URLs, tokens, dashboard content and private app data.

## Troubleshooting

### The panel is dark or unresponsive

Stop testing. From another device, return to the last-known-good profile with step 6 of [Stage 1](#stage-1-identity-and-matching-only). If you cannot, or the screen stays dark, follow [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/) to restore the brightness or backlight.

Do not keep a profile that can leave the screen dark with no way to wake it at the panel.

### The YAML will not import

Go to the field path and line/column in the error. Look for duplicate keys, wrong indentation, unknown fields, wrong value types, unsupported drivers or options, or a newer schema. Check fields against the [format reference](/reference/profiles/format/).

### Validation says the profile needs a newer core or missing driver

Update ha-paneld to a compatible release, or remove what the profile does not need. Installing a helper or granting root cannot add a missing driver.

### The profile does not match

Compare the [draft fingerprint](/reference/profiles/#starting-from-generic) with the rule exactly, including vendor punctuation and product-version format. Correct the narrow rule rather than adding a broad chip alias. If two bundled profiles tie, the panel uses Generic; fix the exact-before-fallback order.

The panel never picks a local or community profile by match priority. On a standalone panel, activate it yourself. A managed panel follows its assigned profile or the shared default that applies to it.

### The profile validates but a capability is unavailable

Check the **Capabilities** card on the [status page](/home-assistant/connect-a-panel/#open-the-status-page). The firmware may lack the node, Android security (SELinux) may deny the app, or a privileged route may be unavailable. Your model may lack the hardware.

### Activation returns pending and the page disconnects

A short disconnect is normal while the app restarts. Reconnect and check whether the new profile is active, pending or auto-rolled-back. In 1.1, check the reported running version; a saved assignment alone does not confirm activation.

### The candidate auto-rolled-back

1. Keep the last-known-good revision active. In 1.1, check whether an assignment or shared default can override or block recovery.
2. Export or keep the failed profile and read its activation diagnostics. Do not keep reactivating the same file.
3. Cut the change to one capability, confirm its requirements and authority, then test it as a new revision.

### A save preview or activation is stale

- **1.0, saving:** validate the unchanged YAML again, then retry **Save revision**.
- **1.0, activating:** refresh the catalogue, compare again, then activate the exact revision you inspected.
- **1.1:** if someone else changed the shared profile, reload it and compare again. To keep your own draft, use **Edit a copy** instead.

### The local profile catalogue is full

In 1.0, export any revision you still need, then delete old inactive local revisions on the **Profile** page. Active, pending and last-known-good revisions cannot be deleted.

The 1.1 panel app removes a profile's older imported revisions once a newer one from Panel Assistant is running. It keeps any it needs for recovery. **Delete this version…** removes only Home Assistant's copy.

### Home Assistant still shows a removed entity

Wait for the panel to reconnect before deleting entities by hand.
