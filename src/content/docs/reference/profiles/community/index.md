---
title: Community panel profiles
description: Profiles supplied by the community for panels the panel app does not bundle, how to import one safely, and how to enable a camera a profile does not declare.
sidebar:
  label: Overview
  order: 0
---

This is a catalogue of community-supplied profiles that are not bundled with ha-paneld. Listing a profile here is not a claim that ha-paneld runs on the named retail hardware as sold. Each profile may describe a particular reflash, firmware modification or single reported installation rather than the manufacturer's stock software.

Community profiles do not enter the panel app’s automatic bundled matching. Download the individual YAML file and inspect its source, tested firmware and limitations. Use the steps below for your version.

Before saving, make sure that every predicate in one complete match group agrees with the panel's immutable device facts. A matching name alone is insufficient. The 1.0 preview warns when the profile is intended for different hardware. **Check** in Panel Assistant 1.1 does not, so compare the match rules with the panel yourself.

Native activation hard-checks that identity and rejects unsafe touchscreen grabs, but it does not preflight every live privilege route. After the controlled restart, the running capability-specific drivers probe their interfaces and authority when initialised or used; unavailable capabilities stay unavailable, and startup health determines whether the candidate remains active or rolls back. Never treat a successful check, import or activation as proof that every declared capability works.

## Trying a community profile safely

**Released panel app 1.0**

1. Open the panel's device page in Home Assistant, select **Visit**, then open **Profile**. Export the active revision and make a current full panel backup. If you connect directly, use the panel's reported HTTP port (`http://<panel-ip>:8888/profiles` with the default port).
2. Download and inspect the YAML. Confirm that its exact firmware and modification assumptions describe the panel in front of you.
3. Use **Import** and **Validate YAML** on the **Profile** page. Do not continue if the identity match is incomplete, a required compiled driver is missing or an unsafe input mapping is reported. Validation does not prove live hardware authority.
4. Use **Save revision** to store an inactive local revision. Saving leaves the running profile unchanged.
5. Test and use **Activate** only while somebody can see and touch the panel, following the [profile testing checklist](/reference/profiles/testing/). Activation is tied to the exact profile ID, revision and content hash.
6. After restart, inspect the live capability results and confirm the active revision, expected controls and Home Assistant entities. An unavailable route must remain unavailable rather than being treated as successful. Exercise **Rollback** before relying on the profile unattended. Failed startup health can return the panel to the last-known-good revision automatically.

In the standalone 1.0 workflow, **Use automatic** returns the panel to bundled matching or Generic.

**Panel Assistant 1.1 with the 1.1 panel app**

1. Make a current full panel backup and retain the exact active and candidate YAML. In Home Assistant, open **All panels** → **Profiles**. Select **New profile** and replace the text in the editor with the inspected YAML. Choose the target under **Check on** and select **Check**. Apply the same identity, compatibility and input checks before saving.
2. Select **Save profile** to store an independent profile in the library. If you edit a shared profile instead, saving can update the panels assigned to it.
3. With someone physically present, use the **Try on** button that names the test panel. Confirm the running revision, capabilities and entities after the app returns.
4. To go back, find the panel under **Your panels** and choose **Automatic**, or the profile it used before. **Roll back to last working profile**, under **Recovery**, stays off while the panel has a profile you chose for it. With someone still at the panel, test going back before relying on the profile unattended.

## Enabling the camera on a panel whose profile does not declare one

The camera is offered on any panel that has one: a camera the profile declares with `hardware.camera`, or a camera Android enumerates on a panel whose profile says nothing. A board with working camera hardware therefore usually needs no profile entry at all, and the Camera group appears in **Configure** without anybody editing YAML.

Three things can still leave it absent, and the Camera card in **Configure** names which one applies rather than disappearing:

- **The profile suppresses it.** `hardware.camera: false` is a deliberate third state, not the same as omitting the key: it says the enumerated device is not a usable room camera, such as an HDMI capture input. Remove the line, or set it to `true`, to offer the camera.
- **Android enumerated no camera.** If the panel does have one, declare `hardware.camera: true` in its profile. A declaration outranks an empty enumeration, so this is also the fix when the camera service is present but the enumeration is unreliable.
- **The enumeration has not answered yet.** This is not a statement about the hardware. Wait a few seconds and reload Configure; nothing needs editing.

Declaring a camera the board does not expose is safe rather than harmful. A lightweight runtime probe reads Android's camera identifier list for capability reporting; a declared camera is still offered, and a board without one refuses an open with a classified `no_camera_id` fault whose action says the profile is wrong. It does not destabilise the panel.

One requirement travels with the flag. Camera use fails closed unless the panel can show the room that it is open, and while the screen is off that means an off-display route. For capture while the screen is off, provide a working LED indication route. While the screen is lit, the on-screen indicator can satisfy the requirement without an LED. Set `hardware.camera_lens_offset_px` so that indicator sits under the lens rather than beside it.

Everything else about the camera is unchanged by the flag: it stays off until enabled, the switch is never a suggested default, and turning it on through the Home Assistant camera entity asks for approval on the panel's own screen. The Camera setting in Configure is a separate owner configuration path.

