---
title: Mediul de dezvoltare
description: Uneltele pentru compilarea aplicației panoului, opțiunile Docker și devcontainer și informațiile despre semnare pentru cei care întrețin un fork.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Poți folosi ha-paneld fără să-l compilezi. Instalarea pe panou descarcă o versiune semnată. Această pagină se adresează contribuitorilor și celor care întrețin un fork. Pentru o prezentare ghidată a codului-sursă, consultă [turul codului pe DeepWiki](https://deepwiki.com/panel-assistant/android).

<a id="toolchain"></a>

## Unelte de compilare

Aplicația panoului este o aplicație Android scrisă în Kotlin și compilată cu Gradle. Are nevoie de **JDK 17** și de un SDK Android cu **platforma 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 și CMake 3.22.1** (CMake și NDK compilează driverul LED nativ). Wrapperul Gradle fixează versiunea Gradle, iar versiunile dependențelor se află în [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml).

Cu aceste unelte instalate local, rulează:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

<a id="docker"></a>

## Compilarea cu Docker

Dacă vrei să instalezi doar Docker, [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) construiește o imagine Docker și rulează Gradle în ea. Fișierul Dockerfile enumeră pachetele SDK incluse în imagine. Fișierul APK este scris în copia de lucru, imaginea rămâne în cache după prima compilare, iar cache-urile Gradle sunt păstrate într-un volum Docker cu nume.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Dacă rulezi scriptul dintr-un container conectat la un serviciu Docker extern, citește nota despre `HOST_WORKDIR` din `build.sh`.

<a id="devcontainer"></a>

## Container de dezvoltare

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) fixează aceleași unelte Android pentru VS Code și păstrează SDK-ul și NDK-ul în container. Deschide depozitul în VS Code, alege <span lang="en">**Reopen in Container**</span> (Redeschide în container), apoi rulează comenzile Gradle de mai sus. Devcontainerul de pe ramura principală a aplicației publicate folosește JDK 23. Pe ramura de dezvoltare 1.1, devcontainerul folosește JDK 17, aceeași versiune folosită acolo de integrarea continuă.

<a id="the-root-helper"></a>

## Serviciul auxiliar cu acces root

Gradle compilează și verifică automat cele două executabile auxiliare cu acces root, câte unul pentru fiecare ABI, înainte de a compila aplicația. Aplicația și executabilele includ același identificator, calculat din toate fișierele-sursă, antetele și definițiile de comenzi ale serviciului auxiliar. Astfel, o compilare locală a aplicației nu poate depinde în mod neobservat de cod privilegiat vechi.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Măsurarea performanței tabloului de bord de pe un computer

Pagina proprie de stare a panoului prezintă măsurătorile utile în utilizarea obișnuită. Consultă [Performanță](/ro/manage/performance/). Depozitul include un script care măsoară din afara panoului și salvează rezultatele pentru comparația dintre același tablou de bord cu și fără filtrul de entități.

