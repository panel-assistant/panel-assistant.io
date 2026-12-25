---
title: Runtime panel profiles
description: Write, test and activate a profile for a model of Android wall panel.
sidebar:
  label: Overview
  order: 0
---

A profile is a YAML text file. It tells the panel app, ha-paneld, how to recognise a panel model and which built-in drivers to allow.

- **Panel Assistant 1.1 with the 1.1 panel app:** [use the Profiles editor in Home Assistant](#panel-assistant-11).
- **Panel app 1.0:** [use the panel's Profile page](#panel-app-10).

To see your panel app version, open `http://<panel-ip>:8888/diag` and read the `ha-paneld` line.

Read the [testing checklist](/reference/profiles/testing/) first. Someone must be at the panel for every hardware or package test.

## Panel Assistant 1.1

1. In Home Assistant, open **All panels** → **Profiles**.
2. Start your profile. Do not paste over the profile shown when the page opens; it may be in use.
   - **New:** select **New profile**, then replace the starter text with your YAML or an [example](#examples).
   - **Changing an existing one:** open it, select **Edit a copy**, then change the copy. Find the setting to change in the [format reference](/reference/profiles/format/#fields).
3. Under **Check on**, choose the panel, then select **Check**. Review the validation and comparison; nothing changes yet.
4. Saving a change to a shared profile can update every panel assigned to it, including offline ones when they reconnect.

   Select **Save profile** to store it in Home Assistant. A new or copied profile needs an assignment before a panel uses it.

5. With someone at the panel, use the **Try on** button that names it to test your new or copied profile.
6. When the app returns, check the running revision and capabilities.

To go back, find the panel under **Your panels** and choose **Automatic**, or the profile it used before. **Roll back to last working profile**, under **Recovery**, stays off while the panel has a profile you chose for it.

## Panel app 1.0

1. Open the panel's device page in Home Assistant, select **Visit**, then open **Profile**. Or use the panel's reported HTTP port, by default `http://<panel-ip>:8888/profiles`.
2. If ha-paneld recognises the panel, select **Export** to keep the active profile, then **Fork** to make an editable copy. If the panel uses **Generic**, follow [Starting from Generic](#starting-from-generic).
3. Use the [format reference](/reference/profiles/format/) to add a stable lowercase ID, a version, provenance and compatibility details. Begin with exact [matching](#matching) rules.
4. Use **Import** and **Validate YAML** to preview it. Review the validation issues, the risk labels and the differences from the active profile, including match rules, drivers and hardware paths.
5. Select **Save revision**. The saved revision stays inactive and cannot be edited.
6. With someone at the panel, select **Activate** and confirm the exact revision. The panel app restarts.
7. Check the active revision, capabilities and Home Assistant entities, then test **Rollback**. A failed activation can return the panel to its last-known-good revision.

## Starting from Generic

`Generic` is the fallback for a panel ha-paneld does not recognise. It uses ordinary Android checks and safe probes. It does not assume vendor hardware such as relays, buttons or radios.

1. On the 1.0 **Profile** page, select **Generate device draft**. It records the panel's fingerprint and marks unknown values.
2. The draft opens read-only. Select **Copy draft to edit**.
3. Add an ID with an author or organisation prefix, such as `org.example.wallpanel-x1`. Add the version, author, source, licence, maturity level, tested firmware range and known limitations.
4. [Match](/reference/profiles/format/#match-rules) the exact vendor model or product version. Avoid chip names such as `px30`, `rk3326`, `rk3566` or `rk3576`, which unrelated panels may share.
5. Leave unknown hardware absent or marked unknown. A filename, shop listing or kernel driver does not prove the hardware exists.
6. Add one capability at a time, with evidence from the [test stages](/reference/profiles/testing/#staged-test-sequence). Take each through steps 4 to 7 of [Panel app 1.0](#panel-app-10) before adding the next.

Before sharing a draft or report, remove panel names, addresses, Home Assistant details, credentials and dashboard content. See [privacy and redaction](/reference/profiles/sharing/#privacy-and-redaction).

## Examples

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) is a starting point for a fictional panel. Change its ID, provenance, fingerprint, tested firmware and limitations before checking it.
- [Bundled profiles](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) are complete examples. Do not copy their privileged drivers or update artifacts without hardware evidence.
- [Community profiles](/reference/profiles/community/) are files you import yourself. That page says what to check before you use one.

## What a profile can do

A profile can set matching rules, hardware facts, firmware variants, display recommendations and parameters for drivers already in ha-paneld.

A profile cannot add executable code, shell commands, helper-daemon verbs, kernel ioctls, native libraries or a new hardware protocol.

A profile does not grant root or install the root helper. A privileged driver stays unavailable unless the access it needs works on the running panel.

Do not root a panel just to satisfy a profile. Dashboards, pairing and ordinary Android controls work without [root access](/hardware/guides/root-access/).

## Matching

A wrong match can select an unsuitable driver. Use the most exact rule you can:

1. a vendor model or codename unique to the product;
2. an exact product-version format or tightly anchored prefix;
3. a combination of independent build fields;
4. a broad chip or reference-platform name, only as a deliberate fallback.

Give each exact group a higher priority than its broad fallback. Group priority is compared first, then profile priority. A tie between bundled profiles falls back to Generic.

The panel never picks an imported or community profile automatically. On a standalone panel, activate it yourself. A managed panel follows its assigned profile or the shared default that applies to it.

## Profile states on the panel

| State                       | Meaning                                                               |
| --------------------------- | --------------------------------------------------------------------- |
| **Bundled**                 | Shipped with ha-paneld and read-only. You can export or fork it.      |
| **Local inactive revision** | Saved on this panel, but not in use.                                  |
| **Pending**                 | Accepted for activation while the service restarts.                   |
| **Active**                  | In use by the panel.                                                  |
| **Last-known-good**         | The previous proven selection, kept for recovery and manual rollback. |
| **Auto-rolled-back**        | Failed activation and was replaced by the last-known-good revision.   |

**Use automatic** returns a pinned panel to bundled matching at the next controlled restart.

Do not remove an active or last-known-good revision until another valid recovery path exists.

## Updating an installed profile

1. Increase the profile version when hardware knowledge or behaviour changes.
2. Compare the update with the active revision and read the compatibility report before saving. In Panel Assistant 1.1, saving a shared profile can update its assigned panels automatically.
3. Repeat the relevant [testing stages](/reference/profiles/testing/#staged-test-sequence) after even a small change to any of these:
   - matching, privileged drivers or paths;
   - firmware variants, packages, recipes or update artifacts.

ha-paneld checks installed profiles again after an app update. A profile cannot become active if it needs a newer app, an unavailable driver or an unsupported schema.
