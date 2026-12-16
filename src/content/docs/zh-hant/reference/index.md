---
title: 技術參考
description: 面板應用程式的技術參考資料，涵蓋 Home Assistant 實體、裝置設定檔、安全設計及建置方式。
sidebar:
  label: 概觀
  order: 0
---

這些頁面說明面板應用程式的運作方式，包括它提供的介面、描述各款面板的設定檔格式，以及這兩者背後的安全設計。安裝或使用 Panel Assistant 時，無須先閱讀這些技術資料。

<a id="interfaces"></a>

## 介面

- [控制與 Home Assistant 參考](/zh-hant/reference/api/)：用來自動化面板的實體和服務，以及面板在 HTTP 連接埠（預設為 8888）上提供的頁面和端點。
- [安全設計](/zh-hant/reference/security/)：信任模型、攻擊面和相關設計決策。

<a id="device-profiles"></a>

## 裝置設定檔

- [執行階段面板設定檔](/zh-hant/reference/profiles/)：說明設定檔的用途，以及如何撰寫、測試與啟用。
- [設定檔格式與相容性](/zh-hant/reference/profiles/format/)：第 2 版結構描述（schema 2）的完整欄位參考。
- [測試設定檔與疑難排解](/zh-hant/reference/profiles/testing/)：分階段的硬體測試流程與復原步驟。
- [分享與貢獻設定檔](/zh-hant/reference/profiles/sharing/)：來源資訊、安全交換方式和隨附條件。
- [裝置設定檔架構](/zh-hant/reference/profiles/architecture/)：說明應用程式如何解析、比對及啟用設定檔。
- [社群面板設定檔](/zh-hant/reference/profiles/community/)：應用程式未隨附的面板設定檔。
  - [Echo Show 5 第 2 代（LineageOS）](/zh-hant/reference/profiles/community/echo-show-5-gen2/)
  - [Lenovo ThinkSmart View（LineageOS）](/zh-hant/reference/profiles/community/lenovo-thinksmart-view/)
  - [JBL Link View（opal）](/zh-hant/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2（CD-24502F）](/zh-hant/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7、8 和 10](/zh-hant/reference/profiles/community/lenovo-smart-display/)
  - [Sunworld YC-SM55P](/zh-hant/reference/profiles/community/sunworld-yc-sm55p/)

<a id="the-code"></a>

## 程式碼

- [開發環境](/zh-hant/reference/development-environment/)：開發工具鏈、建置指令碼，以及分支專案需了解的簽署事項。
- [DeepWiki 程式碼導覽](https://deepwiki.com/panel-assistant/android)：導讀 ha-paneld 的原始碼。
