---
title: 显示尺寸调整
description: 通过调整密度和文字大小，让面板上的 Home Assistant 仪表盘尺寸与桌面浏览器中的显示效果一致。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

如果面板上的卡片过大、被裁切或过小，请调整密度和文字大小。

1. 在桌面浏览器中打开同一个仪表盘。
2. 在 Home Assistant 中，从 Panel Assistant 侧边栏选择面板。依次打开 **安装**、**显示尺寸**。
3. 调整 **逻辑密度（dpi）**，直到布局与桌面浏览器中的一致。提高密度会放大所有内容，降低密度则会缩小所有内容。
4. 调整 **文字大小**，直到文字大小与桌面浏览器中的一致。此控件调整仪表盘中的文字大小，密度则影响整个布局。

更改会实时生效，重启后仍会保留。**重置** 会将密度恢复为 Android 的出厂基础密度，并将文字大小恢复为 1.0。

<a id="if-display-sizing-is-locked"></a>

## 如果显示尺寸已锁定

应用目前无法在此面板上更改这些设置。如果面板使用[内置渲染器](/zh-hans/manage/built-in-renderer/)，请改为调整 **配置** 选项卡中的 **缩放（%）**。

调整显示尺寸通常需要厂商提供的 root 访问权限（`su`）或 [root 辅助程序](https://github.com/panel-assistant/android/blob/main/helper/README.md)。即使两者都没有，只要面板固件允许，仍有可能调整显示尺寸。

<a id="recommended-values"></a>

## 推荐值

部分受支持型号提供了推荐密度，其中大多数也提供推荐文字大小。如果面板既没有 `su`，也没有 root 辅助程序，但报告了这些推荐值，Panel Assistant 会在 ADB 设置过程中尝试应用这些值。在[移除应用](/zh-hans/manage/removal-risks/)时，Panel Assistant 会尝试恢复原来的值。
