---
title: Fejlesztői környezet
description: A panelalkalmazás fordítási eszközei, a Docker és a fejlesztői konténer használata, valamint a saját változatok aláírása.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Csak akkor fordítsd le magad a ha-paneld alkalmazást, ha közre szeretnél működni a fejlesztésében, vagy saját változatot szeretnél futtatni. A forráskódot a [DeepWiki kódismertetője](https://deepwiki.com/panel-assistant/android) mutatja be.

Ha a panelen a hivatalos alkalmazás van, a saját builded telepítéséhez [kövesd a váltás lépéseit](#switch-between-the-official-app-and-your-own-build).

<a id="toolchain"></a>

## Fordítási eszközök

macOS vagy Windows rendszeren használd a [Dockert](#docker) vagy a [fejlesztői konténert](#devcontainer). Ha ezek nélkül szeretnél fordítani, használj 64 bites Intel vagy AMD processzorral felszerelt Linux-gépet. Telepítsd a következőket:

- **JDK 17**
- Python 3
- Android SDK a következő összetevőkkel: **37.0-s platform, Build-Tools 36.0.0, NDK 27.0.12077973 és CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Ha telepítve van a Docker, a [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) könyvtárban lévő szkript konténerben futtatja a fordítást.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Ha a szkriptet egy külső Docker-szolgáltatással kommunikáló konténerből futtatod, előbb olvasd el a `HOST_WORKDIR` megjegyzést a `build.sh` fájlban.

ARM-alapú számítógépen, például Apple silicon chippel szerelt Macen inkább a fejlesztői konténert használd. A konténerkezelő szoftvernek képesnek kell lennie Intel (x86-64) programok futtatására, például a Rosetta segítségével.

<a id="devcontainer"></a>

## Fejlesztői konténer

Nyisd meg a tárolót a VS Code-ban, válaszd az **Újranyitás konténerben** műveletet, majd futtasd a [Fordítási eszközök](#toolchain) szakaszban található parancsokat.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Az irányítópult teljesítményének mérése számítógépről

A mindennapi használathoz lásd a [Teljesítmény](/hu/manage/performance/) útmutatót. Ha össze szeretnéd hasonlítani az irányítópult teljesítményét entitásszűrővel és anélkül, használd a [ha-paneld tárolójának](https://github.com/panel-assistant/android) helyi másolatát.

Ha a panel **Konfigurálás** oldalán nincs **Entitásszűrés** beállítás, ezt a mérést nem végezheted el. Ilyenkor a Panel Assistant 1.1 kezeli a szűrőt, és nem lehet kikapcsolni.

Ha a panelen az alkalmazás 1.1-es verziója fut, és a panelt a Panel Assistant 1.1 kezeli, be kell kapcsolni a **REST API**-t. Ellenkező esetben a szkript HTTP 403-as hibát kap. Amíg a **REST API** be van kapcsolva, a hálózatodon bárki jelszó nélkül használhatja az API-t.

1. Ha a panelnek szüksége van a **REST API**-ra, kapcsold be a **Konfigurálás** oldal **Rendszer** részében. Ehhez magát a panelt vagy a Panel Assistantot használd, ne a panel másik számítógépen megnyitott weboldalát.
2. Kapcsold be az **Entitásszűrés** beállítást a **Konfigurálás** oldalon, és várd meg, amíg az irányítópult újratöltődik. Nyisd meg a mérni kívánt nézetet, majd futtasd a következő parancsot a paneled címével:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Kapcsold ki az **Entitásszűrés** beállítást, és várd meg, amíg az irányítópult újratöltődik. A szkript nem érzékeli, ha másik nézetre váltasz, ezért tartsd meg ugyanazt a nézetet és terhelést, majd futtasd a következő parancsot:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Hasonlítsd össze a két eredményt:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Állítsd vissza az **Entitásszűrés** korábbi beállítását. Ha a méréshez kapcsoltad be a **REST API**-t, kapcsold ki újra.

Alapértelmezés szerint egy futás három percig tart, 30 másodperces bemelegítéssel és 10 másodpercenkénti lekérdezéssel. A szkript soha nem ír felül meglévő kimeneti fájlt. Az első kérése létrehozhat egy privát telepítési kulcsot a panelalkalmazásban.

A szkript elutasítja a futást, ha:

- nem a várt szűrési mód aktív, vagy a szűrés tartalék módra vált;
- futás közben megváltozik a szűrő verziója, a megjelenítő generációja, a build vagy a konfiguráció;
- háromnál kevesebb minta marad összesen, vagy háromnál kevesebb CPU-minta marad a teljes panelről vagy a natív megjelenítőről.

Az eredményfájl tartalmazza a pontos okokat. Az összehasonlítás akkor is elutasíthatja a mérést, ha eltér a panel, a Home Assistant, az irányítópult vagy valamelyik lényeges beállítás.

A szkript a 15 másodpercnél régebbi böngészős méréseket elakadtként jelenti, és kihagyja az összefoglalókból.

A szűretlen entitások száma az utoljára szinkronizált érték, nem élő adat.

A JSON nem tartalmazza a panel és a Home Assistant URL-jét, a panel azonosítóját, az irányítópult útvonalát és az entitásazonosítókat.

<a id="signing"></a>

## Aláírás

A hibakereső buildekhez nem kell aláírást beállítani. A tárolóban lévő `debug.keystore` fájlt használják, vagy a saját kulcsodat, ha megadtad a `keystore.properties` fájlban. A hivatalos kiadásokat a projekt privát kulcsával írják alá.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Váltás a hivatalos alkalmazás és a saját builded között

Az Android elutasítja a másik kulccsal aláírt frissítést. A hivatalos kiadás, a saját kiadási kulcsoddal aláírt build és a hibakereső build közötti váltás előtt el kell távolítanod az alkalmazást.

1. Készíts teljes, titkosított `.hpb` mentést a **Telepítés → Biztonsági mentés és visszaállítás** menü **Biztonsági mentés letöltése** lehetőségével. Ellenőrizd, hogy sikerült-e menteni a fájlt, mert eltávolításkor törlődnek a profilok, a megtanult állapot és az előzmények.
2. Olvasd el a paneledre vonatkozó részt [A ha-paneld eltávolítása előtt](/hu/manage/removal-risks/) című útmutatóban.

   Egyes paneleken az eltávolítás után többé nem érhetők el az Android beállításai vagy a hálózati hibakeresés. Ilyenkor az újratelepítéshez helyreállítási eljárásra lehet szükség.

3. A Home Assistantban válaszd a **Konfigurálás → Eltávolítás erről a panelről** lehetőséget. Ne indítsd újra a panelt, amíg nem telepítetted a másik buildet.

   Ha inkább ADB-n keresztül távolítanád el az alkalmazást, futtasd mindkét parancsot:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   Az első parancs visszavonja az eltávolítást akadályozó eszközadminisztrátori jogosultságot. Hagyd ki, ha az alkalmazás nem aktív eszközadminisztrátor. Ha a `pm uninstall` a `DELETE_FAILED_DEVICE_POLICY_MANAGER` hibát adja vissza, futtasd az első parancsot, várj egy másodpercet, majd próbáld újra az eltávolítást.

4. Telepítsd a másik buildet, majd [állítsd vissza a mentést](/hu/manage/updates-and-recovery/) a **Telepítés → Visszaállítás** menüpontban. A panel újra felépíti az entitáskatalógusát, valamint a közelségi és környezeti előzményeket.

A visszaváltáshoz készíts új mentést, és ismételd meg ezeket a lépéseket. A hivatalos alkalmazáshoz lásd [A panel újratelepítése](/hu/manage/removal-risks/#reinstalling-this-panel) című részt.

<a id="sign-your-own-builds"></a>

### Saját buildjeid aláírása

1. Hozz létre egy kulcsot:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Másold a [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) fájlt `keystore.properties` néven, és töltsd ki. Az `assembleRelease` ezután a kiadási kulccsal aláírt APK-t készít.

Ha a saját változatod címkézett kiadásait a GitHub Actions segítségével teszed közzé, a következőket is meg kell tenned:

- a `keystore.properties` helyett a tárolóhoz tartozó titkokként add meg ugyanezt a kulcsot: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` és `ANDROID_KEY_PASSWORD`;
- a tárolóban mindenhol cseréld le a hivatalos aláíró tanúsítvány SHA-256-ujjlenyomatát a sajátodra (keress rá az `ac619330` szövegre);
- a `.github/workflows/release.yml` fájlban állítsd a `RELEASE_REPOSITORY` értékét a saját tárolódra.

A kiadási munkafolyamat minden más kulccsal aláírt APK-t elutasít.

:::danger
A `keystore.properties` és a `.jks` fájlt soha ne add hozzá a verziókövetéshez. Mindkettő szerepel a Git mellőzési listáján. Készíts mentést a kulcstárról és a jelszaváról. Nélkülük többé nem tudod helyben frissíteni a saját buildjeidet.
:::
