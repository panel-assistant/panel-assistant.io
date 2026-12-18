---
title: 韌體
description: 依型號與版本瀏覽已建立索引的 Sonoff、Shelly 和 Meta Portal 韌體組建，並查看可用性紀錄與封存連結。
sidebar:
  label: 概覽
  order: 0
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

壁掛面板廠商幾乎不公開韌體資訊。下載網址通常未公開列出，可能在沒有通知的情況下變更，並在新版推出後消失；版本說明也經常付之闕如。韌體索引記錄已找到的資料，讓已知組建在廠商移除後，仍能被找到、驗證，並在已有封存的情況下取回。

<span id="what-the-index-records"></span>

## 索引記錄哪些資訊

索引記錄各韌體物件的型號、版本、下載網址與大小，以及已記錄的可用性檢查和 Wayback 擷取資料。[依型號與版本瀏覽所有已建立索引的組建](/zh-hant/hardware/firmware/builds/)。[來源資料檔案](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index)整合了 Sonoff、Shelly 目錄資料，以及經人工核對的 Meta Portal 套件中繼資料。每日網址監控提供 Sonoff 與 Shelly 的可用性歷史紀錄。

:::note
索引只列出已找到的組建。缺少某個項目，並不能證明廠商是否曾發布該組建。
:::

<span id="firmware-by-vendor"></span>

## 依廠商分類的韌體

:::danger[Shelly Wall Display：請維持韌體 2.8.5 或更早版本]
**在相容性驗證完成前，請勿將新版 Shelly Wall Display 型號（X2i、XL、X1i、U1 或 D1）升級至韌體 2.8.6 或 2.8.7。** 在 WallDisplayV2 型號上，韌體 2.8.6 移除了允許個別型號略過裝置擁有者鎖定的檢查，並加入 `ACTION_PREFERRED_ACTIVITY_CHANGED` 監控機制，每當 Stargate 的主要 Activity 執行或 HOME 應用程式變更時，這個機制都會無條件將 Shelly 的 Stargate 啟動器重新設為永久偏好的 HOME 應用程式（第 1 代 `WallDisplay` 編譯了無操作的 `DeviceAdminBridge` 虛設常式，且省略了 `ShellyDeviceAdminReceiver` 和 `PreferredActivityReceiver`，因此不會強制執行此 HOME 鎖定）。韌體 2.8.6 還移除了 **Uninstall all updates**（解除安裝所有更新）選項。韌體 2.8.7 保留相同的鎖定機制。請參閱[Shelly Wall Display 韌體公告](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

- [Sonoff NSPanel Pro](/zh-hant/hardware/firmware/nspanel-pro/)：CoolKit CDN 網址規則、網址驗證方式、更新途徑，以及經實機驗證的刷寫程序。[86P 與 120P 組建](/zh-hant/hardware/firmware/builds/)分開列出。
- Shelly Wall Display：OTA 分支、更新端點與檔案格式見 [Shelly Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/#firmware-ota-mechanism)。[組建索引](/zh-hant/hardware/firmware/builds/)列出共用 OTA 分支與各已記錄型號之間的對應關係。
- [Meta Portal](/zh-hant/hardware/panels/meta/)：[組建索引](/zh-hant/hardware/firmware/builds/)列出經人工核對的套件中繼資料，以及已封存的廠商下載連結。
- Smatek S9E：兩個已分析的原廠映像檔及其差異，見 [Smatek S9E](/zh-hant/hardware/panels/smatek/s9e/#firmware-versions) 頁面。

變更任何面板的韌體前，請先閱讀[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)。

若想協助 Panel Assistant 支援目前尚未涵蓋的面板，請依照[提交韌體傾印](/zh-hant/hardware/firmware/submit/)的說明，透過 ADB 擷取並分享經隱私處理的唯讀傾印。

<span id="firmware-updates-and-capabilities"></span>

## 韌體更新與功能

Panel Assistant 評估新面板系列及廠商韌體版本時，會同時考量安全性修正，以及對擁有者有用的存取能力，包括潛在的 [CVE-2026-43499 途徑](/zh-hant/hardware/guides/root-access/#potential-routes-on-other-firmware)。下載項目已建立索引，並不代表該組建已經評估。

若已驗證某項更新會封閉能提供實用 Panel Assistant 功能的存取途徑，該型號的指引應列明確切可用及受影響的組建、失去的功能、保留舊組建的安全性後果，以及可用的復原途徑。當特定配置的功能收益足以抵銷安全性取捨時，才可建議延後該項特定更新。這並非建議保留所有有漏洞的韌體，或將面板降級。

決定前，請依該指引核對確切型號與組建。上游 Linux 已有修正，不代表廠商已提供該修正；核心版本未變，也不代表修正不存在。若沒有經驗證、針對特定組建的證據，請將功能能否保留及漏洞狀態都視為未知。
