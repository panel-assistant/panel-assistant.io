---
spec: c4194f4a467a
related:
  - /reference/security/
  - /manage/panel-security/
---

Keep ADB off is an optional lock-down, off by default. Turn it on if nothing of yours uses ADB on the panel.

| Keep ADB off                          | ADB on the panel                                                               |
| ------------------------------------- | ------------------------------------------------------------------------------ |
| On, panel connected to Home Assistant | Closed, over the network and over USB, whatever opened it                      |
| On, panel not connected               | Left as it is until the panel connects; this includes the time after a restart |
| Turned off                            | Opens again if Keep ADB off was holding it closed                              |

Turning on Keep ADB off turns [Network ADB](#network_adb) off, and the reverse.