Dacă tabloul de bord nefiltrat suprasolicită propriul WebView, valorile din pagină se pot opri din actualizare. Scriptul de pe computer interoghează în schimb interfața de performanță proprie aplicației, care face parte din API-ul REST depreciat (vezi [referința pentru comenzi](/ro/reference/api/#the-rest-api-is-deprecated)). Astfel, poate măsura în continuare consumul CPU al întregului panou și, dacă este disponibil accesul root sau serviciul auxiliar, poate măsura nativ și firul de execuție al motorului de randare Chromium. Scriptul înregistrează și vechimea ultimului lot de măsurători din browser. Un lot mai vechi de 15 secunde este marcat ca blocat, fără a fi tratat ca măsurătoare actuală.

Scriptul de colectare nu îți schimbă configurația. Nu pornește, nu oprește și nu rescrie filtrul de entități. Prima cerere poate crea o cheie privată de instalare în starea internă a aplicației panoului. Alege aceeași vizualizare a tabloului de bord și aceeași sarcină în ambele încercări, schimbă filtrul în interfața web a panoului și așteaptă să se reîncarce tabloul. Apoi rulează câte o comandă pentru fiecare stare dintr-o copie a [depozitului ha-paneld](https://github.com/panel-assistant/android):

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

Compară cele două rezultate:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

Implicit, fiecare încercare durează trei minute, cu 30 de secunde de încălzire și o interogare la fiecare 10 secunde. `--pair-with` refolosește un ID opac de comparație din primul rezultat. Astfel, comparația poate respinge un alt panou fizic, o altă instanță Home Assistant sau un alt tablou de bord configurat ori o setare modificată care influențează măsurarea, fără a înregistra aceste valori private. Comparația nu poate detecta o altă vizualizare selectată manual în același tablou de bord, așa că păstrează aceeași vizualizare și aceeași sarcină.

Scriptul respinge încercarea când modul așteptat nu este activ, se schimbă revizia filtrului sau generația motorului de randare, se modifică versiunea compilată sau configurația în timpul colectării, filtrarea revine la o soluție de rezervă ori sunt păstrate mai puțin de trei eșantioane, mai puțin de trei eșantioane CPU pentru întregul panou sau mai puțin de trei eșantioane CPU native pentru motorul de randare. Rezultatul respins este totuși scris, cu motivele exacte. Scriptul nu suprascrie un fișier de ieșire existent.

JSON-ul omite adresa URL și ID-ul panoului, adresa URL Home Assistant și calea tabloului de bord, ID-urile entităților, numele proceselor și amprenta hash a filtrului. Panoul calculează amprente opace cu o cheie privată aleatoare de 256 de biți, specifică instalării și păstrată pe panou. Amprentele sunt unice pentru o singură pereche de comparație. Ele nu permit asocierea unor măsurători separate sau ghicirea numelui panoului. Dacă panoul nu poate stoca cheia, refuză măsurarea. Numărul de entități fără filtru este ultimul număr sincronizat din catalog. Nu este o numărătoare în timp real recuperată din WebView-ul suprasolicitat și este raportat ca indisponibil când catalogul este gol. Contoarele de trafic de rețea și din browser sunt normalizate la intervalele observate efectiv, pentru ca o interogare ratată să nu denatureze comparația. Timpii și ratele de trafic din browser sunt omise din rezumat când nu mai sunt actuale. Colectarea datelor despre CPU, memorie, rețea și motorul de randare din aplicația panoului continuă.

<a id="signing"></a>

## Semnare

Poți compila și rula ha-paneld fără să configurezi semnarea. O copie a depozitului fără configurare de semnare folosește fișierul `debug.keystore` din depozit pentru versiunile de depanare. Dacă `keystore.properties` furnizează configurația de semnare, versiunile de depanare folosesc acea cheie. Versiunile oficiale sunt semnate cu cheia privată de lansare a proiectului, care nu este păstrată în depozit.

Android refuză actualizarea unei aplicații instalate cu un APK semnat cu altă cheie. Pentru a trece de la o versiune oficială la una semnată cu cheia proprie sau la o versiune de depanare, ori invers, dezinstalează mai întâi aplicația. Înainte, fă o copie de rezervă completă și criptată `.hpb` din <span lang="en">**Install → Backup & restore → Download backup**</span> (în versiunea de dezvoltare 1.1, **Instalare → Copii de rezervă și restaurare → Descarcă copia de rezervă**) și verifică dacă fișierul a fost salvat. Altfel, dezinstalarea șterge profilurile, starea învățată și istoricul.

În versiunile de dezvoltare 1.1, Panel Assistant verifică modul în care panoul stinge ecranul. Dacă poate identifica metoda, activează aplicația panoului ca administrator al dispozitivului numai dacă metoda poate folosi blocarea ecranului din Android, chiar și ca soluție de rezervă.

Android împiedică dezinstalarea cât timp aplicația este activă ca administrator al dispozitivului. În instalările mai vechi, aplicația poate păstra aceste drepturi chiar dacă panoul nu are nevoie de ele.

În Home Assistant, alege **Configurare → Elimină de pe acest panou**. Dacă preferi dezinstalarea prin ADB, rulează prima comandă pentru a revoca drepturile de administrator al dispozitivului, apoi pe a doua pentru a dezinstala aplicația. Omite prima comandă dacă aplicația nu este activă ca administrator al dispozitivului.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

Dacă `pm uninstall` returnează `DELETE_FAILED_DEVICE_POLICY_MANAGER`, rulează prima comandă dacă ai omis-o. Așteaptă o secundă după trimiterea mesajului de difuzare, apoi reîncearcă `pm uninstall`. Instalează cealaltă versiune, apoi restaurează copia din <span lang="en">**Install → Backup & restore → Restore**</span> (în versiunea de dezvoltare 1.1, **Instalare → Copii de rezervă și restaurare → Restaurarea**). Vezi [Actualizări și recuperare](/ro/manage/updates-and-recovery/).

Pentru a semna propriile versiuni cu aceeași cheie, copiază [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) în `keystore.properties` și completează-l. Când fișierul există, `assembleRelease` semnează versiunea de lansare. Un fork care publică versiuni etichetate prin GitHub Actions furnizează în schimb aceeași cheie prin secretele depozitului.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
Nu include niciodată `keystore.properties` sau fișierul `.jks` într-un commit (ambele apar în lista Git de fișiere ignorate). Fă o copie de rezervă a cheii stocate și păstrează-i parola. Dacă le pierzi, nu mai poți publica nicio actualizare în loc pentru versiunile tale instalate.
:::
