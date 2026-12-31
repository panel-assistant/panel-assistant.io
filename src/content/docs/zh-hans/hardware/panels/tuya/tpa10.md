---
title: Tuya TPA10
description: 了解如何在 Tuya TPA10（10.1 英寸 Rockchip rk3566 墙面面板）上开启 ADB、更换过旧的 WebView，以及各固件版本支持哪些功能。
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10.1 英寸，1920 × 1200
support: 完整支持
root: '取决于固件版本。已在 2.6.8-beta.33 上使用 root 辅助程序验证了全部硬件控制功能。据设备用户反馈，3.6.023 没有 root 权限，但应用无需 root 即可运行。'
webview_ships_with: '经测试，2.6.8-beta.33 使用 Chromium 83；3.6.023 使用 141.0.7390.111（设备用户反馈）'
webview_can_reach: '在 2.6.8-beta.33 上使用 root 权限替换 WebView，再安装签名者相同的更新，已验证可升级到 Chromium 156.0.8078.47。尚未确定最高可用版本。'
released: '2023-08（预计）'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Tuya 目录中的名称'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: '零售和 FCC 登记名称'
  - brand: Tuya
    name: 'T2E'
    note: '行业目录和电商平台上的型号名称'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'MOES 零售商品名，SKU 为 CCP-TY10。有用户报告，包装内的设备为 TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

开始前，请先检查面板的固件版本。以下步骤已在一台运行 `2.6.8-beta.33` 且[已获取 root 权限](/zh-hans/hardware/guides/root-access/)的 Android 11 设备上测试。

