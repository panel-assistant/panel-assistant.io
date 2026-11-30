---
title: 品牌素材
description: Panel Assistant 的字标和图标，通过固定路径提供各种常用格式和尺寸，并附有两者的组合排版规则。
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

Panel Assistant 的字标和图标以一组固定文件的形式，通过 `https://panel-assistant.io/brand/` 下可预知的路径提供，让任何服务、页面或应用都能直接使用，无需自行绘制。应用和 Home Assistant 集成都从这组文件中复制各自使用的图标和字标。

![白色背景上的 Panel Assistant 字标](/brand/wordmark-on-light-96.jpg)

![深色背景上的 Panel Assistant 字标](/brand/wordmark-on-dark-96.jpg)

## 文件

每个文件的路径都是 `/brand/` 后接下列文件名之一。`N` 可取 16、24、32、48、64、96、128、180、192、256、384、512 和 1024，表示图标的宽度，或字标中图形标志的高度。PNG 和 WEBP 文件的背景透明；JPEG 不支持透明背景，因此绘制在白色或深色（`#0F1113`）背景上。

| 素材                                                               | 透明背景                                                                       | 带背景                                                    |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| 图标，紧边版：设备边框，4:3                                        | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| 图标，方形版：置于正方形内的设备边框，四周略有留白                 | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| 图标，头像版：设备边框置于内切圆内，周围留有一圈空白，适合圆形裁剪 | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| 适用于深色背景的字标：浅色名称                                     | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg`（深色背景）                      |
| 适用于浅色背景的字标：深色名称                                     | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg`（白色背景）                     |

宽度为 `N` 的紧边版图标，尺寸为 `N` × `0.75 N`。图形标志高度为 `N` 的字标，宽度约为 `6.67 N`。

## 组合排版

名称使用字重为 500 的 [Sora](https://fonts.google.com/specimen/Sora) 字体，字距较紧（字号为 40 px 时，字距为 -1.5 px），位于图形标志右侧，文字基线与房屋图形的底边对齐。与高度为 `H` 的图形标志并排时：

- 名称高度为 `0.71 H`（图形标志高 56 时，名称高 40）；
- 图形标志与名称之间的间距为 `0.18 H`（图形标志高 56 时，间距为 10）；
- 图形标志向下超出基线 `0.233 H`，即房屋图形下方的设备边框部分，因此在 CSS 中，名称旁的图形标志使用 `vertical-align: -0.233 × H`。

字标文件中的名称已按此方式排版。如果自行排版名称，请保持这些比例和字体；不要凭目测重新调整图形标志与名称之间的平衡。

## 图标

图形标志由 `#607D8B` 色的设备边框、`#CFD8DC` 色细线（环绕 `#10284A` 色屏幕），以及屏幕上的房屋图形组成。请按原样使用：不要改色、添加描边，也不要为它单独添加填充形状作为底衬。圆形头像请使用头像版文件，这些文件为裁剪预留了空间。

## 获取副本

每次构建网站时，所有文件都会从网站仓库中的母版 `src/brand/icon.svg` 和 `src/brand/name.svg` 构建生成。要固定使用某个版本的副本，请记录提供该副本的网站构建版本：[/build.json](https://panel-assistant.io/build.json) 会列出对应的提交，从[该仓库](https://github.com/panel-assistant/panel-assistant.io)的这一提交可以构建出相同的文件。

图标包含 Home Assistant 标志，该标志仍归 Home Assistant 项目所有，不在本项目许可证的涵盖范围内。Sora 根据 SIL Open Font Licence 1.1 发布；名称以轮廓形式提供，因此这里没有重新分发字体。
