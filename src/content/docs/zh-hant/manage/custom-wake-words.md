---
title: 自訂喚醒詞
description: 在面板上匯入、測試及微調 microWakeWord 模型，或自行訓練模型。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

您需要兩個檔案。一個是資訊清單，也就是描述模型的小型 `.json` 檔案。另一個是對應的量化串流 [microWakeWord](https://github.com/kahrendt/microWakeWord) 模型，檔案格式為 `.tflite`。

請從信任的來源下載成對的檔案，例如 [ESPHome 喚醒詞模型存放庫](https://github.com/esphome/micro-wake-word-models)中的 `models/v2/` 目錄。您也可以[自行訓練模型](#training-a-model)。

<a id="importing-the-model"></a>

## 匯入模型

在有麥克風的面板上開啟**設定**。如果**語音**卡片顯示**到「所有面板」變更**，請匯入至所有面板。否則，請在單一面板上匯入。

<a id="on-all-panels-panel-assistant-11"></a>

### 匯入至所有面板（Panel Assistant 1.1）

1. 在 Panel Assistant 側邊欄中開啟**所有面板 → 設定**。
2. 展開**語音助理**卡片的進階設定。在**新增喚醒詞**下選擇**匯入已訓練的喚醒詞…**，再按**新增**。
3. 一起選取 `.json` 和 `.tflite` 檔案。
4. 確認已在**喚醒詞**下勾選新的喚醒詞，再到同一張卡片的**啟動**下選擇對應的[管線](/zh-hant/manage/voice-assistant/#wake-words-and-pipelines)。

相容且有麥克風的面板若採用共用語音設定，Panel Assistant 會在這些面板連線時傳送模型。

喚醒詞的 ID 取自 `.json` 檔名。如果該 ID 已有不同的檔案，請依照[取代共用喚醒詞](#replacing-a-shared-wake-word)的步驟操作。

<a id="on-one-panel"></a>

### 在單一面板上匯入

透過 Panel Assistant 側邊欄匯入，也會將模型分享給其他相容且有麥克風的面板，並可能取代相同 ID 的共用模型。如果只想匯入至這台面板，請直接開啟 `http://<panel>:8888`。

1. 在面板的**設定**頁面中，找到**語音**卡片進階設定裡的**匯入已訓練的喚醒詞**。
2. 一起選取 `.json` 和 `.tflite` 檔案，再按**匯入**。如果您從其他裝置直接開啟已啟用強化模式的面板，請在該面板上核准匯入。
3. 在**喚醒詞**下勾選該喚醒詞，並在**喚醒詞管線**下選擇對應的管線。在 1.0 版中，每台要使用該喚醒詞的面板都要執行這個步驟。

這個方法會從 `.tflite` 檔名產生 ID。ID 必須以字母開頭，且不能與隨附喚醒詞的 ID 相同。再次匯入相同 ID 的模型會取代先前的副本，除非面板無法執行新模型。

資訊清單上限為 16 KiB，模型上限為 2 MiB。

<a id="if-a-panel-does-not-take-the-model"></a>

### 如果面板未接受模型

請到 Home Assistant 的修復項目中查看是否有[已保留喚醒詞](/zh-hant/home-assistant/repairs/#wake-word-kept)或[喚醒詞遭拒](/zh-hant/home-assistant/repairs/#wake-word-refused)。面板未連線時，可能不會顯示修復項目。

<a id="replacing-a-shared-wake-word"></a>

### 取代共用喚醒詞

在 Panel Assistant 1.1 中：

1. 重新命名 `.json` 檔案。只重新命名 `.tflite` 檔案還不夠。
2. 開啟**所有面板 → 設定**，再到**語音助理**卡片的進階設定中匯入這兩個檔案。
3. 在**啟動**下為新喚醒詞選擇與舊喚醒詞相同的管線，再取消勾選舊喚醒詞。如果兩者顯示的名稱相同，舊喚醒詞會排在新喚醒詞上方。
4. 確認新喚醒詞在各面板上都能正常使用後，選擇舊喚醒詞的**移除**，即可從所有面板移除舊喚醒詞。如果新喚醒詞無法正常使用，請重新勾選舊喚醒詞，並在**啟動**下重新選擇管線。

<a id="testing-and-tuning"></a>

## 測試與微調

1. 在 Panel Assistant 1.1 中，開啟**所有面板 → 日誌**，篩選出該面板的**應用程式**日誌。在 1.0 版中，請開啟 `http://<panel>:8888/logs`。
2. 顯示**資訊**層級的訊息，然後在語音助理聆聽時說出喚醒詞。
3. 查看是否有分數接近但未達門檻的記錄，例如 `wake word my_wake_word heard at 0.86, short of its cutoff`。

**分數經常只差一點就達標：** 在**語音**卡片中調高**喚醒靈敏度**，或稍微降低資訊清單中的 `probability_cutoff`。

**誤觸發喚醒：** 調低**喚醒靈敏度**，或提高 `probability_cutoff`。在 Panel Assistant 1.1 中，您可以聆聽[喚醒音訊片段](/zh-hant/manage/voice-assistant/#wake-clips)，找出觸發喚醒的聲音。

**沒有接近門檻的記錄：** 請確認麥克風正常運作，而且已選取該喚醒詞。分數很低時不會留下記錄。

**辨識效果仍不理想：** 使用更多樣的樣本重新訓練模型。

變更資訊清單或模型後，請重新匯入這兩個檔案。如果是 1.1 版的共用喚醒詞，請依照[取代共用喚醒詞](#replacing-a-shared-wake-word)的步驟操作。

<a id="training-a-model"></a>

## 訓練模型

請依照 Kevin Ahrendt 的 [microWakeWord 訓練筆記本](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb)操作。您設定喚醒語句後，筆記本會產生語音樣本、訓練模型並匯出 `.tflite` 檔案。接著請[撰寫資訊清單](#writing-the-manifest)。

依筆記本的說明，使用其範例資料集訓練的模型適合個人非商業用途。

<a id="writing-the-manifest"></a>

## 撰寫資訊清單

以下範例是隨附的 Hey Jarvis 資訊清單，請依您的模型修改：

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

| 欄位                  | 值                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                     |
| `model`               | `.tflite` 檔名，不含目錄路徑                                                                |
| `probability_cutoff`  | 0 到 1。值越高，越少誤觸發喚醒，但也越容易漏掉喚醒詞。隨附模型使用 `0.9` 到 `0.97`。        |
| `feature_step_size`   | 以毫秒為單位的整數，1.1 版的範圍為 1 到 30。隨附模型使用 10。                               |
| `sliding_window_size` | 取平均的分數筆數，1.1 版的範圍為 1 到 1,000。值越小，反應越快。值越大，越能忽略短暫的雜訊。 |
| `wake_word`           | 選填。設定中顯示的名稱，預設使用 ID。                                                       |
| `tensor_arena_size`   | 選填，上限為 1 MiB                                                                          |

`author`、`website`、`trained_languages` 和 `version` 也都是選填欄位。`minimum_esphome_version` 是 ESPHome 中繼資料。請先使用模型文件或筆記本訓練結果建議的門檻值和視窗大小。
