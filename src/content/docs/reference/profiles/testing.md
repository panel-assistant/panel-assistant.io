---
title: Testing and troubleshooting profiles
description: A staged sequence for proving a panel profile on real hardware, what evidence to record, and how to recover when a candidate misbehaves.
---

A valid YAML file is not yet a verified hardware profile. Validation proves the document is structurally safe for ha-paneld to interpret; staged testing establishes whether its facts and selected drivers describe the physical panel.

## Before activation

Keep someone physically able to see and touch the panel whenever a candidate affects screen power, input capture, LEDs, relays, launchers, packages or privileged hardware. Do not reboot, uninstall or flash a remote panel as part of profile testing. Do not reboot a remote PIN-locked panel: Android file-based encryption may prevent ha-paneld from starting before unlock.

Confirm that the current active revision is healthy and verify the recovery target before staging a change. In the released panel app 1.0, use the standalone **Profile** page. In Panel Assistant 1.1, with the 1.1 panel app, open **All panels** → **Profiles**, choose the panel under **Panel tools**, then open **Recovery**. Export or retain exact YAML for both the active revision and the new candidate. Make sure the panel remains reachable through the local management UI and that a normal dashboard is configured before testing screen behaviour.

## Staged test sequence

### Stage 1: identity and matching only

Start with metadata, requirements and exact match rules, leaving optional hardware absent. In the 1.0 **Profile** page, import and validate without activating. In the Panel Assistant 1.1 editor, choose the target under **Check on** and select **Check** to validate and compare the unsaved YAML on that panel. Check that the intended fingerprint matches and close near-misses do not, especially panels sharing a Rockchip reference model. When one profile also has a broad fallback, give that group a lower branch priority and test a cross-profile collision where another product's exact rule must win.

Activate this minimal revision first. In 1.0, save an inactive local revision before activating it. In the managed Panel Assistant 1.1 workflow, save an independent profile before assigning it to the test panel. Saving changes to a shared profile can update its followers.

Confirm that the service returns, the intended revision is running, Generic-safe capabilities still work, and you can return to the previous profile. In 1.0, use **Rollback**. In Panel Assistant 1.1, **Roll back to last working profile** is unavailable while a profile is assigned to the panel or its panel type, so under **Your panels** choose the profile the panel used before, or **Automatic**. Check the effective central assignment or default before relying on a managed panel staying on its recovered revision.

### Stage 2: standard Android capabilities

Add descriptive display/sensor facts and ordinary Android mechanisms. Verify brightness, audio, navigation, dashboard rendering, Android-exposed light/proximity sensors and the capability report. A profile should degrade cleanly when Android does not expose an optional sensor.

### Stage 3: passive candidates and read-only evidence

Add candidate paths or firmware variants supported by passive diagnostics. Confirm the declared-versus-live result in diagnostics. A compiled driver or a node name found in firmware is not enough; the target panel must expose and permit the actual runtime interface.

### Stage 4: one user-visible hardware control at a time

Test one LED, button, relay or screen mechanism per revision. Keep the physical result observable and provide a recovery route independent of the new control. For a screen-off candidate, prove a local wake action, such as touch or a physical button, before relying on Home Assistant or proximity. ha-paneld must never leave the panel blank and unresponsive.

For input devices, confirm the event node, type, code, press/release behaviour and whether grabbing it suppresses an essential Android action. Do not grab a power or navigation input merely because its event number looks plausible.

For relays and mains-connected hardware, use an attended, electrically safe test load and verify off as well as on. Never infer a physical relay from phantom sysfs nodes alone.

### Stage 5: authority-dependent behaviour

Only after the standard path is healthy should you test a declared privileged route. Verify live authority separately from the profile declaration.

A root/helper-backed driver must remain bounded to its compiled operation and validated parameters. Test missing helper, denied `su`, inaccessible node and malformed readback as normal failure cases.

### Stage 6: restart, upgrade and recovery

Restart ha-paneld through the profile activation flow, then test an ordinary device reboot only on attended hardware where reboot is otherwise safe. Confirm that the selected revision returns, authority loss is reported rather than guessed away, and the management UI survives a failed driver probe.

