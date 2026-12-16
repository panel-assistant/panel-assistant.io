---
title: Recuperarea unui panou blocat
description: Pași simpli pentru recuperarea panourilor de perete cu Android fără butoane, de la siguranța electrică și remediile care păstrează datele până la procedurile producătorilor.
sidebar:
  label: Recuperarea unui panou blocat
  order: 4
---

Majoritatea ghidurilor de recuperare pentru Android încep cu „ține apăsate butoanele de reducere a volumului și de pornire”. Panourile de perete au rareori aceste butoane. Când ecranul rămâne negru, lansatorul se blochează sau o actualizare se oprește, e ușor să crezi că s-a stricat panoul.

În cele mai multe cazuri, panoul este încă funcțional. Începe cu verificările de siguranță de mai jos, apoi încearcă remediile care păstrează datele. Dezinstalează aplicația cu tot cu date sau urmează procedura de recuperare a producătorului numai dacă nu poți accesa panoul altfel.

:::caution
Ghidul îi arată proprietarului cum să recupereze accesul cu instrumentele standard Android, o tastatură USB și modurile de recuperare puse la dispoziție de producător. Ghidul nu acoperă deblocarea bootloaderului, obținerea accesului root sau ocolirea măsurilor de securitate ale producătorului.
:::

## Verifică întâi alimentarea și cablurile

Înainte de a folosi orice instrument de recuperare, ia măsurile de siguranță electrică și verifică cablul USB.

:::danger
**Oprește întreruptorul automat din tabloul electric** și scoate panoul din doza de perete înainte de a deschide capacul din spate sau de a conecta un cablu USB la computer. Dacă portul USB se află în spatele plăcii de alimentare de la rețea, nu conecta niciodată în același timp alimentarea de la rețea și cablul USB de la computer.
:::

- **Folosește un cablu USB care poate transfera date.** Cablurile care doar încarcă sunt motivul cel mai frecvent pentru care computerul nu detectează panoul. Dacă nu ești sigur, testează mai întâi cablul cu un telefon și verifică dacă poți transfera date.
- **Folosește portul OTG.** Multe panouri de perete au un port USB numai pentru periferice (în modul gazdă) și un port **OTG** separat (adesea USB-C sau micro-USB încastrat) pentru comunicarea cu un computer. Conectează computerul la portul OTG.

## Etapa 1. Recuperare fără ștergerea datelor

Majoritatea panourilor de perete se blochează din cauza unei probleme software, cum ar fi un lansator terț care nu mai răspunde, o actualizare WebView defectă, o aplicație pentru ecranul principal dezactivată sau o setare greșită a dimensiunii afișajului. Android continuă adesea să ruleze în fundal. Încearcă întâi aceste remedii reversibile, fără să ștergi datele aplicațiilor sau să rescrii firmware-ul.

### Opțiunea A. Conectează o tastatură USB (fără computer)

Dacă ecranul tactil nu răspunde sau ADB este dezactivat, conectează o tastatură USB obișnuită la portul USB sau OTG al panoului. Folosește un adaptor USB-A la USB-C dacă este necesar.

- **`Win + I`** deschide direct Setările Android (Android 10 și versiunile ulterioare).
- **`Win + N`** deschide panoul de notificări, unde poți apăsa pe rotița dințată pentru a deschide Setările.
- **`Alt + Tab`** trece de la aplicația blocată din prim-plan la alta.
- **`Esc`** și **`Win + Enter`** corespund comenzilor Înapoi și Ecran principal.
- **În Android Recovery**, folosește **săgețile sus și jos** și tasta **Enter** pentru a naviga prin meniuri dacă panoul nu are butoane de volum sau de pornire.

### Opțiunea B. Recuperează accesul prin ADB de pe un computer

Instalează pe computer pachetul gratuit Android Platform Tools (`adb`) de la Google.

