---
title: Sonoff NSPanel Pro 韌體選擇與刷寫
description: 如何為 Home Assistant 面板選擇合適的 Sonoff NSPanel Pro 韌體，以及如何刷寫。
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

請只使用符合面板型號的[韌體檔案](/zh-hant/hardware/firmware/builds/)。**86P** 配備 480×480 的正方形螢幕，**120P** 則配備 750×1334 的直式長螢幕。

配備雙繼電器的正方形 [Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/) 是另一款型號，不在本文介紹範圍內。下載前請先[辨別型號](/zh-hant/hardware/panels/sonoff/#variants-86p-and-120p)。

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## 為 Home Assistant 面板選擇韌體版本

- **3.x 後期版本**適合只用來顯示儀表板的面板，並保留了網頁捷徑功能。新版儀表板可能需要[更新 WebView](/zh-hant/hardware/panels/sonoff/#webview-update-this-first)。
- **4.0.12** 是直接安裝應用程式時較保守的選擇。若要停留在這個版本，請在面板上選擇**設定 → 關於 → 封鎖韌體更新**。
- **較新版本**新增了原廠功能。請先查看[使用者回報的問題](#what-changes-by-version)，再挑一台能復原的面板試刷。這裡尚未實際刷寫過 4.4.0 之後的版本。

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## 刷寫面板韌體（已在實機上驗證至 4.4.0）

這個方法可透過網路刷寫，並保留應用程式、設定、ADB 和已更新的 WebView。實測用這個方法將一台 120P 從 3.7.1 升級到 4.0.12，再升級到 4.4.0。

你需要一台已安裝 `adb` 的電腦，以及一台[已取得 root 權限的面板](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。執行指令前，請用面板的 IP 位址設定 `DEV=<panel-ip>:5555`。

<a id="pick-your-files"></a>

### 選擇檔案

完整 ROM 包含整套韌體。差分更新檔只能從指定版本更新到另一個指定版本。

- **從 3.x 或 4.0.x 早期版本升級：** 先刷入 4.0.12 完整 ROM。若要升級到較新版本，再刷入從 4.0.12 升級到該版本的差分更新檔。
- **更新到另一個 3.x 版本：** 使用差分更新檔。尚未找到 3.0.0 之後各個 3.x 版本的完整 ROM。
- **從 4.0.12 或更新版本升級：** 在[韌體版本索引](/zh-hant/hardware/firmware/builds/)中尋找從目前安裝的版本升級到目標版本的差分更新檔。
- **只更新應用程式的版本**沒有 ROM 差分更新檔，例如 86P 的 4.5.3，以及兩款型號的 4.6.2。

<a id="flash"></a>

### 刷寫

:::danger
切勿使用另一款型號的韌體。切勿從 3.5.0 或更新版本降級到低於 3.0.0 的版本（[社群維護者 seaky 的警告](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)）。刷寫前請先備份。
:::

1. **檢查面板。** 使用 `adb -s $DEV shell` 執行以下指令：

   - 在 120P 上，`getprop ro.product.version` 的輸出以 `NSPanel120P` 開頭。在 86P 上則以 `NSPanel86P` 或 `s6_android` 開頭。後面的數字不是韌體版本。
   - `getprop ro.build.display.id` 會顯示韌體版本。
   - `getprop ro.crypto.state` 必須傳回 `unsupported`。
   - 確認 `su` 可正常運作。

2. **備份 `userdata` 以外的每個分割區。** 務必包含儲存面板識別資訊的 `STSN`、`keypart` 和 `smatek`。

   - 在面板上以 root 身分執行 `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img`，將 `<p>` 換成分割區名稱。接著用 `adb pull` 複製檔案。
   - 確認檔案大小與 `blockdev --getsize64` 的輸出一致。
   - 請勿透過 `adb exec-out` 或 `adb shell ... dd` 串流傳輸分割區資料。這樣會損毀備份，且不會出現錯誤提示。

3. **將韌體 ZIP 檔複製到面板。** 如果檢查碼與電腦上檔案的檢查碼不符，請立即停止。

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **套用更新：** 先確認 `head` 的輸出與指令旁的註解相符，再繼續執行。

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   面板會重新啟動並顯示更新進度。刷入完整 ROM 約需 5 分鐘，差分更新約需 13 分鐘。完成後面板會自動重新啟動。

5. **重新連線並檢查版本**，指令為 `getprop ro.build.display.id`。

6. **如需刷入差分更新檔，** 請重複步驟 3 至 5。4.4.0 之後的差分更新仍屬實驗性質。

<a id="what-changes-by-version"></a>

## 各版本的變化

「使用者回報」表示有面板使用者回報此情況，其中許多情況尚未在這裡重現。破折號表示未註明型號。請以 eWeLink 顯示的版本為準。

原廠功能請參閱 [Sonoff 更新紀錄](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq)。

| 韌體                                                                                                                        | 型號      | 你可能會注意到的變化                                                                                                                                                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 及之後的 1.x 版本                                                                                                     | 86P       | 使用者回報：原廠 shell [可用的指令變少](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048)。使用指令碼或依照備份說明操作前，請先確認面板上有哪些指令可用。（[BusyBox 說明](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel)）                      |
| 1.10.0 及更新版本                                                                                                           | 86P       | 使用者回報：[輕觸一下即可喚醒螢幕](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel)。螢幕關閉時，應用程式[收不到觸控手勢](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470)。                                                                       |
| 約 3.0.0 至 3.4（回報不一）                                                                                                 | 86P       | 使用者回報：接近感測從 1.11.0 時觀察到的多級讀值，改為[只能區分遠近](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352)。                                                                                                                                                                                 |
| 3.5 至 3.7                                                                                                                  | –         | 使用者回報：有一次[更新失敗](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11)後，面板停在復原選單，要求使用音量鍵和電源鍵操作。                                                                                                                                                                                               |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | 可直接安裝應用程式，支援 F-Droid，並內建 Termux。網頁捷徑功能逐步淘汰，因此需要安裝應用程式才能顯示儀表板。                                                                                                                                                                                                                               |
| 4.x 早期版本                                                                                                                | –         | 使用者回報：改用其他主畫面應用程式後，[Zigbee 閘道器一直離線](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958)，直到執行原廠應用程式，或以 root 身分執行[原廠啟動指令碼](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164)才恢復連線。Panel Assistant 會使用該指令碼。 |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | 使用者回報：無預警重新啟動、開機異常、執行 Home Assistant Companion 應用程式時螢幕保護程式失效、[浮動按鈕](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924)無法隱藏，以及出現[觸控測試覆蓋畫面](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16)，完成測試後才會消失。                      |
| 4.0.12                                                                                                                      | 86P, 120P | 86P 恢復提供[多級接近感測讀值](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984)。使用者回報：120P 仍[只能區分遠近](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182)。                                                                                                 |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | 新增 Matter Bridge，可透過 MQTT 與 Home Assistant 共用 Zigbee 裝置。使用者回報：MQTT 代理伺服器重新啟動後，實體會顯示空白，直到下次狀態變更。                                                                                                                                                                                             |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | 新增應用程式切換器、主畫面應用程式選項及自動啟動功能。使用者回報：面板當機、重新啟動，且 Zigbee 網路重建速度變慢。                                                                                                                                                                                                                        |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | 新增透過 MQTT 提供的螢幕、喇叭和光照強度實體。使用者回報：點按操作不順，變更設定會重設暖氣排程。                                                                                                                                                                                                                                          |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | 新增靠近喚醒功能，並可透過 MQTT 使用麥克風錄音和喇叭播放音訊。120P 仍只能回報遠近。使用者回報：暖氣達到設定溫度後仍未關閉，接近感測會發出喀噠聲。關閉觸控音效或接近感測或許能消除聲響。                                                                                                                                                   |
| 4.5.1 和 4.5.2                                                                                                              | 86P, 120P | 使用者回報：面板反覆重新啟動，間隔約 10 至 60 分鐘。                                                                                                                                                                                                                                                                                      |
| 4.6.0                                                                                                                       | –         | 新增本機網頁入口。                                                                                                                                                                                                                                                                                                                        |
| 4.7.0                                                                                                                       | –         | 使用者回報：更新後[子裝置斷線](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789)。重新啟動後，部分子裝置恢復連線，但仍有一些未恢復。                                                                                                                                                                                          |
| 4.8.0                                                                                                                       | –         | 尚未找到使用者回饋，穩定性未知。                                                                                                                                                                                                                                                                                                          |

如果更新後接近感測的行為有變化，請在 Panel Assistant 中執行接近感測設定精靈。

關於 USB 乙太網路，[一位使用者](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170)在 120P 上成功使用了兩個轉接器，未註明韌體版本。該使用者的一個 Ugreen 轉接器在 86P 的 2.2 和 3.5 版上都無法運作。

<a id="cdn-url-scheme"></a>

## CDN 網址格式

只有在你想自行檢查下載網址時，才需要用到以下資訊。

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| 型號     | SoC      | `<channel>`          | 差分更新檔名                    |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` 是每個韌體版本的序號，無法從版本號推算。所有目標版本相同的差分更新檔都共用同一個索引值。

檢查網址：

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

即使收到 **403** 回應，仍可能在其他網址找到該版本。
