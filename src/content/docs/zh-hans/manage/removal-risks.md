---
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
title: 移除 ha-paneld 之前
description: 从面板移除 ha-paneld 会发生什么、哪些面板和固件可能失去返回 Android 设置的途径，以及应先检查什么。
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>您的面板：</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

要移除 ha-paneld，请在 Home Assistant 中打开面板的**配置**菜单，选择**从此面板移除**，并在提交表单前阅读警告。此选项在 Panel Assistant 0.9 中名为**从此面板移除 ha-paneld**。某些面板在移除后，无法再从面板的主屏幕进入 Android 设置或恢复网络调试。重新安装 Panel Assistant 前，您可能需要使用厂商提供的恢复方式，例如登录厂商账号，或通过 USB 连接计算机。

移除成功后，Home Assistant 也会删除该面板。面板的设备页面上也有一个**从此面板移除**按钮。点击后，**设置 → 系统 → 修复**中会出现一项待确认的移除请求，面板维持原状。在 Panel Assistant 1.0.7 中，此修复项名为**从 &lt;面板&gt; 移除 Panel Assistant**；在 1.1 预发行版中，名为**确认从 &lt;面板&gt; 移除 Panel Assistant**。要撤回请求，请在修复项的菜单中选择**保留 Panel Assistant**。要继续，请选择**移除 Panel Assistant**，阅读警告后再选择**提交**。如果修复项要求您在面板上授权 Home Assistant，请按照提示操作，并在确认表单再次出现时重新确认移除。

删除 Home Assistant 中的面板条目后，ha-paneld 仍会保持安装状态。删除条目之前，请先使用上述移除选项移除该应用。

如果您已经删除了该条目，请在 Home Assistant 中重新添加面板，然后使用上述移除选项。

确认之前，请阅读对应面板的章节。

## 移除过程

1. Panel Assistant 尝试将主屏幕交还给面板自带的启动器，并重新启用此前关闭的厂商应用。
2. 卸载前，Panel Assistant 会检查是否已有其他启动器接管主屏幕。如果交接失败，Panel Assistant 会在卸载前停止。部分厂商应用或设置可能已发生变化。
3. Panel Assistant 会尝试还原安装时应用的厂商设置和显示设置。如果无法还原这些设置，Panel Assistant 会在日志中记录警告，但仍可能卸载 ha-paneld。Panel Assistant 会在卸载前立即再次检查是否已有其他启动器接管主屏幕。卸载会删除面板上的 ha-paneld 设置。
4. 成功移除后，还会从 Home Assistant 中删除面板条目。

