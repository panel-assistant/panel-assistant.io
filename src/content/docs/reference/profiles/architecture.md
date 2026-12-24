---
title: Device-profile architecture
description: How the panel app resolves one immutable profile per service lifetime, matches panels, and keeps hardware knowledge separate from compiled drivers.
---

Each supported panel has one canonical profile that declares everything ha-paneld does specially for that hardware. Generic functional modules consume the resolved profile instead of hard-coding paths and quirks, so "what does ha-paneld do for this panel?" has one answer.

Profiles are versioned YAML documents loaded at runtime. ha-paneld ships immutable bundled profiles for the hardware maintained by the project, while administrators can inspect, fork, import and activate local revisions without rebuilding the Android app. Both sources pass through the same parser, validator, matcher and compiled driver catalogue. Runtime YAML keeps all of a panel's hardware knowledge in one place while separating it from the app's release cycle; compiled drivers remain the per-feature implementation axis.

For the author workflow, see [Runtime panel profiles](/reference/profiles/). For the document model, see [Profile format and compatibility](/reference/profiles/format/).

## Profile versus driver

A profile describes hardware facts and selects mechanisms. A driver implements a mechanism.

- **Profile**: panel identity, fingerprint rules, named firmware/model strategies, capability candidates, typed driver parameters, display/sensor/SoC metadata, inert reference links, update recommendations and access guidance.
- **Driver**: compiled code that probes or operates an Android API, device node, sysfs class, helper command or other bounded mechanism.

The split is a security and maintenance boundary. An imported profile can select only drivers known to the running core; it cannot contain executable code, shell commands, helper verbs, native libraries, ioctl payloads or a new protocol. HTTPS product and reference links are display-only and are never fetched or interpreted as provisioning input. Adding a genuinely new mechanism still requires a normal ha-paneld implementation and release. Once that mechanism exists in the catalogue, later panels can select it in YAML.

## One resolved profile per service lifetime

The foreground service resolves a profile once during startup, then supplies the same immutable result to sensors, hardware controllers, the HTTP UI and Panel Assistant entities. Profile activation is therefore restart-bound: hot-swapping selected fields would leave long-lived controllers, evdev listeners and Home Assistant entities disagreeing about the panel.

The native panel activation transaction, as exposed by the released 1.0 standalone **Profile** page, is:

1. Parse and validate untrusted YAML without changing runtime state.
2. Show the exact candidate hash, compatibility result, match result, risks and diff from the active revision.
3. Save an immutable inactive revision. Saving or importing never changes selection by itself.
4. On explicit activation, record the desired exact revision and generation, return the HTTP response, then restart the service.
5. Resolve and construct every controller from that revision.
6. Mark the activation healthy only after startup reaches the required health point.
7. If resolution or startup fails, or the service fails to come up, select the last-known-good revision and restart conservatively.

Note the ordering in step 4: the HTTP response is returned _before_ the restart, so the caller learns the outcome rather than losing the connection to it.

The panel app keeps local management available during profile failure. When no installed panel-specific profile can run, ha-paneld normally resolves the bundled `generic.yaml` fallback. If that bundled fallback is itself missing or corrupt, a capability-empty emergency contract keeps local management available without inventing hardware support.

In Panel Assistant 1.1, with the 1.1 panel app, Home Assistant holds the managed profile library. **Check** previews unsaved YAML on a selected panel. **Save profile** stores a library revision and can advance the revision followed by assigned panels. A panel override takes precedence over a shared type default. Delivery still goes through the panel's validation and restart-bound activation. **Recovery** is separate from the library, and a central assignment or default policy can override or prevent a recovery action.

## Sources and immutability

