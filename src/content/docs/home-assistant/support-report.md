---
title: Understand a support report
description: Read a Panel Assistant installation or update failure and share it when asking for help.
---

When a network installation or panel-app update fails, open its item under **Settings → System → Repairs** in Home Assistant and choose **Support report**. The report is a copyable text block of exact field names and values. It starts with `panel_assistant.version` and `panel_assistant.build`, followed by `home_assistant.version` and the Repair ID in `repair.issue_id`. Saved events appear under `events[N]`, where `N` starts at 0.

From Panel Assistant 1.0.7 the report sits in a text box. Click inside it, use Select All, then Copy. The copy shows the newest event in detail and summarizes earlier events with their time, kind and reason when available. A summary can also show the target version and the last line of the exception if that line differs from the newest event's. Shared values can appear once under `events[*]`, and `events.count` gives the number of events. If the copy is still too long for one GitHub issue, it can drop the newest event's oldest panel log lines and then trim the start of its trace if needed. A `note:` line says how much this trimming removed.

## Send it to the developer

The same Repair also offers **Send to the developer**. It sends the full report, every event with all its fields, to the Panel Assistant developer over a private channel that only the developer can read, and shows a reference such as `PA-482913`. Quote that reference, not the report, in a [new issue](https://panel-assistant.io/go/report-issue) or on Discord, together with what you were doing and what happened on the panel. Sending is optional, and a reference is only useful once you tell the developer about it.

From Panel Assistant 1.0.7, some Repairs also offer **Send to the developer** for failures other than installation and updates. If the Repair has no send action or no Repair describes the problem, open Panel Assistant under **Settings → Devices & services** in Home Assistant, choose **Configure** on the panel’s entry, then **Send a report about this panel**. When you confirm the send, Panel Assistant includes the panel’s diagnostics and recent log lines if it can collect them.

With Panel Assistant 1.0.7 the panel's own status page offers the same: use **Visit** on the panel's device page in Home Assistant, then on the **Capabilities** card press **Send to the developer**, then **Send**. When the panel can hand the report to Panel Assistant, the integration sends it and the panel needs no internet access of its own. Otherwise the panel tries to send it directly and needs internet access. If sending fails, download the diagnostics from the same card and attach them to an issue instead.

From Panel Assistant 1.0.7 every Repair that reports a failure offers **Send to the developer**, not only installation and update failures. For a problem no Repair names, such as a sensor that reads unknown or a display that misbehaves, open Panel Assistant under **Settings → Devices & services** in Home Assistant, choose **Configure** on the panel's entry, then **Send a report about this panel**. That report also carries the panel's own diagnostics and its recent log lines.

With Panel Assistant 1.0.7 the panel's own status page offers the same: use **Visit** on the panel's device page in Home Assistant, then on the **Capabilities** card press **Send to the developer**, then **Send**. Panel Assistant sends this report for the panel, so the panel needs no internet access of its own. If it cannot send, download the diagnostics from the same card and attach them to an issue instead.

In Panel Assistant 1.1, if you select **Submit** in a Repair and the page stays open with an error, you can choose **Try again**, **Send to the developer** or **Support report** on that page.

For a failed [USB installation](/install/install-over-usb/), open the installer's support details instead.

Read a copied report before you paste it anywhere public. It may include a panel address, device identifiers, release details, and an exception trace. Remove anything you do not want to put in a public issue. Keep the failure reason and the surrounding details if you can; they help explain what happened.

If you would rather not send it, [open an issue for the Home Assistant integration](https://panel-assistant.io/go/report-issue) and paste the copied report into the issue body. Add what you were doing, what you expected, and what happened on the panel. If the panel is reachable, its [diagnostics download](/manage/troubleshooting/) can provide more context.

## How to read the fields

- `events[N]` lists saved events in order, starting at `events[0]`. A later event may describe a retry hold rather than the original failure.
- `kind` says whether the event came from an `install`, `update`, or `retry_hold` attempt. `at`, when present, is the recorded time.
- `panel` is the panel's display name or address; `address` is the network target Home Assistant used. `entry_id` identifies the Home Assistant integration entry. `job_id` identifies an installation attempt.
- `reason` is the saved result or error message. For an installation, `receipt.result_code` is the broad outcome and `receipt.failure_stage` says which step was active when it failed. A `receipt.result_subcode`, if present, narrows the diagnosis; its value can change between releases.
- `target_version` and `artifact.*` describe the release selected for an update. `receipt.*` holds the installation receipt, including target and step details. `exception` is a technical trace; its last lines often point to the immediate failure.

An installation result of `authorization_failed` means Home Assistant could not obtain permission to work with the panel. `preflight_rejected` means the panel did not pass checks before installing. `artifact_rejected` means the selected app file was not accepted. `transport_failed` means communication with the panel failed. `install_failed` and `launch_failed` name the install and app-start steps. `health_check_failed` means the app did not pass the post-install check. `ambiguous_mutation` or `verification_required` means Home Assistant could not prove the panel's state; inspect the panel before another attempt. An update or retry can instead show a descriptive error message in `reason`.

## Ask an AI assistant to help read it

Copy this prompt, then paste your reviewed report after it. An assistant can explain the evidence and suggest checks, but it cannot see the current panel state from the report alone.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