1. 在此版本上，[通过 USB 开启 ADB](#gaining-adb-and-root-access)。
2. [更换 WebView](#webview-update-this-first)。这是用于显示仪表盘的浏览器引擎。原厂版本太旧，无法正常显示当前的 Home Assistant 仪表盘。
3. [安装面板应用](/zh-hans/install/installing-ha-paneld/)。

固件 `3.6.023` 的 WebView 版本足够新，无需 root 权限，但面板拒绝通过 ADB 安装应用。从 1.1.0-rc2 起，Panel Assistant 会[通过面板自带的“文件”应用安装](#install-on-firmware-36023)，并提示你点按哪些选项。

如果使用其他版本，请先阅读[固件与 root 权限](#firmware-and-root-access)。这些版本可能没有 root 权限，而更新 WebView 的步骤需要此权限。

不打算获取 root 权限？购买或安装前，请先查看[无 root 权限时可用的功能](#using-panel-assistant-without-root)。

TPA10 也以 TPA10-M2（M2A、M2E、M2U、M2X）、Panel MAX 和 SmartOS Xinch 等名称销售。其 FCC ID 为 [2A789-TPA10](https://fccid.io/2A789-TPA10)，登记名称为“Control Panel MAX”。厂商应用的包名均以 `com.smartos.xinch` 开头。

<a id="gaining-adb-and-root-access"></a>

## 获取 adb 和 root 访问权限

以下步骤已在 `2.6.8-beta.33` 上验证。你需要一台装有 [`adb`](/zh-hans/hardware/tools/) 的电脑和一根 USB 数据线。面板从墙面背板上取下后，可通过 USB-C 端口供电。

**1. 开启开发者选项。** 打开“设置”中的 _关于_，连续点击构建号或版本号七次。

**2. 从开发者选项中打开 Tuya 的诊断应用**（界面仅有中文）。应用打开期间，无需输入面板的 ADB 密码即可通过 USB 使用 ADB。

**3. 连接 USB 并检查 root 权限。** 请勿按下 USB-C 端口旁凹入的针孔按键。

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

如果第二条命令未显示 `uid=0`，请在此停止。

**4. 让 ADB 在重启后保持开启。** 将以下脚本保存为 `persist-adb.sh`。

用你将使用的每台电脑上的 `~/.android/adbkey.pub` 文件内容替换 `PASTE` 所在行，每行一个密钥。

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

保持诊断应用打开，运行脚本：

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. 通过 Wi-Fi 连接。** 面板连上 Wi-Fi 后，在上述任一台电脑上运行 `adb connect <panel-ip>:5555`。

恢复出厂设置会清除这些设置，之后请重新运行脚本。

社区提供的“启用 ADB”密码生成方法在实测设备上[无效](https://github.com/seaky/nspanel_pro_tools_apk/issues/123)。

:::danger
过早停用厂商的 `com.smartos.xinch.*` 软件包可能导致你无法再访问面板。请等到 ADB 稳定可用，且已有硬件按键的替代方案后，再在最后一步停用这些软件包。面板应用提供**返回**和**仪表盘**操作，以及按键背光和 LED 实体。
:::

如果 ADB 仍可用，可以通过 `pm enable` [重新启用已停用的软件包](/zh-hans/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

<a id="webview-update-this-first"></a>

## WebView：请先更新

`2.6.8-beta.33` 自带的 WebView 是 **Chrome 83**。以下步骤会将其替换为 **LineageOS System WebView 150**，需要 root 权限。目前尚未验证任何无需 root 的替换方法，Panel Assistant 也无法代你完成首次替换。固件 `3.6.023` 无需执行这些步骤，据设备用户反馈，该固件自带 WebView 141。

首次直接运行 `adb install -r` 会失败，并报错 `INSTALL_FAILED_UPDATE_INCOMPATIBLE`。`com.google.android.webview` 版本虽能安装，但系统始终不会选用它。

开始前，请先[备份固件](/zh-hans/hardware/guides/firmware-backup-and-restore/)。

**1. 下载 WebView** 到电脑：

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. 连接面板并检查 root 权限。** 后续所有步骤都请保持此终端打开。

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. 关闭 verity。** 如果面板的系统从未修改过，只需执行一次。

请先连接 USB 数据线。通过 USB 运行 `adb root` 比通过网络更可靠。以下命令会重启面板，之后请重复步骤 2。

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. 将新版 WebView 复制到面板并备份旧文件。** 两份备份都成功后才能继续。

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. 替换 WebView 文件。**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. 从 `packages.xml` 中删除旧版 WebView 的条目。** 请勿手动编辑文件。如果脚本报错，请停止操作。

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. 将文件复制回原处并重启。**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. 检查引擎。** 在面板上打开任意显示用户代理的网页，查看是否包含 `Chrome/150.0.7871.63`。

即使替换成功，Android 自带的 WebView 设置仍可能显示 `83.0.4103.120`。

**如果出现问题**，请将步骤 4 的备份复制回原处，然后重启：

- 将 `/data/local/tmp/webview.bak` 复制到 `/product/app/webview/webview.apk`
- 将 `/data/local/tmp/packages.xml.bak` 复制到 `/data/system/packages.xml`

使用与步骤 5 和 7 相同的 `mount`、`chown`、`chmod` 和 `restorecon` 命令。如果面板没有响应，请参阅[恢复无响应的面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/)。

后续版本的 LineageOS WebView 可通过 `adb install -r` 安装。在实测固件上，WebView 已成功升级到 **156.0.8078.47**。[Cromite 147](/zh-hans/hardware/tools/) 可作为备选，但使用它时需要点击才能开始播放摄像头视频流。

同时显示多个 720p 实时摄像头卡片可能会掉帧。请使用分辨率较低的视频流，或减少自动播放的卡片数量。

<a id="firmware-and-root-access"></a>

## 固件与 root 权限

尚未找到此面板的厂商固件发行说明。除 `2.6.8-beta.33` 外，下表信息均来自用户报告。

| 固件            | root 权限与 WebView                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | 已实测。`userdebug` 版本，可在 shell 中使用 `su`。                                                                                                                                                                                                                                                                                                                                                                      |
| `2.8.0beta9`    | [一位用户](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861)的面板运行此版本，已获取 root 权限。[另一位用户](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352)称，TPA10 的 `userdebug` 固件带有 `su`，但禁止应用使用。                                                                                                                |
| `2.9.604`       | [厂商更新](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222)移除了 `su`，停用了 `adb root`，并恢复了较旧的原厂 WebView。使用 Magisk 的结果不一，有人[恢复了 root 权限](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346)，也有人[在第二次启动时失去了 root 权限](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250)。 |
| `3.0.605`       | [一位 TPA10-M3 用户](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355)报告，此版本没有 `su`，`adb disable-verity` 被拒绝，且 WebView 签名不匹配。                                                                                                                                                                                                                                      |
| 其他 `3.x` 版本 | [一位 TPA10-M2A 用户](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464)报告，ADB 密码有效，但未获得 root 权限。                                                                                                                                                                                                                                                                        |
| `3.6.023`       | 据[两位 TPA10-M2E 用户](https://github.com/panel-assistant/android/issues/249)反馈，该固件没有 root 权限，WebView 版本为 141.0.7390.111，通过 ADB 安装时会报错 `SHELL Not Allowed`。可[通过“文件”应用安装](#install-on-firmware-36023)。                                                                                                                                                                                |

如果你依赖 root 权限或已替换的 WebView，除非能确认更新后仍会保留它们，否则请[跳过厂商更新](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540)。

更换固件前，请阅读 [TPA10 备份与恢复注意事项](/zh-hans/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。切勿擦除 `vendor_storage`，也切勿混用不同硬件版本（如 M2E 和 M3）的 `boot`、`dtbo` 和 `vbmeta` 文件。

一家供应商将 TPA10-M2E 和 TPA10-M2U 列为[兼容楼宇对讲系统](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007)的型号。一位用户报告，面板随附的可视对讲功能[在更换固件或重置后失效](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695)。

<a id="install-on-firmware-36023"></a>

### 在固件 3.6.023 上安装

该固件拒绝通过 ADB 安装任何应用，并报错 `SHELL Not Allowed`。仍可通过面板自带的“文件”应用安装，无需 root 权限。spsneo 发现了这个方法，Jonnyboyraver 用它安装了 Panel Assistant 1.0.11，两人使用的都是各自的 TPA10-M2E（[android #249](https://github.com/panel-assistant/android/issues/249)）。我们尚未亲自测试。

[spsneo 的指南](https://diy.spsneo.com/tpa10-home-assistant/)介绍了如何在该固件上启用 ADB，并提供了所需密码。从 1.1.0-rc2 起，启用 ADB 后，请[照常安装](/zh-hans/install/installing-ha-paneld/)，并按有关“文件”应用的提示操作。

如果使用更早的版本，或 Panel Assistant 无法打开“文件”应用，请手动安装。你需要一台装有 [`adb`](/zh-hans/hardware/tools/) 的电脑和一根 USB 数据线。

1. 从[最新发行版](https://github.com/panel-assistant/android/releases/latest)下载面板应用的 `.apk` 文件，并将其重命名为 `panel-assistant.apk`。
2. 唤醒面板，将文件复制到面板上，允许“文件”应用安装应用，然后打开“文件”应用：

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. 在面板上依次点按 **☰**、**TPA10**、**Download** 目录和该文件，再点按**安装**，然后点按**打开**。请勿使用 **Downloads** 快捷方式，在那里点按文件不会有任何反应。如果找不到 **TPA10**，请点按 **⋮**，然后点按**显示内部存储空间**。
4. 授予应用所需的权限，包括安装自身更新的权限：

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. 在面板的 Android 设置中，允许该应用**显示在其他应用的上层**，以便让屏幕完全变黑。启用该应用的无障碍服务，以便使用侧边按键。
6. 最后，删除复制到面板上的文件，并撤销“文件”应用的安装权限。此步骤由我们补充，设备用户的反馈中未提及：

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. 在 Home Assistant 中[添加面板](/zh-hans/install/installing-ha-paneld/#over-the-network)。

之后更新时应该只需在面板上点按一次。目前还没有人反馈在该固件上更新的情况，请[告诉我们你的更新结果](https://github.com/panel-assistant/android/issues/249)。

据 Jonnyboyraver 反馈，以下功能均可正常使用：屏幕开关和亮度调节、四个侧边按键、接近感应、光照强度检测和摄像头抓拍。该应用在此固件上无法控制 LED 或按键背光。按下侧边按键时，Tuya 固件仍会调节亮度和音量。完全断电后重新通电，仪表盘会自动恢复显示。

<a id="using-panel-assistant-without-root"></a>

### 在没有 root 权限的情况下使用 Panel Assistant

固件必须允许安装应用，或像 [`3.6.023`](#install-on-firmware-36023) 一样允许“文件”应用执行安装。

**仪表盘：** `2.6.8-beta.33` 自带的 WebView [版本过旧，无法运行当前版本的仪表盘](/zh-hans/hardware/guides/home-assistant-frontend-floor/)，目前尚未验证任何无需 root 的替换方法。据设备用户反馈，`3.6.023` 自带的 WebView 版本足够新。其余功能见下表。较新的固件版本可能不提供下列部分传感器或权限。

| 功能                                              | 无 root 权限时                                                               |
| ------------------------------------------------- | ---------------------------------------------------------------------------- |
| 接近检测和环境光                                  | 可用                                                                         |
| 室内温度和湿度                                    | 从面板应用 1.1 起可用                                                        |
| 屏幕亮度                                          | 需要**修改系统设置**权限                                                     |
| 四个侧边按键和返回操作                            | 需要开启无障碍功能                                                           |
| 摄像头和麦克风                                    | 需要 Android 权限                                                            |
| 完全关闭屏幕                                      | 需要**显示在其他应用的上层**权限（`3.6.023` 设备用户反馈），否则只能调暗屏幕 |
| RGB LED 和按键背光                                | 需要 root 辅助程序                                                           |
| Home Assistant 中的橙色开关事件（`KEYCODE_MUTE`） | 需要 root 辅助程序                                                           |

root 辅助程序是 [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md)，一个以 root 权限运行的小型服务。

<a id="hardware"></a>

## 硬件

| 部件       | 详情                                                                                                                                                                                                       |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 处理器     | Rockchip **rk3566**，运行 32 位应用（`armeabi-v7a`）                                                                                                                                                       |
| 显示屏     | 10.1 英寸，**1920×1200** 横屏，56 Hz。Android 显示密度为 **240 dpi**，建议设为 212                                                                                                                         |
| 音频       | **麦克风**和**扬声器**，近距离使用[语音助手](/zh-hans/manage/voice-assistant/)正常。尚未验证远场拾音和播放音乐时的拾音效果                                                                                 |
| 无线功能   | Wi-Fi、蓝牙和 BLE。**无 NFC、红外或蜂窝网络。** 一位用户报告 [MOES TPA10-M2E 配备 Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695)，Panel Assistant 不使用此功能 |
| 有线网络   | 支持 PoE 的以太网，通过厂商的 `com.smartos.xinch.platform.ethernet` 提供                                                                                                                                   |
| 接近检测   | Evisionics **VI5300** 飞行时间传感器                                                                                                                                                                       |
| 温度和湿度 | **CHT8305**                                                                                                                                                                                                |
| 环境光     | **CG5256**                                                                                                                                                                                                 |
| 摄像头     | GalaxyCore **GC05A2 / GC5035**，2592×1944，无闪光灯、无自动对焦。有 H.264 硬件编码器，无 HEVC 硬件编码器                                                                                                   |
| 上市时间   | 根据 [FCC ID 2A789-TPA10 批准记录](https://fccid.io/2A789-TPA10)估计，约为 2023 年 8 月                                                                                                                    |

## LED

前置 RGB LED 位于 `/sys/class/leds/avs-pwm-led/`。请通过 `avsux_animation` 写入。向 `avsux_select` 写入 `custom_animation` 可能**使面板重启**。

<a id="sensors"></a>

## 传感器

要修正面板自身发热带来的影响，请在“配置”的“传感器”中切换到“高级”视图，设置**室内温度偏移**。

要设置接近检测，请在面板上按引导操作。

<a id="buttons"></a>

## 按键

- **四个侧边按键：** 分别发送 `F1` 至 `F4`。
- **橙色按键：** 用于将麦克风物理静音的开关。
- **针孔按键：** 请勿按下。其功能尚未确认，不要依赖它来恢复面板。

<a id="camera"></a>

## 摄像头

摄像头**默认关闭**。在“配置”的“摄像头”卡片上开启**摄像头**。初始参数为 720p、15 fps 和 2000 kbps。

通过 `rtsp://<panel>:8554/live` 提供 H.264 视频流。麦克风可用且获准使用时，视频流也包含室内音频。

摄像头开启时，屏幕顶部会闪烁红灯。闪烁频率会逐渐降至约每分钟一次，因此看不到红灯并不表示摄像头已关闭。

屏幕关闭时，改由 RGB LED 亮红灯。如果 LED 无法点亮，摄像头会停止工作。

请勿在此面板自己的仪表盘上显示本机摄像头的画面。
