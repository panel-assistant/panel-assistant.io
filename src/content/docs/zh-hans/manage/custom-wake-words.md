---
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
title: 自定义唤醒词
description: 训练 microWakeWord 模型，在面板上或通过 Panel Assistant 导入，并进行调优。
---

四个随附唤醒词都是 [microWakeWord](https://github.com/kahrendt/microWakeWord) 模型。面板的[语音助手](/zh-hans/manage/voice-assistant/)也可以使用兼容的量化流式 microWakeWord 模型。本文介绍如何训练模型、准备清单、导入文件并测试结果。

## 训练模型

microWakeWord 是 Kevin Ahrendt 开发的独立开源项目，采用 Apache-2.0 许可证；其[训练笔记本](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb)介绍了完整流程，是权威参考。概要如下：

1. **选择短语并生成合成样本。** 设定目标短语后，笔记本会用 [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) 合成最多 1000 条不同声音朗读该短语的样本。
2. **增强样本。** 笔记本会为合成音频加入均衡、失真、音高变化和房间脉冲响应卷积等效果，并混入示例音频数据集的背景噪声和音乐，让模型在录音有干扰时也能识别目标短语。
3. **训练。** 模型按可配置的步数训练，然后从非流式模型转换为面板实际运行的流式形式。笔记本本身说明，在 Google Colab 中训练可行，但明显慢于本地 GPU。
4. **导出。** 训练好的模型会导出为量化的流式 TensorFlow Lite 文件，也就是您将导入的 `.tflite` 文件。

如果已有适用于目标短语的模型，请从可信来源下载其 JSON 清单和匹配的模型文件。采用 Apache-2.0 许可的 [ESPHome 唤醒词模型仓库](https://github.com/esphome/micro-wake-word-models)在 `models/v2/` 中发布成对的文件。面板仍会检查自己的引擎能否运行该模型。笔记本说明，用其示例数据集训练的模型适合个人非商业用途。

## 编写清单

每个唤醒词都需要一个小型 JSON 清单，与对应的 `.tflite` 文件放在一起。可将 ESPHome 的 microWakeWord 第 2 版格式作为起点。该格式的清单仍须满足面板的限制。

- `"type"` 为 `"micro"`。
- `"model"` 为 `.tflite` 文件名，不含目录路径。
- `"micro"` 包含 `probability_cutoff`（0 至 1）、`feature_step_size`（以毫秒为单位的正整数）和 `sliding_window_size`（正整数）。1.1 面板应用和集成将后两项分别限制为 1 至 30 毫秒和 1 至 1000 个分数。随附模型使用 10 毫秒的特征步长。

可选字段包括 `wake_word`（界面显示的标签，默认为唤醒词 ID）、`author`、`website`、`trained_languages`、`version` 和 `micro.tensor_arena_size`（最多 1 MiB）。示例中的 `minimum_esphome_version` 是 ESPHome 元数据。

以下是内置 Hey Jarvis 清单，作为格式示例：

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

### 选择 `probability_cutoff` 和 `sliding_window_size`

两者都在误唤醒和漏唤醒之间进行权衡，没有适合所有模型的唯一正确值：

- **`probability_cutoff`** 是模型报告检测结果前必须达到的置信度阈值。提高它，面板就不容易被仅仅听起来相似的声音唤醒，但也更可能漏掉真正、较轻声或较随意说出的唤醒短语。降低它则相反。内置模型的值约为 `0.97`；训练笔记本本身建议根据训练模型的实际表现调整阈值，而不是假定一个数值适合所有模型。
- **`sliding_window_size`** 决定面板在触发唤醒前对多少个连续模型分数取平均值。窗口越小，响应越快，但越容易受到单次噪声尖峰影响。较大的窗口可以平滑这类尖峰，代价是唤醒稍慢。

从模型自身文档或笔记本运行所建议的值开始，导入模型，然后使用[测试与调优](#测试与调优)介绍的面板近阈值日志进行调整。

## 导入模型

### 从面板的设置页面

如果面板有麦克风，而且您在面板上管理其唤醒词，可使用此方法。在 **设置** 的 **语音** 卡片中找到 **导入已训练的唤醒词**。如果高级设置已折叠，请展开。如果 **设置** 显示 **在 All panels 中更改**，请改用 **所有面板 → 设置** 导入。同时选择 `.json` 清单和 `.tflite` 文件，再按 **导入**。在 1.0.7 版面板应用中，如果面板处于强化模式，远程直接打开该面板的网页界面进行导入须在该面板上批准。面板会用自己的引擎验证模型。验证失败时，同一 ID 下先前导入的副本会保留。清单和模型的大小上限分别为 16 KiB 和 2 MiB。

此方法根据 `.tflite` 文件名生成 ID。面板将不含扩展名的文件名转为小写，用下划线替换不属于 a–z 或 0–9 的连续字符，去掉开头和结尾的下划线，并最多使用 64 个字符。ID 必须以字母开头。导入时不能使用随附唤醒词的 ID。使用相同的 ID 成功导入会替换先前导入到该面板的副本。

本地导入后即可选择唤醒词。要使用它，请在 **唤醒词** 中勾选，并在 **唤醒词流水线** 中选择对应的流水线。Home Assistant 收到面板更新后的语音配置后，也会在该面板 Assist 实体的唤醒词选择器中显示该模型。

### 在多块面板上

**使用 1.1 版集成和兼容的面板应用时。** 在 Panel Assistant 侧边栏中打开 **所有面板 → 设置**，找到 **语音助手** 卡片并展开高级设置。在 **添加唤醒词** 中选择 **导入已训练的唤醒词…**，按 **添加**，然后同时选择 `.json` 和 `.tflite` 文件。此方法根据 `.json` 文件名生成 ID。如果也使用面板本地导入，请让两个文件使用相同的文件名主体，仅扩展名不同。

Panel Assistant 会检查上传内容并将共享副本保存在 Home Assistant 中。采用共享语音设置且配有麦克风的兼容面板连接时，Panel Assistant 会将模型发送给它们。每块面板用自己的引擎验证模型。如果所选唤醒词列表还有空位，Panel Assistant 也会集中勾选该词。请在 **唤醒词** 中确认它已勾选，并在同一卡片中选择流水线。如果 Panel Assistant 在该 ID 下已经保存了不同的文件，请先移除共享唤醒词，或用新 ID 导入一对文件。

**面板应用和集成均为 1.0.7 时。** 直接在某块面板上导入的内容仅保留在该面板上。要共享模型，请在 Panel Assistant 侧边栏选择面板，然后在侧边栏内打开 **设置**。该面板验证模型后，Panel Assistant 会保留共享副本，并发送给其他配有麦克风的兼容面板。日后从侧边栏以相同 ID 导入可以替换原有共享副本。使用时须在各面板上分别选择唤醒词和流水线。

如果 Panel Assistant 在共享 ID 下发现不同的模型，且无法识别为先前的共享副本，就会保留该模型，并报告[保留了唤醒词](/zh-hans/home-assistant/repairs/#wake-word-kept)。如果面板在安装时拒绝模型，请查看[拒绝了唤醒词](/zh-hans/home-assistant/repairs/#wake-word-refused)并阅读原因。连接中断或不支持安装命令时，可能只会出现警告。

## 测试与调优

在 Home Assistant 的面板设备页面选择 **访问**，然后打开 **日志**。如果能通过默认端口直接访问面板，请使用 `http://<panel>:8888/logs`。在 Panel Assistant 1.1 中，还可以打开 **所有面板 → 日志** 并筛选该面板的 **应用** 日志。确认日志会显示 **信息** 级别的消息。在语音助手监听时说出已选择的唤醒词。应用可能记录接近阈值但未触发的尝试，例如 `wake word my_wake_word heard at 0.86, short of its cutoff`，并显示该次尝试中的最高平均分。如果分数反复略低于阈值，可以略微调低清单中的 `probability_cutoff`，或提高面板 **语音** 卡片中的 **唤醒灵敏度**。如果没有看到这类日志，请检查麦克风是否正常及是否已选择唤醒词。分数低于诊断阈值时不会记录这类日志。识别仍不理想时，可尝试使用更多样的训练样本。 在 Panel Assistant 1.1 中，[唤醒音频片段](/zh-hans/manage/voice-assistant/#唤醒音频片段)可保留每次唤醒发起对话前的声音，方便您听出触发原因，也可下载为带有唤醒词和分数的 WAV 文件。
