---
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
title: 移除 ha-paneld 之前
description: 了解从面板移除 ha-paneld 的影响、哪些面板和固件版本可能导致您无法再进入 Android 设置，以及移除前应检查的事项。
---

面板已经坏了吗？只有面板能正常工作，才能执行此移除操作。删除面板条目前，请参阅[更换损坏的面板](/zh-hans/manage/replace-a-panel/)。

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>您的面板：</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
某些面板在移除后，无法再从面板的主屏幕进入 Android 设置或恢复网络调试。要重新安装，您可能需要通过其他途径恢复访问，例如使用厂商账号或通过 USB 连接计算机。
:::

1. 阅读适用于您面板的章节：[Sonoff NSPanel Pro](#sonoff-nspanel-pro)、[Shelly Wall Display](#shelly-wall-display)、[Tuya TPA10](#tuya-tpa10) 或[其他面板](#other-panels)。
2. [下载备份](/zh-hans/manage/install-safety/#backed-up-before-app-updates)。卸载会删除面板上的 ha-paneld 设置。
3. 在 Home Assistant 中打开**设置 → 设备与服务 → Panel Assistant**，选择该面板的**配置**。选择**从此面板移除**（在 0.9 中名为**从此面板移除 ha-paneld**）。
4. 阅读警告，然后提交表单。

移除成功后，Home Assistant 也会删除该面板。如果还想移除 Panel Assistant，请参阅[移除集成](#removing-the-integration)。

移除后，如果仍需使用调试功能（例如要重新安装），请勿重启面板。面板固件可能会关闭调试。

面板的设备页面上也有一个**从此面板移除**按钮。在您前往**设置 → 系统 → 修复**并[确认修复项](/zh-hans/home-assistant/repairs/#从-面板-移除-panel-assistant)之前，不会发生任何更改。

在 1.0.7 中，此修复项名为**从 &lt;面板&gt; 移除 Panel Assistant**。在 1.1 预发行版中，名为**确认从 &lt;面板&gt; 移除 Panel Assistant**。

删除 Home Assistant 中的面板条目后，ha-paneld 仍会保持安装状态。删除条目之前，请先使用上述移除选项移除该应用。

如果您已经删除了该条目，请在 Home Assistant 中重新添加面板，然后使用上述移除选项。

<a id="find-your-firmware-version"></a>

## 查看固件版本

在 Home Assistant 的面板设备页面选择**访问**，然后打开**仪表盘**，找到 _固件_。如果是 Sonoff 面板，请以该版本号（例如 4.0.12）为准，不要使用 _产品版本_。

在 Shelly Wall Display 上，从面板应用 1.1.0-rc2 起，_固件_ 显示的是 Shelly 的版本号。旧版应用显示的不是 Shelly 的版本号。如果是 X2i，请在 Shelly 自带的设置应用中打开**设置 → 常规 → 关于设备**，查看**固件版本**。

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

eWeLink 主屏幕没有进入 Android 设置的入口。具体操作取决于[固件版本](/zh-hans/hardware/panels/sonoff/#firmware-quirks-by-version)。

**固件 4.0.0 及更高版本**

1. 从面板菜单打开 F-Droid，安装一个应用启动器，用于列出面板上的其他应用。
2. 从同一菜单打开启动器，确认能从中打开 Android 设置。如果打不开，请先试用其他启动器，再移除 ha-paneld。

**低于 4.0.0 的固件**

面板没有应用商店，也无法从面板进入 Android 设置。

- **已关联 eWeLink 账号：** 移除前，请在 eWeLink 中将面板更新到 4.0.0 或更高版本，然后按照上述步骤操作。如果您未更新就移除了 ha-paneld，请使用 eWeLink 手机应用重新开启调试。在面板的设备设置中连续点按 _设备 ID_，直到出现 _开发者模式_，然后在那里开启 ADB。
- **未关联账号，或始终不显示 _开发者模式_：** 只能通过 USB 连接计算机并以恢复模式启动面板。**这会清除面板上的应用和设置。** 此操作还会重新安装恢复分区中的固件，通常是较旧的版本。

以后再将面板关联到账号可能失败。有关恢复步骤，请参阅[获取 adb 和 root 访问权限](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)。

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Shelly 主屏幕没有进入 Android 设置的入口。

- **X2i：** 在较早的固件版本中，可以从 Shelly 设置应用解锁开发者选项。有用户反馈，此方法在 2.8.4 上已失效。请参阅[解锁开发者模式](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。
- **其他 Wall Display 型号：** 尚未确认有此途径。除非您知道如何重新开启调试，否则请将移除视为不可逆操作。

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

在面板的设置应用中点按版本号七次，即可打开开发者选项。可通过诊断应用使用 USB 调试，参阅[获取 adb 和 root 访问权限](/zh-hans/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)。如果网络调试被关闭，需要重新执行该 USB 步骤才能恢复。

</div>

<a id="other-panels"></a>

## 其他面板

<div class="removal-make" data-make="other">

移除 ha-paneld 前，请确认如何重新开启调试。如果需要使用 Android 设置，请确保能通过面板自带的主屏幕或其他启动器打开设置。

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## 从 ha-paneld 打开 Android 设置

安装了 ha-paneld 时，即使厂商主屏幕无法打开 Android 设置，也可以通过 ha-paneld 打开。移除 ha-paneld 后，此方法就不再可用。

1. 如果 ha-paneld 的导航栏已隐藏，请从屏幕底部边缘向上滑动以显示导航栏。
2. 如果没有导航栏或找不到**启动器**按钮，请在 ha-paneld 自身的页面上打开**配置**。将**导航栏模式**设为**始终显示**。
3. 点按带有 Android 机器人图标的**启动器**按钮。
4. 点按**设置**。如果打开了其他启动器，请在其中查找设置。

如果打开的是厂商主屏幕，请在**配置**中将**启动器应用**改回自动选择。

如果屏幕自动返回仪表盘，请打开**配置**中的高级设置。关闭**将 Android 锁定到仪表盘**（在 0.9.6 之前名为**自助终端锁定**）。

在 Shelly Wall Display 上，此操作需要 ha-paneld 0.9.9 或更高版本。目前仅在 X2i 上验证过。

如果无法通过此方法进入 Android 设置，请勿手动卸载 ha-paneld。

<a id="what-removal-does"></a>

## 移除过程

1. Panel Assistant 尝试将主屏幕交还给面板自带的启动器，并重新启用此前关闭的厂商应用。
2. 如果尚未由其他启动器接管主屏幕，Panel Assistant 会在卸载前停止。部分厂商应用或设置可能已发生变化。
3. Panel Assistant 会尝试还原安装时更改的厂商设置和显示设置。如果还原失败，仍可能卸载 ha-paneld。
4. Panel Assistant 会再次检查主屏幕，然后卸载 ha-paneld。

从 1.1.0-rc2 起，移除操作还会撤销随 1.1.0-rc2 或更高版本的面板应用安装的浏览器引擎更新。其他浏览器引擎更新会保留在面板上。面板自身的固件日后可能会关闭网络调试，包括在重启后关闭。

如果移除中途停止，请按照错误消息中的说明操作后再试。

<a id="reinstalling-this-panel"></a>

## 在此面板上重新安装

1. 重新开启调试。请参阅上方适用于您面板的章节以及[准备面板](/zh-hans/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。
2. 按照[添加面板](/zh-hans/install/installing-ha-paneld/)中的说明操作。
3. 从您下载的备份中[恢复设置](/zh-hans/manage/install-safety/#backed-up-before-app-updates)。

Panel Assistant 1.0 会在移除面板时删除它保存的该面板的备份。Panel Assistant 1.1 会将已移除面板的备份保留 30 天。

在 1.1 中，重新添加面板后，管理员可以从其中一份备份恢复设置。在 Panel Assistant 侧边栏中依次打开**所有面板**、**备份**、**从其他面板的备份恢复**。

<a id="removing-the-integration"></a>

## 移除集成

1. 先从所有面板上移除 ha-paneld。卸载集成不会移除面板上的应用。
2. 在 Panel Assistant 1.1 中，打开 Panel Assistant 侧边栏中的**备份**，删除不想保留的备份。如果已没有任何面板，重启后侧边栏中就不会再显示该入口。
3. 在 Home Assistant 2026.11 或更高版本中，从**设置** → **应用市场**打开 Panel Assistant，然后在其三点菜单中选择**卸载**。在较早版本中，在 HACS 中打开 Panel Assistant，然后在其三点菜单中选择**移除**。
4. 重启 Home Assistant。

Panel Assistant 的部分设置文件和您保留的备份会留在 Home Assistant 的配置文件夹中。您可以删除 1.1 版可能创建的 **Panel Assistant** 用户。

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
    const name = [make, model].filter(Boolean).join(' ') || '未知面板';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}，固件 ${fw}` : name;
    let verdict = '请参阅下方对应面板的章节。';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? '此固件的菜单中有 F-Droid。移除 ha-paneld 前，请从中安装一个应用启动器，并确认能通过该启动器打开 Android 设置。'
          : '使用此固件时，无法从面板进入 Android 设置。要重新开启调试，需使用 eWeLink 手机应用（面板须已关联账号），或连接计算机并以恢复模式启动面板，后者会清空面板。如果面板已关联账号，请先将其更新至 4.0.0 或更高版本。';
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
