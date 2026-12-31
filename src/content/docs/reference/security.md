---
title: Security posture
description: How to limit access to a panel, what the panel app opens on your network and how each part is protected.
---

Keep the panel on a trusted network, and [limit which devices can reach it](/manage/panel-security/#put-the-panel-on-a-separate-network) with your router or firewall.

The panel's web service uses unencrypted HTTP. A device on your network can reach it without signing in.

Then check:

- **[Legacy REST API](/reference/api/#the-rest-api-is-deprecated)**: off by default with the 1.1 panel app and Panel Assistant 1.1 managing the panel.
- **Enable APK install on this panel**: on by default. Clear it to switch off **Install an APK**.
- **Network ADB**: this setting is off by default, but a fresh USB install tries to open ADB on port 5555. ADB that the panel's own firmware opens stays open.
- **[Voice assistant](/manage/voice-assistant/#turn-it-on)**: on many panels with a microphone, it starts on and listens for a wake word.
- **Keep ADB off**: off by default, for supported rooted panels. It closes ADB while the panel is connected to Home Assistant. ADB can reopen if that connection is lost.

## Who the panel trusts

- **Panel Assistant**: requests use the panel's authenticated Home Assistant connection and need administrator permissions there.
- **Your local network**: the web service has no API token and no list of allowed devices. Home Assistant's IP allowlist and `ip_ban` do not cover it.
- **Software on the panel**: apps already there are trusted. Attackers with root or file access are out of scope, and so is encrypting stored credentials.

## What the panel opens

| Surface                                                    | Exposure                                                                                                                                                                                                                                                                      | Limits                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web service** (default `:8888`)                          | Every interface (`::`, IPv4 and IPv6), unauthenticated, unencrypted HTTP                                                                                                                                                                                                      | See [browser checks](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                             |
| **WebView remote debugging** (DevTools relay, CDP) `:9222` | Off until started from the panel's pages; then `0.0.0.0`, unauthenticated                                                                                                                                                                                                     | Full access to the dashboard session while it runs.                                                                                                                                                                                                                                                                                                                                                                                |
| **Camera RTSP** `:8554`                                    | Every interface, unauthenticated. Open while the camera is on, which is off by default. From 1.1.0-rc2, a panel with a speaker also opens it for calls once it has connected to Panel Assistant, whatever the Camera setting, until you remove the panel from Panel Assistant | H.264 video, with optional room audio where microphone access is permitted. Capture requires a visible camera-in-use indicator. Enabling the Home Assistant camera entity asks for approval on the panel. **Configure** is a separate way to enable the camera. With the camera off, there is no picture. For calls, the panel plays the voice sent to it, and sends the room's sound only after someone presses **Answer** on it. |
| **Network ADB** `5555`                                     | Setting off by default, but a fresh USB install tries to open it. While on, open to the local network                                                                                                                                                                         | Android may also open paired Wireless debugging on a dynamic TLS port.                                                                                                                                                                                                                                                                                                                                                             |
| **Root helper** (abstract UNIX socket `@hapaneld-helper`)  | Only the ha-paneld app and root                                                                                                                                                                                                                                               | See [root helper](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Accessibility service**                                  | The app turns it on at every start                                                                                                                                                                                                                                            | Reads window content, captures keys and sends taps. Takes screenshots on Android 11 or newer. Handles limited HOME selection and the app's own update confirmation.                                                                                                                                                                                                                                                                |
| **`su` calls**                                             | Inside the app                                                                                                                                                                                                                                                                | The CPU governor is checked against a pattern, the Zigbee role against an allowlist.                                                                                                                                                                                                                                                                                                                                               |

## What the web service can do

While **REST API** is off, the web pages are read-only from another device.

- **Change the Home Assistant address**: this clears the stored credential unless the same save supplies a new one. It can interrupt the connection.
- **Play media**: any HTTP or HTTPS URL. HTTPS uses the platform trust store and normal hostname checks. With Panel Assistant 1.1 and the 1.1 panel app, the panel also trusts your own Home Assistant's certificate.
- **Change the profile**: saving, activating or rolling back can change hardware drivers and capabilities after a service restart.
- **Report diagnostics**: `GET /diag` returns device and capability information.
- **View and control the screen**: through root, the helper or the Accessibility service. Accessibility screenshots need Android 11 or newer.
- **Install components**: signer-pinned builds of ha-paneld or the minimal Home Assistant mobile app.
- **Install an APK**: other apps, from an uploaded file or an `https` link. It needs root or the helper. These apps have no signer pin, so check the signer shown before you install.
- **Back up and restore**: a full backup can carry configuration secrets. With root or the helper, it can include the Home Assistant mobile app login if you select it. Use the encrypted `.hpb` format.

## Browser checks

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) guards against cross-site requests (CSRF) and DNS rebinding.

- **Changes** (`POST`, `PUT`, `PATCH`, `DELETE`): a nonblank `Origin`, or `Referer` as the fallback, must match the request `Host`. If either is sent, a missing `Host` or an unreadable origin is refused. Requests with neither header pass, such as curl and Home Assistant `rest_command`.
- **Host check**: covers every HTTP method. Requests with no `Host` header pass, and so do these names. Others are refused, so use the panel's IP address instead.
  - IP addresses, `localhost` and `*.local` (mDNS).
  - The panel's own host name and device name, alone or with your network's search domain.
  - Names listed in `http_allowed_hosts`.
- **Active `GET`s** (capture, a subprocess, sampling or a network refresh): a `Sec-Fetch-Site` of `cross-site` or `same-site` is refused.
  - Otherwise, a supplied `Origin` or `Referer` must match.
  - Browser-shaped requests with none of those headers are refused. Automation without headers passes.
- **Ordinary `GET`s**: only the Host check applies.

## Root helper

- **Callers**: both ends check user IDs (`SO_PEERCRED`). The server must be root, and the client ha-paneld or root. An ordinary ADB shell is refused.
- **Commands**: ordinary commands are allowlisted and character-sanitised. One administrative command, open only to those callers, runs any program as root, within time and output limits.
- **Home Assistant mobile app login**: backup and restore are limited to an allowlisted package and fixed files.

## Downloads

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) downloads APKs over HTTPS only, including every redirect. A signer and package check then blocks a substituted APK, except with **Install an APK**.

For WebView updates, the HTTPS URL, version, checksum and signer hash are compiled into the app. An update you start runs only when the installed provider, signer, Android version, ABI and installation route are compatible.

## Profiles

Profile files are untrusted data. They can select only drivers compiled into ha-paneld. They cannot grant authority or carry shell commands, helper verbs, native code or scripting.

- **Panel Assistant 1.1**: **Check** validates the file but does not warn about risky settings. [Look for them](/reference/profiles/architecture/#before-you-save-or-activate) before you save, because saving can update every panel that follows the profile.
- **1.0 Profile page**: the preview highlights risky declarations. A save must match the exact YAML you previewed, and is stored as an immutable revision. You then activate that exact revision and hash.
- **Startup**: the app falls back to the last-known-good revision.
- **Hardware**: each driver validates its security-sensitive parameters. Declarations never replace live root, helper or hardware checks.

See [profile architecture](/reference/profiles/architecture/).
