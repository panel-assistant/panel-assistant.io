---
title: 品牌素材
description: Panel Assistant 字標與圖示提供常見格式和尺寸，均使用固定路徑。本頁也說明如何搭配圖案與名稱。
---

Panel Assistant 的字標和圖示以固定的一組檔案提供，路徑均位於 `https://panel-assistant.io/brand/`。服務、網頁或應用程式皆可直接使用，無須自行繪製。面板應用程式及 Home Assistant 整合使用的圖示和字標都複製自這組檔案。

![白底上的 Panel Assistant 字標](/brand/wordmark-on-light-96.jpg)

![深色背景上的 Panel Assistant 字標](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## 檔案

每個檔案的路徑都是 `/brand/` 加上下列其中一個檔名。`N` 可為 16、24、32、48、64、96、128、180、192、256、384、512 或 1024，代表圖示的寬度，或字標中圖案的高度。PNG 和 WEBP 檔案採用透明背景。JPEG 無法透明，因此使用白底或深色底（`#0F1113`）。

| 素材                                                             | 透明背景                                                                       | 有底色                                                    |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| 緊邊圖示：4:3 裝置外框                                           | `icon-tight.svg`、`icon-tight-N.png`、`icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`、`icon-tight-N-on-dark.jpg`   |
| 方形圖示：將裝置外框放在略有留白的正方形內                       | `icon-square.svg`、`icon-square-N.png`、`icon-square-N.webp`                   | `icon-square-N-on-white.jpg`、`icon-square-N-on-dark.jpg` |
| 頭像圖示：裝置外框放在內切圓內，周圍留出一圈空間，供圓形裁切使用 | `icon-avatar.svg`、`icon-avatar-N.png`、`icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`、`icon-avatar-N-on-dark.jpg` |
| 深色背景用字標：淺色文字                                         | `wordmark-on-dark.svg`、`wordmark-on-dark-N.png`、`wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg`（深色底）                        |
| 淺色背景用字標：深色文字                                         | `wordmark-on-light.svg`、`wordmark-on-light-N.png`、`wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg`（白底）                         |

緊邊圖示的寬度為 `N` 時，尺寸為 `N` × `0.75 N`。字標中的圖案高度為 `N` 時，整個字標寬約 `6.67 N`。

<a id="the-lock-up"></a>

## 圖案與名稱的組合

名稱使用 [Sora](https://fonts.google.com/specimen/Sora) 字型，字重為 500，字距較緊（40 px 時為 -1.5 px）。名稱位於圖案右側，文字基線對齊房屋圖形的底緣。當圖案高度為 `H` 時：

- 名稱高度為 `0.71 H`（圖案高 56 時，名稱高 40）。
- 圖案與名稱間距為 `0.18 H`（圖案高 56 時，間距為 10）。
- 圖案超出基線下方 `0.233 H`，即房屋下方的外框部分。因此在 CSS 中，名稱旁的圖案使用 `vertical-align: -0.233 × H`。

字標檔案中的名稱已按上述方式排版。若自行排版，請沿用這些比例和字型，勿憑目測重新調整兩者的位置或比例。

<a id="the-icon"></a>

## 圖示

圖案是 `#607D8B` 色的裝置外框。其中的 `#10284A` 色螢幕圍有一圈 `#CFD8DC` 色細線，螢幕上有房屋圖形。請按原樣使用，勿重新上色、加上外框線，或另放在填有底色的形狀上。圓形頭像請使用頭像檔案，這些檔案已預留裁切空間。

<a id="taking-a-copy"></a>

## 取得副本

網站每次建置都會從網站儲存庫中的原始檔 `src/brand/icon.svg` 和 `src/brand/name.svg` 產生所有檔案。若要固定使用某一版副本，請記下提供檔案的網站建置版本。[/build.json](https://panel-assistant.io/build.json) 會列出提交版本，可從[儲存庫](https://github.com/panel-assistant/panel-assistant.io)的該次提交重新建置相同的檔案。

圖示包含 Home Assistant 標誌，該標誌仍歸 Home Assistant 專案所有，不在本專案的授權範圍內。Sora 採用 SIL Open Font Licence 1.1 授權。名稱以輪廓形式提供，因此此處並未重新散布字型。
