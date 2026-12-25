---
title: Startup cost
description: How much time Panel Assistant adds to a Home Assistant start, and how to see it on your own system.
---

In tests, Panel Assistant 1.1 took 0.3 to 0.4 s to set up when every panel answered. A panel that does not answer can hold setup for about 2.6 s. Adding more panels adds almost nothing.

## See your own setup time

Add this to `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

After the next start, one line in the log shows:

- Panel Assistant's own setup time
- the number of panels
- the slowest panel's setup time
- how many panels had not answered in time

## What it costs

| Panels | Every panel answers | Panels that refuse the connection at once | Panels that accept a connection and never answer |
| ------ | ------------------- | ----------------------------------------- | ------------------------------------------------ |
| 1      | 0.3 s               | 0.1 s                                     | 2.6 s                                            |
| 10     | 0.3 s               | 0.1 s                                     | 2.6 s                                            |
| 30     | 0.4 s               | 0.2 s                                     | 2.6 s                                            |

Each figure is the median of three starts of a new Home Assistant with Panel Assistant 1.1 and stand-in panels.

- **Refuses the connection:** the panel is on, but its app is not running.
- **Never answers:** the panel has hung.
- **Switched off:** not measured. Expect up to the full 2.5 s wait.

One large Home Assistant, with about 200 integrations and ten panels, reported 8.3 s while one panel was restarting. That was a development build of 1.1, from before the work to shorten setup.

## When a panel does not answer

Setup waits at most 2.5 s for a panel's first answer, then carries on without it. The panel's entities update the moment it answers.
