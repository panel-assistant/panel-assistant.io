---
title: Development environment
description: The toolchain that builds the panel app, the Docker and devcontainer routes, and what a fork needs to know about signing.
---

Build ha-paneld yourself only to contribute or to run a fork. To explore the source, see the [code tour on DeepWiki](https://deepwiki.com/panel-assistant/android).

If your panel has the official app, [switch it](#switch-between-the-official-app-and-your-own-build) to install your own build.

## Toolchain

On macOS or Windows, use [Docker](#docker) or the [devcontainer](#devcontainer). To build without one, use a Linux computer with a 64-bit Intel or AMD processor. Install:

- **JDK 17**
- Python 3
- An Android SDK with **platform 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 and CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

With Docker installed, the script in [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) runs the build in a container.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

To run the script inside a container that uses an outer Docker daemon, first read the `HOST_WORKDIR` note in `build.sh`.

On an ARM computer, such as an Apple silicon Mac, use the devcontainer instead. Your container software must be able to run Intel (x86-64) programs, for example through Rosetta.

## Devcontainer

Open the repository in VS Code, choose **Reopen in Container**, then run the commands under [Toolchain](#toolchain).

## Measuring dashboard performance from a computer

For everyday use, see [Performance](/manage/performance/). To compare a dashboard with and without the entity filter, use a checkout of the [ha-paneld repository](https://github.com/panel-assistant/android).

You cannot do this if **Entity filtering** is missing from the panel's **Configure** page. Panel Assistant 1.1 then manages the filter, with no off switch.

A panel with the 1.1 app that Panel Assistant 1.1 manages needs **REST API** on. Otherwise the script gets an HTTP 403 error. While **REST API** is on, anyone on your network can use the API without a password.

1. If your panel needs **REST API**, turn it on under **Configure**, **System**. Use the panel itself or Panel Assistant, not the panel's web page on another computer.
2. Turn on **Entity filtering** on the **Configure** page and wait for the dashboard to reload. Open the view to measure, then run this with your panel's address:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Turn off **Entity filtering** and wait for the dashboard to reload. The script cannot detect a different view, so keep the same view and workload, then run:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Compare the two results:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Set **Entity filtering** back to how you had it. If you turned on **REST API** for this, turn it off again.

Each run defaults to three minutes, with a 30-second warm-up and polling every 10 seconds. The script never overwrites an existing output file. Its first request may create a private installation key in the panel app.

A run is rejected if:

- the expected filter mode is not active, or filtering falls back;
- the filter revision, renderer generation, build or configuration changes during the run;
- it keeps fewer than three samples, three whole-panel CPU samples or three native renderer CPU samples.

The result file gives the exact reasons. The comparison can also reject a different panel, Home Assistant, dashboard or relevant setting.

Browser measurements more than 15 seconds old are reported as stalled and left out of the summaries.

The unfiltered entity count is the last synchronised count, not a live one.

The JSON leaves out panel and Home Assistant URLs, the panel ID, dashboard path and entity IDs.

## Signing

Debug builds need no signing setup. They use the committed `debug.keystore`, or your own key if `keystore.properties` supplies one. Official releases use the project's private key.

### Switch between the official app and your own build

Android refuses an update signed with a different key. Moving between an official release, your own release key and a debug build means uninstalling first.

1. Make a full encrypted `.hpb` backup with **Download backup** under **Install → Backup & restore**. Check the file was saved: uninstalling removes profiles, learned state and history.
2. Read your panel's section in [Before you remove ha-paneld](/manage/removal-risks/).

   On some panels, removal leaves no way back to Android Settings or network debugging. Reinstalling may then need a recovery route.

3. In Home Assistant, choose **Configure → Remove from this panel**. Do not restart the panel until the other build is installed.

   To uninstall over ADB instead, run both commands:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   The first releases device administrator access, which blocks uninstallation. Skip it if the app isn't an active device administrator. If `pm uninstall` returns `DELETE_FAILED_DEVICE_POLICY_MANAGER`, run the first command, wait a second, then retry.

4. Install the other build, then [restore the backup](/manage/updates-and-recovery/) from **Install → Restore**. The panel learns its entity catalogue and its proximity and ambient histories again.

To go back, repeat these steps with a new backup. For the official app, see [Reinstalling this panel](/manage/removal-risks/#reinstalling-this-panel).

### Sign your own builds

1. Create a key:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Copy [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) to `keystore.properties` and fill it in. `assembleRelease` is then release-signed.

A fork that publishes tagged releases through GitHub Actions must also:

- supply the same key as repository secrets instead of `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`;
- replace the official signing certificate's SHA-256 fingerprint with its own wherever the repository contains it (search for `ac619330`);
- change `RELEASE_REPOSITORY` in `.github/workflows/release.yml` to its own repository.

The release workflow rejects an APK signed with any other key.

:::danger
Never commit `keystore.properties` or the `.jks` file (both are gitignored). Back up the keystore and its password. Without them you can never update your own builds in place again.
:::
