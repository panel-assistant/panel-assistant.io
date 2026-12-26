---
title: Ask the developer
description: Ask the developer about a problem or an idea, and read what the report contains.
---

From 1.1.0-rc2, **Ask the developer** sends a problem, an idea or a thank-you straight to the person who writes Panel Assistant. It is in the Panel Assistant sidebar, in Repairs, in a panel's **Configure** menu and on the panel's own page.

## Ask from the sidebar

1. Open **Panel Assistant** in the Home Assistant sidebar and choose the panel you are asking about. For anything else, stay on **All panels**.
2. Select **Ask the developer**. On a phone, it is in the **⋮** menu.
3. Write your message, leave **Automatic** selected and select **Submit**.
4. Note the reference, such as `PA-482913`. Quote it on [GitHub](https://panel-assistant.io/go/report-issue) or [Discord](https://panel-assistant.io/go/discord) if you want a reply. Submissions are anonymous, so the reference is how the developer finds yours.

Only the sidebar has a box for a message. You need to be a Home Assistant administrator. Everyone else sees a link to GitHub instead.

## What is in the report

| You asked from             | What the report holds                                                                                      |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| A panel that opens         | The panel's diagnostics: its hardware, software versions, current status and recent log lines if available |
| A panel that does not open | What Home Assistant last knew about its connection                                                         |
| **All panels**             | The versions of Panel Assistant and Home Assistant                                                         |
| A Repair                   | The full record of that failure, including every saved event                                               |

## Ask about a failed installation or update

1. In Home Assistant, open **Settings → System → Repairs** and select the failed item.
2. Choose **Ask the developer**, leave **Automatic** selected and select **Submit**. Before 1.1.0-rc2, choose **Send to the developer** instead. On a version older than 1.0.7, [copy the report](#copy-the-report-instead).
3. Quote the reference in a [new issue](https://panel-assistant.io/go/report-issue) or on [Discord](https://panel-assistant.io/go/discord). Say what you were doing and what happened on the panel.

For a failed [USB installation](/install/install-over-usb/), open the installer's support details instead.

## Ask from Configure or the panel's page

In Home Assistant, open **Settings → Devices & services**, select Panel Assistant, choose **Configure** on the panel's entry, then **Ask the developer**. Before 1.1.0-rc2, choose **Send a report about this panel** instead.

On the panel's own page, **Ask the developer** is on the **Capabilities** card. Before 1.1.0-rc2, press **Send to the developer**, then **Send**. If sending fails, select **Manual** to copy the panel's diagnostics into an issue.

## Copy the report instead

1. Choose **Ask the developer**, select **Manual**, then select **Submit**. Before 1.1.0-rc2, open the Repair and choose **Support report** instead.
2. Copy the text. From Panel Assistant 1.0.7, click inside the text box, use Select All, then Copy.
3. [Open an issue](https://panel-assistant.io/go/report-issue) and paste the report. Add what you were doing and what happened.

## How to read the fields

| Field                                                                        | Meaning                                                                         |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Software versions                                                               |
| `repair.issue_id`                                                            | Repair ID                                                                       |
| `events[N]`                                                                  | Saved events in order. A later one may be a paused retry, not the first failure |
| `events[*]`                                                                  | Values shared between events                                                    |
| `events.count`                                                               | Number of events                                                                |
| `kind`                                                                       | `install`, `update` or `retry_hold`                                             |
| `at`                                                                         | Recorded time, when present                                                     |
| `panel`                                                                      | Panel name or address                                                           |
| `address`                                                                    | Address Home Assistant used for the panel                                       |
| `entry_id`                                                                   | Integration entry                                                               |
| `job_id`                                                                     | Installation attempt                                                            |
| `reason`                                                                     | Saved result or error message                                                   |
| `target_version`, `artifact.*`                                               | Release selected for an update                                                  |
| `receipt.*`                                                                  | Installation target and step details                                            |
| `receipt.result_code`                                                        | Broad outcome                                                                   |
| `receipt.failure_stage`                                                      | Step active at the failure                                                      |
| `receipt.result_subcode`                                                     | Narrower diagnosis. Values can change between releases                          |
| `exception`                                                                  | Technical error details. The last lines often show the immediate failure        |
| `note:`                                                                      | How much was trimmed to fit one GitHub issue                                    |

### Installation results

Find your `receipt.result_code` below. An update or retry may show a message in `reason` instead.

| Result                                        | Meaning                                                      |
| --------------------------------------------- | ------------------------------------------------------------ |
| `authorization_failed`                        | Home Assistant did not get permission to work with the panel |
| `preflight_rejected`                          | Checks before installing failed                              |
| `artifact_rejected`                           | App file not accepted                                        |
| `transport_failed`                            | Communication with the panel failed                          |
| `install_failed`                              | Install step failed                                          |
| `launch_failed`                               | App-start step failed                                        |
| `health_check_failed`                         | Check after installing failed                                |
| `ambiguous_mutation`, `verification_required` | Home Assistant could not confirm the panel's state           |

After `ambiguous_mutation` or `verification_required`, [inspect the panel](/manage/troubleshooting/#the-install-may-have-changed-the-panel) before another attempt. For the other results, [Repairs](/home-assistant/repairs/#installer-failure) says what to fix and when to try again.

## Ask an AI assistant to help read it

Copy this prompt, then paste your reviewed report after it. The report does not show the panel's current state.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, only the newest event is shown in detail, earlier events are summarized, and shared values can appear once under events[*]. The newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
