---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: 开发环境
description: 构建面板应用所需的工具链、使用 Docker 或开发容器构建的方法，以及 fork 项目需要了解的签名事项。
---

只有在贡献代码或运行 fork 版本时，才需要自行构建 ha-paneld。要了解源码，请参阅 [DeepWiki 代码导览](https://deepwiki.com/panel-assistant/android)。

如果面板已安装官方应用，请按[切换版本的步骤](#switch-between-the-official-app-and-your-own-build)安装您自己的构建版本。

<a id="toolchain"></a>

## 工具链

在 macOS 或 Windows 上，请使用 [Docker](#docker) 或[开发容器](#devcontainer)。如果不使用这两种方式，请在配备 64 位 Intel 或 AMD 处理器的 Linux 电脑上构建。请安装：

- **JDK 17**
- Python 3
- 包含 **platform 37.0、Build-Tools 36.0.0、NDK 27.0.12077973 和 CMake 3.22.1** 的 Android SDK

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

安装 Docker 后，[`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) 中的脚本会在容器内运行构建。

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

如果您在使用外部 Docker 守护进程的容器内运行脚本，请先阅读 `build.sh` 中关于 `HOST_WORKDIR` 的说明。

在 ARM 电脑（如搭载 Apple 芯片的 Mac）上，请改用开发容器。容器软件必须能运行 Intel (x86-64) 程序，例如通过 Rosetta 运行。

<a id="devcontainer"></a>

## 开发容器

在 VS Code 中打开仓库，选择 **在容器中重新打开**，然后运行[工具链](#toolchain)一节中的命令。

<a id="measuring-dashboard-performance-from-a-computer"></a>

## 从电脑测量仪表盘性能

日常使用请参阅[性能](/zh-hans/manage/performance/)。要比较启用和停用实体筛选时的仪表盘性能，请使用从 [ha-paneld 仓库](https://github.com/panel-assistant/android)检出的本地副本。

如果面板的 **配置** 页面上没有 **实体筛选** 选项，就无法进行这项比较。此时筛选由 Panel Assistant 1.1 管理，无法关闭。

如果面板运行 1.1 版应用且由 Panel Assistant 1.1 管理，则必须开启 **REST API**。否则脚本会遇到 HTTP 403 错误。开启 **REST API** 期间，您所在网络中的任何人都无需密码即可使用该 API。

1. 如果面板需要开启 **REST API**，请在 **配置** 下的 **系统** 中开启。请直接在面板上操作或使用 Panel Assistant，不要使用其他电脑上的面板网页。
2. 在 **配置** 页面开启 **实体筛选**，等待仪表盘重新加载。打开要测量的视图，然后使用您面板的地址运行以下命令：

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. 关闭 **实体筛选**，等待仪表盘重新加载。脚本无法检测视图是否已切换，因此请保持视图和工作负载不变，然后运行：

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. 比较两次测量结果：

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. 将 **实体筛选** 恢复到原来的状态。如果您为此次测量开启了 **REST API**，请将其关闭。

每次运行默认持续三分钟，预热 30 秒，每 10 秒轮询一次。脚本绝不会覆盖现有输出文件。首次请求可能会在面板应用中创建一个私有安装密钥。

出现以下任一情况时，脚本会拒绝本次测量结果：

- 预期的筛选模式未启用，或筛选发生回退；
- 运行期间筛选修订版本、渲染器代次、构建版本或配置发生变化；
- 保留的样本少于三个、面板整体 CPU 样本少于三个，或原生渲染器 CPU 样本少于三个。

结果文件会列出具体原因。如果两次测量使用的面板、Home Assistant、仪表盘或相关设置不同，脚本也可能拒绝比较。

超过 15 秒未更新的浏览器测量数据会标记为停滞，不计入摘要。

未筛选的实体数量是上次同步时的数量，并非实时数量。

JSON 不包含面板和 Home Assistant 的 URL、面板 ID、仪表盘路径及实体 ID。

<a id="signing"></a>

## 签名

调试构建无需配置签名。默认使用仓库中提交的 `debug.keystore`，如果 `keystore.properties` 提供了您自己的密钥，则使用该密钥。官方发布版本使用项目的私钥签名。

<a id="switch-between-the-official-app-and-your-own-build"></a>

### 在官方应用和您自己的构建版本之间切换

Android 会拒绝使用不同密钥签名的更新。在官方发布版本、使用您自己的发布密钥签名的版本和调试构建之间切换时，必须先卸载当前版本。

1. 在 **安装 → 备份与恢复** 下选择 **下载备份**，创建完整的加密 `.hpb` 备份。请确认文件已保存，因为卸载会删除配置文件、已学习的状态和历史记录。
2. 阅读[移除 ha-paneld 之前](/zh-hans/manage/removal-risks/)中有关您面板的章节。

   在某些面板上，移除应用后就无法再进入 Android 设置或使用网络调试。此时可能需要通过恢复途径重新安装应用。

3. 在 Home Assistant 中选择 **配置 → 从此面板移除**。在安装好另一个构建版本之前，请勿重启面板。

   如果改用 ADB 卸载，请运行以下两条命令：

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   第一条命令用于解除阻止卸载的设备管理员权限。如果应用未激活为设备管理员，请跳过这条命令。如果 `pm uninstall` 返回 `DELETE_FAILED_DEVICE_POLICY_MANAGER`，请运行第一条命令，等待一秒后重试。

4. 安装另一个构建版本，然后从 **安装 → 恢复** [恢复备份](/zh-hans/manage/updates-and-recovery/)。面板会重新学习实体目录，并重新积累接近感应和环境感应的历史记录。

要切换回原来的版本，请创建新备份并重复上述步骤。如需重新安装官方应用，请参阅[在此面板上重新安装](/zh-hans/manage/removal-risks/#reinstalling-this-panel)。

<a id="sign-your-own-builds"></a>

### 为您自己的构建签名

1. 创建密钥：

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. 将 [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) 复制为 `keystore.properties` 并填写内容。之后，`assembleRelease` 会使用发布密钥签名。

通过 GitHub Actions 发布带标签版本的 fork 项目还必须：

- 通过以下仓库机密提供同一密钥，不使用 `keystore.properties`：`ANDROID_KEYSTORE_BASE64`、`ANDROID_KEYSTORE_PASSWORD`、`ANDROID_KEY_ALIAS` 和 `ANDROID_KEY_PASSWORD`；
- 将仓库中所有官方签名证书的 SHA-256 指纹替换为自己的签名证书指纹（搜索 `ac619330`）；
- 将 `.github/workflows/release.yml` 中的 `RELEASE_REPOSITORY` 改为自己的仓库。

发布工作流会拒绝使用任何其他密钥签名的 APK。

:::danger
切勿提交 `keystore.properties` 或 `.jks` 文件（两者均已列入 gitignore）。请备份密钥库及其密码。一旦丢失，您将再也无法就地更新自己的构建版本。
:::
