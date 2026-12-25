---
title: 品牌素材
description: Panel Assistant 字標與圖示提供各種常見格式和尺寸。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

任何服務、網頁或應用程式都可以使用這些檔案。可直接連結至 `https://panel-assistant.io/brand/` 下的檔案，或從該處下載。檔案路徑固定不變。

![白底上的 Panel Assistant 字標](/brand/wordmark-on-light-96.jpg)

![深色背景上的 Panel Assistant 字標](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## 檔案

在 `/brand/` 後加上檔名，例如 `/brand/icon-square-256.png`。

字標由圖示和旁邊的名稱組成。`N` 代表圖示的寬度，或字標中裝置外框的高度。可用的數值為 16、24、32、48、64、96、128、180、192、256、384、512 或 1024。

深色底 JPEG 的背景色為 `#0F1113`。

| 素材                       | 透明背景                                                                       | 白底或深色底                                              |
| -------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| 緊邊圖示，4:3              | `icon-tight.svg`、`icon-tight-N.png`、`icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`、`icon-tight-N-on-dark.jpg`   |
| 方形圖示，略有留白         | `icon-square.svg`、`icon-square-N.png`、`icon-square-N.webp`                   | `icon-square-N-on-white.jpg`、`icon-square-N-on-dark.jpg` |
| 頭像圖示，預留圓形裁切空間 | `icon-avatar.svg`、`icon-avatar-N.png`、`icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`、`icon-avatar-N-on-dark.jpg` |
| 深色背景用字標             | `wordmark-on-dark.svg`、`wordmark-on-dark-N.png`、`wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg`（深色底）                        |
| 淺色背景用字標             | `wordmark-on-light.svg`、`wordmark-on-light-N.png`、`wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg`（白底）                         |

字標寬約 `6.67 N`。

<a id="the-icon"></a>

## 圖示

請勿為圖示重新上色、加上外框線，或另將圖示放在填有底色的形狀上。

裝置外框為 `#607D8B`，帶有一圈 `#CFD8DC` 細線。螢幕為 `#10284A`，上面有房屋圖形。

<a id="setting-the-name-yourself"></a>

## 自行排版名稱

現成的字標檔案已遵循這些規則。若要自行排版名稱，請使用 [Sora](https://fonts.google.com/specimen/Sora) 字型，字重為 500，字級為 40 px 時字距為 -1.5 px。將名稱放在圖案（裝置外框）右側，文字基線對齊房屋圖形的底緣。

當圖案高度為 `H` 時，請維持以下比例：

- **字級：** `0.71 H`。此時大寫字母高約 `0.53 H`。
- **圖案與名稱的間距：** `0.18 H`。
- **圖案延伸至基線下方的高度：** `0.233 H`。在 CSS 中使用 `vertical-align: -0.233 × H`。

<a id="pinning-a-version"></a>

## 固定版本

網站每次建置都會重新產生這些檔案。若要固定使用某一版副本，請記下下載時 [/build.json](https://panel-assistant.io/build.json) 列出的提交版本。可從[儲存庫](https://github.com/panel-assistant/panel-assistant.io)的該次提交重新建置相同的檔案。

原始檔為 `src/brand/icon.svg` 和 `src/brand/name.svg`。

<a id="licences"></a>

## 授權條款

圖示包含 Home Assistant 標誌，該標誌仍歸 Home Assistant 專案所有。本專案的 [Apache 2.0 授權條款](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) 不涵蓋該標誌。

Sora 採用 SIL Open Font Licence 1.1 授權。字標檔案以輪廓形式儲存名稱，不含字型。
