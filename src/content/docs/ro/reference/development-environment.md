---
title: Mediul de dezvoltare
description: Uneltele pentru compilarea aplicației panoului, opțiunile Docker și devcontainer și informațiile despre semnare pentru cei care întrețin un fork.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Compilează ha-paneld doar dacă vrei să contribui la proiect sau să rulezi un fork. Pentru a explora codul-sursă, consultă [turul codului pe DeepWiki](https://deepwiki.com/panel-assistant/android).

Dacă pe panou ai aplicația oficială, [înlocuiește-o](#switch-between-the-official-app-and-your-own-build) pentru a instala versiunea compilată de tine.

<a id="toolchain"></a>

## Unelte de compilare

Pe macOS sau Windows, folosește [Docker](#docker) sau [containerul de dezvoltare](#devcontainer). Pentru a compila fără ele, folosește un computer Linux cu procesor Intel sau AMD pe 64 de biți. Instalează:

- **JDK 17**
- Python 3
- Un SDK Android cu **platforma 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 și CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Dacă ai Docker instalat, scriptul din [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) compilează aplicația într-un container.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Dacă rulezi scriptul dintr-un container care folosește un daemon Docker extern, citește mai întâi nota despre `HOST_WORKDIR` din `build.sh`.

Pe un computer ARM, cum ar fi un Mac cu cip Apple silicon, folosește în schimb containerul de dezvoltare. Software-ul de gestionare a containerelor trebuie să poată rula programe Intel (x86-64), de exemplu prin Rosetta.

<a id="devcontainer"></a>

## Container de dezvoltare

Deschide depozitul în VS Code, alege **Redeschide în container**, apoi rulează comenzile din secțiunea [Unelte de compilare](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Măsurarea performanței tabloului de bord de pe un computer

Pentru utilizarea obișnuită, consultă [Performanță](/ro/manage/performance/). Pentru a compara un tablou de bord cu și fără filtrul de entități, folosește o copie locală a [depozitului ha-paneld](https://github.com/panel-assistant/android).

Nu poți face această comparație dacă opțiunea **Filtrarea entităților** lipsește din pagina **Configurare** a panoului. În acest caz, Panel Assistant 1.1 gestionează filtrul și nu îl poți dezactiva.

Dacă panoul are versiunea 1.1 a aplicației și este gestionat de Panel Assistant 1.1, trebuie să activezi **API REST**. Altfel, scriptul primește o eroare HTTP 403. Cât timp **API REST** este activat, oricine din rețeaua ta poate folosi API-ul fără parolă.

1. Dacă panoul necesită **API REST**, activează această opțiune în **Configurare**, la **Sistem**. Folosește direct panoul sau Panel Assistant, nu pagina web a panoului de pe alt computer.
2. Activează **Filtrarea entităților** pe pagina **Configurare** și așteaptă să se reîncarce tabloul de bord. Deschide vizualizarea pe care vrei să o măsori, apoi rulează comanda de mai jos cu adresa panoului tău:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Dezactivează **Filtrarea entităților** și așteaptă să se reîncarce tabloul de bord. Scriptul nu poate detecta schimbarea vizualizării, așa că păstrează aceeași vizualizare și aceeași sarcină, apoi rulează:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Compară cele două rezultate:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Readu opțiunea **Filtrarea entităților** la setarea inițială. Dacă ai activat **API REST** pentru această comparație, dezactivează-l din nou.

În mod implicit, fiecare rulare durează trei minute, cu 30 de secunde de încălzire și o interogare la fiecare 10 secunde. Scriptul nu suprascrie niciodată un fișier de ieșire existent. Prima cerere poate crea o cheie privată de instalare în aplicația panoului.

Scriptul respinge o rulare dacă:

- modul de filtrare așteptat nu este activ sau filtrarea trece la o soluție de rezervă;
- în timpul rulării se schimbă revizia filtrului, generația motorului de randare, versiunea compilată sau configurația;
- se păstrează mai puțin de trei eșantioane, mai puțin de trei eșantioane de utilizare a procesorului pentru întregul panou sau mai puțin de trei pentru motorul de randare nativ.

Fișierul cu rezultate indică motivele exacte. Comparația poate fi respinsă și dacă diferă panoul, instanța Home Assistant, tabloul de bord sau o setare relevantă.

Măsurătorile din browser mai vechi de 15 secunde sunt marcate ca blocate și omise din rezumate.

Numărul de entități fără filtru este ultimul număr sincronizat, nu o numărătoare în timp real.

JSON-ul omite adresele URL ale panoului și ale instanței Home Assistant, ID-ul panoului, calea tabloului de bord și ID-urile entităților.

<a id="signing"></a>

## Semnare

Versiunile de depanare nu necesită configurarea semnării. Folosesc fișierul `debug.keystore` din depozit sau cheia ta, dacă este specificată în `keystore.properties`. Versiunile oficiale folosesc cheia privată a proiectului.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Trecerea de la aplicația oficială la versiunea compilată de tine și invers

Android refuză o actualizare semnată cu altă cheie. Când treci de la una dintre următoarele versiuni la alta, dezinstalează mai întâi aplicația: versiunea oficială, cea semnată cu propria cheie de lansare sau cea de depanare.

1. Fă o copie de rezervă completă și criptată `.hpb` folosind **Descarcă copia de rezervă** din **Instalare → Copii de rezervă și restaurare**. Verifică dacă fișierul a fost salvat, deoarece dezinstalarea șterge profilurile, starea învățată și istoricul.
2. Citește secțiunea dedicată panoului tău din [Înainte de a elimina ha-paneld](/ro/manage/removal-risks/).

   Pe unele panouri, după dezinstalare nu mai poți accesa setările Android sau depanarea prin rețea. În acest caz, reinstalarea poate necesita o metodă de recuperare.

3. În Home Assistant, alege **Configurare → Elimină de pe acest panou**. Nu reporni panoul până nu instalezi cealaltă versiune.

   Dacă preferi dezinstalarea prin ADB, rulează ambele comenzi:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Prima comandă revocă drepturile de administrator al dispozitivului, care împiedică dezinstalarea. Omite-o dacă aplicația nu este activă ca administrator al dispozitivului. Dacă `pm uninstall` returnează `DELETE_FAILED_DEVICE_POLICY_MANAGER`, rulează prima comandă, așteaptă o secundă, apoi încearcă din nou.

4. Instalează cealaltă versiune, apoi [restaurează copia de rezervă](/ro/manage/updates-and-recovery/) din **Instalare → Restaurare**. Panoul învață din nou catalogul de entități și reface istoricul de proximitate și pe cel al condițiilor ambientale.

Pentru a reveni la versiunea anterioară, repetă acești pași cu o copie de rezervă nouă. Pentru aplicația oficială, consultă [Reinstalarea pe acest panou](/ro/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Semnarea propriilor versiuni

1. Creează o cheie:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Copiază [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) în `keystore.properties` și completează-l. De acum, `assembleRelease` semnează versiunea cu cheia de lansare.

Un fork care publică versiuni etichetate prin GitHub Actions trebuie, de asemenea:

- să furnizeze aceeași cheie prin secretele depozitului în loc de `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` și `ANDROID_KEY_PASSWORD`;
- să înlocuiască amprenta SHA-256 a certificatului oficial de semnare cu cea a propriului certificat oriunde apare în depozit (caută `ac619330`);
- să modifice `RELEASE_REPOSITORY` în `.github/workflows/release.yml` pentru a indica propriul depozit.

Fluxul de publicare respinge orice APK semnat cu altă cheie.

:::danger
Nu include niciodată `keystore.properties` sau fișierul `.jks` într-un commit (ambele apar în lista Git de fișiere ignorate). Fă o copie de rezervă a depozitului de chei și a parolei acestuia. Fără ele, nu vei mai putea actualiza niciodată propriile versiuni fără să le dezinstalezi mai întâi.
:::
