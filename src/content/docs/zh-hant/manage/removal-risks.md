---
title: 移除 ha-paneld 之前
description: 了解從面板移除 ha-paneld 會有哪些變更、哪些面板及韌體可能無法再開啟 Android 設定，以及移除前應確認的事項。
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>你的面板：</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

若要移除 ha-paneld，請在 Home Assistant 開啟這台面板的 **設定**選單，選擇 **從這台面板移除**，閱讀警告後再送出表單。Panel Assistant 1.0.7 中的選項名稱是 <span lang="en">**Remove from this panel**</span>，0.9 版則是 <span lang="en">**Remove ha-paneld from this panel**</span>。有些面板在移除後，無法再從自己的主畫面進入 Android 設定或開啟網路偵錯。你可能需要先依廠商提供的方法復原，例如登入廠商帳號，或以 USB 連接電腦，才能重新安裝 Panel Assistant。

成功移除後，Home Assistant 也會刪除這台面板。面板的裝置頁面上也有 **從這台面板移除**按鈕（Panel Assistant 1.0.7 顯示為 <span lang="en">**Remove from this panel**</span>）。按下按鈕會在 **設定 → 系統 → 修復**中建立待確認的移除要求，面板本身不會變更。Panel Assistant 1.0.7 中的修復項目名稱是 <span lang="en">**Remove Panel Assistant from &lt;panel&gt;**</span>，1.1 預發行版中的名稱是 **確認從 &lt;面板&gt; 移除 Panel Assistant**。若要撤回要求，請在修復選單中選擇 **保留 Panel Assistant**（1.0.7 版顯示為 <span lang="en">**Keep Panel Assistant**</span>）。若要繼續，請選擇 **移除 Panel Assistant**（1.0.7 版顯示為 <span lang="en">**Remove Panel Assistant**</span>），閱讀警告，再選擇 **傳送**。如果修復項目要求你在面板上允許 Home Assistant，請依照畫面指示操作，並在確認表單再次出現時確認移除。

只刪除 Home Assistant 中的面板項目，ha-paneld 仍會留在面板上。請先用上述移除選項解除安裝應用程式，再刪除項目。

如果已刪除項目，請在 Home Assistant 中重新新增面板，再使用上述移除選項。

請先閱讀下方對應你的面板的說明，再確認移除。

<a id="what-removal-does"></a>

## 移除過程會做什麼

1. Panel Assistant 會嘗試把主畫面交還給面板原有的啟動器，並重新啟用它先前停用的廠商應用程式。
2. 解除安裝前，Panel Assistant 會確認已有其他啟動器接管主畫面。若無法交還主畫面，Panel Assistant 會在解除安裝前停止。部分廠商應用程式或設定此時可能已變更。
3. Panel Assistant 會嘗試還原安裝時變更的廠商設定與顯示設定。如果無法還原，系統會在日誌中記錄警告，仍可解除安裝 ha-paneld。Panel Assistant 會在解除安裝前再確認一次已有其他啟動器接管主畫面。解除安裝會刪除面板上的 ha-paneld 設定。
4. 成功移除後，Home Assistant 也會刪除這台面板的項目。

