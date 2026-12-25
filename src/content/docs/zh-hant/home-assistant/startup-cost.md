---
title: 啟動耗時
description: Panel Assistant 會讓 Home Assistant 啟動時多花多少時間，以及如何在自己的系統上查看。
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

在所有面板都回應的測試中，Home Assistant 啟動時，Panel Assistant 1.1 花了 0.3 到 0.4 s。一部面板當機可能讓初始化延遲約 2.6 s，1.0 版則為 11.7 s。增加面板數量幾乎不影響耗時。

<a id="see-your-own-setup-time"></a>

## 查看自己系統的初始化時間

這項功能需要 Panel Assistant 1.1。請在 `configuration.yaml` 加入以下設定：

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

重新啟動 Home Assistant。開啟**設定 → 系統 → 日誌**，在選單中選擇**顯示原始日誌**。包含 `Panel Assistant set up in` 的那一行會顯示：

- Panel Assistant 本身的初始化時間
- 面板數量
- 最慢的面板所需的初始化時間
- 有幾部面板未在期限內回應

<a id="what-it-costs"></a>

## 需要多少時間

| 面板數量 | 所有面板都回應 | 面板已開機，但應用程式未執行 | 面板已當機 |
| -------- | -------------- | ---------------------------- | ---------- |
| 1        | 0.3 s          | 0.1 s                        | 2.6 s      |
| 10       | 0.3 s          | 0.1 s                        | 2.6 s      |
| 30       | 0.4 s          | 0.2 s                        | 2.6 s      |

這些數據是使用 Panel Assistant 1.1 搭配模擬面板測得的。每個數值都是全新安裝的 Home Assistant 啟動三次後的中位數。

未測量面板關機時的情況。預計和面板當機時一樣，最多需等待 2.5 s。

在一套約有 200 個整合與十部面板的大型 Home Assistant 環境中，曾在一部面板重新啟動時回報初始化耗時 8.3 s。當時使用的是 1.1 的開發版本，尚未針對縮短初始化時間進行改善。

<a id="when-a-panel-does-not-answer"></a>

## 面板沒有回應時

Panel Assistant 1.1 最多等候 2.5 s，若面板仍未首次回應，就不再等待該面板，繼續初始化。面板一有回應，就會立即更新該面板的實體。