Preview a deliberately invalid or incompatible candidate and confirm that it cannot activate through the normal workflow. A 1.0 native validation preview must succeed before **Save revision**. In the Panel Assistant 1.1 editor, use **Check** on the target before saving or assigning. In a development test seam, also exercise an already-installed revision becoming incompatible after a core upgrade and confirm automatic rollback to last-known-good. Verify that changing capabilities removes stale Home Assistant discovery entities as well as adding new ones.

## What to record

Useful evidence for each tested capability includes:

- panel manufacturer/model and exact Android product-version string;
- profile ID, version, revision and content hash;
- ha-paneld version;
- Android version and ABI;
- authority route actually available: standard Android, helper, vendor `su`, or the explicitly declared alternate;
- passive diagnostic facts supporting the driver choice;
- observed physical result and recovery result;
- firmware versions tested and important versions not tested;
- any absent, denied or degraded capability.

Do not publish panel addresses, panel IDs, Wi-Fi details, MQTT credentials, Home Assistant URLs/tokens, dashboard content or private package/application data.

## Troubleshooting

### The YAML will not import

Use the error's field path and line/column. Common causes are duplicate keys, indentation, an unknown field, a scalar with the wrong type, an unsupported enum/driver ID, or a document created for a newer schema. Do not work around an unknown field by moving it into another section; validate against the target panel's schema and driver catalogue.

### Validation says the profile needs a newer core or missing driver

The current ha-paneld build cannot safely interpret the requested behaviour. Update ha-paneld to a compatible release or revise the profile to use only mechanisms it actually needs. Installing a helper or granting root cannot add a driver that was not compiled into the app.

### The profile does not match

Compare the draft fingerprint with the rule exactly, including vendor punctuation and product-version format. Prefer correcting a narrow rule over adding a broad SoC alias. A bundled tie fails closed to Generic; fix the evidence and deliberate exact-before-fallback branch order rather than raising priorities blindly. A local or community revision still requires explicit selection regardless of its match priority.

### The profile validates but a capability is unavailable

Validation confirms the declaration and parameters, not the physical hardware. Check the live probe result and authority state. The node may be absent on this firmware, SELinux may deny the app, a declared privileged route may be unavailable, or the retail model may omit hardware present on a related SKU.

### Activation returns pending and the page disconnects

A temporary disconnect is expected while the service restarts. The released 1.0 **Profile** page polls health and the catalogue. Reconnect to the same panel and confirm whether the candidate became active, remained pending briefly, or was auto-rolled-back. In the Panel Assistant 1.1 editor, check the reported running version after the panel reconnects. A saved assignment alone does not confirm activation.

### The candidate auto-rolled-back

Keep the last-known-good revision active. On a centrally managed panel, check whether an assignment or shared default can override recovery or prevent a recovery action. Export or retain the failed candidate and inspect its activation diagnostics before editing it into a new revision. Do not repeatedly reactivate the same bytes. Reduce the change to one capability, confirm requirements and authority, and test again.

### A save preview or activation is stale

In the 1.0 **Profile** page, validate the unchanged YAML again if the preview is stale, then retry **Save revision**. The native save uses a short-lived, one-use token bound to the exact YAML bytes. If activation reports a stale catalogue revision, refresh the catalogue, compare again and retry activation of the exact revision you inspected. In the Panel Assistant 1.1 editor, if someone else advanced the shared revision, reload it and compare again, or use **Edit a copy** to keep your draft independently.

### The local profile catalogue is full

On the 1.0 **Profile** page, export any revision you still need, then delete obsolete inactive local revisions. The catalogue deliberately limits total revisions, revisions under one profile ID and aggregate YAML bytes. Active, pending and last-known-good revisions cannot be deleted; activate and prove a replacement before retiring a protected rollback target.

Panel Assistant 1.1 has no button for deleting a revision stored on a panel: **Delete this version…** removes only Home Assistant's copy. Instead, once a newer revision of a profile delivered by Panel Assistant is running, the 1.1 panel app removes that profile's older imported revisions itself, except any it still needs for recovery.

### Home Assistant still shows a removed entity

Allow the restarted panel app to reconnect so the cleanup reaches Home Assistant. If the panel is offline, cleanup cannot reach Home Assistant yet. Confirm the panel is connected before deleting entities manually.

### The panel is dark or unresponsive

Use the established local recovery route immediately rather than continuing profile experiments. Restore brightness/backlight and the last-known-good profile. A profile candidate that can produce a non-wakeable dark state is not acceptable even if remote Home Assistant wake works in the normal case.
