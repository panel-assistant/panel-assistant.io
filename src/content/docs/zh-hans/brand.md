---
title: 品牌素材
description: Panel Assistant 的字标和图标，提供各种常用格式和尺寸。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

任何服务、页面或应用都可以使用这些文件。你可以直接链接到 `https://panel-assistant.io/brand/` 下的文件，也可以从这里下载。文件路径固定不变。

![白色背景上的 Panel Assistant 字标](/brand/wordmark-on-light-96.jpg)

![深色背景上的 Panel Assistant 字标](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## 文件

在 `/brand/` 后加上文件名，例如 `/brand/icon-square-256.png`。

字标由图标和旁边的名称组成。`N` 表示图标的宽度，或字标中设备边框的高度。可选值为 16、24、32、48、64、96、128、180、192、256、384、512 或 1024。

深色背景的 JPEG 文件使用的背景色为 `#0F1113`。

| 素材                           | 透明背景                                                                       | 白色或深色背景                                            |
| ------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| 紧边版图标，4:3                | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| 方形图标，四周略有留白         | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| 头像版图标，为圆形裁剪预留空间 | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| 适用于深色背景的字标           | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg`（深色背景）                      |
| 适用于浅色背景的字标           | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg`（白色背景）                     |

字标的宽度约为 `6.67 N`。

<a id="the-icon"></a>

## 图标

不要给图标改色、添加描边，也不要为它单独添加填充形状作为底衬。

设备边框的颜色为 `#607D8B`，带有一条 `#CFD8DC` 色细线。屏幕的颜色为 `#10284A`，上面有房屋图形。

<a id="setting-the-name-yourself"></a>

## 自行排版名称

现成的字标文件已遵循这些规则。如果自行排版名称，请使用字重为 500 的 [Sora](https://fonts.google.com/specimen/Sora) 字体，字号为 40 px 时，字距设为 -1.5 px。将名称放在图形标志（设备边框）右侧，文字基线与房屋图形的底边对齐。

图形标志高度为 `H` 时，请保持以下比例：

- **字号：** `0.71 H`。此时大写字母的高度约为 `0.53 H`。
- **图形标志与名称之间的间距：** `0.18 H`。
- **图形标志向下超出基线的高度：** `0.233 H`。在 CSS 中使用 `vertical-align: -0.233 × H`。

<a id="pinning-a-version"></a>

## 固定版本

每次构建网站时，都会重新生成这些文件。要固定使用某个版本的副本，请在下载时记下 [/build.json](https://panel-assistant.io/build.json) 中列出的提交。你可以从[该仓库](https://github.com/panel-assistant/panel-assistant.io)的这一提交构建出相同的文件。

母版文件为 `src/brand/icon.svg` 和 `src/brand/name.svg`。

<a id="licences"></a>

## 许可证

图标包含 Home Assistant 标志，该标志仍归 Home Assistant 项目所有。本项目的 [Apache 2.0 许可证](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) 不涵盖该标志。

Sora 根据 SIL Open Font Licence 1.1 发布。字标文件以轮廓形式保存名称，不包含字体。
