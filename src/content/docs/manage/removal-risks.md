---
title: Before you remove ha-paneld
description: What removing ha-paneld from a panel does, which panels and firmware can be left without a way back to Android settings, and what to check first.
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Your panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

To remove ha-paneld, open the panel’s **Configure** menu in Home Assistant, choose **Remove from this panel** and read the warning before you submit the form. Panel Assistant 0.9 calls this option **Remove ha-paneld from this panel**. On some panels, removal leaves no way back to Android Settings or to network debugging from the panel’s home screen. You may need the vendor’s recovery route before you can reinstall Panel Assistant, such as signing in to a vendor account or connecting a computer by USB.

Successful removal deletes the panel from Home Assistant. The panel’s device page also has a **Remove from this panel** button. Pressing it creates a pending removal request under **Settings → System → Repairs** and leaves the panel as it is. In Panel Assistant 1.0.7, the Repair is titled **Remove Panel Assistant from &lt;panel&gt;**. In the 1.1 prerelease, it is titled **Confirm removal of Panel Assistant from &lt;panel&gt;**. To withdraw the request, choose **Keep Panel Assistant** in the Repair menu. To proceed, choose **Remove Panel Assistant**, read the warning and select **Submit**. If the Repair asks you to allow Home Assistant on the panel, follow the prompts and confirm removal again when the confirmation form returns.

Deleting the panel’s entry in Home Assistant leaves ha-paneld installed. Before deleting the entry, use the removal option described above to remove the app.

If you have already deleted the entry, add the panel again in Home Assistant, then use the removal option described above.

Is the panel dead? This removal needs a working panel. See [Replace a broken panel](/manage/replace-a-panel/) before you delete its entry.

Read the section for your panel before you confirm.

## What removal does

1. Panel Assistant tries to give the home screen back to the panel’s own launcher and re-enable the vendor apps it switched off.
2. Before uninstalling, Panel Assistant checks that another launcher holds the home screen. If hand-back fails, Panel Assistant stops before uninstalling. Some vendor apps or settings may already have changed.
3. Panel Assistant tries to restore the vendor and display settings it applied during installation. If it cannot restore those settings, it logs a warning and can still uninstall ha-paneld. Panel Assistant checks again that another launcher holds the home screen immediately before uninstalling. Uninstalling deletes ha-paneld’s settings from the panel.
4. Successful removal also deletes the panel’s entry from Home Assistant.

