---
title: 開發環境
description: 建置面板應用程式所用的工具鏈、Docker 與開發容器的做法，以及維護分支時的簽署注意事項。
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

一般使用無須建置 ha-paneld，安裝面板時會下載已簽署的發行版。本文適用於貢獻者和維護分支的人員。若想瞭解程式碼結構，可閱讀 [DeepWiki 的程式碼導覽](https://deepwiki.com/panel-assistant/android)。

<a id="toolchain"></a>

## 工具鏈

面板應用程式以 Kotlin 編寫，使用 Gradle 建置。需要 **JDK 17**，以及包含 **platform 37.0、Build-Tools 36.0.0、NDK 27.0.12077973 和 CMake 3.22.1** 的 Android SDK。CMake 和 NDK 用於建置原生 LED 驅動程式。Gradle Wrapper 鎖定 Gradle 的版本，依賴項目的版本記載於 [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml)。

在本機安裝好工具鏈後：

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

<a id="docker"></a>

## Docker 容器

若希望只安裝 Docker，可以用 [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) 建置 Docker 映像檔，並在其中執行 Gradle。Dockerfile 列出映像檔包含的 SDK 套件。APK 會輸出到工作樹，映像檔在首次建置後會保留快取，Gradle 快取則保存在具名 Docker 磁碟區。

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

如果從連接外部 Docker 常駐程式的容器內執行指令碼，請閱讀 `build.sh` 中的 `HOST_WORKDIR` 說明。

<a id="devcontainer"></a>

## 開發容器

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) 會為 VS Code 鎖定相同的 Android 工具鏈，所以不必在自己的電腦直接安裝 SDK 或 NDK。在 VS Code 開啟儲存庫，選擇 <span lang="en">**Reopen in Container**</span>，再執行上面的 Gradle 命令。已發行應用程式的主分支中，開發容器使用 JDK 23。1.1 開發分支的開發容器與該分支的 CI 一樣使用 JDK 17。

<a id="the-root-helper"></a>

## Root 輔助程式

Gradle 會在建置應用程式前，自動建置並驗證兩種 ABI 專用的 Root 輔助程式。應用程式和輔助程式內嵌相同的識別值，其來源涵蓋所有輔助程式原始碼、標頭和命令定義。因此，本機建置的應用程式無法在未察覺的情況下依賴過時的特權程式碼。

<a id="measuring-dashboard-performance-from-a-computer"></a>

## 從電腦量測儀表板效能

日常使用可在面板自己的狀態頁面查看效能，詳見[效能](/zh-hant/manage/performance/)。若要從面板外部量測並記錄同一個儀表板啟用與停用實體篩選的差異，可使用儲存庫中的收集指令碼。

