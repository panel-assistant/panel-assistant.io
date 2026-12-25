---
title: Sonoff NSPanel Pro 固件选择与刷机
description: 如何为 Home Assistant 面板选择 Sonoff NSPanel Pro 固件并刷机。
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

请只使用与你的面板型号匹配的[固件文件](/zh-hans/hardware/firmware/builds/)。**86P** 配备 480×480 的方形屏幕，**120P** 配备 750×1334 的竖长屏幕。

配备双继电器的方形 [Gen2 86](/zh-hans/hardware/panels/sonoff/nspanel-pro-gen2-86/) 是另一款型号，本文不涉及。下载前请先[辨别型号](/zh-hans/hardware/panels/sonoff/#variants-86p-and-120p)。

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## 为 Home Assistant 面板选择固件版本

- **3.x 后期版本**适合只显示仪表盘的面板，仍保留网页快捷方式功能。新版仪表盘可能需要[更新 WebView](/zh-hans/hardware/panels/sonoff/#webview-update-this-first)。
- **4.0.12** 是直接安装应用时较稳妥的选择。要停留在此版本，请在面板上选择**设置 → 关于 → 阻止固件更新**。
- **更新的版本**增加了厂商提供的功能。请先查看[用户反馈的问题](#what-changes-by-version)，再选一台能恢复的面板试刷。这里尚未试刷过 4.4.0 之后的任何版本。

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## 给面板刷机（已在实机上验证至 4.4.0）

此方法可通过网络刷机，并保留应用、设置、ADB 和已更新的 WebView。我们用此方法将一台 120P 从 3.7.1 升级到 4.0.12，再升级到 4.4.0。

你需要一台装有 `adb` 的电脑和一台[已获取 root 权限的面板](/zh-hans/hardware/panels/sonoff/#gaining-adb-and-root-access)。运行命令前，请用面板的 IP 地址设置 `DEV=<panel-ip>:5555`。

<a id="pick-your-files"></a>

### 选择文件

完整 ROM 包含全部固件。每个增量包只能从指定版本升级到另一个指定版本。

- **从 3.x 或早期 4.0.x 升级：** 先刷入 4.0.12 完整 ROM。要升级到更新的版本，再刷入从 4.0.12 升至该版本的增量包。
- **升级到其他 3.x 版本：** 使用增量包。未找到 3.0.0 之后各个 3.x 版本的完整 ROM。
- **从 4.0.12 或更高版本升级：** 在[固件版本索引](/zh-hans/hardware/firmware/builds/)中查找从当前版本升至目标版本的增量包。
- **仅更新应用的版本**没有 ROM 增量包，例如 86P 的 4.5.3 和两款型号的 4.6.2。

<a id="flash"></a>

### 刷机

:::danger
切勿使用另一款型号的固件。切勿从 3.5.0 或更高版本降级到低于 3.0.0 的版本（[社区维护者 seaky 的警告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)）。刷机前请先备份。
:::

1. **检查面板。** 使用 `adb -s $DEV shell` 运行以下命令：

   - `getprop ro.product.version` 的输出在 120P 上以 `NSPanel120P` 开头，在 86P 上以 `NSPanel86P` 或 `s6_android` 开头。后面的数字不是固件版本号。
   - `getprop ro.build.display.id` 显示固件版本。
   - `getprop ro.crypto.state` 必须返回 `unsupported`。
   - `su` 能正常运行。

2. **备份除 `userdata` 外的每个分区。** 务必包括保存面板身份信息的 `STSN`、`keypart` 和 `smatek`。

   - 在面板上以 root 身份运行 `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img`，将 `<p>` 替换为分区名。然后用 `adb pull` 将文件复制到电脑。
   - 检查文件大小是否与 `blockdev --getsize64` 的输出一致。
   - 切勿通过 `adb exec-out` 或 `adb shell ... dd` 以流式传输方式复制分区。这样会损坏备份，且不会报错。

3. **将固件 ZIP 文件复制到面板。** 如果校验和与电脑上的文件不一致，请立即停止。

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **应用更新：** 对照注释检查 `head` 的输出，确认无误后再继续。

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   面板重启后会显示更新进度。刷入完整 ROM 约需 5 分钟，刷入增量包约需 13 分钟。完成后面板会自动重启。

5. **重新连接并检查版本**，运行 `getprop ro.build.display.id`。

6. **如需刷入增量包，** 请重复步骤 3 至 5。4.4.0 之后的增量包仍处于实验阶段。

<a id="what-changes-by-version"></a>

## 各版本的变化

“用户反馈”表示有面板用户报告了这一情况，其中许多情况我们尚未复现。短横线表示未注明型号。请以 eWeLink 中显示的版本为准。

[Sonoff 更新日志](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq)介绍了厂商提供的功能。

| 固件                                                                                                                        | 型号      | 你可能会遇到的情况                                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 及之后的 1.x 版本                                                                                                     | 86P       | 用户反馈：原厂 shell [可用的命令变少了](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048)。使用脚本或按说明备份前，请先检查面板上有哪些命令可用。（[BusyBox 说明](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel)）    |
| 1.10.0 及更高版本                                                                                                           | 86P       | 用户反馈：[轻触一次即可唤醒屏幕](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel)。熄屏时，应用[收不到任何触控手势](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470)。                                                   |
| 约 3.0.0 至 3.4（用户反馈不一）                                                                                             | 86P       | 用户反馈：在 1.11.0 上观察到的多级接近感应读数变为[仅区分近和远](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352)。                                                                                                                                                           |
| 3.5 至 3.7                                                                                                                  | –         | 用户反馈：一次[更新失败](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11)后，面板停在恢复菜单，提示使用音量键和电源键。                                                                                                                                                                             |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | 可直接安装应用，支持 F-Droid，内置 Termux。网页快捷方式功能逐步取消，因此需要安装应用才能显示仪表盘。                                                                                                                                                                                                           |
| 早期 4.x 版本                                                                                                               | –         | 用户反馈：更换主屏幕应用后，[Zigbee 网关一直离线](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958)，直到运行原厂应用或以 root 身份运行[厂商的启动脚本](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164)才恢复。Panel Assistant 使用此脚本。 |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | 用户反馈：随机重启、通电后启动异常、运行 Home Assistant Companion 应用时屏保失效、[悬浮按钮](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924)无法隐藏，以及出现[触控测试浮层](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16)，完成测试后浮层会消失。            |
| 4.0.12                                                                                                                      | 86P, 120P | 86P 恢复了[多级接近感应](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984)。用户反馈：120P 仍然[只能区分近和远](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182)。                                                                           |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | 新增 Matter Bridge，可通过 MQTT 将 Zigbee 设备共享给 Home Assistant。用户反馈：MQTT 代理重启后，实体状态显示为空，直到下一次状态变化才恢复。                                                                                                                                                                    |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | 新增应用切换器、主屏幕应用选择和自动启动功能。用户反馈：出现卡死、重启，Zigbee 网络重建速度变慢。                                                                                                                                                                                                               |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | 新增通过 MQTT 提供的屏幕、扬声器和光照强度实体。用户反馈：点按操作不顺手，更改配置会重置供暖计划。                                                                                                                                                                                                              |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | 新增靠近唤醒功能，并支持通过 MQTT 使用麦克风录音和扬声器播放音频。120P 仍只报告近和远两种状态。用户反馈：达到设定温度后供暖仍未关闭，接近感应会引起滴答声。关闭触摸提示音或接近感应可能会消除滴答声。                                                                                                           |
| 4.5.1 和 4.5.2                                                                                                              | 86P, 120P | 用户反馈：面板反复重启，间隔约 10 至 60 分钟。                                                                                                                                                                                                                                                                  |
| 4.6.0                                                                                                                       | –         | 新增本地 Web 门户。                                                                                                                                                                                                                                                                                             |
| 4.7.0                                                                                                                       | –         | 用户反馈：更新后[子设备断开连接](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789)。重启后只有部分设备恢复连接。                                                                                                                                                                                    |
| 4.8.0                                                                                                                       | –         | 未找到用户反馈，稳定性未知。                                                                                                                                                                                                                                                                                    |

如果更新后接近感应有变化，请在 Panel Assistant 中运行接近感应设置向导。

关于 USB 以太网，[一位用户](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170)在 120P 上成功使用了两款网卡，但未注明固件版本。一款 Ugreen 网卡在这位用户的 86P 上无法使用，固件版本为 2.2 和 3.5 时均如此。

<a id="cdn-url-scheme"></a>

## CDN URL 格式

只有自行核查下载地址时才需要用到以下信息。

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| 型号     | SoC      | `<channel>`          | 增量包文件名                    |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` 是每个固件版本的序号，无法根据版本号推算。目标版本相同的所有增量包共用一个序号。

检查地址：

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

即使返回 **403**，该版本的固件仍可能在其他地址提供下载。
