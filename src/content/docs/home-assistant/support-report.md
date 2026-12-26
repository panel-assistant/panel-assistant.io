---
title: Understand a support report
description: Read a Panel Assistant installation or update failure and share it when asking for help.
---

If a network installation or panel-app update fails, send the report to the developer. Sending needs Panel Assistant 1.0.7 or newer. On an older version, [copy the report instead](#copy-the-report-instead).

1. In Home Assistant, open **Settings → System → Repairs** and select the failed item.
2. Choose **Support**, leave **Automatic** selected and select **Submit**. Before 1.1.0-rc2, choose **Send to the developer** instead. Panel Assistant shows a reference such as `PA-482913`.
3. Quote that reference in a [new issue](https://panel-assistant.io/go/report-issue) or on [Discord](https://panel-assistant.io/go/discord). Say what you were doing and what happened on the panel.

Sending is optional. It sends the full report, including every saved event, and only the developer can read it.

For a failed [USB installation](/install/install-over-usb/), open the installer's support details instead.

## If there is no Repair, or you cannot send from it

1. In Home Assistant, open **Settings → Devices & services** and select Panel Assistant.
2. Choose **Configure** on the panel's entry, then **Support**. Before 1.1.0-rc2, choose **Send a report about this panel** instead.
3. Leave **Automatic** selected and select **Submit**. The report includes the panel's diagnostics and recent log lines if available.

You can also send from the panel's status page:

1. Select **Visit** on the panel's device page in Home Assistant.
2. On the **Capabilities** card, choose **Support**. Before 1.1.0-rc2, press **Send to the developer**, then **Send**.
3. Leave **Automatic** selected and select **Submit**. If sending fails, select **Manual** to copy the panel's diagnostics. Read them and remove anything you do not want public, then paste them into an issue.

If the panel's page does not open in the Panel Assistant sidebar, choose **Support** there. That report holds what Home Assistant last knew about the panel.

Each way shows a reference. Quote it in an issue or on Discord.

## Copy the report instead

1. Open the Repair, choose **Support**, select **Manual**, then select **Submit**. Before 1.1.0-rc2, choose **Support report** instead.
2. Copy the text. From Panel Assistant 1.0.7, click inside the text box, use Select All, then Copy.
3. Read it before you post it. It may include a panel address, device identifiers, release details and technical error details.
4. Remove anything you do not want public. Keep the failure reason if you can.
5. [Open an issue](https://panel-assistant.io/go/report-issue) and paste the report. Add what you were doing and what happened.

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
