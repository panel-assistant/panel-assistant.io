---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: 自定义唤醒词
description: 在面板上导入 microWakeWord 模型，进行测试和调优，或训练自己的模型。
---

您需要两个文件。一个是清单，即描述模型的小型 `.json` 文件。另一个是对应的量化流式 [microWakeWord](https://github.com/kahrendt/microWakeWord) 模型，即 `.tflite` 文件。

请从可信来源下载一对匹配的文件，例如 [ESPHome 唤醒词模型仓库](https://github.com/esphome/micro-wake-word-models)中的 `models/v2/` 目录。您也可以[训练自己的模型](#training-a-model)。

<a id="importing-the-model"></a>

## 导入模型

在配有麦克风的面板上打开 **配置**。如果 **语音** 卡片显示 **在所有面板中更改**，请为所有面板导入。否则，请在单块面板上导入。

<a id="on-all-panels-panel-assistant-11"></a>

### 在所有面板上（Panel Assistant 1.1）

1. 在 Panel Assistant 侧边栏中打开 **所有面板 → 设置**。
2. 展开 **语音助手** 卡片的高级设置。在 **添加唤醒词** 中选择 **导入已训练的唤醒词…**，然后按 **添加**。
3. 同时选择 `.json` 和 `.tflite` 文件。
4. 确认 **唤醒词** 下已勾选新词，然后在同一卡片的 **启动** 下选择对应的[流水线](/zh-hans/manage/voice-assistant/#wake-words-and-pipelines)。

采用共享语音设置且配有麦克风的兼容面板连接时，Panel Assistant 会将模型发送给它们。

唤醒词的 ID 来自 `.json` 文件名。如果该 ID 下已有不同的文件，请按[替换共享唤醒词](#replacing-a-shared-wake-word)中的步骤操作。

<a id="on-one-panel"></a>

### 在单块面板上

通过 Panel Assistant 侧边栏导入也会将模型共享给其他配有麦克风的兼容面板，还可能替换 ID 相同的共享模型。要仅在这块面板上导入，请通过 `http://<panel>:8888` 直接打开该面板。

1. 在面板的 **配置** 页面上，找到 **语音** 卡片高级设置中的 **导入已训练的唤醒词**。
2. 同时选择 `.json` 和 `.tflite` 文件，然后按 **导入**。如果您从其他设备直接打开了处于强化模式的面板，请在该面板上批准导入。
3. 在 **唤醒词** 下勾选该词，并在 **唤醒词流水线** 下选择对应的流水线。在 1.0 版中，每块需要使用该词的面板都要执行这一步。

此处的 ID 来自 `.tflite` 文件名。ID 必须以字母开头，且不能与随附唤醒词的 ID 相同。再次导入相同 ID 的模型会替换先前的副本，除非面板无法运行新模型。

清单的大小上限为 16 KiB，模型的大小上限为 2 MiB。

<a id="if-a-panel-does-not-take-the-model"></a>

### 如果面板未接受模型

在 Home Assistant 的“修复”中查找[保留了唤醒词](/zh-hans/home-assistant/repairs/#wake-word-kept)或[拒绝了唤醒词](/zh-hans/home-assistant/repairs/#wake-word-refused)。如果面板未连接，可能不会显示任何修复项。

<a id="replacing-a-shared-wake-word"></a>

### 替换共享唤醒词

在 Panel Assistant 1.1 中：

1. 重命名 `.json` 文件。仅重命名 `.tflite` 文件还不够。
2. 打开 **所有面板 → 设置**，然后在 **语音助手** 卡片的高级设置中导入这两个文件。
3. 在 **启动** 下为新词选择与旧词相同的选项，然后取消勾选旧词。如果两者显示的名称相同，旧词在新词上方。
4. 确认新词在各块面板上都能正常使用后，为旧词选择 **移除**，这会从所有面板上移除旧词。如果新词无法正常使用，请重新勾选旧词，并重新设置其 **启动** 选项。

<a id="testing-and-tuning"></a>

## 测试与调优

1. 在 Panel Assistant 1.1 中，打开 **所有面板 → 日志**，筛选出该面板的 **应用** 日志。在 1.0 版中，打开 `http://<panel>:8888/logs`。
2. 显示 **信息** 级别的消息，然后在语音助手监听时说出唤醒词。
3. 查找分数接近但未达到阈值的记录，例如 `wake word my_wake_word heard at 0.86, short of its cutoff`。

**分数经常略低于阈值：** 提高 **语音** 卡片中的 **唤醒灵敏度**，或略微调低清单中的 `probability_cutoff`。

**出现误唤醒：** 降低 **唤醒灵敏度**，或调高 `probability_cutoff`。在 Panel Assistant 1.1 中，可以通过[唤醒音频片段](/zh-hans/manage/voice-assistant/#wake-clips)听听是什么声音触发了唤醒。

**没有接近但未达到阈值的记录：** 检查麦克风是否正常工作，以及是否已选中唤醒词。分数过低时不会记录。

**识别效果仍然不佳：** 使用更多样的样本重新训练。

更改清单或模型后，请重新导入这两个文件。对于 1.1 版中的共享唤醒词，请按[替换共享唤醒词](#replacing-a-shared-wake-word)中的步骤操作。

<a id="training-a-model"></a>

## 训练模型

按照 Kevin Ahrendt 编写的 [microWakeWord 训练笔记本](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb)操作。您设定短语后，笔记本会生成语音样本、训练模型并导出 `.tflite` 文件。然后为模型[编写清单](#writing-the-manifest)。

笔记本说明，用其示例数据集训练的模型适合个人非商业用途。

<a id="writing-the-manifest"></a>

## 编写清单

以下是内置 Hey Jarvis 清单示例，请根据您的模型修改：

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

| 字段                  | 值                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                           |
| `model`               | `.tflite` 文件名，不含目录路径                                                                    |
| `probability_cutoff`  | 0 至 1。值越高，误唤醒越少，但漏唤醒越多。随附模型使用 `0.9` 至 `0.97`。                          |
| `feature_step_size`   | 以毫秒为单位的整数，1.1 版中为 1 至 30。随附模型使用 10。                                         |
| `sliding_window_size` | 计算平均值时使用的分数个数，1.1 版中为 1 至 1,000。值越小，响应越快；值越大，越能忽略短暂的噪声。 |
| `wake_word`           | 可选。设置中显示的名称，默认为唤醒词 ID。                                                         |
| `tensor_arena_size`   | 可选，最多 1 MiB                                                                                  |

`author`、`website`、`trained_languages` 和 `version` 也都是可选字段。`minimum_esphome_version` 是 ESPHome 元数据。请先使用模型文档或笔记本运行结果建议的阈值和窗口大小。
