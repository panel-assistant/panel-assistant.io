---
title: 開發環境
description: 建置面板應用程式所需的工具鏈、使用 Docker 或開發容器的建置方式，以及衍生專案的簽署注意事項。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

只有在貢獻程式碼或執行衍生版本時，才需要自行建置 ha-paneld。若想瞭解程式碼結構，可閱讀 [DeepWiki 的程式碼導覽](https://deepwiki.com/panel-assistant/android)。

如果面板已安裝官方應用程式，請依照[切換版本的步驟](#switch-between-the-official-app-and-your-own-build)安裝自己的建置版本。

<a id="toolchain"></a>

## 工具鏈

在 macOS 或 Windows 上，請使用 [Docker](#docker) 或[開發容器](#devcontainer)。若要在不使用容器的情況下建置，請使用配備 64 位元 Intel 或 AMD 處理器的 Linux 電腦。請安裝：

- **JDK 17**
- Python 3
- 包含 **platform 37.0、Build-Tools 36.0.0、NDK 27.0.12077973 和 CMake 3.22.1** 的 Android SDK

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

安裝 Docker 後，[`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) 中的指令碼會在容器內執行建置。

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

如果要在使用外部 Docker 常駐程式的容器內執行指令碼，請先閱讀 `build.sh` 中的 `HOST_WORKDIR` 說明。

如果使用 ARM 電腦，例如搭載 Apple 晶片的 Mac，請改用開發容器。容器軟體必須能執行 Intel（x86-64）程式，例如透過 Rosetta 執行。

<a id="devcontainer"></a>

## 開發容器

在 VS Code 開啟儲存庫，選擇**在容器中重新開啟**，再執行[工具鏈](#toolchain)一節中的命令。

<a id="measuring-dashboard-performance-from-a-computer"></a>

## 從電腦量測儀表板效能

日常使用請參閱[效能](/zh-hant/manage/performance/)。若要比較同一個儀表板啟用與停用實體篩選時的效能，請使用從 [ha-paneld 儲存庫](https://github.com/panel-assistant/android) 簽出的本機工作目錄。

如果面板的**設定**頁面沒有**實體篩選**選項，就無法進行這項比較。此時篩選由 Panel Assistant 1.1 管理，無法關閉。

如果面板安裝了 1.1 版應用程式，且由 Panel Assistant 1.1 管理，就必須開啟 **REST API**。否則指令碼會收到 HTTP 403 錯誤。開啟 **REST API** 期間，同一網路上的任何人都能免密碼使用 API。

1. 如果面板需要 **REST API**，請在**設定**下的**系統**中開啟。請直接在面板上或透過 Panel Assistant 操作，勿使用其他電腦上的面板網頁。
2. 在**設定**頁面開啟**實體篩選**，等待儀表板重新載入。開啟要量測的檢視，再使用面板的位址執行以下命令：

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. 關閉**實體篩選**，等待儀表板重新載入。指令碼無法偵測是否切換了檢視，因此請保持相同的檢視與工作負載，再執行：

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. 比較兩份結果：

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. 將**實體篩選**恢復為原本的設定。如果為了這次量測而開啟 **REST API**，請將它關閉。

每次測試預設為三分鐘，暖機 30 秒，每 10 秒輪詢一次。指令碼絕不會覆寫已有的輸出檔。首次請求可能會在面板應用程式中建立一個私有安裝金鑰。

在下列情形下，指令碼會拒絕該次測試：

- 預期的篩選模式未啟用，或篩選退回備用模式。
- 測試期間，篩選修訂版本、繪製引擎世代、建置版本或設定有變更。
- 保留的樣本少於三個、整台面板的 CPU 樣本少於三個，或原生繪製引擎的 CPU 樣本少於三個。

結果檔會列出確切原因。如果兩次測試的面板、Home Assistant、儀表板或相關設定不同，指令碼也可能拒絕比較。

距今超過 15 秒的瀏覽器量測資料會標示為停滯，且不列入摘要。

未篩選的實體數採用上次同步的數字，並非即時數量。

JSON 不包含面板和 Home Assistant 的網址、面板 ID、儀表板路徑或實體 ID。

<a id="signing"></a>

## 簽署

偵錯建置無須另外設定簽署。預設使用儲存庫內的 `debug.keystore`，若在 `keystore.properties` 提供自己的金鑰，就會改用該金鑰。官方發行版使用專案的私有金鑰。

<a id="switch-between-the-official-app-and-your-own-build"></a>

### 在官方應用程式與自己的建置版本之間切換

Android 會拒絕使用不同金鑰簽署的更新。在官方發行版、使用自己發行金鑰簽署的版本與偵錯建置之間切換時，必須先解除安裝。

1. 在**安裝 → 備份與還原**下選擇**下載備份**，建立完整的加密 `.hpb` 備份。請確認檔案已儲存，因為解除安裝會移除設定檔、已學習的狀態與歷史記錄。
2. 閱讀[移除 ha-paneld 前的注意事項](/zh-hant/manage/removal-risks/)中與你的面板相關的章節。

   部分面板移除應用程式後，就無法再進入 Android 設定或使用網路偵錯。屆時可能需要透過復原方式才能重新安裝。

3. 在 Home Assistant 中選取**設定 → 從這台面板移除**。在安裝好另一個建置版本之前，請勿重新啟動面板。

   若要改用 ADB 解除安裝，請執行以下兩個命令：

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   裝置管理員權限會阻止解除安裝，第一個命令會撤銷這項權限。如果應用程式並未啟用為裝置管理員，請略過第一個命令。如果 `pm uninstall` 傳回 `DELETE_FAILED_DEVICE_POLICY_MANAGER`，請執行第一個命令，等一秒再重試。

4. 安裝另一個建置版本，再從**安裝 → 還原**[還原備份](/zh-hant/manage/updates-and-recovery/)。面板會重新學習實體目錄，並重新累積接近感測與環境感測的歷史記錄。

若要切換回原本的版本，請建立新備份並重複上述步驟。若要恢復官方應用程式，請參閱[在這台面板上重新安裝](/zh-hant/manage/removal-risks/#reinstalling-this-panel)。

<a id="sign-your-own-builds"></a>

### 簽署自己的建置版本

1. 建立金鑰：

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. 將 [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) 複製為 `keystore.properties` 並填寫內容。之後 `assembleRelease` 就會使用發行金鑰簽署建置。

若衍生專案透過 GitHub Actions 發布帶有標籤的版本，還必須：

- 改用儲存庫的機密變數 `ANDROID_KEYSTORE_BASE64`、`ANDROID_KEYSTORE_PASSWORD`、`ANDROID_KEY_ALIAS` 和 `ANDROID_KEY_PASSWORD` 提供同一把金鑰，不使用 `keystore.properties`。
- 將儲存庫中所有官方簽署憑證的 SHA-256 指紋替換為自己的憑證指紋（搜尋 `ac619330`）。
- 將 `.github/workflows/release.yml` 中的 `RELEASE_REPOSITORY` 改為自己的儲存庫。

發行工作流程會拒絕使用其他金鑰簽署的 APK。

:::danger
絕不要提交 `keystore.properties` 或 `.jks` 檔案（兩者都已設定為由 Git 忽略）。請備份金鑰存放區和密碼。一旦遺失，就再也無法直接更新自己已安裝的建置版本。
:::
