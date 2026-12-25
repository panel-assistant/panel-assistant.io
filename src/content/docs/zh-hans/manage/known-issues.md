---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: 已知问题
description: Panel Assistant 及配套面板应用的已知限制和应对方法。
---

其他问题请在[问题跟踪器](https://github.com/panel-assistant/ha-integration/issues)中报告，并提供面板型号和您观察到的情况。

<a id="voice-can-start-switched-on"></a>

## 语音功能可能默认开启

如果不希望面板监听唤醒词，请打开面板的[**配置**页面](/zh-hans/manage/voice-assistant/#turn-it-on)，在**语音**下关闭**语音助手**。如果 Panel Assistant 已知面板有麦克风，语音功能默认开启，除非您此前已将其关闭。

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## 面板唤醒时可能要求输入 PIN

如果希望面板唤醒后直接显示仪表盘，请移除锁屏 PIN。部分面板可能会在屏幕关闭时锁定。

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## 将备份恢复到无 root 面板时可能跳过部分设置

请检查恢复结果中是否有跳过的设置或失败项。在已获取 root 的面板上创建的备份，可能包含[无 root 面板](/zh-hans/hardware/guides/root-access/#routes-by-panel)无法应用的设置。恢复过程会列出跳过的设置，并应用受支持的设置。
