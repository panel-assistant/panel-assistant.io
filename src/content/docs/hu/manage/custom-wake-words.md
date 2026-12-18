---
title: Egyéni ébresztőszavak
description: microWakeWord-modell betanítása, importálása a panelen vagy a Panel Assistanton keresztül, majd finomhangolása.
---

A négy beépített ébresztőszó [microWakeWord](https://github.com/kahrendt/microWakeWord)-modellt használ. A panel [hangasszisztense](/hu/manage/voice-assistant/) más kompatibilis, kvantált, folyamatos feldolgozású microWakeWord-modelleket is tud használni. Ezen az oldalon a betanítás, a leírófájl elkészítése, az importálás és a tesztelés lépéseit találja.

<a id="training-a-model"></a>

## Modell betanítása

A microWakeWord Kevin Ahrendt önálló, Apache-2.0 licencű nyílt forráskódú projektje. A [betanítási jegyzetfüzet](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) a folyamat hivatalos útmutatója. A fő lépések:

1. **Válasszon egy kifejezést, és hozzon létre szintetikus mintákat.** Adja meg a kifejezést. A jegyzetfüzet a [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) segítségével akár 1000 mintát is előállít, különböző hangokon.
2. **Tegye változatosabbá a mintákat.** A jegyzetfüzet többféle hatást ad a szintetikus hanghoz. Hangszínszabályozást, torzítást, hangmagasság-eltolást és helyiségek impulzusválaszával végzett konvolúciót alkalmaz, továbbá háttérzajt és zenét kever a mintákhoz a példa-hanganyagokból. Így a modell többféle körülmény között megtanulja felismerni a kifejezést.
3. **Tanítsa be a modellt.** A betanítási lépések száma állítható. A jegyzetfüzet ezután a modellt a nem folyamatos feldolgozású formából a panel által használt, folyamatos feldolgozásra alkalmas formára alakítja. A jegyzetfüzet szerint a Google Colab használható erre, de észrevehetően lassabb egy helyi GPU-nál.
4. **Exportálja a modellt.** Az export eredménye egy kvantált, folyamatos feldolgozású TensorFlow Lite-fájl. Ezt a `.tflite` fájlt kell importálnia.

Ha már létezik kész modell az adott kifejezéshez, töltse le egy megbízható forrásból a JSON-leírófájlt és a hozzá tartozó modellt. Az Apache-2.0 licencű [ESPHome ébresztőszómodell-tár](https://github.com/esphome/micro-wake-word-models) a `models/v2/` könyvtárban teszi közzé a fájlpárokat. A panel a kész modellnél is ellenőrzi, hogy a saját motorja futtatni tudja-e. A jegyzetfüzet szerint a példaként használt adatkészletekkel betanított modellek személyes, nem kereskedelmi használatra alkalmasak.

<a id="writing-the-manifest"></a>

## A leírófájl elkészítése

Minden ébresztőszó `.tflite` fájlja mellé kell egy kis JSON-leírófájl. Kiindulásként használja az ESPHome microWakeWord 2-es formátumát. A leírófájlnak a panel korlátait is teljesítenie kell.

- A `"type"` értéke `"micro"`.
- A `"model"` értéke a `.tflite` fájl neve, könyvtár elérési útja nélkül.
- A `"micro"` mező tartalma a `probability_cutoff` (0 és 1 között), a `feature_step_size` (pozitív egész szám ezredmásodpercben) és a `sliding_window_size` (pozitív egész szám). Az 1.1-es panelalkalmazás és integráció az utóbbi két mezőnél 1–30 ms-ot, illetve 1–1000 pontszámot engedélyez. A beépített modelleknél a jellemzők kinyerésének lépésköze 10 ms.

Választható mező például a `wake_word` (a felületen látható név, alapértelmezés szerint az ébresztőszó azonosítója), az `author`, a `website`, a `trained_languages`, a `version` és a `micro.tensor_arena_size` (legfeljebb 1 MiB). A példában szereplő `minimum_esphome_version` az ESPHome metaadata.

Példa a formátumra a beépített Hey Jarvis modell leírófájlja:

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

<a id="choosing-probability_cutoff-and-sliding_window_size"></a>

### A `probability_cutoff` és a `sliding_window_size` megválasztása

Mindkét érték befolyásolja a téves és elmulasztott ébresztések arányát. Az ideális érték modellenként eltér.

- A **`probability_cutoff`** az a megbízhatósági küszöb, amelyet a modellnek át kell lépnie az észlelés jelzéséhez. Nagyobb értéknél a panel ritkábban ébred fel hasonló hangokra, viszont könnyebben figyelmen kívül hagyhatja a valódi ébresztőszót, ha azt halkan vagy kevésbé tagoltan mondják ki. Kisebb értéknél fordított a hatás. A beépített modellek értéke `0.97` körül van. A jegyzetfüzet az elkészült modell tényleges viselkedése alapján javasolja a küszöb beállítását.
- A **`sliding_window_size`** adja meg, hány egymást követő modellpontszám átlagából dönt a panel az ébresztésről. A kisebb ablak gyorsabban reagál, viszont érzékenyebb az egy-egy zajból eredő kiugrásokra. A nagyobb ablak ezeket kisimítja, de kissé lassítja az ébresztést.

Kezdje a modell dokumentációjában javasolt vagy a betanítási jegyzetfüzet futtatásakor kapott értékekkel. Importálás után a [Tesztelés és finomhangolás](#testing-and-tuning) részben ismertetett naplóbejegyzésekkel állíthatja be pontosabban.

<a id="importing-the-model"></a>

## A modell importálása

<a id="from-the-panels-configure-page"></a>

### A panel Beállítás oldaláról

Ezt az eljárást mikrofonos panelen használja, ha az ébresztőszavakat helyben kezeli. A **Beállítás** oldalon nyissa meg a **Hangvezérlés** kártyát, és keresse a **Betanított ébresztőszó importálása** lehetőséget. Ha a speciális beállítások össze vannak csukva, nyissa ki őket. Ha a **Beállítás** oldalon a **Módosítás: Összes panel (All panels)** felirat látható, az **Összes panel → Beállítások** útvonalon importáljon. Válassza ki együtt a `.json` leírófájlt és a `.tflite` fájlt, majd válassza az **Importálás** lehetőséget. Az 1.0.7-es panelalkalmazásban a közvetlenül a **Hardened** módú panelen megnyitott távoli importálást azon a panelen kell jóváhagyni. A panel a saját motorjával ellenőrzi a modellt. Ha az ellenőrzés sikertelen, az azonos azonosítóval korábban importált példány megmarad. A leírófájl legfeljebb 16 KiB, a modell legfeljebb 2 MiB lehet.

Ebben az eljárásban az azonosító a `.tflite` fájl nevéből származik. A panel kisbetűssé teszi a kiterjesztés nélküli nevet. Az a–z és 0–9 tartományon kívüli karaktercsoportokat aláhúzásra cseréli, eltávolítja a kezdő és záró aláhúzásokat, és legfeljebb 64 karaktert használ. Az azonosítónak betűvel kell kezdődnie, és különböznie kell a beépített modellek azonosítóitól. Ha az importálás sikerül, az azonos azonosítóval korábban importált példányt az új modell váltja fel azon a panelen.

Az 1.0.7-es alkalmazás angol felületén a **Configure → Voice → Import trained wake word** útvonalat és az **Import** gombot használja. A kiválasztáshoz a **Wake words** és a **Wake word pipelines** beállításokat keresse.

A helyben importált ébresztőszó választhatóvá válik. A használatához jelölje be az **Ébresztőszavak** alatt, és válassza ki a hozzá tartozó folyamatot az **Ébresztőszóhoz rendelt folyamatok** alatt. Amikor a Home Assistant megkapja a panel frissített hangbeállításait, a modell a panel Assist-entitásának ébresztőszó-listájában is megjelenik.

<a id="on-several-panels"></a>

### Több panelen

**Az 1.1-es integrációval és kompatibilis panelalkalmazásokkal.** A Panel Assistant oldalsávjában nyissa meg az **Összes panel → Beállítások** oldalt, majd a **Hangasszisztens** kártya speciális beállításait. Az **Ébresztőszó hozzáadása** alatt válassza a **Betanított ébresztőszó importálása…** lehetőséget, nyomja meg a **Hozzáadás** gombot, és válassza ki együtt a `.json` és a `.tflite` fájlt. Ebben az eljárásban az azonosító a `.json` fájl nevéből származik. Ha a panelen közvetlenül is importál, adjon a két fájlnak azonos nevet a kiterjesztés előtt.

A Panel Assistant ellenőrzi a feltöltést, és a közös példányt a Home Assistantban tárolja. A modellt csatlakozáskor továbbítja a közös hangbeállításokat követő, kompatibilis mikrofonos paneleknek. Minden panel a saját motorjával ellenőrzi a modellt. Ha van még hely a kiválasztott ébresztőszavak listáján, a Panel Assistant központilag is kijelöli az új szót. Ellenőrizze, hogy az **Ébresztőszavak** alatt be van-e jelölve, és ugyanazon a kártyán válassza ki a hozzá tartozó folyamatot. Ha a Panel Assistant már más fájlokat tárol ugyanazzal az azonosítóval, távolítsa el előbb a megosztott ébresztőszót, vagy válasszon új azonosítót a fájlpárhoz.

**Az 1.0.7-es panelalkalmazással és integrációval.** A közvetlenül a panelen importált modell azon a panelen marad. Megosztásához válasszon egy panelt a Panel Assistant oldalsávjában, és ott nyissa meg a **Configure** lehetőséget. Miután a panel ellenőrizte a modellt, a Panel Assistant megtart egy közös példányt, és elküldi a többi kompatibilis mikrofonos panelre. Az oldalsávból végzett újabb importálás azonos azonosító esetén lecserélheti a korábban megosztott példányt. Az ébresztőszót és a hozzá tartozó folyamatot panelenként külön kell kiválasztani.

Ha a Panel Assistant a közös azonosító alatt másik modellt talál, és nem ismeri fel korábban megosztott példányként, a helyén hagyja a modellt, és megjeleníti az [Ébresztőszó megtartva](/hu/home-assistant/repairs/#wake-word-kept) javítási jelzést. Ha a panel telepítéskor elutasítja a modellt, keresse az [Ébresztőszó elutasítva](/hu/home-assistant/repairs/#wake-word-refused) jelzést, és olvassa el az okot. Hiányzó kapcsolat vagy nem támogatott telepítési parancs esetén előfordulhat, hogy csak figyelmeztetés jelenik meg.

<a id="testing-and-tuning"></a>

## Tesztelés és finomhangolás

A Home Assistantban a panel eszközoldalán válassza az **Eszköz kezelőfelülete** lehetőséget, majd nyissa meg a **Naplók** oldalt (az angol felületen **Logs**). Ha közvetlenül eléri a panelt az alapértelmezett porton, használja a `http://<panel>:8888/logs` címet. A Panel Assistant 1.1-ben az **Összes panel → Naplók** oldalon is szűrhet az adott panel **Alkalmazás**-naplójára. Gondoskodjon arról, hogy a naplóban az információs szintű üzenetek is megjelenjenek. A helyi napló angol felületén a szűrő neve **Info+**, az 1.1-es oldalsávban a szint neve **Információ**. Mondjon ki egy kijelölt ébresztőszót, miközben a hangasszisztens figyel. Az alkalmazás a küszöböt majdnem elérő próbálkozásról például a következőt naplózhatja: `wake word my_wake_word heard at 0.86, short of its cutoff`. Ez a próbálkozás legmagasabb átlagpontszámát mutatja. Ha a pontszám újra és újra épphogy elmarad a küszöbtől, próbálja kissé csökkenteni a `probability_cutoff` értékét a leírófájlban, vagy növelje az **Ébresztési érzékenység** értékét a panel **Hangvezérlés** kártyáján (az angol felületen **Wake sensitivity** a **Voice** kártyán). Ha nem jelenik meg ilyen bejegyzés, ellenőrizze a mikrofont és az ébresztőszó kijelölését. A diagnosztikai küszöb alatti pontszámokról nem készül ilyen bejegyzés. Ha a felismerés továbbra is pontatlan, próbáljon változatosabb betanítási mintákat használni. A Panel Assistant 1.1-ben az [ébresztési hangrészletek](/hu/manage/voice-assistant/#ébresztési-hangrészletek) segítségével visszahallgathatja az ébresztést megelőző hangot, hogy ellenőrizze, mi ébresztette fel a panelt. WAV-fájlokként letöltheti a részleteket az ébresztőszavakkal és a pontszámokkal együtt.
