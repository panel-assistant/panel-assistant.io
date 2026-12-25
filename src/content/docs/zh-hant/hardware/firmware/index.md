---
title: 韌體
description: 依型號與版本瀏覽已建立索引的 Sonoff、Shelly 和 Meta Portal 韌體組建，並查看可用性紀錄與封存連結。
sidebar:
  label: 概覽
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[依型號與版本查找韌體組建](/zh-hant/hardware/firmware/builds/)。如果廠商的連結已失效，且索引中有封存副本，請使用該副本。變更任何面板的韌體前，請先閱讀[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/)。

:::danger[Shelly Wall Display：請維持韌體 2.8.5 或更早版本]
**目前請勿將 X2i、XL、X1i、U1 或 D1 升級至韌體 2.8.6 或 2.8.7。** 在這兩個版本中，每當 Shelly 自家的主畫面執行或主畫面應用程式變更時，Shelly 的主畫面都會取代你選用的主畫面。由於 2.8.6 版移除了**解除安裝所有更新**選項，升級至這兩個版本中的任何一個後，都無法從 Shelly 的「設定」選單還原。

初代 Wall Display 和 X2（第 1 代，`WallDisplay`）沒有這個主畫面問題。請參閱 [Shelly 韌體公告](/zh-hant/hardware/panels/shelly/#current-firmware-and-compatibility)。
:::

<a id="firmware-by-vendor"></a>

## 依廠商分類的韌體

- **Sonoff NSPanel Pro：** [下載網址、更新途徑與刷寫步驟](/zh-hant/hardware/firmware/nspanel-pro/)。組建索引分別列出 86P 與 120P。
- **Shelly Wall Display：** [選擇與安裝組建](/zh-hant/hardware/panels/shelly/#firmware-ota-mechanism)。組建索引列出各已記錄型號使用的更新檔案。
- **Meta Portal：** [各型號的組建](/zh-hant/hardware/panels/meta/#firmware)，並附上已封存的原廠下載檔案。
- **Smatek S9E：** [我們分析過的兩個原廠版本](/zh-hant/hardware/panels/smatek/s9e/#firmware-versions)。原始下載連結已失效。

如果尚未涵蓋你的面板，請[將韌體副本傳給我們](/zh-hant/hardware/firmware/submit/)，協助我們新增支援。

索引只列出已找到的組建，因此未列出的組建仍可能存在。列入索引不代表我們已評估該組建。

<a id="firmware-updates-and-capabilities"></a>

## 韌體更新與功能

更新可能會修補安全性漏洞，同時也可能封閉 Panel Assistant 功能所需的存取途徑。更新前，請在[面板頁面](/zh-hant/hardware/#panels)核對確切型號與組建。延後更新也會延後套用其中的安全性修正，請權衡這些修正與你會失去的存取權限。

建議延後某項更新，並不代表建議降級或保留所有舊版韌體。

如果面板頁面未涵蓋你的組建，請將會失去哪些存取權限以及安全性漏洞是否已修補都視為未知。單憑[核心版本](/zh-hant/hardware/guides/root-access/#potential-routes-on-other-firmware)無法判斷漏洞是否已修補。