Bundled revisions live in the APK and cannot be edited or deleted. Editing one creates a complete local fork, so a local file never depends on hidden mutable state in the bundled copy. The bundled files are in the ha-paneld repository under [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

On the panel, imported revisions are stored by stable profile ID and the lowercase SHA-256 of their exact YAML. Preview tokens bind native import to the bytes that were inspected. Native catalogue generations prevent a stale operation from selecting a different revision after another administrator changes the catalogue.

The panel resolves either an explicitly pinned revision or an automatic match. Saving an inactive revision to the panel does not change selection.

## Matching

Automatic matching reads facts about the installed Android build: Android build model, build device, the vendor product-version property, and the Android build display ID (`ro.build.display.id`, matched as `build_display` in profile YAML). Panel app 1.1 adds more, such as board, hardware and OEM brand; the [format page](/reference/profiles/format/#match) lists them all. For boards that report the shared name `px30_evb`, 1.1 also looks at the installed packages, whether certain system files exist, and the screen size and density to tell the products apart. Matching does not write to hardware or run privileged commands.

Exact bundled product identities are evaluated before bundled reference-platform fallbacks such as `px30`, `rk3326`, `rk3566` and `rk3576`, because unrelated vendors can ship the same SoC. The resolver compares the highest matched group priority, then the profile priority; an exact tie fails closed to the bundled Generic profile (or the capability-empty emergency contract if that asset is unavailable). This two-level order lets one profile carry both an exact identity and a lower-priority compatibility fallback without its broad branch defeating another product's exact rule.

Local and community match rules never enter automatic selection, but they must still fit the panel: the panel refuses to activate a local profile whose rules do not match it. A local revision can override bundled detection only through explicit activation; once pinned, the panel keeps that exact revision rather than being reinterpreted by a later import.

In order, the resolver:

1. uses an explicitly pinned revision if there is one;
2. otherwise reads the match facts and collects the bundled profiles whose exact product identity or reference-platform fallback matches;
3. ranks the candidates by highest matched group priority, then by profile priority;
4. falls back to the bundled `generic.yaml` when nothing matches or the top candidates tie exactly;
5. falls back to the capability-empty emergency contract when the bundled Generic profile is missing or invalid.

Every uncertain outcome resolves downward, to Generic and then to the emergency contract, rather than guessing at hardware.

Named core-owned strategies can derive a small set of bounded values from those same facts, for example a product variant that changes the local model label or recommended density. The schema has no general scripting, arbitrary expressions or conditional patch section. Profiles can carry measured proximity calibration, including clear and near observations and a validated wave pattern. The runtime still checks the live source before using it.

## The rule that keeps profiles from being brittle

A profile declares **candidates and quirks**; the functional driver still runtime-probes whenever the platform exposes a reliable probe. The profile says where or how to look, while the probe says whether the interface is actually present and reachable.

Some facts cannot be discovered generically, so they remain explicit profile knowledge: the SoC model and CPU core class, a distinct button-backlight node, an evdev button mapping, firmware-specific sensor behaviour, a physical display PPI, or a known-good core-owned update artifact ID. The artifact's URL, version and signer hash stay compiled into the core rather than being supplied by YAML. Those facts carry evidence and compatibility responsibility when a profile is shared.

Consequences:

- **Generic is conservative.** Standard Android sensors, available CPU governors and other safe routes can be observed; relays, evdev buttons, vendor radios, climate chips and update artifacts remain absent until a reviewed profile declares them. Generic does try ordinary Android `su` where the panel offers it, for actions such as screenshots and CPU speed.
- **Declaration is not authority.** A root driver is unavailable when live `su`/helper checks fail.
- **Capabilities degrade rather than inventing success.** The UI and diagnostics distinguish a declaration from live availability and a missing authority route.
- **A profile never expands the helper protocol.** Root/helper commands remain compiled, authenticated, allowlisted and bounded independently of YAML.

## Generic passive draft

On the released 1.0 panel app, the **Profile** page of a panel running Generic can produce a draft built only from passive evidence, with **Generate device draft**. Draft generation reads the immutable fingerprint and bounded Android observations; it must not write hardware, change settings, run `su`, invoke the helper or perform exploratory active probes. The Panel Assistant 1.1 editor has no button for this; start there from the [minimal community example](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

The draft deliberately contains unknown/TODO values. Its purpose is to give a community author a safe, reproducible starting point, not to turn filenames and retail claims into asserted capabilities. See [Starting from Generic](/reference/profiles/#starting-from-generic).

## Schema and compatibility

The profile schema descriptor and driver catalogue are runtime-owned, typed contracts used for validation. The standalone 1.0 **Profile** page uses the schema for its editor hints. It does not list the drivers, but reports an unknown one when you select **Validate YAML**. In the Panel Assistant 1.1 editor, the selected panel supplies its schema and validates the YAML.

Normal unknown fields fail validation, required driver and recipe IDs must exist in the running core, and schema 2 is the sole accepted document format. Stored schema-1 panel revisions can still be identified, exported and deleted, but cannot activate or serve as rollback targets.

The profile's own content version is independent of the document schema. Installed profiles are revalidated after an app update, and an incompatible local revision cannot replace a healthy active profile.

## Risks highlighted before import

Validation identifies unusually consequential behaviour separately from ordinary metadata. The preview on the released 1.0 **Profile** page calls out root-controlled paths, relay or GPIO writes, evdev reads and grabs, recommended package-disable intents, legacy WebView artifact metadata, and a local profile that reuses a bundled profile's ID. These are review prompts, not permissions; activation still requires an exact confirmed revision and every driver still enforces its own parameter validation and live checks.

**Check** in the Panel Assistant 1.1 editor shows validation issues and the differences from the active profile, but not these warnings, so look for them in the YAML yourself before you save.

:::note
For the runtime trust boundaries around profile import, the root helper, `su` and the LAN HTTP surface, see the [security posture](/reference/security/).
:::
