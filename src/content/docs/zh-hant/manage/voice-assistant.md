---
title: 語音助理
description: 將有麥克風的面板用作 Home Assistant Assist 衛星裝置，並設定喚醒詞、管線和廣播，以及排解問題。
---

有麥克風的面板可以充當 Home Assistant 的 [Assist 衛星裝置](https://www.home-assistant.io/voice_control/)。面板會偵測喚醒詞，把你的指令串流傳送到 Home Assistant，再透過面板喇叭朗讀回覆。衛星裝置會以 `assist_satellite.<panel>` 實體出現在 Home Assistant 既有的面板裝置下，音訊也沿用面板原有的連線。

:::note
裝置設定檔若宣告有麥克風，「語音」卡片便會出現。如果設定檔沒有指定，Android 偵測到內建麥克風時也會提供這張卡片。未經驗證的麥克風須先通過面板的收音檢查，才能開始聆聽。若設定檔明確宣告沒有麥克風，便不會有這張卡片。
:::

<a id="turn-it-on"></a>

## 啟用語音助理

全新安裝時，若裝置設定檔宣告有麥克風，語音助理預設會開啟。已儲存的設定會保留。其他有「語音」卡片的面板，可以開啟**語音助理**。如果不希望面板等候喚醒詞，可以關閉這個選項。

1. 在 Home Assistant 的面板裝置頁面按**造訪**（**Visit**），再開啟**設定**（**Configure**）。使用預設連接埠時，網址例如 `http://<panel>:8888/`。
2. 在**語音**（**Voice**）卡片中開啟**語音助理**（**Voice assistant**）。
3. 在**喚醒詞**（**Wake words**）下勾選要讓面板偵測的喚醒詞。
4. 在**喚醒詞管線**（**Wake word pipelines**）下，為各個已勾選的喚醒詞選擇 Assist 管線。

面板應用程式 1.0.x 未提供繁體中文介面。如果使用英文介面，請找括號內的名稱。繁體中文的面板介面標籤對應 1.1 預覽版。

關閉語音助理後，它會釋放麥克風的使用權。如果相容且已連線的面板回報語音助理已關閉，Panel Assistant 整合就會在 Home Assistant 停用該面板的 Assist 衛星裝置實體。其他已啟用的功能，例如攝影機收錄室內聲音，仍可使用麥克風。

<a id="wake-words-and-pipelines"></a>

## 喚醒詞與管線

面板隨附四個喚醒詞，分別是 **Okay Nabu**、**Hey Jarvis**、**Hey Mycroft** 和 **Alexa**。你可以同時啟用多個，並為每個喚醒詞選用不同的 Assist 管線。這樣就能讓不同喚醒詞使用不同語言回答，或交給不同的對話代理程式處理。若保留預設設定，喚醒詞會使用 Home Assistant 目前的偏好管線。指定的管線日後若遭刪除，也會改用偏好管線。

你也可以直接在 Home Assistant 更改啟用的喚醒詞。前往**設定 → 語音助理**（**Settings → Voice assistants**）或面板的裝置頁面，衛星裝置的設定會顯示相同的清單，並將變更寫回面板。各喚醒詞使用的管線則在面板的**設定**頁面選擇。

喚醒詞辨識在面板上執行，無須使用雲端或 Home Assistant 伺服器。面板聽到喚醒詞後才開始傳送音訊，而且只在語音轉文字功能仍在接收指令時傳送。Home Assistant 一回報指令已結束，面板就會停止傳送。

如果清單裡沒有想用的喚醒詞，請參閱[自訂喚醒詞](/zh-hant/manage/custom-wake-words/)。

<a id="what-the-panel-shows"></a>

## 面板上的提示

面板聽到喚醒詞時會發出一聲簡短的提示音，並顯示波紋。聆聽、處理或回答時，螢幕邊緣會亮起柔和、緩慢起伏的色光。這個顏色用來辨識回答所用的管線。任何面板首次使用某條管線時，Panel Assistant 就會為它指定一種顏色並保留這項配對，因此家中所有面板使用同一條管線時，顏色都一樣。無須另外設定。

如果管線的對話代理程式接著提問，面板會自動恢復聆聽，無須重複說出喚醒詞。

<a id="announcements-and-starting-a-conversation"></a>

## 廣播與開始對話

開啟語音助理後，任何自動化或指令碼都可以透過 `assist_satellite.announce` 讓面板朗讀訊息，也可以先播放一聲簡短的提示音。`assist_satellite.start_conversation` 則會先朗讀提示，再聆聽回覆。Home Assistant 只允許能主動開始對話的代理程式執行這個動作。Home Assistant 內建的代理程式沒有這項功能。這兩個動作都需要開啟語音助理。沒有麥克風的面板可以用較簡單的 REST 方式，請參閱[文字轉語音](/zh-hant/manage/text-to-speech/#play-an-announcement-with-the-voice-assistant-on)。

<a id="several-assistants-in-one-room"></a>

## 同一房間有多個助理

同一個 Home Assistant 執行個體若有兩部衛星裝置在兩秒內聽到相同的喚醒詞，Home Assistant 會抑制重複的觸發，只讓其中一部回答。這適用於該執行個體下的所有衛星裝置，即使裝置分屬不同的 Home Assistant 區域，或者只有一部是面板也一樣。如果你想在同一房間指定由哪部裝置回答，可以為它們設定不同的喚醒詞。

<a id="the-dashboards-own-assist-button"></a>

## 儀表板上的 Assist 按鈕

從面板應用程式 1.1.0 起，已開啟**語音助理**且麥克風可用時，按下 Home Assistant 的 Assist 按鈕即可透過 HTTP 或 HTTPS 啟動面板的語音助理。如果面板不提供原生 Assist，Home Assistant 會開啟自己的 Assist 對話框。

瀏覽器錄音需要透過 HTTPS 載入 Home Assistant。只有與 Home Assistant 同源的網頁才能使用麥克風。即使嵌入儀表板，其他來源的網頁也無法錄音。網頁錄音期間會暫停偵測喚醒詞，錄音結束後才恢復。

如果要禁止瀏覽器錄音，請在**設定 → 儀表板**（**Configure → Dashboard**）關閉**儀表板麥克風**（**Dashboard microphone**）。這項設定只影響瀏覽器錄音。

<a id="settings"></a>

## 設定

除了喚醒詞清單，語音卡片還可調整以下設定。

- **喚醒靈敏度**（**Wake sensitivity**）。可選**低**（**Low**）、**一般**（**Normal**）或**高**（**High**）。高靈敏度會降低模型的判定門檻，喚醒較容易，但也更可能誤判。低靈敏度需要更清楚的比對結果才會喚醒。
- **麥克風增益（dB）**（**Microphone gain (dB)**）。只放大傳給 Home Assistant 轉錄的音訊，喚醒詞偵測所分析的音訊維持原樣。如果喚醒詞反應正常，但在房間另一側說的指令常被漏聽或聽錯，可以提高增益。
- **音訊來源**（**Audio source**）。Android 擷取麥克風音訊所用的來源。除非另有指示，請保留預設值（`voice_recognition`）。

<a id="troubleshooting"></a>

## 疑難排解

**面板對喚醒詞沒有反應。** 確認已開啟**語音助理**，並已在**喚醒詞**勾選你說的詞。可以試著將**喚醒靈敏度**設為**高**，並在平時使用面板的位置說話，無須靠近麥克風。

**面板會喚醒，卻聽不懂指令。** 稍微提高**麥克風增益（dB）**後再試一次。增益只影響傳送去轉錄的音訊，本身不會讓面板更容易喚醒。如果正在訓練自己的喚醒詞，面板記錄也會列出未達門檻的嘗試及其分數。這是判斷漏聽時是否曾接近喚醒門檻最直接的方法。請參閱[自訂喚醒詞](/zh-hant/manage/custom-wake-words/#testing-and-tuning)。

**衛星裝置實體無法使用或已停用。** 確認面板已連上 Home Assistant，而且已開啟**語音助理**。面板應用程式與整合兩者皆為 1.0.0 或更新版本時，如果面板相容且仍連線，在 Home Assistant 重新啟用 Assist 衛星裝置實體可以開啟面板的語音助理。只有原先因語音助理關閉而由整合停用的實體適用。如果面板的**設定**頁面有**語音助理**選項，也可以從那裡開啟。
