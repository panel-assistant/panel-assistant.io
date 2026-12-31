---
title: 配置文件格式与兼容性
description: 概述模式 2 面板配置文件的字段、取值和限制，以及面板应用强制执行的匹配和兼容性规则。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

从[最小社区示例](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml)开始，编辑下列字段。然后在将使用该文件的面板上进行检查：

- **Panel Assistant 1.1 搭配 1.1 版面板应用：** 打开 **所有面板** → **配置文件**。在 **用于检查的面板** 下选择面板，然后选择 **检查**。
- **1.0 版面板应用：** 打开面板的 **配置文件** 页面，选择 **验证 YAML**。

请使用将激活配置文件的应用版本进行检查。本页仅作概述，所有字段和允许的取值均由该版本的模式和驱动目录定义。完整步骤见[运行时面板配置文件](/zh-hans/reference/profiles/)。

如果检查失败，请根据错误信息中的字段路径和行号定位问题。参见[无法导入 YAML](/zh-hans/reference/profiles/testing/#the-yaml-will-not-import)。

<a id="writing-rules"></a>

## 编写规则

- 字段名采用小写 `snake_case`。除非字段说明另有规定，值区分大小写。
- 面板应用无法识别的字段、重复键、别名和递归键均会报错。
- YAML 标签不能创建对象。不支持正则表达式。
- 必填字段不能为 null。不知道可选字段的值时，请省略该字段。
- 空字符串、空列表、空映射、零和 `false` 的含义可能与省略字段不同。

<a id="syntax-and-storage-quotas"></a>

### 语法与存储配额

| 范围                        | 限制                                     |
| --------------------------- | ---------------------------------------- |
| 单个原始 YAML 修订版        | 按 UTF-8 编码计算，最多 128 KiB。        |
| YAML 文档数量               | 恰好一个，空输入无效。                   |
| YAML 别名                   | 零个。                                   |
| 嵌套                        | 最多 20 层集合。                         |
| 解析工作量                  | 最多 20,000 个解析事件。                 |
| 单个映射或列表              | 最多 512 项，部分字段的上限更低。        |
| 单个字符串                  | 最多 16,384 个字符，部分字段的上限更低。 |
| 面板上导入的配置文件        | 最多 128 个修订版。                      |
| 面板上的单个导入配置文件 ID | 最多 16 个修订版。                       |
| 面板上的导入 YAML 存储      | 总计最多 4 MiB。                         |

最后三项限制不适用于 Home Assistant 配置文件库。如需释放面板空间，参见[本地配置文件目录已满](/zh-hans/reference/profiles/testing/#the-local-profile-catalogue-is-full)。

<a id="identity-and-versions"></a>

## 标识与版本

选择一个不会更改的 `id`。如果型号名可能冲突，请加上前缀，例如 `org.example.wallpanel-x1`。

配置文件发生变化时，请提高 `version`，将 `schema` 保持为 `2`。如果要共享配置文件，请采用语义化版本：

- 修订版本（patch）：不改变匹配或行为；
- 次版本（minor）：新增能力、新的兼容固件变体或更安全的建议；
- 主版本（major）：更改匹配标识、驱动或特权要求，或进行其他需要迁移的更改。

<a id="fields"></a>

## 字段

标为“必填”的键必须存在。对于带 `[]` 的字段，每一项都必须包含该键。仅标为“可选”表示没有默认值。对大多数可选字段而言，设为 null 与省略该键的效果相同。

“纯文本”指不含 C0 或 DEL 控制字符的非空白字符串。

以下可选字段不能为 null：

- `metadata.maturity`；
- 谓词的 `field` 和 `op`；
- 软件包的 `desired_state` 和 `importance`。

整数必须在 32 位有符号整数的范围内。对于使用 32 位浮点数的字段，其他数值必须能表示为有限的 32 位浮点数。

<a id="root-fields"></a>

### 根字段

| 字段           | 是否必需        | 类型与验证                                                                                                                                    |
| -------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | 必填            | 整数，必须为 `2`。                                                                                                                            |
| `id`           | 必填            | 字符串，1 至 128 个字符。使用小写 ASCII 字母和数字，`.` 或 `-` 只能出现在内部，禁止 `..`。                                                    |
| `version`      | 必填            | 恰好三段，以点分隔。每段为 `0` 或无前导零的 1 至 9 位数字。可附加以点分隔的预发布标识，由 ASCII 字母、数字和 `-` 构成。不允许构建元数据后缀。 |
| `display_name` | 必填            | 非空白字符串，1 至 100 个字符。                                                                                                               |
| `soc_class`    | 必填            | 芯片大类标签。非空白字符串，1 至 100 个字符。                                                                                                 |
| `soc`          | 可选            | 映射。                                                                                                                                        |
| `metadata`     | 必填            | 映射。                                                                                                                                        |
| `requires`     | 必填            | 映射。                                                                                                                                        |
| `match`        | 必填            | 映射。                                                                                                                                        |
| `platform`     | 必填            | 映射。                                                                                                                                        |
| `hardware`     | 必填            | 映射。                                                                                                                                        |
| `sensors`      | 可选；默认 `{}` | 映射。                                                                                                                                        |
| `identity`     | 可选；默认 `{}` | 映射。                                                                                                                                        |
| `input`        | 可选；默认 `{}` | 映射。                                                                                                                                        |
| `cpu`          | 可选；默认 `{}` | 映射。                                                                                                                                        |
| `display`      | 可选；默认 `{}` | 映射。                                                                                                                                        |
| `provisioning` | 必填            | 映射。                                                                                                                                        |

<a id="metadata-and-requires"></a>

### `metadata` 和 `requires`

| 字段                        | 是否必需           | 类型与验证                                                                                                                                                                                             |
| --------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `metadata.author`           | 必填               | 非空白字符串，1 至 100 个字符。                                                                                                                                                                        |
| `metadata.source`           | 可选               | 绝对 HTTPS URL，最多 500 个字符，主机非空且无用户信息部分。                                                                                                                                            |
| `metadata.links`            | 可选；默认 `[]`    | 最多包含八个链接的列表，仅供显示。URL 和标签必须各自唯一，且链接不得重复 `metadata.source`。                                                                                                           |
| `metadata.links[].label`    | 必填               | 非空白字符串，1 至 48 个字符，不含控制字符或 Unicode 格式字符。                                                                                                                                        |
| `metadata.links[].url`      | 必填               | 规则与 `metadata.source` 相同。                                                                                                                                                                        |
| `metadata.license`          | 必填               | 一个或多个 SPDX 风格的标识，每个标识为 1 至 64 个字符，匹配 `[A-Za-z0-9][A-Za-z0-9.+-]*`，仅以 `AND` 或 `OR` 分隔。不允许括号、`WITH` 或说明文字。                                                     |
| `metadata.maturity`         | 可选；默认 `draft` | `draft`、`experimental` 或 `verified`。                                                                                                                                                                |
| `metadata.tested_firmware`  | 可选；默认 `[]`    | 最多包含 32 个非空白字符串的列表，每个字符串最多 120 个字符。                                                                                                                                          |
| `metadata.limitations`      | 可选；默认 `[]`    | 最多包含 32 个非空白字符串的列表，每个字符串最多 500 个字符。                                                                                                                                          |
| `requires.min_core_version` | 可选               | 以点分隔的发行版本号，最多 64 个字符。包含 1 至 4 段数字，每段 1 至 6 位。可附加以点分隔的预发布后缀，由 ASCII 字母、数字和 `-` 构成。面板应用版本必须等于或高于此版本，比较时也考虑预发布版本的顺序。 |
| `requires.drivers`          | 必填               | 核心驱动 ID 列表。未知 ID 会报错，未使用的驱动会产生警告。参见[驱动表](#conditional-driver-requirements)。                                                                                             |

元数据不能影响匹配、驱动、访问权限或行为。

### `soc`

只添加有公开来源或实机证据支持的事实。

| 字段                           | 是否必需          | 类型与验证                                                     |
| ------------------------------ | ----------------- | -------------------------------------------------------------- |
| `soc.model`                    | 存在 `soc` 时必填 | 纯文本，1 至 100 个字符。                                      |
| `soc.introduced_year`          | 可选              | 1970 至 2100 的整数。填写 SoC 的推出年份，而非面板的推出年份。 |
| `soc.cpu_cores`                | 可选；默认 `[]`   | 最多八个架构簇，核心总数最多 256 个。空列表表示 CPU 布局未知。 |
| `soc.cpu_cores[].architecture` | 必填              | 纯文本，1 至 64 个字符，忽略大小写后必须唯一。                 |
| `soc.cpu_cores[].count`        | 必填              | 1 至 128 的整数。                                              |

### `match`

`match.any` 中任意一组匹配，配置文件即匹配。组内 `all` 列表中的每个谓词（单个字段的测试条件）都必须匹配。每个谓词只需匹配其 `values` 中的任意一个值。

请使用小写值，因为面板应用会先将面板的系统构建信息转为小写。

在使用 Generic 的 1.0 版面板上，[生成设备草稿](/zh-hans/reference/profiles/#starting-from-generic)会记录面板自身的值。在 Panel Assistant 1.1 中，打开 **所有面板** → **配置文件**，在 **面板工具** 下选择面板。这里会显示产品版本、型号和设备名。

| 字段                       | 是否必需            | 类型与验证                                                                                                                                                                                                                                                                                    |
| -------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | 必填                | 0 至 1000 的整数。组优先级相同时，用此值决定先后。                                                                                                                                                                                                                                            |
| `match.fallback`           | 必填                | 布尔值。仅内置 `generic` 配置文件可设为 `true`。                                                                                                                                                                                                                                              |
| `match.any`                | 必填                | 最多 64 个组对象的列表。只有内置 Generic 可使用空列表。                                                                                                                                                                                                                                       |
| `match.any[].priority`     | 必填                | 0 至 1000 的整数。先比较此值，再比较配置文件优先级。                                                                                                                                                                                                                                          |
| `match.any[].all`          | 必填                | 1 至 8 个谓词对象的列表。                                                                                                                                                                                                                                                                     |
| `match.any[].all[].field`  | 可选；默认 `model`  | `model`、`device`、`product_version` 或 `build_display`。1.0.10 及更高版本的面板应用还接受 `smatek_show_navigationbar`。1.1 版面板应用还接受 `lineage_device`、`system_device`、`oem_product_brand`、`px30_evb_variant`、`oem_product_name`、`build_type`、`hardware`、`board` 和 `product`。 |
| `match.any[].all[].op`     | 可选；默认 `equals` | `equals`、`starts_with` 或 `contains`。1.1 版面板应用还接受 `not_equals`。在 1.1 中，每组至少需要一个不使用 `not_equals` 的谓词。                                                                                                                                                             |
| `match.any[].all[].values` | 必填                | 1 至 32 个小写纯文本值的列表，每个值最多 100 个字符。                                                                                                                                                                                                                                         |

精确匹配产品的组应比宽泛的回退组优先级更高。仅凭 `px30`、`rk3326`、`rk3566` 或 `rk3576` 等共用名称，不足以证明可以使用特定硬件的控制功能。

<a id="platform-and-hardware"></a>

### `platform` 和 `hardware`

这里的许多选项（包括关屏和继电器）还需要在 `requires.drivers` 中列出相应驱动。参见[驱动表](#conditional-driver-requirements)。

| 字段                                     | 是否必需              | 类型与验证                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | 必填                  | `none`、`android` 或 `toolbox`。                                                                                                                                                                                                                                                                                                                                                                   |
| `platform.app_can_su`                    | 必填                  | 布尔值。`su_form` 为 `none` 时必须为 `false`，为 `android` 或 `toolbox` 时也可设为 `false`。                                                                                                                                                                                                                                                                                                       |
| `platform.has_recents`                   | 可选；默认 `true`     | 布尔值。                                                                                                                                                                                                                                                                                                                                                                                           |
| `platform.has_native_navbar`             | 可选                  | 布尔值。会覆盖面板应用自身的检测结果。如需保留自动检测，请省略此字段。                                                                                                                                                                                                                                                                                                                             |
| `platform.launcher.vendor_home_packages` | 可选；默认为空        | 最多包含 8 个不重复的 Android 包名的列表。列出不属于应用抽屉的厂商主屏幕应用。导航栏的“启动器”按钮会跳过这些应用，没有其他符合条件的应用时会打开面板启动器。                                                                                                                                                                                                                                       |
| `hardware.led`                           | 必填                  | 映射。                                                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.led.mechanism`                 | 必填                  | `none`、`autodetect`、`rk3576-ioctl`、`rk3576-ioctl-daemon` 或 `sysfs-daemon`。从 1.1.0-rc2 起，还支持 `sysfs`，LED 路径在 `hardware.led.sysfs` 中指定。`platform.app_can_su` 为 `true` 时，不接受只能通过守护进程工作的机制。                                                                                                                                                                     |
| `hardware.led.transfer`                  | 可选；默认 `identity` | 传递曲线，如 `identity`、`rk3576-four-bit`、`perceptual`、`gamma` 或实测的 `points`。参数见面板应用提供的模式。                                                                                                                                                                                                                                                                                    |
| `hardware.screen_off`                    | 必填                  | 关屏驱动，如 `brightness-zero`、`su-blpower`、`daemon-blpower`、`keyevent`、`screen-timeout`、`device-admin`、`vendor-rpc` 或 `accessibility-lock`（1.0.9 及更高版本）。`vendor-rpc` 还需要 `platform.launcher.vendor_service`，该映射包含厂商应用的 `activity`（如 `com.example.app/.MainActivity`）和本地 TCP `port`。不同驱动的访问权限和唤醒要求各异，请查阅面板应用提供的模式并在实机上测试。 |
| `hardware.has_button_backlight`          | 可选；默认 `false`    | 布尔值。`true` 表示通过辅助程序启用按键背光。                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.local_wake`                    | 可选                  | 从 `touch`（触摸）、`proximity`（校准后挥手）和 `button`（实体按键）中选取不重复的值，指定面板完全黑屏时的唤醒方式。未知时省略。空列表或 null 表示只有 Home Assistant 可以唤醒面板。                                                                                                                                                                                                               |
| `hardware.zigbee_gateway_dir`            | 可选                  | 仅允许 `/vendor/bin/siliconlabs_host`。                                                                                                                                                                                                                                                                                                                                                            |
| `hardware.relay_base`                    | 可选                  | `/sys/class/relay`、`/sys/class/st_relay` 或 `/sys/class/strelay` 之一。1.0.7 及更高版本的面板应用还接受 `/sys/devices/platform/leds`。                                                                                                                                                                                                                                                            |
| `hardware.relay_base_fallbacks`          | 可选；默认 `[]`       | 路径列表，最多包含上述路径中的三个，彼此不得重复，也不得与 `relay_base` 重复。                                                                                                                                                                                                                                                                                                                     |
| `hardware.relay_polarity`                | 可选；默认 `normal`   | 适用于 1.1 及更高版本的面板应用。`normal`（1 表示开启）或 `inverted`（0 表示开启）。值设错会使所有继电器的开关状态反转。                                                                                                                                                                                                                                                                           |
| `hardware.button_led_gpio_base`          | 可选                  | 0 至 4092 的整数，表示四个 GPIO 中的第一个。                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.camera`                        | 可选                  | 布尔值。省略时使用 Android 列出的摄像头。`true` 表示即使 Android 未列出任何摄像头，也将摄像头列为候选。`false` 会隐藏摄像头。采集时始终需要屏幕指示器。关屏时还必须有亮起的 LED 指示灯，否则会停止采集。                                                                                                                                                                                           |
| `hardware.microphone`                    | 可选                  | `true` 声明已确认存在的麦克风，`false` 会隐藏麦克风。省略时，在通过采集检查后使用 Android 列出的麦克风。                                                                                                                                                                                                                                                                                           |
| `hardware.camera_lens_offset_px`         | 可选                  | 整数，表示从有效显示区顶部向上到镜头中心的屏幕像素数。用于确定摄像头使用指示灯的位置。未测量时请省略，指示灯会使用默认值。                                                                                                                                                                                                                                                                         |
| `hardware.touch_click_gain`              | 可选；默认 `0.2`      | 0.05 至 1.0 的数值，用于按比例调整触摸点击音量。                                                                                                                                                                                                                                                                                                                                                   |

<a id="sensors-and-identity"></a>

### `sensors` 和 `identity`

| 字段                            | 是否必需                  | 类型与验证                                                            |
| ------------------------------- | ------------------------- | --------------------------------------------------------------------- |
| `sensors.proximity_technology`  | 可选                      | 纯文本，1 至 100 个字符。声明使用 Android 接近传感器。                |
| `sensors.proximity_gpio`        | 可选                      | 0 至 4095 的整数，需要 root 权限。                                    |
| `sensors.light_technology`      | 可选                      | 纯文本，1 至 100 个字符。声明使用 Android 环境光传感器。              |
| `sensors.vi530x`                | 可选；默认 `false`        | 布尔值。VI530x 飞行时间测距传感器。需要经过身份验证的辅助程序。       |
| `sensors.cht8305`               | 可选；默认 `false`        | 布尔值。兼容 CHT8305 的室内温湿度传感器。需要经过身份验证的辅助程序。 |
| `sensors.room_temp_offset_c`    | 可选；默认 `0.0`          | -30 至 30 °C 的有限数值。                                             |
| `identity.manufacturer`         | 可选                      | 纯文本，1 至 100 个字符。省略时自动检测。                             |
| `identity.model`                | 可选                      | 纯文本，1 至 100 个字符。省略时自动检测。                             |
| `identity.model_label_strategy` | 可选；默认 `display-name` | `display-name` 或 `nspanel-product-version`。                         |

`nspanel-product-version` 从面板的产品版本中读取 NSPanel 型号变体和固件标签。

`sensors.proximity_calibration` 可为符合条件的实时数据源提供实测的默认校准值。

以下四个已停用的键仍会被接受，但会被忽略：`proximity_near_below`、`proximity_near_raw`、`proximity_far_raw` 和 `proximity_graded_strategy`。

<a id="input-cpu-and-display"></a>

### `input`、`cpu` 和 `display`

| 字段                                | 是否必需                    | 类型与验证                                                                                                                                                         |
| ----------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `input.evdev_buttons`               | 可选；默认 `[]`             | 最多包含 32 个 evdev 映射对象的列表。即使节点不同，也不允许重复的 `(sw, code)` 对。`device_name` 值不同的映射可以使用相同的对。                                    |
| `input.evdev_buttons[].node`        | 未设置 `device_name` 时必填 | 匹配 `/dev/input/eventN` 的字符串，`N` 为 1 至 3 位数字。                                                                                                          |
| `input.evdev_buttons[].device_name` | 未设置 `node` 时必填        | Android 输入设备的精确名称，最多 128 个字符。按键通过 Android 的 `AccessibilityService` 接收，不需要辅助程序。不能与 `node`、`grab: true` 或 `sw: true` 同时使用。 |
| `input.evdev_buttons[].code`        | 必填                        | Linux 输入码或开关码，为 1 至 767 的整数。                                                                                                                         |
| `input.evdev_buttons[].grab`        | 必填                        | 布尔值。为 true 时，通过 `EVIOCGRAB` 请求独占访问。                                                                                                                |
| `input.evdev_buttons[].event_type`  | 必填                        | 最多 64 个字符、匹配 `KEYCODE_[A-Z0-9_]+` 的字符串。                                                                                                               |
| `input.evdev_buttons[].sw`          | 可选；默认 `false`          | 布尔值。false 选择 `EV_KEY`，true 选择 `EV_SW`。                                                                                                                   |
| `input.evdev_buttons[].release`     | 可选；默认 `false`          | 布尔值。为 true 时还会报告按键松开，事件名为 `event_type` 的值后接 `_RELEASED`。                                                                                   |
| `cpu.governors`                     | 可选                        | 映射，仅允许键 `Performance`、`Efficiency` 和 `Auto`。各值为 1 至 32 个字符、匹配 `[a-z][a-z0-9_-]*` 的调频策略名称。                                              |
| `display.physical_ppi`              | 可选                        | 50 至 1000 的整数。                                                                                                                                                |

### `provisioning`

| 字段                                          | 是否必需                                      | 类型与验证                                                                                                                                |
| --------------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | 已停用                                        | 接受但忽略。                                                                                                                              |
| `provisioning.software`                       | 可选；默认 `{}`                               | 映射。                                                                                                                                    |
| `provisioning.software.webview.artifact`      | 存在 `provisioning.software.webview` 时必填   | 下表中的一个 ID。                                                                                                                         |
| `provisioning.software.companion.max_version` | 存在 `provisioning.software.companion` 时必填 | 语法和长度限制与 `requires.min_core_version` 相同。                                                                                       |
| `provisioning.display.density`                | 可选                                          | 80 至 640 dpi 的整数，或 `nspanel-variant`。                                                                                              |
| `provisioning.display.font_scale`             | 可选                                          | 0.5 至 1.5 的有限数值。                                                                                                                   |
| `provisioning.packages`                       | 可选；默认 `[]`                               | 最多 128 个软件包对象的列表。                                                                                                             |
| `provisioning.packages[].package`             | 必填                                          | 唯一的 Android 包名，匹配 `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`。                                                                     |
| `provisioning.packages[].desired_state`       | 可选；默认 `disabled`                         | `disabled`。描述目标状态，不代表同意应用该状态。                                                                                          |
| `provisioning.packages[].importance`          | 可选；默认 `optional`                         | `recommended` 或 `optional`。仅影响显示方式，绝不会默认应用。                                                                             |
| `provisioning.packages[].tags`                | 可选；默认 `[]`                               | 最多包含八个标签的列表。每个标签为 1 至 24 个字符，以字母开头，仅含小写 ASCII 字母、数字或 `-`。                                          |
| `provisioning.packages[].note`                | 可选；默认空字符串                            | 最多 500 个字符的字符串。                                                                                                                 |
| `provisioning.recipes`                        | 可选；默认 `[]`                               | 最多 32 个配方的列表。                                                                                                                    |
| `provisioning.recipes[].id`                   | 必填                                          | 唯一的已注册 ID。模式 2 支持 `nspanel-pro.watchdog-e2big-repair` 和 `tpa10.vendor-stack-minimize`。不能包含参数、命令、URL 或工作流定义。 |

`nspanel-variant` 根据面板的产品版本选择文档中规定的 86P 或 120P 显示密度。

`provisioning.software.webview.artifact` 接受以下 ID：

| 制品 ID               | 构建                                                                                                              |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`，ARM ABI 为 `armeabi-v7a` 和 `arm64-v8a`，适用于 Android 8–9。           |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`，ARM ABI 为 `armeabi-v7a`，适用于 Android 10 或更高版本。                |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`，ARM ABI 为 `armeabi-v7a` 和 `arm64-v8a`，适用于 Android 10 或更高版本。 |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`，ARM ABI 为 `armeabi-v7a`，适用于 Android 10 或更高版本。                |

导入或激活配置文件不会开始更新。参见[更新 WebView](/zh-hans/hardware/guides/update-the-webview/)。

<a id="conditional-driver-requirements"></a>

### 各种条件下所需的驱动

驱动内置于面板应用中。请将各字段选用的所有驱动列入 `requires.drivers`。其中有些驱动无需 root 权限即可工作。

| 配置文件条件                                                      | 必需驱动                    |
| ----------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` 且 `platform.app_can_su: true`        | `access.android-su`         |
| `platform.su_form: toolbox` 且 `platform.app_can_su: true`        | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                              | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                            | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                     | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                            | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs`（1.1.0-rc2 及更高版本）           | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                            | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                 | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                             | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                   | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                             | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                               | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                 | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock`（1.0.9 及更高版本）     | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` 存在                                | `radio.siliconlabs-host`    |
| `hardware.relay_base` 存在，或 `relay_base_fallbacks` 非空        | `relay.sysfs`               |
| `hardware.button_led_gpio_base` 存在                              | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                             | `input.button-backlight`    |
| `sensors.proximity_technology` 或 `sensors.light_technology` 存在 | `sensor.android`            |
| `sensors.proximity_gpio` 存在                                     | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                           | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                            | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` 存在                                 | `input.evdev`               |
| `input.evdev_buttons[].device_name` 存在                          | `input.android-keys`        |
| `provisioning.software.webview` 存在                              | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## 能力与已编译驱动

配置文件不能提供：

- shell 命令或参数数组；
- 辅助守护进程命令名；
- 任意文件系统读写操作；
- 原生库、ioctl 编号或字节载荷；
- APK URL、签名者哈希或新的更新制品；
- 可访问网络、文件系统、进程、反射或时钟的可执行表达式；
- 凭据、Home Assistant 令牌或 MQTT 配置。

声明某项能力并不能证明它可以正常工作。

<a id="match-rules"></a>

## 匹配规则

面板按以下顺序选择第一个适用的配置文件：

1. 你选择并固定到确切修订版的有效配置文件；
2. 与产品精确匹配的内置配置文件（随应用提供）；
3. 内置的兼容性回退配置文件；
4. Generic。

在匹配的内置配置文件中，匹配组优先级最高的胜出。若仍并列，则比较 `match.priority`。若完全并列，则使用 Generic。

无论优先级多高，面板都不会自动选择导入的配置文件。你必须手动选择，且其规则必须与面板匹配。

使用 1.0 版面板应用时，请保存配置文件，然后在 **配置文件** 页面选择 **激活**。必须有人在面板旁。参见[1.0 版面板应用](/zh-hans/reference/profiles/#panel-app-10)。

在 Panel Assistant 1.1 中，打开 **所有面板** → **配置文件**，为单块面板或某类面板选择配置文件。在此处保存对共享配置文件的更改后，所有使用该文件的面板都会自动更新。

<a id="compatibility-behaviour"></a>

## 兼容性行为

配置文件不兼容不会阻止面板应用启动。

- 模式 1 的修订版可以列出、导出和删除，但不能激活。
- 无法识别必需的驱动或变换时，无法激活配置文件。
- 应用更新后，面板会重新检查本地修订版。
- 如果选中的修订版不兼容，面板会改用上次正常工作的修订版、匹配的内置配置文件或 Generic。
- 激活失败时，会回退到上次正常工作的修订版。
- 如果没有可运行的面板专用配置文件，面板会使用内置的 `generic.yaml`。
- 如果该文件缺失或损坏，本地管理页面仍可使用，但不提供任何硬件功能。

<a id="compatibility-checklist-for-authors"></a>

## 作者兼容性检查清单

共享新修订版前，请确认：

- 每个字段和所需驱动都能在文件声明支持的最低版本面板应用上正常工作；
- 每个声明支持的型号和固件系列都有精确匹配测试；
- 文件不会匹配使用同一 SoC 的其他产品；
- 对于 `nspanel-variant` 等命名策略，已分别测试略低于切换点、恰好处于切换点和略高于切换点的情况；
- 每个精确匹配组的优先级都高于对应的宽泛回退组，且已测试与其他配置文件的匹配冲突；
- 缺少可选硬件或访问权限不会阻止启动；
- 仍可回滚到上一个修订版。
