---
title: Trimite o copie a firmware-ului
description: Colectează prin ADB o copie a firmware-ului Android în mod doar pentru citire, cu identificatorii sensibili mascați, și încarc-o privat ca să ajuți la adăugarea compatibilității cu un panou de perete nou.
---

Dacă ai un panou de perete cu Android pe care Panel Assistant încă nu îl acceptă pe deplin sau pentru care senzorii, releele, butoanele, LED-urile ori comenzile de luminozitate nu sunt încă mapate, o copie a firmware-ului colectată în mod doar pentru citire ne permite să adăugăm un profil hardware sau un driver fără să avem nevoie de panoul tău fizic.

Scriptul de colectare are codul sursă deschis sub licența Apache-2.0. Rulează pe panou în mod doar pentru citire, exclude spațiul de stocare personal și partițiile specifice fiecărui dispozitiv și încarcă date numai dacă furnizezi explicit o cheie sau o adresă URL de încărcare. Scriptul se află în depozitul public Android, iar `https://panel-assistant.io/go/dump-firmware` redirecționează direct către acesta pe GitHub. Poți citi toate liniile din [tools/dump-android-firmware.sh pe GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) înainte de rulare sau poți rula mai întâi scriptul în modul local și verifica arhiva `.tar`.

## Confidențialitate și date colectate

Scriptul doar citește date de pe panou prin ADB. Nu scrie date pe panou, nu instalează nimic, nu schimbă setările și nu repornește dispozitivul.

### Date colectate

- **Date de diagnostic (`probe/`):** nucleu, SoC, sysfs, `/dev`, topologia dispozitivelor de intrare, audio și de stocare, `pm list packages -s` (doar pachetele de sistem), `pm list features`, `cmd overlay list`, `getprop`, `/proc/cmdline` și `/proc/cpuinfo` cu identificatorii mascați, `/sys/firmware/devicetree/base` filtrat și rezultatele brute `dumpsys` pentru `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` și `webviewupdate`. Rezultatele brute `dumpsys` (mai ales `dumpsys input` și `dumpsys display`) reflectă starea curentă a sistemului și pot include numele pachetelor aplicațiilor sau ale ferestrelor aflate în prim-plan.
- **Arbori de fișiere și partiții ale firmware-ului (`fs/`, `raw_partitions/`):** acces doar pentru citire la arborii de fișiere ai firmware-ului de sistem dintr-o listă strictă de căi permise (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`, care conțin biblioteci HAL, fișierele cadrului de lucru și pachetele APK esențiale ale sistemului). Dacă accesul root este deja disponibil (`uid=0` sau `su`), scriptul colectează și date dintr-o listă strictă de partiții ale lanțului de pornire (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` și variantele lor pentru slotul `_a`, plus `resource` și `logo`, iar partiția brută `super` doar dacă specifici explicit `--include-super`). Fără acces root, scriptul se limitează la ce poate citi interpretorul standard ADB `shell` (`uid=2000`) și nu apelează niciodată `adb root`.

### Spațiu de stocare exclus și date mascate

- **Spațiu de stocare și partiții excluse:** colectarea firmware-ului citește doar arborii și partițiile de pornire permise, enumerate mai sus (și `super` doar cu `--include-super`). Nu sunt citite din spațiul de stocare `/data`, `/sdcard`, `/storage`, `/cache`, pachetele APK ale aplicațiilor utilizatorului și datele aplicațiilor, conturile, parolele Wi-Fi, datele de autentificare Home Assistant sau partițiile producătorului cu date specifice dispozitivului, DRM ori date de calibrare (de exemplu `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` și `metadata`). După cum se precizează mai sus la datele de diagnostic, rezultatele `dumpsys` pot menționa totuși numele aplicațiilor sau ale ferestrelor aflate atunci în prim-plan.
- **Identificatori mascați:** înainte de arhivare, numerele de serie (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), adresele MAC și adresele IP, de gateway și DNS sunt înlocuite cu marcaje în `getprop` și `/proc/cmdline`. Valoarea `Serial` din `/proc/cpuinfo` este înlocuită cu `<REDACTED>` (linia propriu-zisă rămâne). La colectarea arborelui de dispozitive sunt omise fișierele cu nume care corespund tiparelor `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` sau `*ethaddr*`/`*ETHADDR*`.
- **Stocare temporară privată și păstrare în arhivă:** arhivele încărcate ajung într-un spațiu de stocare temporar privat, accesibil doar dezvoltatorului Panel Assistant. De acolo sunt șterse automat după 60 de zile. Ele pot fi păstrate în arhiva privată de firmware a proiectului pentru a menține compatibilitatea cu panoul tău.
- **Implicit se salvează doar local:** fără `--upload-key` sau `--upload-url`, scriptul scrie doar un fișier `.tar` local pe calculatorul tău.

