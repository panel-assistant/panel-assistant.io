---
title: 自訂喚醒詞
description: 如何訓練 microWakeWord 模型、在面板上或透過 Panel Assistant 匯入模型，以及微調辨識效果。
---

隨附的四個喚醒詞都是 [microWakeWord](https://github.com/kahrendt/microWakeWord) 模型。面板的[語音助理](/zh-hant/manage/voice-assistant/)也能使用相容的量化串流 microWakeWord 模型。本頁說明如何訓練模型、準備資訊清單、匯入檔案及測試辨識效果。

<a id="training-a-model"></a>

## 訓練模型

microWakeWord 是 Kevin Ahrendt 開發的獨立開放原始碼專案，採用 Apache-2.0 授權。[訓練筆記本](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb)是完整流程的正式參考。步驟如下。

1. **選擇喚醒語句並產生合成樣本。** 設定要辨識的語句。筆記本會透過 [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) 以不同聲音合成最多 1,000 個語音樣本。
2. **擴增樣本。** 筆記本會對合成音訊套用等化、失真、變調及房間脈衝響應卷積，也會混入範例音訊資料集中的背景噪音和音樂，讓模型能辨識各種情境下說出的語句。
3. **訓練模型。** 模型會訓練指定的步數，再從非串流形式轉成面板實際執行的串流形式。筆記本指出，Google Colab 可以用來訓練，但比本機 GPU 明顯慢。
4. **匯出模型。** 將訓練好的模型匯出為量化串流 TensorFlow Lite 檔案。這就是稍後要匯入的 `.tflite` 檔案。

如果已有適合這個喚醒語句的模型，請從信任的來源下載 JSON 資訊清單及對應的模型。採用 Apache-2.0 授權的 [ESPHome 喚醒詞模型存放庫](https://github.com/esphome/micro-wake-word-models)在 `models/v2/` 下提供成對的檔案。面板仍會檢查自己的引擎是否能執行該模型。依筆記本的說明，使用其範例資料集訓練的模型適合個人非商業用途。

<a id="writing-the-manifest"></a>

## 撰寫資訊清單

每個喚醒詞的 `.tflite` 檔案都要搭配一份簡短的 JSON 資訊清單。請以 ESPHome 的 microWakeWord 第 2 版格式為基礎，並確保資訊清單也符合面板的限制。

- `"type"` 的值是 `"micro"`。
- `"model"` 是 `.tflite` 的檔名，省略目錄路徑。
- `"micro"` 包含 `probability_cutoff`（0 到 1）、`feature_step_size`（單位為毫秒的正整數）以及 `sliding_window_size`（正整數）。1.1 版面板應用程式和整合將後兩項分別限制為 1 到 30 ms 和 1 到 1,000 筆分數。隨附模型的特徵步長為 10 ms。

選填欄位包括 `wake_word`（介面上的顯示名稱，預設使用喚醒詞的 ID）、`author`、`website`、`trained_languages`、`version` 和 `micro.tensor_arena_size`（上限為 1 MiB）。範例中的 `minimum_esphome_version` 是 ESPHome 中繼資料。

以下是隨附的 Hey Jarvis 資訊清單，可用來參考格式。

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

<a id="choosing-probability_cutoff-and-sliding_window_size"></a>

### 選擇 `probability_cutoff` 和 `sliding_window_size`

這兩個參數都會影響誤觸發和漏掉喚醒詞的機率。適合的數值依模型而異。

- **`probability_cutoff`** 是模型判定偵測成功所需超過的信心門檻。提高門檻可以減少相似聲音引發的誤觸發，但也更容易漏掉音量較小或說得較隨意的喚醒詞。降低門檻則有相反效果。隨附的模型使用接近 `0.97` 的值。訓練筆記本建議先觀察訓練後的實際辨識效果，再調整門檻。
- **`sliding_window_size`** 決定面板會先將多少筆連續的模型分數取平均，再決定是否觸發喚醒。視窗較小時反應較快，但較容易受單次雜訊尖峰影響。視窗較大時可以平滑尖峰，代價是喚醒稍慢。

先使用模型文件或筆記本訓練結果建議的值，匯入後再依[測試與微調](#testing-and-tuning)所述，利用面板記錄的未達門檻事件微調。

<a id="importing-the-model"></a>

## 匯入模型

繁體中文控制項目名稱對應 1.1 版。在 1.0.7 版中，請找括號所列的英文名稱。

<a id="from-the-panels-configure-page"></a>

### 從面板的設定頁面匯入

如果面板有麥克風，而且由您在該面板上管理喚醒詞，請使用這個方法。在**設定**（<span lang="en">**Configure**</span>）的**語音**（<span lang="en">**Voice**</span>）卡片中找出**匯入已訓練的喚醒詞**（<span lang="en">**Import trained wake word**</span>）。如果進階設定已收合，請先展開。若**設定**顯示**到「所有面板」（All panels）變更**（<span lang="en">**Change in All panels**</span>），請改從**所有面板 → 設定**匯入。一起選取 `.json` 資訊清單和 `.tflite` 檔案，再按**匯入**（<span lang="en">**Import**</span>）。在 1.0.7 版面板應用程式中，如果從遠端直接開啟啟用強化模式（<span lang="en">**Hardened**</span>）的面板進行匯入，必須在該面板上核准。面板會用自己的引擎驗證模型。若驗證失敗，先前匯入的同 ID 副本會保留。資訊清單上限為 16 KiB，模型上限為 2 MiB。

這個方法會從 `.tflite` 檔名產生 ID。面板會去掉副檔名並轉成小寫，把每一組不屬於 a–z 或 0–9 的字元換成底線，去除開頭與結尾的底線，使用最多 64 個字元。ID 必須以字母開頭，且不能使用隨附模型的 ID。成功匯入同一 ID 的模型會取代該面板上先前匯入的副本。

在面板本機匯入後，即可選用該喚醒詞。請在**喚醒詞**（<span lang="en">**Wake words**</span>）勾選它，並在**喚醒詞管線**（<span lang="en">**Wake word pipelines**</span>）選擇管線。Home Assistant 收到面板更新後的語音設定時，也會在該面板 Assist 實體的喚醒詞選單中顯示此模型。

<a id="on-several-panels"></a>

### 匯入至多台面板

**使用 1.1 版整合和相容的面板應用程式時。** 在 Panel Assistant 側邊欄中開啟**所有面板 → 設定**，找到**語音助理**卡片並展開進階設定。在**新增喚醒詞**下選擇**匯入已訓練的喚醒詞…**，按**新增**，再一起選取 `.json` 和 `.tflite` 檔案。這個方法會從 `.json` 檔名產生 ID。如果也會在面板本機匯入，請讓兩個檔案的主檔名相同。

Panel Assistant 會檢查上傳的檔案，並將共用副本儲存在 Home Assistant。相容且有麥克風的面板若採用共用語音設定，Panel Assistant 會在這些面板連線時傳送模型。各面板會用自己的引擎驗證模型。如果已選取的喚醒詞還有名額，共用設定也會選取這個喚醒詞。請在**喚醒詞**確認已選取，並在同一張卡片上選擇管線。如果 Panel Assistant 已用該 ID 保存不同的檔案，請先移除共用的喚醒詞，或使用新 ID 匯入另一對檔案。

**面板應用程式和整合皆為 1.0.7 版時。** 直接在面板上匯入的模型只會留在該面板。如果要共用，請在 Panel Assistant 側邊欄中選取一台面板，並使用其中的 <span lang="en">**Configure**</span>。面板驗證模型後，Panel Assistant 會保存共用副本，並傳送給其他相容且有麥克風的面板。之後透過側邊欄匯入相同 ID 的模型，可以取代先前的共用副本。請在各面板上分別選取喚醒詞及管線。

如果 Panel Assistant 發現相同共用 ID 下已有不同的模型，且沒有辨識出那是先前的共用副本，就會保留現有模型並提出[已保留喚醒詞](/zh-hant/home-assistant/repairs/#wake-word-kept)修復項目。如果面板在安裝時拒絕該模型，請查看[喚醒詞遭拒](/zh-hant/home-assistant/repairs/#wake-word-refused)修復項目中的原因。未連線或安裝指令不受支援時，可能只會出現警告。

<a id="testing-and-tuning"></a>

## 測試與微調

在 Home Assistant 的面板裝置頁面點選**造訪**，然後開啟**日誌**（<span lang="en">**Logs**</span>）。如果能透過預設連接埠直接存取面板，請使用 `http://<panel>:8888/logs`。在 Panel Assistant 1.1 中，也可以開啟**所有面板 → 日誌**，篩選出該面板的**應用程式**日誌。確定日誌有顯示**資訊**（<span lang="en">**Info**</span>）層級的訊息。趁語音助理在聆聽時，說出一個已選取的喚醒詞。應用程式可能會記錄接近門檻的事件，例如 `wake word my_wake_word heard at 0.86, short of its cutoff`。這行記錄會列出該次嘗試中最高的平均分數。如果分數多次只差一點就達標，可稍微降低資訊清單中的 `probability_cutoff`，或在面板的**語音**卡片中調高**喚醒靈敏度**（<span lang="en">**Wake sensitivity**</span>）。如果找不到這類記錄，請確認麥克風正常運作，而且已選取該喚醒詞。分數低於診斷門檻時，不會留下這類記錄。若辨識效果仍不理想，可嘗試使用更多樣的訓練樣本。 在 Panel Assistant 1.1 中，[喚醒音訊片段](/zh-hant/manage/voice-assistant/#喚醒音訊片段)可保留每次喚醒並開始對話前的聲音，讓你聽出觸發原因，也可下載成附有喚醒詞和分數的 WAV 檔。