Panel Assistant leaves network debugging and any browser engine update as they are, but the panel’s own firmware may turn debugging off later. To remove Panel Assistant from Home Assistant as well, see [Removing the integration](#removing-the-integration).

If removal stops partway through, follow the error’s instructions before trying again. Panel Assistant checks the panel’s current state on the next attempt.

## Reinstalling this panel

First get debugging back using the section for your panel below and [Prepare a panel](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Then follow [Add a panel](/install/installing-ha-paneld/) to install Panel Assistant again. Removal deletes the app’s settings, and reinstalling does not bring them back by itself. Before you remove the app, [download a backup yourself](/manage/install-safety/#backed-up-before-app-updates).

Panel Assistant 1.1 also keeps any backups it holds for a removed panel for 30 days. After you add the panel again, an administrator can open **All panels**, **Backups** in the Panel Assistant sidebar and choose one under **Restore from another panel**. Panel Assistant 1.0 deletes its backups when the panel is removed.

## Why a panel can get stuck

If Network ADB persistence is enabled and supported, ha-paneld can restore it after a restart. After removal that support is gone, and the vendor firmware may turn debugging off, including after a restart.

If network debugging turns off, the way to restore it depends on your panel and firmware. Opening Android Settings can be part of that route. Some panels need a vendor app or a USB connection.

## Opening Android Settings from ha-paneld

While ha-paneld is installed, it can open Android Settings even if the vendor’s home screen cannot. This still works after you give the home screen back, and stops working once ha-paneld is removed.

1. On the panel, find ha-paneld’s navigation bar at the bottom of the screen, swiping up from the bottom edge if it is hidden. If there is no bar, or it has no **Launcher** button, open **Configure** on ha-paneld’s own page and set **Navbar mode** to **Always on**.
2. Tap **Launcher**, the button with the Android robot.
3. Tap **Settings**. If another app launcher opened instead, look for Settings there. If the vendor’s home screen opened, set **Launcher app** on **Configure** back to its automatic choice and try again.

If the dashboard comes back by itself, turn off **Lock Android to dashboard** in the advanced settings on **Configure** and try again. Versions before 0.9.6 call it **Kiosk lock**.

On a Shelly Wall Display this needs ha-paneld 0.9.9 or later, because earlier versions open Shelly’s own app. We have checked it on an X2i, not on the other models. If you cannot reach Android Settings this way, do not uninstall ha-paneld by hand.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

The eWeLink home screen has no way into Android Settings, so the firmware version decides how hard it is to get debugging back.

- **Firmware 4.0.0 and later:** Sonoff added an F-Droid entry to the panel's menu, and apps installed from it open from that menu. Before removing ha-paneld, install an app launcher from F-Droid: an app that lists the other apps on the panel. Open it and check that you can open Android Settings from it, so you can switch debugging back on later. If you cannot, try another launcher before you remove ha-paneld.
- **Firmware below 4.0.0:** there is no app store and no way into Android Settings from the panel. If the panel is already linked to an eWeLink account, debugging is switched back on from the eWeLink phone app: tap _Device ID_ in the panel's device settings until _Developer mode_ appears, then turn on ADB there. Linking a panel to an account later may not work: on one panel the pairing code stayed greyed out, waiting.

  Without a linked account, or if _Developer mode_ never appears, the remaining route is a recovery boot with a computer connected by USB. **This erases the panel’s apps and settings** and puts back the firmware in its recovery partition, often the older version it shipped with: see [Gaining adb and root access](/hardware/panels/sonoff/#gaining-adb-and-root-access). If the panel is linked to eWeLink, update it there to 4.0.0 or later before removing ha-paneld.

The firmware number to compare is the one the eWeLink app and Panel Assistant show, such as 4.0.12, not the internal `ro.product.version`. See [firmware quirks by version](/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

The Shelly home screen has no way into Android Settings. On the X2i, developer options unlocked from the Shelly Settings app on earlier firmware, but an owner reports that this no longer works on 2.8.4: see [unlocking developer mode](/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). On other Wall Display models no such route has been confirmed, so treat removal as one way unless you know how to turn debugging back on.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Developer options open from the panel's Settings app (tap the version number seven times), and debugging over USB works through the diagnostics app: see [Gaining adb and root access](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Network debugging needs that USB step again if it was switched off.

</div>

## Other panels

<div class="removal-make" data-make="other">

Before you remove ha-paneld, confirm how to turn debugging back on for your panel and firmware. If that route uses Android Settings, make sure you can still open Settings from the panel’s own home screen or from another launcher.

</div>

## Check before you remove

- **Find your firmware version.** Panel Assistant shows it at the top of this page when it links here. Use **Visit** on the panel's device page in Home Assistant to open ha-paneld's own page (for example, `http://<panel>:8888` with the default port), which lists it as _Firmware_.
- **Know your way back to debugging** for your panel and firmware, from the section above.
- **Keep a launcher that opens Android Settings** if the vendor's home screen has none.
- **Do not restart the panel** between removing ha-paneld and anything you still need debugging for.

## Removing the integration

1. Remove ha-paneld from every panel first, as described at the top of this page. Uninstalling the integration does not remove the app from a panel.
2. In Panel Assistant 1.1, open **Backups** in the Panel Assistant sidebar and delete any backups you do not want to keep. Do this before you restart Home Assistant: with no panels left, the sidebar entry does not come back after a restart. Once the integration is uninstalled, it can no longer delete old backups for you.
3. On Home Assistant 2026.11 or newer, open Panel Assistant in **Settings**, **Marketplace** and choose **Uninstall** from its three-dot menu. On older versions, open HACS and choose **Remove** from Panel Assistant’s three-dot menu.
4. Restart Home Assistant.

Some of Panel Assistant’s settings files stay in Home Assistant’s configuration folder, along with any backups you kept. Panel Assistant 1.1 may also have created a Home Assistant user named **Panel Assistant**. That user stays, and you can delete it.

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