- **Windows**. Descarcă [arhiva oficială Android SDK Platform Tools ZIP](https://developer.android.com/tools/releases/platform-tools), extrage-o într-un dosar cu o cale simplă, de exemplu `C:\platform-tools`, și deschide **PowerShell** în acel dosar.
- **macOS**. Rulează `brew install --cask android-platform-tools` în Terminal.
- **Linux (Debian/Ubuntu)**. Rulează `sudo apt install adb fastboot`.

Conectează-te apoi la panou și salvează identificatorul exact al acestuia în `TARGET` (sau `$TARGET` în PowerShell). Astfel, fiecare comandă ajunge numai la panoul respectiv, chiar dacă ai conectat și alt dispozitiv Android. Folosește **un singur bloc de comenzi** pentru sistemul tău, fie prin rețea, fie prin USB-OTG.

**macOS și Linux (Terminal), prin rețea**. ADB prin rețea este deja activ la pornire pe Smatek S9E, Sunworld YC-SM55P cu Android 14 V0.02, ZHICAI SMT1019 V2.0 și Sonoff NSPanel Pro cu modul dezvoltator activat.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS și Linux (Terminal), prin USB-OTG**. Rulează mai întâi `adb devices` ca să afli seria USB a panoului, apoi setează `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell, în dosarul `C:\platform-tools`), prin rețea**.

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell, în dosarul `C:\platform-tools`), prin USB-OTG**. Rulează mai întâi `.\adb.exe devices` ca să afli seria USB a panoului, apoi setează `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Verifică dacă panoul vizat apare în listă cu starea `device` (nu `unauthorized`). Dacă apare ca `unauthorized`, apasă **Permite** pe ecranul panoului. Dacă lista este goală, verifică din nou cablul și portul OTG.

După ce panoul răspunde, rulează numai comanda reversibilă care corespunde problemei observate. În Windows PowerShell, folosește `.\adb.exe -s $TARGET` și `$VAR = "value"` în loc de `adb -s "$TARGET"` și, respectiv, `VAR=value`. Niciuna dintre aceste comenzi nu șterge datele aplicațiilor.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Dezinstalarea unei aplicații defecte sau a unei actualizări WebView separate (șterge datele aplicației)

:::caution
Comanda `adb uninstall` **șterge definitiv setările și datele locale ale acelei aplicații**. Încearcă mai întâi `pm disable-user`, descrisă mai sus. Dezinstalează numai o aplicație terță defectă sau o actualizare WebView separată ale cărei date nu trebuie păstrate. Pentru a elimina chiar Panel Assistant, folosește **Elimină de pe acest panou** în Home Assistant. Vezi [Înainte să elimini ha-paneld](/ro/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Etapa 2. Procedurile de recuperare ale producătorilor

Folosește aceste proceduri numai dacă nu poți accesa panoul la etapa 1. Revenirea la starea din fabrică sau scrierea unei imagini complete șterge datele utilizatorului de pe panou.

### Configurarea instrumentelor Rockchip (numai pentru panouri Rockchip)

Majoritatea panourilor de mai jos folosesc un procesor Rockchip. Ai nevoie de aceste instrumente numai dacă nu poți accesa panoul prin ADB și restaurezi o imagine oficială de firmware din fabrică prin USB-OTG.

- **Windows**. Instalează driverul Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), apoi **repornește Windows**. Până la repornire, Windows poate să nu asocieze corect driverul cu dispozitivul USB Rockchip. După repornire, deschide `RKDevTool` (`v3.30`) și caută `Found One LOADER Device` (sau `Found One MASKROM Device`) în bara de stare de jos.
- **macOS și Linux**. Instalează `rkdeveloptool` (`brew install rkdeveloptool` sau `sudo apt install rkdeveloptool`) și verifică dacă panoul este detectat rulând `rkdeveloptool ld`. Când panoul este conectat, comanda afișează `Loader` sau `Maskrom`.

După restaurarea firmware-ului, așteaptă **între 3 și 5 minute** pentru prima pornire Android, fără să întrerupi alimentarea. Întreruperea alimentării în timpul primei porniri poate declanșa din nou buclele de recuperare pe plăcile Sonoff și Smatek. Deconectează cablul USB al computerului înainte de a monta panoul la loc în doza de perete.

### Proceduri de recuperare pentru fiecare panou

| Gama de panouri                                                                                                                                           | Butoane sau comutatoare                                                                             | Intrarea în modul de recuperare fără combinația obișnuită de butoane                                                                                                                                                                                                                  | Bootloader sau restaurare din fabrică                                                                                                                                                                                                                                                                                                        | Avertismente importante                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P și Gen2 86](/ro/hardware/panels/sonoff/)**                                                                                | Niciun buton pe rama frontală                                                                       | **5 cicluri de pornire întrerupte.** Oprește alimentarea când se afișează sigla de pornire, înainte ca Android să termine încărcarea. Așteaptă 5 secunde, apoi pornește din nou alimentarea. Repetă ciclul de 5 ori ca să intri în Recovery.                                          | Dacă panoul răspunde la ADB, rulează `adb -s "$TARGET" reboot recovery` sau `adb -s "$TARGET" reboot loader`. Altfel, deconectează alimentarea de la rețea, conectează USB-OTG și folosește instrumentele Rockchip sau consultă [notele de firmware pentru fiecare panou](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Nu șterge niciodată `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` sau `misc`. Acestea stochează numere de serie, chei, adrese MAC și starea releelor Gen2 păstrată între reporniri. Nu scrie niciodată fișiere radio `.gbl` de la Gen 1 MG21 pe un panou Gen2 MG24.                                                                                        |
| **[Smatek S9E](/ro/hardware/panels/smatek/s9e/)**                                                                                                         | Patru butoane funcționale în față, fără combinație de butoane de volum și pornire pentru recuperare | **ADB prin rețea (`:5555`) este activ la fiecare pornire** atât pe `1.0.2`, cât și pe `1.1.0`. Încearcă întâi `adb connect "$TARGET"`. `1.0.2` păstrează și accesul la recuperare după 5 porniri întrerupte. **`1.1.0` elimină această cale**.                                        | Dacă panoul răspunde la ADB, rulează `adb -s "$TARGET" reboot recovery` sau `adb -s "$TARGET" reboot loader`. Altfel, deconectează alimentarea de la rețea și restaurează imaginea `.img` din fabrică prin USB-OTG cu `RKDevTool` sau `rkdeveloptool`.                                                                                       | Verifică dacă panoul se alimentează de la rețea (`100–240 V`) sau prin PoE/DC (`S9PE-NZ`). Deconectează alimentarea de la rețea înainte de a conecta USB-OTG. Pe `1.1.0`, păstrează cel puțin 100 MB liberi în `/data`, ca `storage_detection.sh` să nu declanșeze ștergerea automată a `/data`. Nu șterge niciodată `vendor_storage`, `security`, `trust` sau `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T și SMT156](/ro/hardware/panels/electron/wf2489t/)**                                                                   | **Buton de actualizare retras**, accesibil printr-un orificiu                                       | Ține butonul apăsat cu o cheie pentru tava SIM sau cu o agrafă în timp ce conectezi USB-OTG la computer. Eliberează butonul când `RKDevTool` afișează `Found One LOADER Device` sau `rkdeveloptool ld` afișează `Loader`.                                                             | Din modul Loader, scrie imaginea completă `.img` din fabrică prin `RKDevTool` (`Upgrade Firmware`) sau `rkdeveloptool`. Dacă panoul încă răspunde la ADB, apasă **Switch** în `RKDevTool` sau rulează `adb -s "$TARGET" reboot loader`.                                                                                                      | **Nu șterge și nu formata niciodată partiția `updatekey`.** Aceasta conține calibrarea din fabrică a senzorului de proximitate și fișierele de licență pentru DSP-ul microfonului. Pe Windows, repornește sistemul după ce instalezi `DriverAssitant_v5.1.1`.                                                                                                                   |
| **[Sunworld / Portworld YC-SM55P](/ro/hardware/panels/sunworld/yc-sm55p/)**                                                                               | Comutatoare interne pe placa electronică (`RECOVERY`, `MASKROM`, `RESET`)                           | **ADB prin USB și ADB prin rețea (`:5555`) sunt active la pornire** pe Android 14 `V0.02`. Încearcă mai întâi etapa 1.                                                                                                                                                                | Deconectează alimentarea, deschide capacul din spate și ține apăsat comutatorul `RECOVERY` al plăcii în timp ce alimentezi panoul prin USB-OTG pentru modul Loader/Recovery. Pentru recuperarea Rockchip la nivel inferior, folosește `MASKROM`.                                                                                             | Android 14 `V0.02` este exclusiv pe 64 de biți (numai `arm64-v8a`). E normal ca un APK pe 32 de biți să nu se instaleze. Acest lucru nu indică o defecțiune a panoului.                                                                                                                                                                                                         |
| **[Tuya TPA10](/ro/hardware/panels/tuya/tpa10/)**                                                                                                         | Butoane de mărire a volumului (`vol-up`) și de pornire, pe margine                                  | Ține apăsat **butonul fizic din dreapta jos** în timp ce pornești panoul de pe **placa de alimentare montată pe perete**, pentru Android Recovery. Pentru modul Rockchip Loader, desprinde panoul de placă, ține apăsat același buton și conectează **numai alimentarea prin USB-C**. | Dacă panoul răspunde la ADB, rulează `adb -s "$TARGET" reboot recovery` sau `adb -s "$TARGET" reboot loader`. Poți folosi și `RKDevTool` sau `rkdeveloptool` prin USB-C OTG.                                                                                                                                                                 | Nu șterge niciodată `vendor_storage` și nu combina imagini `boot`, `dtbo` și `vbmeta` incompatibile de la revizii hardware diferite. Actualizările producătorului `2.9.604` și `3.x` înlocuiesc versiunea `2.6.8`. Consultă [pagina TPA10](/ro/hardware/panels/tuya/tpa10/) înainte de a accepta actualizările producătorului.                                                  |
| **[Gama Shelly Wall Display](/ro/hardware/panels/shelly/)**                                                                                               | Niciunul (cu excepția celor 4 butoane laterale ale modelului XL)                                    | Dacă panoul este accesibil prin rețea, folosește funcția de resetare de pe dispozitivul Shelly sau cererea HTTP locală `POST /rpc/Shelly.FactoryReset`. Dacă panoul răspunde la ADB, dezactivează sau elimină aplicația defectă și reactivează `com.shelly.walldisplay`.              | Shelly nu publică imagini oficiale complete de recuperare din fabrică pentru Rockchip sau MediaTek. Firmware-ul V2 / X2i **nu include** accesul la recuperare după 5 porniri întrerupte.                                                                                                                                                     | **Avertisment pentru firmware-ul `2.8.6` și `2.8.7`.** `Shelly.UninstallAllUpdates` a fost eliminată, iar resetarea la setările din fabrică **nu readuce** `/system/priv-app` la `2.8.5`. Nu copia niciodată partițiile `security` sau `trust` de pe un dispozitiv pe altul.                                                                                                    |
| **[Gama Meta Portal](/ro/hardware/panels/meta/)**                                                                                                         | Butoane fizice de mărire și reducere a volumului și de pornire/dezactivare a sunetului              | Pentru blocaje software, folosește ADB prin USB-C (`Settings → Debug → ADB enabled`) sau repornește fizic dispozitivul.                                                                                                                                                               | Bootloaderul este blocat. Proprietarul nu are la dispoziție un mod de a scrie o imagine.                                                                                                                                                                                                                                                     | **Nu reseta la setările din fabrică un Meta Portal funcțional** decât dacă ai verificat că serverele de autentificare online Meta îți mai activează contul. O resetare din fabrică șterge configurația de activare și lasă panoul blocat la conectarea online la Meta.                                                                                                          |
| **[Lenovo ThinkSmart View](/ro/hardware/panels/lenovo/thinksmart-view/) și [Amazon Echo Show](/ro/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Butoane fizice de mărire și reducere a volumului                                                    | La pornire, ține apăsat butonul de **mărire a volumului** (sau de **reducere a volumului**, după model) pentru a intra în LineageOS Recovery.                                                                                                                                         | Alege **Apply update → Apply from ADB** și rulează `adb -s "$TARGET" sideload lineage.zip` pentru a repara sistemul fără să ștergi datele.                                                                                                                                                                                                   | Se aplică numai dispozitivelor care rulează deja LineageOS pregătit de proprietar. Nu se aplică firmware-ului blocat din fabrică.                                                                                                                                                                                                                                               |

## Copierea de siguranță și restaurarea la nivel de partiții

Dacă vrei să salvezi sau să restaurezi partiții individuale pe un panou Rockchip compatibil care încă pornește, citește mai întâi [Copierea de siguranță și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/). Când restaurezi partiții individuale în locul unei imagini complete din fabrică, nu șterge niciodată `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` sau `updatekey` și nu scrie în aceste partiții imagini provenite de pe alte dispozitive.
