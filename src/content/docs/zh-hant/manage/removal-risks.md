---
title: 移除 ha-paneld 之前
description: 了解從面板移除 ha-paneld 會有哪些變更、哪些面板及韌體可能無法再開啟 Android 設定，以及移除前應確認的事項。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

面板已經壞了嗎？這種移除方式需要面板能正常運作。刪除面板項目前，請先參閱[更換故障的面板](/zh-hant/manage/replace-a-panel/)。

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>你的面板：</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
有些面板在移除後，無法再從自己的主畫面進入 Android 設定或開啟網路偵錯。此時若要重新安裝，可能需要透過廠商帳號或以 USB 連接電腦等方式復原。
:::

1. 請閱讀適用於你的面板的說明：[Sonoff NSPanel Pro](#sonoff-nspanel-pro)、[Shelly Wall Display](#shelly-wall-display)、[Tuya TPA10](#tuya-tpa10) 或[其他面板](#other-panels)。
2. [下載備份](/zh-hant/manage/install-safety/#backed-up-before-app-updates)。解除安裝會刪除面板上的 ha-paneld 設定。
3. 在 Home Assistant 中開啟 **設定 → 裝置與服務 → Panel Assistant**，選取該面板的 **設定**。選擇 **從這台面板移除**（0.9 版為 **從這台面板移除 ha-paneld**）。
4. 閱讀警告後再送出表單。

成功移除後，Home Assistant 也會刪除這台面板。如要一併移除 Panel Assistant，請參閱[移除整合](#removing-the-integration)。

移除後，如果仍需要偵錯功能，例如要重新安裝，請勿重新啟動面板。面板的韌體可能會關閉偵錯。

面板的裝置頁面上也有 **從這台面板移除** 按鈕。在你前往 **設定 → 系統 → 修復** [確認修復項目](/zh-hant/home-assistant/repairs/#remove-panel-assistant-from-panel)之前，不會有任何變更。

1.0.7 版的修復項目名稱是 **從 &lt;面板&gt; 移除 Panel Assistant**。1.1 預發行版中的名稱是 **確認從 &lt;面板&gt; 移除 Panel Assistant**。

只刪除 Home Assistant 中的面板項目，ha-paneld 仍會留在面板上。請先用上述移除選項解除安裝應用程式，再刪除項目。

如果已刪除項目，請在 Home Assistant 中重新新增面板，再使用上述移除選項。

<a id="find-your-firmware-version"></a>

## 查看韌體版本

在 Home Assistant 的面板裝置頁面上選取 **造訪**，再開啟 **儀表板**，找到 _韌體_ 欄位。若使用 Sonoff，請以這個版本號碼為準，例如 4.0.12，別用 _產品版本_。

在 Shelly Wall Display 上，從面板應用程式 1.1.0-rc2 起，_韌體_ 顯示的是 Shelly 的版本號碼。舊版顯示的則不是。若使用 X2i，請在 Shelly 自己的設定應用程式中開啟 **設定 → 一般 → 關於裝置**，查看 **韌體版本**。

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

你無法從 eWeLink 主畫面進入 Android 設定。處理方式取決於[韌體版本](/zh-hant/hardware/panels/sonoff/#firmware-quirks-by-version)。

**韌體 4.0.0 或更新版本**

1. 從面板選單開啟 F-Droid，安裝一個應用程式啟動器。這類應用程式會列出面板上的其他應用程式。
2. 從同一個選單開啟啟動器，確認可以從中開啟 Android 設定。如果無法開啟，請先試用其他啟動器，再移除 ha-paneld。

**韌體低於 4.0.0**

面板沒有應用程式商店，也無法從面板進入 Android 設定。

- **已連結至 eWeLink：** 移除前，請先在 eWeLink 將面板更新至 4.0.0 或更新版本，再依照上述步驟操作。如果未更新就已移除 ha-paneld，請使用 eWeLink 手機應用程式重新開啟偵錯。在面板的裝置設定中連點 _裝置 ID_，直到出現 _開發人員模式_，再從該處開啟 ADB。
- **未連結，或始終未出現 _開發人員模式_：** 只能透過 USB 連接電腦並以復原模式啟動面板。**這會清除面板上的應用程式和設定。** 同時也會還原復原分割區中的韌體，通常是較舊的版本。

事後再將面板連結至帳號可能無法成功。復原步驟請參閱[取得 adb 和 root 權限](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

你無法從 Shelly 的主畫面進入 Android 設定。

- **X2i：** 使用較舊的韌體時，可以從 Shelly 的設定應用程式解鎖開發人員選項。有位使用者回報，這個方法在 2.8.4 版已經失效。請參閱[解鎖開發人員模式](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。
- **其他 Wall Display 機型：** 尚未確認有同樣的方式。除非你知道如何重新開啟偵錯，否則請把移除視為無法復原的操作。

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

在面板的設定應用程式中連點版本號碼七下，即可開啟開發人員選項。你可以透過診斷應用程式使用 USB 偵錯。請參閱[取得 adb 和 root 權限](/zh-hant/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)。如果網路偵錯已關閉，必須再做一次 USB 步驟才能重新開啟。

</div>

<a id="other-panels"></a>

## 其他面板

<div class="removal-make" data-make="other">

移除 ha-paneld 前，請確認如何重新開啟偵錯。如果需要使用 Android 設定，請確認能從面板原有的主畫面或其他啟動器開啟設定。

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## 從 ha-paneld 開啟 Android 設定

只要面板上還裝有 ha-paneld，即使廠商的主畫面無法開啟 Android 設定，你仍可透過 ha-paneld 開啟。移除 ha-paneld 後就無法再用這個方法。

1. 如果 ha-paneld 的導覽列已隱藏，請從螢幕底部邊緣向上滑動，顯示導覽列。
2. 如果沒有導覽列，或找不到 **啟動器** 按鈕，請在 ha-paneld 自己的頁面上開啟 **設定**。將 **導覽列模式** 設為 **一律顯示**。
3. 點選 **啟動器**，也就是有 Android 機器人圖示的按鈕。
4. 點選 **設定**。如果開啟了其他啟動器，請在該啟動器中尋找設定。

如果開啟的是廠商的主畫面，請在 **設定** 頁面將 **啟動器應用程式** 改回自動選擇。

如果畫面自行回到儀表板，請在 **設定** 頁面開啟進階設定。關閉 **將 Android 鎖定在儀表板**（0.9.6 之前的版本稱為 **自助服務模式鎖定**）。

在 Shelly Wall Display 上，這個方法需要 ha-paneld 0.9.9 或更新版本。目前僅在 X2i 上驗證過。

如果無法用這個方法進入 Android 設定，請勿手動解除安裝 ha-paneld。

<a id="what-removal-does"></a>

## 移除過程會做什麼

1. Panel Assistant 會嘗試把主畫面交還給面板原有的啟動器，並重新啟用它先前停用的廠商應用程式。
2. 如果主畫面尚未切回其他啟動器，Panel Assistant 會在解除安裝前停止。部分廠商應用程式或設定此時可能已變更。
3. Panel Assistant 會嘗試還原安裝時變更的廠商設定與顯示設定。即使無法還原，仍可解除安裝 ha-paneld。
4. Panel Assistant 會再次檢查主畫面，然後解除安裝 ha-paneld。

從 1.1.0-rc2 起，移除時也會復原透過 1.1.0-rc2 或更新版本的面板應用程式安裝的瀏覽器引擎更新。其他更新都會保留在面板上。面板本身的韌體日後可能會關閉網路偵錯，包括在重新啟動後關閉。

如果移除中途停止，請依照錯誤訊息的指示處理，再試一次。

<a id="reinstalling-this-panel"></a>

## 在這台面板上重新安裝 ha-paneld

1. 恢復偵錯功能。請參閱上方適用於你的面板的說明及[準備面板](/zh-hant/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)。
2. 依照[新增面板](/zh-hant/install/installing-ha-paneld/)的步驟操作。
3. 從你下載的備份[還原設定](/zh-hant/manage/install-safety/#backed-up-before-app-updates)。

Panel Assistant 1.0 會在移除面板時刪除它儲存的該面板備份。Panel Assistant 1.1 會在移除面板後保留該面板的備份 30 天。

在 1.1 版中，重新新增面板後，管理員可以選取一份備份來還原。在 Panel Assistant 側邊欄依序開啟 **所有面板**、**備份**、**從另一部面板的備份還原**。

<a id="removing-the-integration"></a>

## 移除整合

1. 請先從所有面板移除 ha-paneld。解除安裝整合不會移除面板上的應用程式。
2. 在 Panel Assistant 1.1 中，開啟 Panel Assistant 側邊欄的 **備份**，刪除不想保留的備份。如果已沒有任何面板，重新啟動後側邊欄就不會再顯示這個項目。
3. 在 Home Assistant 2026.11 或更新版本中，從 **設定** 的 **市集** 開啟 Panel Assistant，然後從其三點選單選取 **解除安裝**。在較舊的版本中，從 HACS 開啟 Panel Assistant，再從三點選單選取 **移除**。
4. 重新啟動 Home Assistant。

部分設定檔與你保留的備份會留在 Home Assistant 的設定資料夾內。你可以刪除 1.1 版可能已建立的 **Panel Assistant** 使用者。

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || '未知面板';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}，韌體 ${fw}` : name;
    let verdict = '請參閱下方適用於你的面板的說明。';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? '此韌體的選單中有 F-Droid。移除 ha-paneld 前，請從中安裝一個應用程式啟動器，並確認能透過啟動器開啟 Android 設定。'
          : '使用此韌體時，無法從面板進入 Android 設定。若要恢復偵錯，必須使用 eWeLink 手機應用程式（面板須已連結至帳號），或連接電腦並以復原模式啟動面板，後者會清除面板上的所有資料。如果面板已連結至帳號，請先更新至 4.0.0 或更新版本。';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