Panel Assistant 不会更改网络调试设置，也不会撤销已安装的浏览器引擎更新。不过，面板自身的固件以后可能会关闭调试。如果您还想从 Home Assistant 中移除 Panel Assistant，请参阅[移除集成](#移除集成)。

如果移除中途停止，请按照错误消息中的说明操作后再试。下次尝试时，Panel Assistant 会检查面板的当前状态。

## 在此面板上重新安装

首先，按照下方适用于您的面板的章节以及[准备面板](/zh-hans/install/prepare-a-panel/#1-开启开发者选项和调试)中的说明恢复调试功能。然后按照[添加面板](/zh-hans/install/installing-ha-paneld/)中的说明重新安装 Panel Assistant。移除应用会删除其设置。仅重新安装应用不会恢复这些设置。请在移除应用前[自行下载一份备份](/zh-hans/manage/install-safety/#backed-up-before-app-updates)。

移除面板后，Panel Assistant 1.1 还会将其保存的该面板的备份保留 30 天。重新添加面板后，管理员可以在 Panel Assistant 侧边栏中打开 **所有面板** → **备份**，然后在 **从其他面板的备份恢复** 下选择一份备份。Panel Assistant 1.0 会在移除面板时删除它保存的该面板的备份。

## 面板为何可能无法恢复访问

如果启用且支持网络 ADB 持久化，ha-paneld 可以在重启后恢复它。移除后将失去此支持，厂商固件可能关闭调试，包括在重启后关闭。

如果网络调试被关闭，恢复方式取决于面板和固件。部分恢复方式需要打开 Android 设置。某些面板需要使用厂商应用或通过 USB 连接。

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

eWeLink 主屏幕没有进入 Android 设置的入口，因此重新开启调试的难度取决于固件版本。

- **固件 4.0.0 及以后：** Sonoff 在面板菜单中加入了 F-Droid 入口，从中安装的应用可以从该菜单打开。移除 ha-paneld 之前，请从 F-Droid 安装一个应用启动器。这是一种列出面板上其他应用的应用。打开启动器，确认您能从中打开 Android 设置，以便日后重新开启调试。如果打不开，请先试用其他启动器，再移除 ha-paneld。
- **低于 4.0.0 的固件：** 面板没有应用商店，也无法从面板进入 Android 设置。如果面板已关联 eWeLink 账号，可从 eWeLink 手机应用重新开启调试：在面板的设备设置中点按 _Device ID_，直到出现 _Developer mode_，然后在那里开启 ADB。以后再将面板关联到账号可能失败：有一块面板的配对码始终灰显，停留在等待状态。如果没有关联账号，或者始终不显示 _Developer mode_，就只能通过 USB 连接计算机并以恢复模式启动面板。**这会清除面板上的应用和设置**，并重新安装面板恢复分区中的固件，通常是面板出厂时的旧版本。参阅[获取 adb 和 root 访问权限](/zh-hans/hardware/panels/sonoff/#获取-adb-和-root-访问权限)。如果面板已关联 eWeLink，请在移除 ha-paneld 之前，在那里将其更新到 4.0.0 或更高版本。

应比较 eWeLink 应用和 Panel Assistant 显示的固件版本号（例如 4.0.12），而不是内部的 `ro.product.version`。参阅[各固件版本的特殊情况](/zh-hans/hardware/panels/sonoff/#各固件版本的特殊行为)。

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Shelly 主屏幕没有进入 Android 设置的入口。在 X2i 上，可以从 Shelly 设置应用解锁开发者选项：参阅[解锁开发者模式](/zh-hans/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。其他 Wall Display 型号尚未确认有此途径，因此除非您知道如何重新开启调试，否则请将移除视为单向操作。

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

可以从面板设置应用打开开发者选项（点按版本号七次），USB 调试通过诊断应用工作：参阅[获取 adb 和 root 访问权限](/zh-hans/hardware/panels/tuya/tpa10/#获取-adb-和-root-访问权限)。网络调试如果被关闭，需要重新执行该 USB 步骤。

</div>

## 其他面板

<div class="removal-make" data-make="other">

移除 ha-paneld 前，请确认如何在您的面板及其当前固件上重新开启调试。如果需要使用 Android 设置，请确保仍可通过面板自带的主屏幕或其他启动器打开设置。

</div>

## 移除前检查

- **查明固件版本。** Panel Assistant 链接到本页时会将版本显示在顶部。在 Home Assistant 的面板设备页面选择 **访问**，打开 ha-paneld 自身的页面（使用默认端口时，例如 `http://<panel>:8888`），其中列为 _固件_。
- **根据上方章节，了解您的面板和固件重新开启调试的方式。**
- **如果厂商主屏幕没有入口，请保留一个能打开 Android 设置的启动器。**
- **移除 ha-paneld 后，在完成仍需要调试的操作之前，不要重启面板。**

## 移除集成

1. 先按照本页开头的说明，从所有面板上移除 ha-paneld。卸载集成不会移除面板上的应用。
2. 在 Panel Assistant 1.1 中，打开 Panel Assistant 侧边栏中的 **备份**，删除不想保留的备份。请在重启 Home Assistant 之前完成此操作。如果已没有任何面板，重启后侧边栏中就不会再显示该入口。卸载集成后，它也无法再为您删除旧备份。
3. 在 Home Assistant 2026.11 或更高版本中，从**设置** → **Marketplace** 打开 Panel Assistant，然后在其三点菜单中选择**卸载**。在较早版本中，打开 HACS，在 Panel Assistant 的三点菜单中选择**移除**。
4. 重启 Home Assistant。

Panel Assistant 的部分设置文件和您保留的备份会留在 Home Assistant 的配置文件夹中。Panel Assistant 1.1 还可能在 Home Assistant 中创建了一个名为 **Panel Assistant** 的用户。该用户会保留，您可以将其删除。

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
          : '此固件无法从面板进入 Android 设置。重新开启调试需要使用 eWeLink 手机应用且面板已关联账号，或者连接计算机进行恢复启动。以恢复模式启动会清除面板上的应用和设置。如果已关联，请先更新至 4.0.0 或更高版本。';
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