## Catalogue

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (alongside `community-amazon-echo-show-lineageos18.yaml` for `checkers`, `cronos` and `crown`, and `community-amazon-echo-spot-lineageos18.yaml` for ambient-light-only Echo Spot `rook`, both in Panel Assistant 1.1): drafts for owner-installed LineageOS 18.1 on MT8163 Echo Show 5 / 8 and Echo Spot units. Stock Fire OS is unsupported. Unlocking, flashing and ROM maintenance are outside the project’s scope. See the [profile-specific evidence notes](/reference/profiles/community/echo-show-5-gen2/).
  - The linked `cronos` draft needs the 1.1 panel app. On 1.0, use the [1.0 version of the `cronos` draft](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), which uses `brightness-zero` screen-off and predates the LineageOS guards and zero-root posture. It matches only if Android reports the model as `AMZN Echo Show 5 (2nd Generation)`, including the `AMZN` prefix.
  - In Panel Assistant 1.1, all three drafts require `ro.product.system.device` plus a LineageOS build identity (so stock Fire OS never matches), run in zero-root posture using Android `AccessibilityService` without app-level `su`, default screen-off to `brightness-zero` until live bench testing confirms `accessibility-lock` touch-wake vs volume-button wake, set `dashboard_zoom: 85` on `cronos`, suppress proximity probing on `rook` (TI `OPT3001` ALS-only), and keep the Show 5/8 camera privacy shutter switch read-only.
- `community-jbl-link-view.yaml` (in Panel Assistant 1.1): a draft for owner-provisioned JBL Link View (`opal`) units running Android Things 8.1 (`OIMK.211005.001`). Disambiguates `iot_msm8x53_som` via `ro.oem.product.brand=JBL` so it never collides with Lenovo Smart Display 8/10, uses brightness-zero screen-off, and records the `com.google.android.things.sparrow.oem` keep-list and `mixer_paths.xml` gain notes. Unlocking, EDL and flashing are outside the project’s scope. See the [profile-specific evidence notes](/reference/profiles/community/jbl-link-view/).
- `community-lenovo-smart-clock-2.yaml` (in Panel Assistant 1.1): a draft for owner-provisioned Lenovo Smart Clock 2 (`CD-24502F`, `Helios`) units running stock Android 10 Go. Targets a non-root 32-bit `armeabi-v7a` launcher/kiosk setup with low-RAM, vendor-package and API-29 WebView notes. Unlocking, BROM/EDL and flashing are outside the project’s scope. See the [profile-specific evidence notes](/reference/profiles/community/lenovo-smart-clock-2/).
- `community-lenovo-smart-display-8-10.yaml` and `community-lenovo-smart-display-7.yaml` (in Panel Assistant 1.1, under [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)): drafts for owner-provisioned Lenovo Smart Display 8/10 (`amber`/`blueberry`, Android Things `OIMK`) and 7 (`ivy`, `OIMC` only; the draft does not match the community `ivy-aosp81` system). Pure 32-bit `armeabi-v7a`, `brightness-zero` screen-off and explicit keep-list for `com.google.android.things.sparrow.oem`; Panel Assistant ships zero unlock or flashing tooling. See the [profile-specific evidence notes](/reference/profiles/community/lenovo-smart-display/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): a draft for owner-installed LineageOS 15.1 (Android 8.1) on the Lenovo ThinkSmart View. It matches `lenovo starview` / `starfire` and selects `KEYCODE_SLEEP` Android sleep because brightness zero remains visibly lit. It records that touch does not wake the panel while a volume button does, and notes the contributor's confirmation that Home Assistant can dim it, turn it fully off and wake it again. See the [profile-specific evidence notes](/reference/profiles/community/lenovo-thinksmart-view/).
  - The linked draft (`0.4.1`) needs the 1.1 panel app and adds the `ro.lineage.device=starfire` guard so stock Lenovo firmware never matches. On 1.0, use the [`0.3.0` draft](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): a draft for one contributor's 5.5-inch Sunworld YC-SM55P on the Portworld P76S01 board (also used in the 8-inch YC-SM08P and its Wiren Board, ALLNET and herry-24 rebrands). The profile records the firmware-backed RK3576S identity and conservative Android control routes, while leaving optional sensors and camera hardware disabled until physical testing. Its generic Rockchip build identity is not safe for automatic selection. See the [profile-specific evidence notes](/reference/profiles/community/sunworld-yc-sm55p/).
  - Since panel app 1.0.10, the bundled `sunworld-p76s01` profile matches the `P76S01-` build display prefix across both YC-SM55P and YC-SM08P, so try that first. In 1.1, the bundled profile also reads the motion sensor at `/sys/ex_ctl/human`, where one is fitted, and trims trailing NUL bytes from it.
  - The linked draft needs the 1.1 panel app. On 1.0, use [revision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
- `community-aqara-magicpad-s1.yaml` and `community-aqara-magicpad-s1-pro.yaml` (in Panel Assistant 1.1, under `docs/profiles/unofficial/`): cordoned-off owner-provisioned drafts for the Aqara MagicPad S1 (`lumi.controller.a4acn1`, Allwinner R311, Android 8.1, `armeabi-v7a` only, inverted `Si1151` `TYPE_PROXIMITY`, UART `EFR32MG21` on `/dev/ttyS2`, no relays) and MagicPad S1 Pro (`lumi.controller.acn002` / `AIP10A`, MediaTek MT8788, Android 9, `arm64-v8a` + `armeabi-v7a`, inverted `STK3x1x`/`EPL2219` `TYPE_PROXIMITY`, no Zigbee radio or relays). Stock units expose no user-facing ADB toggle and require owner-side FEL (S1) or MediaTek BROM/fastboot (S1 Pro) provisioning outside Panel Assistant's scope.
- [`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml): a draft for a Raspberry Pi 4 running KonstaKANG LineageOS (Android 16) with a separately bought touchscreen. Touch wakes the screen only after you add an Android input configuration file for that touchscreen.
- [`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml): a draft for the RK3566, Android 11 version of the [Portworld YC-SM10P](/hardware/panels/portworld/yc-sm10p/). It needs root that apps can use.

For the profile format, trust boundary and contribution requirements, see the [runtime profile guide](/reference/profiles/), [format reference](/reference/profiles/format/), [testing checklist](/reference/profiles/testing/) and [sharing guide](/reference/profiles/sharing/).
