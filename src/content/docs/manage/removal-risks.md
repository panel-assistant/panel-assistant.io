---
title: Before you remove ha-paneld
description: What removing ha-paneld from a panel does, which panels and firmware can be left without a way back to Android settings, and what to check first.
---

Is the panel dead? This removal needs a working panel. See [Replace a broken panel](/manage/replace-a-panel/) before you delete its entry.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Your panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
On some panels, removal leaves no way back to Android Settings or network debugging from the panel’s home screen. Reinstalling may then need a recovery route, such as a vendor account or a computer connected by USB.
:::

1. Read the section for your panel: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) or [other panels](#other-panels).
2. [Download a backup](/manage/install-safety/#backed-up-before-app-updates). Uninstalling deletes ha-paneld’s settings from the panel.
3. In Home Assistant, open **Settings → Devices & services → Panel Assistant** and select **Configure** for the panel. Choose **Remove from this panel** (**Remove ha-paneld from this panel** in 0.9).
4. Read the warning, then submit the form.

Successful removal deletes the panel from Home Assistant. To remove Panel Assistant as well, see [Removing the integration](#removing-the-integration).

Do not restart the panel after removal while you still need debugging, for example to reinstall. The panel’s firmware may turn it off.

The panel’s device page also has a **Remove from this panel** button. Nothing changes until you [confirm the Repair](/home-assistant/repairs/#remove-panel-assistant-from-panel) under **Settings → System → Repairs**.

In 1.0.7 the Repair is titled **Remove Panel Assistant from &lt;panel&gt;**. In the 1.1 prerelease it is **Confirm removal of Panel Assistant from &lt;panel&gt;**.

Deleting the panel’s entry in Home Assistant leaves ha-paneld installed. Before deleting the entry, use the removal option described above to remove the app.

If you have already deleted the entry, add the panel again in Home Assistant, then use the removal option described above.

## Find your firmware version

Select **Visit** on the panel’s device page in Home Assistant, then open **Dashboard** and look for _Firmware_. On a Sonoff, use that number, such as 4.0.12, not _Product version_.

On a Shelly Wall Display, _Firmware_ is Shelly’s version number from panel app 1.1.0-rc2. In older versions it is not. On an X2i, open **Settings → General → About Device** in Shelly’s own Settings app and read **FW Version**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

The eWeLink home screen has no way into Android Settings. What to do depends on the [firmware version](/hardware/panels/sonoff/#firmware-quirks-by-version).

**Firmware 4.0.0 and later**

1. Open F-Droid from the panel’s menu and install an app launcher: an app that lists the panel’s other apps.
2. Open the launcher from the same menu and check that it opens Android Settings. If not, try another before you remove ha-paneld.

**Firmware below 4.0.0**

There is no app store and no way into Android Settings from the panel.

- **Linked to eWeLink:** before removal, update the panel in eWeLink to 4.0.0 or later, then follow the steps above. If you removed ha-paneld without updating, use the eWeLink phone app to turn debugging back on. Tap _Device ID_ in the panel’s device settings until _Developer mode_ appears, then turn on ADB there.
- **Not linked, or _Developer mode_ never appears:** the remaining route is a recovery boot with a computer connected by USB. **This erases the panel’s apps and settings.** It also puts back the recovery partition’s firmware, often an older version.

Linking a panel to an account later may not work. For recovery steps, see [Gaining adb and root access](/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

The Shelly home screen has no way into Android Settings.

- **X2i:** developer options unlocked from the Shelly Settings app on earlier firmware. An owner reports that this no longer works on 2.8.4: see [unlocking developer mode](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Other Wall Display models:** no such route has been confirmed. Treat removal as one way unless you know how to turn debugging back on.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

To open developer options, tap the version number seven times in the panel’s Settings app. Debugging over USB works through the diagnostics app: see [Gaining adb and root access](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Network debugging needs that USB step again if it was switched off.

</div>

## Other panels

<div class="removal-make" data-make="other">

Before you remove ha-paneld, confirm how to turn debugging back on. If that needs Android Settings, check that the panel’s own home screen or another launcher can open it.

</div>

## Opening Android Settings from ha-paneld

While ha-paneld is installed, it can open Android Settings even if the vendor’s home screen cannot. This stops once ha-paneld is removed.

1. Swipe up from the bottom edge to show ha-paneld’s navigation bar, if it is hidden.
2. If there is no bar or no **Launcher** button, open **Configure** on ha-paneld’s own page. Set **Navbar mode** to **Always on**.
3. Tap **Launcher**, the button with the Android robot.
4. Tap **Settings**. If another launcher opened, look for Settings there.

If the vendor’s home screen opens, set **Launcher app** on **Configure** back to its automatic choice.

If the dashboard comes back by itself, open the advanced settings on **Configure**. Turn off **Lock Android to dashboard** (**Kiosk lock** before 0.9.6).

On a Shelly Wall Display this needs ha-paneld 0.9.9 or later. It is checked only on an X2i.

If you cannot reach Android Settings this way, do not uninstall ha-paneld by hand.

## What removal does

1. Panel Assistant tries to restore the panel’s own launcher and re-enable the vendor apps it switched off.
2. If the home screen has not gone back to another launcher, it stops before uninstalling. Some vendor apps or settings may already have changed.
3. It tries to restore the vendor and display settings it changed during installation. If that fails, it can still uninstall ha-paneld.
4. It checks the home screen again, then uninstalls ha-paneld.

From 1.1.0-rc2, removal also undoes a browser engine update installed with panel app 1.1.0-rc2 or later. Any other stays on the panel. The panel’s own firmware may turn network debugging off later, including after a restart.

If removal stops partway through, follow the error’s instructions before trying again.

## Reinstalling this panel

1. Get debugging back: see your panel’s section above and [Prepare a panel](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Follow [Add a panel](/install/installing-ha-paneld/).
3. [Restore your settings](/manage/install-safety/#backed-up-before-app-updates) from the backup you downloaded.

Panel Assistant 1.0 deletes its backups on removal. Panel Assistant 1.1 keeps its backups of a removed panel for 30 days.

In 1.1, an administrator can restore one after you add the panel again. In the Panel Assistant sidebar, open **All panels**, **Backups**, **Restore from another panel**.

## Removing the integration

1. Remove ha-paneld from every panel first. Uninstalling the integration leaves the app on panels.
2. In Panel Assistant 1.1, open **Backups** in the Panel Assistant sidebar and delete any you do not want. With no panels left, this sidebar entry disappears after a restart.
3. On Home Assistant 2026.11 or newer, open Panel Assistant in **Settings**, **Marketplace** and choose **Uninstall** from its three-dot menu. On older versions, open it in HACS and choose **Remove** from that menu.
4. Restart Home Assistant.

Some settings files and any backups you kept stay in Home Assistant’s configuration folder. You can delete the **Panel Assistant** user that version 1.1 may have created.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Unknown panel';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, firmware ${fw}` : name;
    let verdict = 'See the section for your panel below.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'This firmware has F-Droid in its menu: before you remove ha-paneld, install an app launcher from it and check that the launcher opens Android Settings.'
          : 'This firmware has no way into Android Settings from the panel. Getting debugging back needs the eWeLink phone app with the panel already linked to an account, or a recovery boot with a computer, which erases the panel. If it is linked, update it to 4.0.0 or later first.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
