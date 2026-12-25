---
title: Startup cost
description: How much time Panel Assistant adds to a Home Assistant start, and how to see it on your own system.
---

In tests with every panel answering, Panel Assistant 1.1 took 0.3 to 0.4 s of a Home Assistant start. A frozen panel can hold setup for about 2.6 s, or 11.7 s in version 1.0. Adding more panels adds almost nothing.

## See your own setup time

This needs Panel Assistant 1.1. Add this to `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Restart Home Assistant. Open **Settings → System → Logs** and choose **Show raw logs** in the menu. The line with `Panel Assistant set up in` shows:

- Panel Assistant's own setup time
- the number of panels
- the slowest panel's setup time
- how many panels had not answered in time

## What it costs

| Panels | Every panel answers | Panels are on, but their app is not running | Panels have frozen |
| ------ | ------------------- | ------------------------------------------- | ------------------ |
| 1      | 0.3 s               | 0.1 s                                       | 2.6 s              |
| 10     | 0.3 s               | 0.1 s                                       | 2.6 s              |
| 30     | 0.4 s               | 0.2 s                                       | 2.6 s              |

These figures are for Panel Assistant 1.1 with simulated panels. Each is the middle one of three starts of a new Home Assistant.

Switched-off panels were not measured. Expect a wait of up to 2.5 s, like a frozen panel.

One large Home Assistant, with about 200 integrations and ten panels, reported 8.3 s while one panel was restarting. That was a development build of 1.1, from before the work to shorten setup.

## When a panel does not answer

Panel Assistant 1.1 waits at most 2.5 s for a panel's first answer, then carries on without it. The panel's entities update the moment it answers.
