---
title: 取得 adb 和 root 權限
description: 本文件涵蓋的各款壁掛面板取得 adb 和 root 權限的方法，以及 root 權限在面板應用程式中的用途。
sidebar:
  label: adb 和 root 權限
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

面板應用程式不需要 root 權限就能安裝及執行。root 權限可讓你完全控制 Android，一般應用程式並沒有這項權限。若要使用[需要 root 權限的額外功能](#what-root-is-for)，請先確認下列事項，再按照[你的面板專頁](#routes-by-panel)上的說明操作。

<a id="before-you-change-anything"></a>

## 變更前的準備

:::caution
停用原廠主畫面（啟動器）、設定或其他應用程式前，請先確認 adb 能穩定運作。否則，你可能會無法再操作面板。
:::

- **授權電腦的 adb 金鑰**，最好透過網路連線使用 adb。
- **保留導覽方式。** 如果面板沒有按鈕，請使用面板應用程式的「返回」和「最近使用的應用程式」導覽動作。
- **修改韌體前請先備份。** Tuya TPA10 或 Electron WF1589T 取得 root 權限後，請[備份韌體](/zh-hant/hardware/guides/firmware-backup-and-restore/)。如果是 NSPanel Pro、Smatek S9E 或 Shelly，請改看[各款面板的注意事項](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。
- **先了解如何復原。** 如果面板卡住，請按照[救援卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)中的說明操作。
- **如果面板設有 PIN 碼，請在面板旁操作。** 有些方法需要執行 `adb disable-verity`，這會讓面板重新啟動。必須有人輸入 PIN 碼，應用程式才能啟動。
- **安裝或[暫停更新](/zh-hant/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates)前，請先查看[原廠更新](/zh-hant/hardware/firmware/#firmware-updates-and-capabilities)的內容。** 更新可能會撤銷權限變更，也能修補安全漏洞。

<a id="routes-by-panel"></a>

## 各款面板取得權限的方法

- **[Sonoff NSPanel Pro](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)**：adb 不需要密碼，`userdebug` 版本允許執行 `adb root`。進入開發人員模式的方式因 eWeLink 韌體版本而異。
- **[Tuya TPA10](/zh-hant/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**：adb 有密碼保護。在經測試的 `2.6.8-beta.33` 版本上，請透過 USB 使用面板內建的診斷應用程式，該版本已有 root 權限（`su`）。據使用者回報，`2.9.604`、`3.0.605` 和 `3.6.023` 均無 `su`。
- **[Electron WF1589T](/zh-hant/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**：`userdebug` 版本允許執行 `adb root`。應用程式不需要 root 權限就能控制 LED。
- **[Electron WF2489T (ZHICAI SMT1019)](/zh-hant/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**：市售量產版沒有 root 權限，供應商提供的 `userdebug` 版本則有。
- **[SMT156](/zh-hant/hardware/panels/electron/smt156/)**：據回報，該裝置沒有可供應用程式使用的 `su`。尚未測試透過 USB 執行 `adb root`、原廠工程模式及永久解鎖。
- **[Smatek S9E](/zh-hant/hardware/panels/smatek/s9e/)**：部分裝置出廠時就已解鎖開發人員模式。有使用者回報，韌體 1.1.0 可讓應用程式使用 `su`，但實際權限因裝置和韌體而異。
- **[Shelly Wall Display X2i](/zh-hant/hardware/panels/shelly/wall-display-x2i/)**：在已測試的原廠韌體 2.5.4 上，可從「設定」應用程式解鎖 USB 偵錯，但沒有 root 權限。完全關閉螢幕和控制繼電器都不需要 root 權限。
- **[其他 Shelly Wall Display 機型](/zh-hant/hardware/panels/shelly/)**：尚未測試。如果能連上 adb，舊版韌體或許可以執行 `adb root`，因為舊版韌體是針對 `userdebug` 基礎版本設計的。

<a id="what-root-is-for"></a>

## root 權限的用途

儀表板、標準感測器、亮度調整和支援的導覽功能都不需要 root 權限。視面板而定，取得 root 權限後還能使用下列功能：

- **控制 LED 和按鈕背光，以及讀取環境感測器資料**，適用於 Android 不允許一般應用程式存取這些硬體的情況。
- **完全關閉背光。** 沒有 root 權限時，部分面板只能將亮度調降至零。
- **從應用程式重新啟動面板及變更 CPU 調速器。** 沒有 root 權限時，這兩項功能都無法使用。
- **將 Android 鎖定在儀表板**，這是「設定」中的一個選項。
- **控制繼電器和 GPIO 線路**，適用於面板只允許以 root 權限存取這些硬體的情況。

沒有 root 權限時，部分控制項可能仍會顯示，但操作會失敗。

<a id="potential-routes-on-other-firmware"></a>

## 其他韌體可能適用的方法

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) 是 Linux 核心漏洞，目前僅列為研究方向。Panel Assistant 並未使用這個漏洞。

單憑核心版本無法確認能否在你的韌體上利用這個漏洞。[Meta Portal 研究](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)列出了使用者回報的版本和限制。目前尚未證實能在 Shelly 面板或原廠已修補的韌體版本上利用這個漏洞。
