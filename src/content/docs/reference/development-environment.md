---
title: Development environment
description: The toolchain that builds the panel app, the Docker and devcontainer routes, and what a fork needs to know about signing.
---

You do not need to build ha-paneld to use it: installing a panel fetches a signed release. This page is for contributors and anyone maintaining a fork. For a guided tour of the source, see the [code tour on DeepWiki](https://deepwiki.com/panel-assistant/android).

## Toolchain

The panel app is an Android app written in Kotlin and built with Gradle. It needs **JDK 17** and an Android SDK with **platform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 and CMake 3.22.1** (CMake and the NDK build the native LED driver). The Gradle wrapper pins the Gradle version, and dependency versions live in [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml).

A local build also needs Python 3 and a Linux computer with a 64-bit Intel or AMD processor. On macOS or Windows, use a container as described below.

With that toolchain installed locally:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

If you would rather not install anything but Docker, [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) builds a Docker image and runs Gradle inside it. Its Dockerfile lists the SDK packages included in the image. The APK lands in your working tree, the image is cached after the first build, and Gradle caches persist in a named Docker volume.

On an ARM computer, such as an Apple silicon Mac, use the devcontainer below instead, because this image lacks the Intel libraries that the Android build tools need there. Your container software must also be able to run Intel (x86-64) programs, for example through Rosetta.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

If you run the script from inside a container that talks to an outer Docker daemon, read the `HOST_WORKDIR` note in `build.sh`.

## Devcontainer

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) pins the same Android toolchain for VS Code, so the SDK and NDK never touch your own machine. Open the repository in VS Code, choose **Reopen in Container**, then run the Gradle commands above. On the main branch, the devcontainer uses JDK 17, the same version as CI.

## The root helper

Gradle builds and verifies both ABI-specific root helpers automatically before building the app. The app and helpers embed the same identity, derived from every helper source file, header and command definition, so a local app build cannot silently depend on stale privileged code.

## Measuring dashboard performance from a computer

The panel's own status page covers performance for everyday use; see [Performance](/manage/performance/). For a recorded comparison of a dashboard with and without the entity filter, measured from outside the panel, the repository has a collector script.

If the unfiltered dashboard overloads its own WebView, the in-page figures may stop changing. A collector script run from a computer polls the panel app's own performance interface instead, which belongs to the deprecated REST API (see the [control reference](/reference/api/#the-rest-api-is-deprecated)), so whole-panel CPU stays observable and, where root or the helper is available, so does a native probe of the Chromium renderer thread. It also records how old the last batch of browser measurements is; anything over 15 seconds is reported as stalled rather than treated as current.

The collector does not change your configuration. It never turns the entity filter on or off or rewrites it; its first request may create one private installation key in the panel app's internal state.

If **Entity filtering** is missing from the panel's **Configure** page, Panel Assistant 1.1 manages the filter from Home Assistant and has no switch to turn it off, so you cannot make this comparison on that panel.

With the 1.1 panel app, a panel that Panel Assistant 1.1 manages refuses the script with an HTTP 403 error unless **REST API** is on. While it is on, anyone on your network can use the API without a password, so turn it off again afterwards. The setting is under **Configure**, **System**, on the panel itself or on that panel's **Configure** page in Panel Assistant; the panel's web page opened from another computer cannot change it.

Select the same dashboard view and workload for both runs, change **Entity filtering** on the panel's **Configure** page, wait for the dashboard to reload, then run one command from a checkout of the [ha-paneld repository](https://github.com/panel-assistant/android) for each state:

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

Compare the two results:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

Each run defaults to three minutes, with a 30-second warm-up and polling every 10 seconds. `--pair-with` reuses an opaque comparison ID from the first result, so the comparison can reject a different physical panel, a different configured Home Assistant or dashboard, or a changed setting that affects the measurement, without recording those private values. It cannot detect a different view chosen by hand within the same dashboard, so keep the visible view and workload the same.

The collector rejects a run if the expected mode is not active, the filter revision or renderer generation changes, the build or configuration changes during collection, filtering falls back, or it keeps fewer than three samples, fewer than three whole-panel CPU samples or fewer than three native renderer CPU samples. It still writes the rejected result with the exact reasons, and it never overwrites an existing output file.

The JSON leaves out the panel's URL and ID, the Home Assistant URL and dashboard path, entity IDs, process names and the filter hash. The panel computes the opaque fingerprints with a private random 256-bit installation key that never leaves it, and the fingerprints are unique to one comparison pair, so separate measurements cannot be linked through them or used to guess a panel's name. A panel that cannot store the key refuses the measurement. The unfiltered entity count is the last synchronised count from the catalogue, not a live count recovered from the overloaded WebView, and is reported as unavailable when the catalogue is empty. Network and browser traffic counters are normalised to the intervals actually observed, so a missed poll cannot skew the comparison. Browser timing and traffic rates are left out of the summaries when stale, while CPU, memory, network and renderer figures from the panel app itself keep being collected.

## Signing

You do not need to configure signing to build and run ha-paneld. A checkout without signing configuration uses the committed `debug.keystore` for debug builds. If `keystore.properties` supplies signing configuration, debug builds use that key instead. Official releases are signed with the project's private release key, which is never in the repository.

Android refuses to update an installed app with an APK signed by a different key. Moving a panel between an official release, your own release key and a debug build therefore means uninstalling first. Before you do, make a full encrypted `.hpb` backup with **Download backup** under **Install → Backup & restore** and check the file was saved; uninstalling otherwise removes profiles, learned state and history.

In the 1.1 development builds, Panel Assistant checks how the panel turns off its screen. If it can identify the method, it activates the panel app as a device administrator only if that method can use Android's screen lock, even as a fallback.

Android blocks uninstallation while the app is an active device administrator. Older installations can still have this access even when the panel doesn't need it.

In Home Assistant, choose **Configure → Remove from this panel**. To uninstall over ADB instead, run the first command to release device administrator access, then the second to uninstall the app. Skip the first command if the app isn't an active device administrator.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

If `pm uninstall` returns `DELETE_FAILED_DEVICE_POLICY_MANAGER`, run the first command if you skipped it. Wait a second after the broadcast, then retry `pm uninstall`. Install the other build, then restore the backup from **Install → Restore**. See [Updates and recovery](/manage/updates-and-recovery/).

To sign your own builds consistently, copy [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) to `keystore.properties` and fill it in; with the file present, `assembleRelease` is release-signed. A fork that publishes tagged releases through GitHub Actions supplies the same key as repository secrets instead. It must also replace the official signing certificate's SHA-256 fingerprint with its own wherever the repository contains it, and change `RELEASE_REPOSITORY` in `.github/workflows/release.yml` to its own repository. The release workflow rejects an APK signed with any other key.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
Never commit `keystore.properties` or the `.jks` file (both are gitignored). Back up the keystore and its password: lose them and you can never publish an in-place update to your own builds again.
:::
