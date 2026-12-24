---
title: Fejlesztői környezet
description: A panelalkalmazás fordítási eszközei, a Docker és a fejlesztői konténer használata, valamint a saját változatok aláírása.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

A ha-paneld használatához nem kell lefordítanod az alkalmazást. Panel telepítésekor aláírt kiadás töltődik le. Ez az oldal közreműködőknek és saját változatot karbantartó fejlesztőknek szól. A forráskódot a [DeepWiki kódismertetője](https://deepwiki.com/panel-assistant/android) mutatja be.

<a id="toolchain"></a>

## Fordítási eszközök

A panelalkalmazás Kotlin nyelven írt Android-alkalmazás, amely a Gradle-lel fordítható. **JDK 17** és a következő Android SDK-összetevők kellenek hozzá: **37.0-s platform, Build-Tools 36.0.0, NDK 27.0.12077973 és CMake 3.22.1**. A CMake és az NDK a natív LED-illesztőt fordítja. A Gradle verzióját a Gradle wrapper rögzíti. A függőségek verziói a [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml) fájlban találhatók.

Ha ezek az eszközök telepítve vannak:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Ha csak a Dockert szeretnéd telepíteni, a [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) eszközei Docker-lemezképet készítenek, és abban futtatják a Gradle-t. A Dockerfile felsorolja a lemezképbe kerülő SDK-csomagokat. Az APK a munkakönyvtáradba kerül. A lemezkép az első fordítás után a gyorsítótárban marad, a Gradle gyorsítótárait pedig egy névvel ellátott Docker-kötet őrzi meg.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Ha a szkriptet egy külső Docker-szolgáltatással kommunikáló konténerből futtatod, olvasd el a `HOST_WORKDIR` megjegyzést a `build.sh` fájlban.

<a id="devcontainer"></a>

## Fejlesztői konténer

A [`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) ugyanezeket az Android-eszközöket rögzíti a VS Code-hoz, így az SDK és az NDK nem kerül a saját gépedre. Nyisd meg a tárolót a VS Code-ban, válaszd a <span lang="en">**Reopen in Container**</span> (Újranyitás konténerben) műveletet, majd futtasd a fenti Gradle-parancsokat. A közzétett panelalkalmazás fő ágán a konténer JDK 23-at használ. Az 1.1-es fejlesztői ágon JDK 17-et használ, ugyanazt a verziót, mint az ottani CI.

<a id="the-root-helper"></a>

## A root segédszolgáltatás

A Gradle az alkalmazás fordítása előtt automatikusan lefordítja és ellenőrzi mindkét ABI-hoz tartozó root segédszolgáltatást. Az alkalmazás és a segédprogramok ugyanazt az azonosítót tartalmazzák, amely a segédprogram összes forrásfájljából, fejlécéből és parancsdefiníciójából készül. Így a helyben fordított alkalmazás nem támaszkodhat észrevétlenül elavult, emelt jogosultságú kódra.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Az irányítópult teljesítményének mérése számítógépről

A hétköznapi használathoz szükséges teljesítményadatokat a panel saját állapotoldalán találod. Lásd a [Teljesítmény](/hu/manage/performance/) útmutatót. Ha kívülről szeretnéd rögzíteni és összehasonlítani ugyanazt az irányítópultot entitásszűrővel és anélkül, a tárolóban van erre adatgyűjtő szkript.

Ha a szűretlen irányítópult túlterheli a saját WebView-ját, az oldalon látható számok leállhatnak. A számítógépen futó adatgyűjtő a panelalkalmazás saját teljesítményfelületét kérdezi le, amely az elavult REST API része. Lásd a [vezérlési referenciát](/hu/reference/api/#the-rest-api-is-deprecated). Így továbbra is mérhető az egész panel CPU-használata, és ha van root hozzáférés vagy segédszolgáltatás, a Chromium megjelenítőszála is natívan mérhető. A szkript az utolsó adag böngészős mérés korát is rögzíti. A 15 másodpercnél régebbi adatot elakadtként jelenti.

Az adatgyűjtő nem módosítja a beállításokat. Nem kapcsolja be vagy ki az entitásszűrőt, és nem írja át. Az első kérése létrehozhat egy privát telepítési kulcsot a panelalkalmazás belső állapotában. Mindkét futásnál ugyanazt az irányítópultnézetet és terhelést válaszd. Váltsd át a szűrőt a panel webes felületén, várd meg az irányítópult újratöltését, majd mindkét állapotban futtasd a hozzá tartozó parancsot a [ha-paneld tárolójának](https://github.com/panel-assistant/android) helyi másolatából:

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

A két eredmény összehasonlítása:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

Alapértelmezés szerint egy futás három percig tart, 30 másodperces bemelegítéssel és 10 másodpercenkénti lekérdezéssel. A `--pair-with` újra felhasználja az első eredmény át nem látható összehasonlítási azonosítóját. Így az összehasonlítás elutasíthatja a másik fizikai panelt, a másként beállított Home Assistantot vagy irányítópultot, illetve a mérést érintő beállításváltozást anélkül, hogy ezeket a privát értékeket rögzítené. Az azonos irányítópulton kézzel kiválasztott másik nézetet nem érzékeli. Tartsd azonosan a látható nézetet és a terhelést.

Az adatgyűjtő elutasítja a futást, ha nem a várt mód aktív, megváltozik a szűrő verziója vagy a megjelenítő generációja, gyűjtés közben változik a build vagy a konfiguráció, a szűrés tartalék módra vált, vagy háromnál kevesebb minta marad bármelyik kategóriában: az összes minta között, a teljes panel CPU-mintái között vagy a natív megjelenítő CPU-mintái között. Az elutasított eredményt és pontos okait is kiírja, meglévő kimeneti fájlt pedig nem ír felül.

A JSON-ban nincs benne a panel címe és azonosítója, a Home Assistant URL-je, az irányítópult útvonala, az entitásazonosítók, a folyamatnevek és a szűrő kivonata. A panel az átlátszatlan mérési azonosítókat egy privát, véletlen, 256 bites telepítési kulccsal számítja ki. A kulcs nem hagyja el a panelt, az azonosítók pedig egyetlen méréspárhoz tartoznak. Külön mérések ezek alapján nem kapcsolhatók össze, és a panel neve sem található ki belőlük. Ha a panel nem tudja tárolni a kulcsot, elutasítja a mérést. A szűretlen entitások száma a katalógus utoljára szinkronizált értéke. Nem a túlterhelt WebView-ból kiolvasott élő érték. Üres katalógusnál a számláló nem elérhető. A hálózati és böngészőforgalmi számlálók a ténylegesen megfigyelt időközökhöz igazodnak, így egy kimaradt lekérdezés nem torzítja az összehasonlítást. Az elavult böngészős idő- és forgalmi mérések kimaradnak az összefoglalóból. Az alkalmazás eközben tovább gyűjti saját CPU-, memória-, hálózati és megjelenítőadatait.

<a id="signing"></a>

## Aláírás

A ha-paneld fordításához és futtatásához nem kell aláírást beállítani. Aláírási beállítás nélkül a hibakereső buildhez a tárolóban lévő `debug.keystore` használatos. Ha a `keystore.properties` fájl aláírási konfigurációt ad meg, a hibakereső build az ott megadott kulcsot használja. A hivatalos kiadások a projekt privát kiadási kulcsával vannak aláírva. Ez a kulcs sosem található meg a tárolóban.

Az Android nem frissít telepített alkalmazást más kulccsal aláírt APK-val. A hivatalos kiadás, a saját kiadási kulcs vagy egy hibakereső build közötti váltás előtt el kell távolítanod az alkalmazást. Előtte készíts teljes, titkosított `.hpb` mentést az <span lang="en">**Install → Backup & restore → Download backup**</span> útvonalon (az 1.1-es fejlesztői alkalmazásban **Telepítés → Biztonsági mentés és visszaállítás → Biztonsági mentés letöltése**), és ellenőrizd, hogy a fájl mentése sikerült. Eltávolításkor különben elvesznek a profilok, a megtanult állapot és az előzmények.

Az 1.1-es fejlesztői verziókban a Panel Assistant ellenőrzi, hogyan kapcsolja ki a panel a képernyőt. Ha azonosítani tudja a módszert, csak akkor aktiválja a panelalkalmazást eszközadminisztrátorként, ha a módszer használhatja az Android képernyőzárát, akár tartalék megoldásként is.

Az Android nem engedi eltávolítani az alkalmazást, amíg az aktív eszközadminisztrátor. Régebbi telepítéseknél az alkalmazásnak akkor is megmaradhat ez a jogosultsága, ha a panelnek nincs rá szüksége.

A Home Assistantban válaszd a **Konfigurálás → Eltávolítás erről a panelről** lehetőséget. Ha inkább ADB-n keresztül távolítanád el az alkalmazást, az első paranccsal vond vissza az eszközadminisztrátori jogosultságot, majd a másodikkal távolítsd el az alkalmazást. Hagyd ki az első parancsot, ha az alkalmazás nem aktív eszközadminisztrátor.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

Ha a `pm uninstall` a `DELETE_FAILED_DEVICE_POLICY_MANAGER` hibát adja vissza, futtasd az első parancsot, ha kihagytad. A körüzenet elküldése után várj egy másodpercet, majd próbáld újra a `pm uninstall` parancsot. Telepítsd a másik buildet, majd állítsd vissza a mentést az <span lang="en">**Install → Backup & restore → Restore**</span> útvonalon (az 1.1-es fejlesztői alkalmazásban **Telepítés → Biztonsági mentés és visszaállítás → Visszaállítás**). Lásd a [Frissítés és helyreállítás](/hu/manage/updates-and-recovery/) útmutatót.

Saját buildjeid egységes aláírásához másold a [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) fájlt `keystore.properties` néven, és töltsd ki. Ha a fájl jelen van, az `assembleRelease` a kiadási kulccsal ír alá. Egy saját változat, amely címkézett kiadásokat tesz közzé a GitHub Actionsszel, ugyanezt a kulcsot tárolóhoz tartozó titkokként adja meg.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
A `keystore.properties` és a `.jks` fájlt soha ne add hozzá a verziókövetéshez. Mindkettő szerepel a Git mellőzési listáján. Készíts mentést a kulcstárról és a jelszaváról. Ha elveszíted őket, a saját buildjeidhez többé nem tudsz helyben telepíthető frissítést kiadni.
:::
