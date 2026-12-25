---
title: 技術參考
description: 面板應用程式的技術參考資料，涵蓋 Home Assistant 實體、裝置設定檔、安全設計及建置方式。
sidebar:
  label: 概觀
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

安裝 Panel Assistant 時，無須閱讀這些頁面。

<a id="control-and-security"></a>

## 控制與安全性

- [控制與 Home Assistant 參考](/zh-hant/reference/api/)：用來自動化面板的實體和服務，以及面板在 HTTP 連接埠（預設為 8888）上提供的網頁和端點。
- [安全設計](/zh-hant/reference/security/)：面板信任哪些對象、在你的網路上開放哪些功能，以及如何限制存取。

<a id="device-profiles"></a>

## 裝置設定檔

- [社群面板設定檔](/zh-hant/reference/profiles/community/)：需手動匯入的設定檔草稿，主要適用於沒有內建設定檔的面板。請先查看[支援的面板](/zh-hant/install/supported-panels/)。
  - [Echo Show 5 Gen 2（LineageOS）](/zh-hant/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View（opal）](/zh-hant/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2（CD-24502F）](/zh-hant/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7、8 和 10](/zh-hant/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View（LineageOS）](/zh-hant/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/zh-hant/reference/profiles/community/sunworld-yc-sm55p/)
- [執行階段面板設定檔](/zh-hant/reference/profiles/)：說明什麼是設定檔，以及如何撰寫、測試與啟用自己的設定檔。
- [設定檔格式與相容性](/zh-hant/reference/profiles/format/)：第 2 版結構描述（schema-2）的欄位與規則。
- [測試設定檔與疑難排解](/zh-hant/reference/profiles/testing/)：硬體測試與復原步驟。
- [分享與貢獻設定檔](/zh-hant/reference/profiles/sharing/)：如何安全地分享設定檔，並提議將其納入面板應用程式。
- [裝置設定檔架構](/zh-hant/reference/profiles/architecture/)：應用程式如何選擇設定檔。

<a id="the-code"></a>

## 程式碼

- [開發環境](/zh-hant/reference/development-environment/)：開發工具鏈、建置指令碼，以及分支專案的簽署方式。
- [DeepWiki 程式碼導覽](https://deepwiki.com/panel-assistant/android)。
