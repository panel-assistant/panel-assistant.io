---
title: Control and Home Assistant reference
description: The Home Assistant entities and services that automate a panel, the panel's own pages, and the deprecation of the REST API.
---

Automate and monitor a panel with its Home Assistant entities and services. [The REST API is deprecated](#the-rest-api-is-deprecated).

## Automating a panel from Home Assistant

- **Play audio or announce.** Call `media_player.play_media` on the Media player entity with a URL or media source. Set `announce: true` to speak over whatever is playing.
- **Control playback.** Use `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` and `media_player.volume_mute`.
- **Set the volume.** On a panel with a speaker, use `media_player.volume_set`. On a panel without a speaker, use `number.set_value` on the Volume number.
- **Control the screen and dashboard.** Use the Screen light, the Navigate and Home dashboard text entities, and the Reload dashboard button. To open a dashboard, call `text.set_value` on Navigate with its path, such as `/lovelace/cameras`.
- **Monitor a panel.** Watch the Status sensor and the [diagnostic sensors](#diagnostic-sensors) instead of polling the panel from a script.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

To play on several panels, list each Media player entity under `entity_id`.

An HTTPS audio address needs a certificate that matches the address and that Android on the panel trusts. A self-signed certificate is rejected unless its certificate authority (CA) is installed on the panel. Plain HTTP works for trusted sources on your own network.

With Panel Assistant 1.1 and the 1.1 panel app, the panel also trusts your own Home Assistant's certificate.

## Home Assistant entities

A panel has no entities for hardware its device profile says it lacks.

Most setting entities are created disabled. Enable the ones you want on the panel's device page in Home Assistant. You can share or hide many sensor readings on the panel's Configure page.

The IDs below are for Home Assistant in English, and `<panel>` is the panel's name there. If it is in an area, the area's name comes first. Entities added earlier keep their IDs, so check an ID before you use it.

| Entity                                                             | What it does                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Screen on/off and brightness (`0` to `255`), using Home Assistant's JSON light schema. Depending on the profile, off turns the backlight off, puts Android to sleep (as on the Meta Portal) or dims the screen. A sleeping panel with a PIN, pattern or password may need unlocking after it wakes. A profile that uses the `keyevent` route dims such a panel instead. |
| `light.<panel>_led`                                                | RGB or brightness-only panel LED, with effects on some panels.                                                                                                                                                                                                                                                                                                          |
| `light.<panel>_button_backlight`                                   | Button backlight with brightness, if the profile declares it.                                                                                                                                                                                                                                                                                                           |
| `light.<panel>_button_led_1` to `button_led_4`                     | Button LEDs, if the profile declares them.                                                                                                                                                                                                                                                                                                                              |
| `switch.<panel>_relay_1` to `relay_4`                              | Relays, if the profile declares them.                                                                                                                                                                                                                                                                                                                                   |
| `text.<panel>_navigate`                                            | Sends a dashboard path to the active renderer: the built-in one, or a separate dashboard app, which receives it as a deep link.                                                                                                                                                                                                                                         |
| `text.<panel>_home_dashboard`                                      | The path used by dashboard-return actions.                                                                                                                                                                                                                                                                                                                              |
| `number.<panel>_volume`                                            | Announcement volume from `0` to `100` percent on Android's music stream, only on a panel without a speaker.                                                                                                                                                                                                                                                             |
| `event.<panel>_button`                                             | Hardware button events, if Android Accessibility capture is on or the profile declares a verified button route.                                                                                                                                                                                                                                                         |
| `sensor.<panel>_illuminance`                                       | Ambient light in lux, from a standard Android light sensor.                                                                                                                                                                                                                                                                                                             |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Climate readings from a sensor Android offers.                                                                                                                                                                                                                                                                                                                          |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Replace the two above if the profile declares a built-in climate sensor.                                                                                                                                                                                                                                                                                                |
| `binary_sensor.<panel>_proximity`                                  | Calibrated near/far occupancy. Unknown until the panel's calibration can be trusted.                                                                                                                                                                                                                                                                                    |
| `sensor.<panel>_proximity_level`                                   | Proximity from `0` (calibrated far) to `100` (calibrated near).                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_zigbee_gateway_health`                             | Gateway health and redacted diagnostic attributes, on Zigbee-capable panels.                                                                                                                                                                                                                                                                                            |
| `sensor.<panel>_storage_health`                                    | Storage and SQLite health, with free-space, database-growth and integrity attributes.                                                                                                                                                                                                                                                                                   |
| `camera.<panel>_camera`                                            | Live view and still images over RTSP. Off by default. Turning it on from Home Assistant needs approval on the panel; turning it off does not. Needs Android camera permission and a working camera-in-use indicator.                                                                                                                                                    |
| `button.<panel>_reload_dashboard`                                  | Reloads the built-in renderer or restarts the selected dashboard app.                                                                                                                                                                                                                                                                                                   |
| `button.<panel>_reboot`                                            | Reboots the panel where the app has a privileged route. It refuses on a panel with a PIN, pattern or password: the app could not restart until someone unlocked it.                                                                                                                                                                                                     |
| `media_player.<panel>_media_player`                                | The panel's speaker: play, announce, pause, resume, stop, and set or mute the volume.                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_status`                                            | The state, listed below. Attributes: `reachable`, `connected`, `build`, `config_hash` and `home_assistant_state`.                                                                                                                                                                                                                                                       |
| `assist_satellite.<panel>`                                         | The [voice assistant](/manage/voice-assistant/), on a panel with a microphone. Disabled while the voice assistant is off. Enabling it while the panel is connected turns the voice assistant on. If you disable it yourself, it stays disabled until you enable it.                                                                                                     |

### Status values

- `online`
- `connected`: the session is up, but the panel's stored address does not answer.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: signed in to another Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: from Panel Assistant 1.1, the panel does not trust Home Assistant's certificate.

### Diagnostic sensors

These are created disabled. Enable one on the panel's device page in Home Assistant. Then select the icon beside it on the panel's Configure page to share its readings.

They include:

- Last boot time
- CPU usage, Memory usage and SoC temperature
- IP address, Wi-Fi network, Wi-Fi signal strength and Wi-Fi outages (24 h)

Panel Assistant 1.1, with the 1.1 panel app, adds two more. Their icons are under **Diagnostics** on the Configure page, with advanced settings shown.

- **App start time** changes each time the panel app starts. If **Last boot time** stays the same, Android kept running.
- **Last app exit reason** needs Android 11 or newer. It can show **Crash**, **Low memory** or **Not responding**, and on Android 14 or newer **App update**. **Unknown** means the record is missing, ambiguous or unmatched.

### Added in Panel Assistant 1.1

These also need the 1.1 panel app.

| Entity                                                                             | What it does                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Microphone mute**                                                                | A switch on a panel with a microphone, published by default. See [Voice assistant](/manage/voice-assistant/#settings).                                                                                                                                                                                                                       |
| **Room noise level**                                                               | A sensor, published by default. Reports only while **Room noise sensor** is on.                                                                                                                                                                                                                                                              |
| **Room noise sensor**, **Adaptive voice volume**                                   | Switches, created disabled.                                                                                                                                                                                                                                                                                                                  |
| **Adaptive volume in a quiet room**                                                | A number, created disabled.                                                                                                                                                                                                                                                                                                                  |
| **Battery level**, **Battery status**, **Battery temperature**, **Battery health** | Sensors, only with a real battery.                                                                                                                                                                                                                                                                                                           |
| **External power connected**                                                       | A binary sensor, only with a real battery.                                                                                                                                                                                                                                                                                                   |
| **Panel free storage**                                                             | A diagnostic sensor of free data storage. Attributes show what uses the space.                                                                                                                                                                                                                                                               |
| **Written to storage per day**                                                     | A diagnostic sensor of how much the panel wrote to its storage over the last day, in MiB. Appears after a day, only on panels that can report it. See [Panel storage writes](/home-assistant/repairs/#panel-storage-writes).                                                                                                                 |
| **Identify**                                                                       | A button that briefly shows the panel's name full screen and blinks its LED. A touch stops it.                                                                                                                                                                                                                                               |
| **Gesture**                                                                        | An event entity for gestures whose action runs in Home Assistant. See [the built-in renderer](/manage/built-in-renderer/).                                                                                                                                                                                                                   |
| **Bluetooth proxy**                                                                | A switch, created disabled and off by default, also on the Configure page. Passes Bluetooth adverts the panel hears to Home Assistant's Bluetooth integration. From 1.1.0-rc2, Home Assistant can also connect to devices near the panel, except ones that must be paired first. Turning it off, or removing the panel, removes the scanner. |
| **Hide Android system bars**                                                       | A configuration switch, created disabled.                                                                                                                                                                                                                                                                                                    |
| **Touch inactivity delay**                                                         | A configuration number in seconds, created disabled.                                                                                                                                                                                                                                                                                         |
| **Screenshot**, **Current page**                                                   | From 1.1.0-rc2, a camera with a picture of the panel's screen, and a sensor with the open dashboard page. Created disabled. Anyone who can see Screenshot can see the panel's screen.                                                                                                                                                        |
| **Dashboard zoom**, **Maximum automatic brightness**                               | From 1.1.0-rc2, configuration numbers in percent, created disabled. The brightness one needs a light sensor for Auto-brightness to follow.                                                                                                                                                                                                   |
| **Restart dashboard app**                                                          | From 1.1.0-rc2, a button, created disabled. See [what it needs](/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                |

## The panel's own pages and endpoints

Select **Visit** on the panel's device page in Home Assistant to open the panel in the sidebar. If Home Assistant cannot reach the panel, **Visit** links to the panel's own address.

You can also enter the panel's address in a browser, for example `http://<panel>:8888/`. The default port is `8888`.

| Path                           | Purpose                                                                                                                                                                                                                             |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                            | Status, capabilities, diagnostics and dashboard preview. The device's `configuration_url` points here only while Home Assistant cannot reach the panel.                                                                             |
| `/setup`                       | First-run and reset steps: identity, connection, renderer, Home dashboard and entity filter.                                                                                                                                        |
| `/configure`                   | Renderer and panel behaviour settings.                                                                                                                                                                                              |
| `/profiles`                    | On panel app 1.0, device-profile selection, inspection and YAML authoring. On the 1.1 panel app, a direct request that reaches the page returns `404`. In Panel Assistant 1.1, use **All panels** → **Profiles** in Home Assistant. |
| `/entities`                    | Built-in renderer entity learning, policy and overrides. Returns `410` when Panel Assistant 1.1 manages the filter; use **All panels** → **Entity filter** in Home Assistant.                                                       |
| `/install`                     | Software, backup, restore and maintenance actions.                                                                                                                                                                                  |
| `/logs`                        | On panel app 1.0, redacted live application logs. In Panel Assistant 1.1, use **All panels** → **Logs** in Home Assistant.                                                                                                          |
| `/health` and `/api/v1/health` | The one-line [health report](#the-health-line).                                                                                                                                                                                     |
| `/diag` and `/api/v1/diag`     | The plain-text diagnostics report. Review it before sharing it.                                                                                                                                                                     |
| `/ui`                          | The socket the panel's own pages use. Not a scripting interface; it can change between releases.                                                                                                                                    |

Keep the panel's HTTP service on a trusted network and do not expose it directly to the internet. See the [security reference](/reference/security/).

Open the Configure page's sign-in link in a private browser window to avoid typing Home Assistant credentials on the panel. The sign-in must return to the same panel address within ten minutes.

### The health line

| Field                                | Meaning                                                                                                                                                                             |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` or `connection_lost`. `connection_lost` means it dropped without a shutdown notice.                                            |
| `ha_reason=<reason>`                 | Always sent with `ha`: `restart`, `host_reboot`, `core_update` or `unknown`.                                                                                                        |
| `ha_net=<verdict>`                   | The measured connection to Home Assistant: healthy, warning or severe. For the first three minutes after the app starts, `ha_net=settling` is reported alone.                       |
| `ha_resp=<healthy\|warning\|severe>` | How fast Home Assistant replies. Warning means more than 5% of replies, and at least two, took over 250 ms. Severe is the same rule at 1,000 ms. It never raises the panel warning. |
| `ha_net_p95=<ms>`                    | 95th-percentile round trip of WebSocket probes, or `-1` if none was answered.                                                                                                       |
| `ha_net_n=<count>`                   | Probes in the window.                                                                                                                                                               |
| `ha_net_miss=<count>`                | Unanswered probes.                                                                                                                                                                  |
| `ha_net_age=<ms>`                    | Time since the last answered probe, or `-1` if none.                                                                                                                                |

The `ha_net` and `ha_resp` fields appear once the panel has signed in to Home Assistant, and stay while it reconnects. They are absent when nothing on the panel needs the connection, or it has given up.

`ha_net` uses the six most recent bursts of ICMP echo (ping) probes, including delay and packet loss. If ping is unsupported or has never been answered, it uses five minutes of WebSocket probes instead:

- **Warning:** more than 5% unanswered, with at least two misses.
- **Severe:** two consecutive misses.

Failures Home Assistant causes, such as a restart or busy server, are not counted as loss.

### Network lines in the diagnostics report

| Line                                          | Meaning                                                                                                                                                                |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                | The `ha_net` and `ha_resp` verdicts, without the Home Assistant address, network name or individual samples.                                                           |
| `[ha-path-probe]`                             | The ping result. `state=unsupported` means Android does not allow the app to ping. `state=unproven` means no ping has been answered yet, which is not counted as loss. |
| `family=ipv4`, `family=ipv6` or `family=none` | Part of `[ha-path-probe]`: the address family of the connection to Home Assistant. `none` means unknown.                                                               |

## The REST API is deprecated

The REST API under `/api/v1` is deprecated. If a script calls the panel at these addresses, use its [Home Assistant entities and services](#automating-a-panel-from-home-assistant) instead.

| Response | JSON `error`   | When                             |
| -------- | -------------- | -------------------------------- |
| `410`    | `gone`         | The path is retired.             |
| `403`    | `rest_api_off` | The **REST API** setting is off. |

With the 1.1 panel app, **REST API** is off by default once Panel Assistant 1.1 manages the panel. Health and diagnostics stay available, subject to their own checks. So do requests from the panel itself and the reads Panel Assistant is allowed to make.

While **REST API** is off, the built-in pages are read-only from another device. Make changes on the panel itself or in the Panel Assistant sidebar.

A backup restore that does not complete turns **REST API** on. A completed one leaves it unchanged. See [If a restore does not complete](/manage/updates-and-recovery/#if-a-restore-does-not-complete).

## Pairing and discovery

The panel advertises `_ha-paneld._tcp.local.` on your network with its version, capabilities, route and friendly name. Diagnostics warn if the advert disappears and retries fail.