## 1. Obține o cheie de trimitere

Pentru a încărca fișierul direct, fără limitele de dimensiune ale serviciilor de partajare, trimite-i dezvoltatorului Panel Assistant un mesaj privat pe [Discord](https://panel-assistant.io/go/discord) cu marca și modelul panoului. Vei primi o cheie temporară de trimitere (de exemplu `PA-XXXX-XXXX`).

- Fiecare cheie este valabilă **7 zile** și permite până la **5 încercări de încărcare**. Dacă se întrerupe conexiunea, poți încerca din nou cu aceeași cheie.
- Scriptul creează arhiva locală `.tar` și îi calculează suma de control înainte de a cere adresa URL de încărcare. O conexiune ADB eșuată nu consumă nicio încercare.

## 2. Conectează panoul prin ADB

Verifică dacă depanarea ADB este activată pe panou și dacă acesta apare în lista `adb devices` (prin USB sau ADB în rețea). Dacă nu ai activat anterior depanarea, consultă [Pregătește panoul](/ro/install/prepare-a-panel/).

## 3. Rulează scriptul de colectare

### Linux, macOS și Windows (Git Bash)

Rulează comanda de mai jos și înlocuiește `<KEY>` cu cheia primită pe Discord.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Conexiuni lente (`--lite`)

O copie completă a firmware-ului poate ocupa între 500 MiB și 2 GiB, în funcție de panou. Dacă ai o conexiune lentă, adaugă `--lite` pentru a colecta un subset de aproximativ 100–250 MiB (date de diagnostic hardware, proprietăți, `etc/`, `framework/`, biblioteci HAL, WebView și pachetele APK esențiale ale sistemului).

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Verifică arhiva local înainte de încărcare

Ca să verifici arhiva pe calculator înainte să încarci date, rulează scriptul fără opțiunea de încărcare și specifică `--split-mb 0`. Scriptul scrie astfel un singur fișier `.tar`, fără a împărți arhiva mare în mai multe părți.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Arhiva exterioară `.tar` conține `probe/*.txt` și arhive imbricate (`probe/devicetree.tar.gz` și `fs/*.tar.gz` sau `fs/*.tar.zst`). Comanda `tar -tf` aplicată arhivei exterioare afișează doar căile de la acest nivel. Extrage arhiva într-un director gol pentru a citi `probe/*.txt` (inclusiv `dumpsys_*.txt`) și a lista conținutul arhivelor imbricate înainte de încărcare.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Dacă ești mulțumit de conținut, încarcă exact acel fișier `.tar`. Poți face asta fără să colectezi din nou datele panoului și fără `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Dacă un transfer anterior a eșuat, aceeași comandă `--retry-upload` repornește încărcarea arhivei locale existente, fără o nouă colectare de pe panou. Fiecare reîncercare consumă una dintre cele 5 încercări permise de cheie.

## Configurare în Windows (Git Bash)

Nu rula `curl ... | bash` direct în Windows PowerShell sau în linia de comandă (`cmd.exe`). Windows PowerShell folosește `curl` ca alias pentru `Invoke-WebRequest` și nu include `bash`.

1. Instalează **Git for Windows** (care include Git Bash și `curl`) și **Android Platform-Tools** (`adb`) dintr-o fereastră PowerShell sau Terminal.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Deschide **Git Bash** din meniul Start. Rulează comenzile următoare acolo, în afara PowerShell sau `cmd.exe`.
3. Verifică dacă `adb devices` vede panoul, apoi rulează comanda de mai sus pentru Linux, macOS și Git Bash.

Funcționează și Subsistemul Windows pentru Linux (WSL). Scriptul folosește automat versiunea Windows `adb.exe` dacă `adb` nu este instalat în WSL.
