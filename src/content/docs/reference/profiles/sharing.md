---
title: Sharing and contributing profiles
description: How to share a panel profile, check one before you use it, and propose one for the panel app.
---

## Share your profile

1. Get the complete YAML text of the version you are sharing:
   - In 1.0, use **Export** on the **Profile** page.
   - In Panel Assistant 1.1, open it under **All panels** → **Profiles** and copy all the text.
2. [Fill in the metadata](#metadata-to-fill-in).
3. Write a short README or post naming the tested hardware and firmware.
4. Add your [staged test results](/reference/profiles/testing/) and redacted passive diagnostics. See [what to record](/reference/profiles/testing/#what-to-record).
5. [Remove private details](#privacy-and-redaction) from every file before you post.

Do not embed APKs, native libraries, shell scripts, firmware blobs, credentials or private diagnostic archives in a profile. Contribute a new driver to ha-paneld, the panel app, separately. A profile can require it once a released version includes it.

## Privacy and redaction

Remove:

- panel names, panel IDs and room names;
- IP addresses, including public IPv6, and MAC addresses;
- Wi-Fi SSIDs or credentials;
- MQTT hostnames, usernames and passwords;
- Home Assistant URLs, tokens, entity state and dashboard content;
- private package or application data;
- serial numbers or vendor identifiers unique to one device, unless strictly required and knowingly disclosed.

Keep the build model, build device, Android version, ABI, vendor product-version and hardware paths. They usually help matching. Review even a sanitised report before posting.

## Check a profile before you use it

The project does not support or endorse a profile just because someone posted it. A signature does not show that it suits your panel. A maturity label such as `verified` describes test evidence, not a trusted signature.

1. Check that the [match rules](/reference/profiles/format/#match) identify your product, not only its chip (SoC).
2. Check [drivers](/reference/profiles/format/#capabilities-and-compiled-drivers), authority requirements, filesystem and device paths, package recommendations and core-owned update artifact IDs.
3. Verify the author, source, licence and the publisher's file hash.
4. Keep a known-good revision, and make sure a managed assignment or default will allow rolling back to it.
5. Preview, validate and compare it with the active revision on the target panel.
6. Save and use it as below, with someone at the panel for the first test.

The [community profile steps](/reference/profiles/community/#trying-a-community-profile-safely) show how to load the file and go back.

**In 1.0:** on the **Profile** page, save locally and activate only the exact revision you inspected.

**In Panel Assistant 1.1, with the 1.1 panel app:**

1. Open **All panels** → **Profiles**, choose the target under **Check on**, then select **Check**.
2. For a first test, use **New profile** or **Edit a copy**. Saving an update to a shared profile can update its assigned panels automatically, including offline panels when they reconnect.
3. Select **Save profile**, then assign the profile to that one panel.

## Metadata to fill in

- stable profile ID and profile content version;
- panel family and model in plain words;
- author or maintaining organisation;
- `metadata.source`: the profile's home page;
- `metadata.links`: optional product, vendor, community or reference pages;
- a licence that permits redistribution;
- maturity, from the table below;
- exact models, Android builds and firmware versions tested, and important untested variants;
- limitations, reduced capabilities and recovery notes;
- sources for hardware facts that are not obvious or cannot be probed at runtime.

Links must use HTTPS. The [format reference](/reference/profiles/format/#metadata-and-requires) lists the exact fields.

| Maturity       | Use it when                                                                                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `draft`        | The file comes mainly from [Generic](/reference/profiles/#starting-from-generic), or from firmware or retail evidence. |
| `experimental` | It has run on hardware, but important controls or firmware variants are unverified.                                    |
| `verified`     | The claimed behaviour was exercised on the stated hardware, with rollback and recovery evidence.                       |

Record a guess as a limitation, never as a capability.

## Propose a profile for the panel app

A bundled profile ships with ha-paneld and cannot be edited in the installed app. Popularity or a valid file is not enough. Include everything you would [share](#share-your-profile), plus:

- an exact-before-broad matching corpus with positive and near-miss fixtures;
- schema and cross-profile capability-invariant coverage;
- evidence for every privileged path, selected core-owned update artifact and hardware fact the app cannot detect;
- evidence that the profile degrades safely;
- validation on each claimed firmware family, or explicit variants or limitations where coverage is incomplete;
- attended testing of user-visible hardware, rollback and never-blank behaviour;
- a public hardware page covering SoC/ABI, display, sensors, LEDs, relays, buttons, radios, authority and deployment method;
- updates to the supported-hardware index and both panel-hardware issue-template lists;
- public firmware download or archive information where legally redistributable, but no firmware blobs;
- release notes stating setup impact and any action for existing installations.

A profile may stay at `draft` or `experimental` maturity until physical evidence exists.

## Maintain a shared profile

- Publish every change under a [new content version](/reference/profiles/format/#identity-and-versions). Never alter a published release.
- Keep old files and hashes.
- State matching, driver, authority and default changes prominently. Keep metadata-only corrections distinct from changes in behaviour.
- Test on the oldest ha-paneld version you claim, and again after core schema or driver changes.
- If you stop maintaining it, say so in the source metadata and narrow the tested firmware range.