未篩選的儀表板若讓自己的 WebView 過載，頁面上的數據可能停止更新。從電腦執行的收集指令碼會改為輪詢面板應用程式自己的效能介面。此介面屬於已淘汰的 REST API（見[控制參考](/zh-hant/reference/api/#the-rest-api-is-deprecated)），因此仍能觀察整台面板的 CPU 使用情況。如果有 Root 權限或輔助程式可用，也能以原生探測觀察 Chromium 繪製執行緒。它也會記錄最近一批瀏覽器量測資料距今多久，超過 15 秒時便回報停滯。

收集程式不會變更設定。它不會開關或重新寫入實體篩選，首次請求可能會在面板應用程式的內部狀態建立一個私有安裝金鑰。兩次測試請選用相同的儀表板檢視和工作負載，在面板網頁介面變更篩選設定，等待儀表板重新載入，然後一次測試執行一個命令。命令請從 [ha-paneld 儲存庫](https://github.com/panel-assistant/android)的本機工作目錄執行：

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

比較兩份結果：

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

每次測試預設為三分鐘，暖機 30 秒，每 10 秒輪詢一次。`--pair-with` 會沿用第一份結果中的不透明比對 ID，所以無須記錄私有值就能拒絕比較不同的實體面板、設定了不同 Home Assistant 或不同儀表板的面板，或影響量測的設定變更。它無法偵測手動切換同一儀表板中的檢視，因此請保持畫面中的檢視與工作負載相同。

在下列情形下，收集程式會拒絕該次測試：預期模式未啟用、篩選修訂版本或繪製引擎世代變更、收集期間建置版本或設定有變、篩選退回備用模式、保留的樣本少於三個、整台面板的 CPU 樣本少於三個，或原生繪製引擎的 CPU 樣本少於三個。程式仍會寫入被拒絕的結果與確切原因，絕不覆寫已有的輸出檔。

JSON 不包含面板網址或 ID、Home Assistant 網址或儀表板路徑、實體 ID、行程名稱及篩選雜湊值。面板用不會離開面板的私有隨機 256 位元安裝金鑰計算不透明指紋，每對比較的指紋都獨一無二。因此無法藉此連結各次獨立測試或猜測面板名稱。無法儲存金鑰的面板會拒絕量測。未篩選的實體數採用目錄上次同步的數字，在目錄為空時回報無法使用；當 WebView 過載時，並不會改從該處擷取即時數量。網路和瀏覽器的流量計數以實際觀察間隔正規化，因此漏掉一次輪詢也不會扭曲比較結果。瀏覽器計時和流量速率過時時，不會列入摘要；程式仍會繼續收集面板應用程式本身的 CPU、記憶體、網路和繪製引擎數據。

<a id="signing"></a>

## 簽署

建置和執行 ha-paneld 無須另外設定簽署。若本機儲存庫沒有簽署設定，偵錯建置會使用儲存庫內的 `debug.keystore`。若在 `keystore.properties` 提供簽署設定，偵錯建置就會改用指定的金鑰。官方發行版使用專案的私有發行金鑰簽署，該金鑰不在儲存庫中。

Android 會拒絕使用不同金鑰簽署的 APK 更新已安裝的應用程式。在官方發行版、自行簽署的發行版與偵錯建置之間切換時，必須先解除安裝。操作前，請在**安裝** → **備份與還原**（1.0 版為 <span lang="en">**Install → Backup & restore**</span>）建立完整的加密 `.hpb` 備份，並確認檔案已儲存。直接解除安裝會移除設定檔、已學習的狀態與歷史記錄。

在 1.1 開發版中，Panel Assistant 會檢查面板關閉螢幕的方式。如果能辨識該方式，Panel Assistant 只會在該方式可使用 Android 螢幕鎖定功能時，將面板應用程式啟用為裝置管理員，即使鎖定螢幕只是備用方式。

只要應用程式仍是已啟用的裝置管理員，Android 就會阻止解除安裝。較早安裝的應用程式即使在面板不需要這項權限時，也可能仍保有這項權限。

在 Home Assistant 中選取**設定 → 從這台面板移除**。如果你想改用 ADB 解除安裝，請先執行第一個指令來解除裝置管理員權限，再執行第二個指令來解除安裝應用程式。如果應用程式並未啟用為裝置管理員，請略過第一個指令。

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

如果 `pm uninstall` 傳回 `DELETE_FAILED_DEVICE_POLICY_MANAGER`，而你先前略過了第一個指令，請執行第一個指令。送出廣播後等一秒，再重試 `pm uninstall`。安裝另一個建置版本後，從**安裝**中的**還原**（1.0 版為 <span lang="en">**Install**</span> 下的 <span lang="en">**Restore**</span>）還原備份。詳見[更新與復原](/zh-hant/manage/updates-and-recovery/)。

若要用同一把金鑰簽署自己的建置版本，請將 [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) 複製為 `keystore.properties` 並填寫內容。檔案存在時，`assembleRelease` 會使用發行金鑰簽署建置。若分支透過 GitHub Actions 發佈以標籤標記的版本，則會以儲存庫的機密變數提供同一把金鑰。

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
絕不要提交 `keystore.properties` 或 `.jks` 檔案，兩者都已設定為由 Git 忽略。請備份金鑰存放區和密碼，一旦遺失，就再也無法發佈可直接更新自己既有建置的版本。
:::
