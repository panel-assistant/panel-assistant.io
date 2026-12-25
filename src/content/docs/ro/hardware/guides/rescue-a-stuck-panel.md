---
title: Recuperarea unui panou blocat
description: Pași pentru recuperarea unui panou de perete Android blocat, începând cu măsurile de siguranță electrică și soluțiile care îți păstrează datele.
sidebar:
  label: Recuperarea unui panou blocat
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ecran negru, ecran principal blocat sau actualizare blocată? Citește mai întâi măsurile de siguranță de mai jos.

Conectează o tastatură USB și încearcă [opțiunea A](#option-a-plug-in-a-usb-keyboard). Dacă nu funcționează, încearcă [opțiunea B](#option-b-recover-over-adb) cu un computer.

<a id="safety-and-cables-first"></a>

## Mai întâi, măsurile de siguranță și cablurile

:::danger
**Oprește întreruptorul automat din tabloul electric** și scoate panoul din doza de perete. Fă asta înainte de a deschide capacul din spate sau de a conecta cablul USB al computerului la panou. Dacă portul USB se află în spatele plăcii de alimentare de la rețea, nu conecta niciodată în același timp alimentarea de la rețea și cablul USB de la computer.
:::

- **Folosește un cablu USB care poate transfera date.** Computerul nu poate detecta panoul printr-un cablu destinat exclusiv încărcării.
- **Folosește portul OTG pentru conectarea la computer.** Este adesea un port USB-C sau micro-USB încastrat.

<a id="stage-1-rescue-without-wiping"></a>

## Etapa 1. Recuperare fără ștergerea datelor

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Opțiunea A. Conectează o tastatură USB

Conectează orice tastatură USB obișnuită la portul USB sau OTG al panoului. Folosește un adaptor dacă este necesar.

- **`Win + I`** deschide Setările Android (Android 14 și versiunile ulterioare).
- **`Win + N`** deschide panoul de notificări pe panourile mai vechi. Apoi apasă pe rotița dințată pentru a deschide Setările.
- **`Alt + Tab`** trece de la aplicația blocată la alta.
- **`Win + Backspace`** și **`Win + Enter`** corespund comenzilor Înapoi și Ecran principal.
- **Săgețile sus și jos** și **Enter** îți permit să navighezi prin meniurile Android Recovery.

<a id="option-b-recover-over-adb"></a>

### Opțiunea B. Recuperează accesul prin ADB

ADB trimite comenzi de la computer la panou. Instalează Android Platform Tools (`adb`) pe computer.

- **Windows**. Descarcă [arhiva ZIP Platform Tools](https://developer.android.com/tools/releases/platform-tools). Extrage-o în `C:\platform-tools`, apoi deschide **PowerShell** în acel dosar.
- **macOS**. Rulează `brew install --cask android-platform-tools` în Terminal.
- **Linux (Debian/Ubuntu)**. Rulează `sudo apt install adb fastboot`.

Dacă opțiunea **Menține ADB dezactivat** este activată în setările proprii ale panoului, dezactiveaz-o. Cât timp panoul este conectat la Home Assistant, această opțiune blochează ADB atât prin rețea, cât și prin USB.

Rulează **un singur** bloc de comenzi de mai jos, în funcție de computer și de conexiune. Acesta setează `TARGET`, pe care îl folosesc comenzile următoare. Găsești adresa IP a panoului în lista de dispozitive a routerului.

ADB prin rețea este deja activ la pornire pe următoarele panouri:

- Smatek S9E cu `1.0.2` și `1.1.0`
- Sunworld YC-SM55P cu Android 14 `V0.02` (și ADB prin USB este activ)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro cu modul dezvoltator activat

Pe orice alt panou, deschide Setările folosind [opțiunea A](#option-a-plug-in-a-usb-keyboard), apoi [activează depanarea](/ro/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS și Linux, prin rețea:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS și Linux, prin USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, prin rețea:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, prin USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Panoul ar trebui să apară în listă cu starea `device`. Dacă apare `unauthorized`, apasă **Permite** pe ecranul panoului. Dacă lista este goală, verifică din nou cablul și portul OTG.

Rulează numai grupul de comenzi care corespunde problemei observate. Niciuna dintre aceste comenzi nu șterge datele aplicațiilor.

Pe Windows, folosește `.\adb.exe -s $TARGET` în loc de `adb -s "$TARGET"` și `$VAR = "value"` în loc de `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Dezinstalarea unei aplicații defecte sau a unei actualizări WebView separate

Dezinstalarea **șterge definitiv setările și datele locale ale acelei aplicații**. Încearcă mai întâi comanda `pm disable-user` de mai sus. Dezinstalează numai o aplicație terță defectă sau o actualizare WebView separată de ale cărei date nu ai nevoie.

Pentru a elimina aplicația Panel Assistant în sine, folosește în schimb **Elimină de pe acest panou** în Home Assistant. Citește mai întâi [ce trebuie să verifici înainte de eliminare](/ro/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Etapa 2. Procedurile de recuperare ale producătorilor

Folosește aceste proceduri numai dacă nu poți accesa panoul la etapa 1. **Revenirea la starea din fabrică sau scrierea unei imagini complete șterge datele utilizatorului de pe panou.**

Pe un Sonoff, Smatek S9E sau Tuya TPA10, ADB poate încă să răspundă. În acest caz, rulează `adb -s "$TARGET" reboot recovery` sau `adb -s "$TARGET" reboot loader`. Altfel, caută panoul tău mai jos.

După restaurarea firmware-ului, așteaptă **între 3 și 5 minute** pentru prima pornire Android, fără să întrerupi alimentarea. Întreruperea alimentării în timpul primei porniri poate declanșa din nou buclele de recuperare pe plăcile Sonoff și Smatek. Deconectează cablul USB al computerului înainte de a monta panoul la loc în doza de perete.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P și Gen2 86

- **Dacă ADB nu răspunde**, folosește **5 cicluri de pornire întrerupte** pentru a porni restaurarea la starea din fabrică. **Această procedură șterge toate datele de pe panou, inclusiv Panel Assistant și setările sale.** Panoul revine la firmware-ul din partiția de recuperare, adesea versiunea mai veche cu care a fost livrat.
  1. Ține carcasa închisă și cablul USB deconectat. Oprește alimentarea când se afișează sigla de pornire, înainte ca Android să termine încărcarea.
  2. Așteaptă 5 secunde, apoi pornește din nou alimentarea.
  3. Repetă de 5 ori.
- **Recuperare prin USB (numai pentru 86P sau 120P)**. Deconectează alimentarea de la rețea, conectează USB-OTG și urmează [notele de firmware pentru fiecare panou](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Nu folosi `rkdeveloptool` pe niciunul dintre aceste panouri.
- **Nu șterge niciodată** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` sau `misc`.
- **Nu scrie niciodată** fișiere radio `.gbl` de la Gen 1 MG21 pe un panou Gen2 MG24.

Mai multe detalii despre [panourile Sonoff](/ro/hardware/panels/sonoff/).

### Smatek S9E

- **Numai pe `1.0.2`**, întreruperea alimentării de 5 ori în timpul pornirii declanșează recuperarea. **`1.1.0` elimină această posibilitate.**
- Înainte de a conecta USB-OTG, **verifică tipul de alimentare** al panoului: de la rețea (`100–240 V`) sau prin PoE/DC (`S9PE-NZ`).
- **Dacă ADB nu răspunde**, deconectează alimentarea de la rețea și restaurează imaginea completă `.img` din fabrică prin USB-OTG cu [`RKDevTool` pe Windows](#setting-up-rockchip-tools-rockchip-panels-only). Cere serviciului de asistență Smatek imaginea corespunzătoare exact modelului tău.
- **Pe `1.1.0`, păstrează cel puțin 100 MB liberi în `/data`.** Dacă spațiul liber este mai mic, `storage_detection.sh` poate șterge conținutul partiției `/data` dacă pornirea nu se încheie în 180 de secunde.
- **Nu șterge niciodată** `vendor_storage`, `security`, `trust` sau `baseparameter`.

Mai multe detalii despre [Smatek S9E](/ro/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T și SMT156

**Nu șterge și nu formata niciodată partiția `updatekey`.**

1. Configurează [instrumentele Rockchip](#setting-up-rockchip-tools-rockchip-panels-only).
2. Dacă ADB încă răspunde, apasă **Comută** în `RKDevTool` sau rulează `adb -s "$TARGET" reboot loader`.
3. Dacă nu răspunde, ține apăsat **butonul de actualizare din orificiu** cu o agrafă sau o cheie pentru tava SIM în timp ce conectezi USB-OTG la computer. Eliberează butonul când `RKDevTool` afișează `Found One LOADER Device` sau `rkdeveloptool ld` afișează `Loader`.
4. Pe Windows, folosește `RKDevTool` (`Upgrade Firmware`) pentru a scrie imaginea completă `.img` din fabrică furnizată de distribuitor special pentru acest model.

Mai multe detalii despre [Electron WF2489T](/ro/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Dacă ADB răspunde, poți [restaura propria copie de siguranță](/ro/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). În caz contrar, nu se cunoaște nicio metodă de recuperare.

### Sunworld / Portworld YC-SM55P

- **Dacă ADB nu răspunde**, deconectează alimentarea și deschide capacul din spate. Ține apăsat comutatorul intern `RECOVERY` în timp ce alimentezi panoul prin USB-OTG pentru a intra în modul Loader/Recovery. Comutatorul `MASKROM` servește la recuperarea de nivel jos a sistemului Rockchip.
- **Fișierele APK pe 32 de biți nu se instalează.** Este normal, deoarece Android 14 `V0.02` acceptă numai `arm64-v8a`.

Mai multe detalii despre [Sunworld YC-SM55P](/ro/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Nu apăsa butonul din orificiu.**
- **Pentru Android Recovery**, ține apăsat **butonul fizic din dreapta jos** în timp ce pornești panoul de pe **placa de alimentare montată pe perete**.
- **Pentru modul Rockchip Loader**, desprinde panoul de placa de pe perete. Ține apăsat același buton în timp ce conectezi **numai alimentarea prin USB-C**. Apoi folosește `RKDevTool` prin USB-C OTG sau [restaurează propria copie de siguranță](/ro/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Nu șterge niciodată `vendor_storage`.** Nu combina niciodată imagini `boot`, `dtbo` și `vbmeta` de la revizii hardware diferite.
- **Înainte de a accepta o actualizare de la producător**, consultă [pagina TPA10](/ro/hardware/panels/tuya/tpa10/). Actualizările producătorului `2.9.604` și `3.x` înlocuiesc versiunea `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Gama Shelly Wall Display

- **Dacă panoul este conectat la rețea**, folosește funcția de resetare de pe dispozitivul Shelly sau cererea HTTP locală `POST /rpc/Shelly.FactoryReset`.
- **Dacă ADB răspunde**, dezactivează sau elimină aplicația defectă și reactivează `cloud.shelly.stargate`.
- **Pe versiunile de firmware `2.8.6` și `2.8.7`**, resetarea la setările din fabrică **nu** readuce `/system/priv-app` la versiunea `2.8.5`. `Shelly.UninstallAllUpdates` a fost eliminată.
- Shelly nu publică imagini oficiale complete de recuperare din fabrică pentru Rockchip sau MediaTek.
- **V2 / X2i**. Cinci cicluri de pornire întrerupte **nu** declanșează recuperarea.
- **Nu copia niciodată** partițiile `security` sau `trust` de pe un dispozitiv pe altul.

Mai multe detalii despre [panourile Shelly Wall Display](/ro/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Gama Meta Portal

**Nu reseta la setările din fabrică un Meta Portal funcțional** decât dacă ai verificat că serverele de autentificare Meta îți mai activează contul. Resetarea șterge configurația de activare și lasă panoul blocat la autentificarea online în Meta.

Repornește panoul sau recuperează accesul folosind ADB prin USB-C (`Settings → Debug → ADB enabled`). Bootloaderul este blocat, deci nu poți scrie o imagine.

Mai multe detalii despre [Meta Portal](/ro/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View și Amazon Echo Show (LineageOS)

Numai pentru dispozitivele care rulează deja LineageOS.

1. La pornire, ține apăsat butonul de **mărire a volumului** (sau de **reducere a volumului**, în funcție de model) pentru a intra în LineageOS Recovery.
2. Alege **Aplică actualizarea → Aplică din ADB**.
3. Rulează `adb -s "$TARGET" sideload lineage.zip`. Această comandă repară sistemul fără să șteargă datele.

Mai multe detalii despre [Lenovo ThinkSmart View](/ro/hardware/panels/lenovo/thinksmart-view/) și [Amazon Echo Show](/ro/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Configurarea instrumentelor Rockchip (numai pentru panouri Rockchip)

- **Windows**. Instalează driverul Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), apoi **repornește Windows**. Deschide [`RKDevTool`](/ro/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) și caută mesajul `Found One LOADER Device` sau `Found One MASKROM Device`.
- **Debian sau Ubuntu**. Rulează `sudo apt install rkdeveloptool`.
- **macOS**. Compilează instrumentul urmând instrucțiunile din [Configurarea rkdeveloptool](/ro/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

Pe macOS și Linux, `rkdeveloptool ld` afișează `Loader` sau `Maskrom` când panoul este conectat. Instrumentul nu poate instala o imagine completă din fabrică. Pentru asta, folosește `RKDevTool` pe Windows.

Înainte de a scrie chiar și o singură partiție, citește [Copierea de siguranță și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/). Nu șterge niciodată `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` sau `updatekey` și nu scrie în aceste partiții imagini provenite de pe alt panou.

Dacă niciuna dintre aceste metode nu funcționează, consultă [Înlocuirea unui panou defect](/ro/manage/replace-a-panel/).