Panel Assistant 會保留原有的網路偵錯設定，也不會撤銷已安裝的瀏覽器引擎更新。不過，面板本身的韌體日後可能會關閉偵錯。如要一併從 Home Assistant 移除 Panel Assistant，請參閱[移除整合](#移除整合)。

如果移除中途停止，請依照錯誤訊息的指示處理，再試一次。Panel Assistant 會在下次嘗試時檢查面板的目前狀態。

<a id="reinstalling-this-panel"></a>

## 重新安裝這台面板

請先依照下方對應你面板的說明及[準備面板](/zh-hant/install/prepare-a-panel/#1-developer-options-and-debugging-are-on)恢復偵錯功能，再依照[新增面板](/zh-hant/install/installing-ha-paneld/)重新安裝 Panel Assistant。移除應用程式會刪除其設定。單靠重新安裝無法還原這些設定。請在移除應用程式前[自行下載一份備份](/zh-hant/manage/install-safety/#backed-up-before-app-updates)。

移除面板後，Panel Assistant 1.1 還會將其儲存的該面板備份保留 30 天。重新新增面板後，管理員可以在 Panel Assistant 側邊欄開啟 **所有面板** → **備份**，然後在 **從另一部面板的備份還原** 下選取一份備份。Panel Assistant 1.0 會在移除面板時刪除它儲存的該面板備份。

<a id="why-a-panel-can-get-stuck"></a>

## 為什麼面板可能無法再開啟偵錯

如果面板支援網路 ADB 持續啟用功能，且你已開啟此功能，ha-paneld 就能在面板重新啟動後恢復網路 ADB。移除 ha-paneld 後便沒有這項功能，廠商韌體可能會關閉偵錯，包括在重新啟動後關閉。

如果網路偵錯關閉，恢復方式取決於面板機型與韌體。有些機型可透過 Android 設定處理，有些需要使用廠商應用程式或 USB 連線。

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

你無法從 eWeLink 主畫面進入 Android 設定，因此恢復偵錯的難易度取決於韌體版本。

- **韌體 4.0.0 或更新版本：** Sonoff 在面板選單中加入 F-Droid，可從該選單開啟透過 F-Droid 安裝的應用程式。移除 ha-paneld 前，請先從 F-Droid 安裝一個應用程式啟動器。這類應用程式會列出面板上的其他應用程式。開啟啟動器，確認可以從中開啟 Android 設定，以便日後重新開啟偵錯。如果無法開啟，請先試用其他啟動器，再移除 ha-paneld。
- **韌體低於 4.0.0：** 面板沒有應用程式商店，也無法從面板進入 Android 設定。如果面板已連結至 eWeLink 帳號，可以從 eWeLink 手機應用程式重新開啟偵錯。在面板的裝置設定中連點 _Device ID_，直到出現 _Developer mode_，再從該處開啟 ADB。事後再將面板連結至帳號可能無法成功，曾有一台面板的配對碼一直呈灰色，停在等待狀態。如果沒有已連結的帳號，或是始終未出現 _Developer mode_，就只能透過 USB 連接電腦並以復原模式啟動面板。**這會清除面板上的應用程式和設定**，並重新安裝面板復原分割區中的韌體，通常是面板出廠時的舊版本。詳見[取得 adb 和 root 權限](/zh-hant/hardware/panels/sonoff/#gaining-adb-and-root-access)。如果面板已連結至 eWeLink，請先在 eWeLink 將韌體更新至 4.0.0 或更新版本，再移除 ha-paneld。

請以 eWeLink 應用程式和 Panel Assistant 顯示的韌體版本為準，例如 4.0.12。內部的 `ro.product.version` 是不同的值。請參閱[各韌體版本的特性](/zh-hant/hardware/panels/sonoff/#firmware-quirks-by-version)。

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

你無法從 Shelly 的主畫面進入 Android 設定。在 X2i 上，可以從 Shelly 的設定應用程式解鎖開發人員選項。請參閱[解鎖開發人員模式](/zh-hant/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode)。其他 Wall Display 機型尚未確認有同樣的方式。除非你知道如何重新開啟偵錯，否則請把移除視為無法復原的操作。

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

你可以在面板的設定應用程式中連點版本號碼七下，開啟開發人員選項，再透過診斷應用程式使用 USB 偵錯。請參閱[取得 adb 和 root 權限](/zh-hant/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)。如果網路偵錯已關閉，必須再做一次 USB 步驟才能重新開啟。

</div>

<a id="other-panels"></a>

## 其他面板

<div class="removal-make" data-make="other">

移除 ha-paneld 前，請確認你的面板機型和韌體可以如何重新開啟偵錯。如果需要使用 Android 設定，請確認仍能從面板原有的主畫面或其他啟動器開啟設定。

</div>

<a id="check-before-you-remove"></a>

## 移除前的檢查

- **確認韌體版本。** 從 Panel Assistant 的連結進入本頁，頁首會顯示韌體版本。也可以在 Home Assistant 的面板裝置頁面中選擇 **造訪**，開啟 ha-paneld 自己的網頁。使用預設連接埠時，網址例如 `http://<panel>:8888`，版本會列在 _韌體_欄位。
- **知道如何恢復偵錯。** 請參閱上方對應你的面板機型與韌體的說明。
- **保留一個能開啟 Android 設定的啟動器。** 廠商的主畫面若無法開啟設定，就需要這個啟動器。
- **移除 ha-paneld 後先不要重新啟動面板。** 等仍需要偵錯的事項都完成後再重新啟動。

## 移除整合

1. 請先按照本頁開頭的說明，從所有面板移除 ha-paneld。解除安裝整合不會移除面板上的應用程式。
2. 在 Panel Assistant 1.1 中，開啟 Panel Assistant 側邊欄的 **備份**，刪除不想保留的備份。請在重新啟動 Home Assistant 前完成這項操作。如果已沒有任何面板，重新啟動後側邊欄就不會再顯示這個項目。解除安裝整合後，整合也無法再為你刪除舊備份。
3. 在 Home Assistant 2026.11 或更新版本中，從**設定** → **Marketplace** 開啟 Panel Assistant，然後從其三點選單選取**解除安裝**。在較舊的版本中，開啟 HACS，從 Panel Assistant 的三點選單選取**移除**。
4. 重新啟動 Home Assistant。

Panel Assistant 的部分設定檔與您保留的備份會留在 Home Assistant 的設定資料夾內。Panel Assistant 1.1 也可能已在 Home Assistant 建立名為 **Panel Assistant** 的使用者。此使用者會保留，你可以將其刪除。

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
    let verdict = '請參閱下方對應你的面板的說明。';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? '此韌體的選單中有 F-Droid。移除 ha-paneld 前，請從中安裝一個應用程式啟動器，並確認能透過啟動器開啟 Android 設定。'
          : '此韌體無法從面板進入 Android 設定。若要恢復偵錯，面板必須已連結至 eWeLink 帳號，才能使用 eWeLink 手機應用程式。否則須連接電腦並以復原模式啟動。以復原模式啟動會清除面板上的應用程式和設定。如果已連結帳號，請先更新至 4.0.0 或更新版本。';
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
