---
title: Egyéni ébresztőszavak
description: Importáljon microWakeWord-modellt a paneljeire, tesztelje, hangolja finomra, vagy tanítson be saját modellt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Két fájlra van szüksége. Az egyik a leírófájl, egy kis `.json` fájl, amely a modellt ismerteti. A másik a hozzá tartozó kvantált, folyamatos feldolgozású [microWakeWord](https://github.com/kahrendt/microWakeWord)-modell, egy `.tflite` fájl.

Töltse le az összetartozó fájlpárt megbízható forrásból, például az [ESPHome ébresztőszómodell-tár](https://github.com/esphome/micro-wake-word-models) `models/v2/` könyvtárából. Vagy [tanítson be saját modellt](#training-a-model).

<a id="importing-the-model"></a>

## A modell importálása

Egy mikrofonos panelen nyissa meg a **Beállítás** oldalt. Ha a **Hangvezérlés** kártyán a **Módosítás: Összes panel** felirat látható, importálja a modellt az összes panelre. Egyébként egy panelre importálja.

<a id="on-all-panels-panel-assistant-11"></a>

### Az összes panelen (Panel Assistant 1.1)

1. A Panel Assistant oldalsávjában nyissa meg az **Összes panel → Beállítások** oldalt.
2. Bontsa ki a **Hangasszisztens** kártya speciális beállításait. Az **Ébresztőszó hozzáadása** alatt válassza a **Betanított ébresztőszó importálása…** lehetőséget, majd nyomja meg a **Hozzáadás** gombot.
3. Válassza ki együtt a `.json` és a `.tflite` fájlt.
4. Ellenőrizze, hogy az új szó be van-e jelölve az **Ébresztőszavak** alatt, majd ugyanazon a kártyán az **Indítja** alatt válassza ki a hozzá tartozó [folyamatot](/hu/manage/voice-assistant/#wake-words-and-pipelines).

A Panel Assistant csatlakozáskor elküldi a modellt a közös hangbeállításokat követő, kompatibilis mikrofonos paneleknek.

Az ébresztőszó azonosítója a `.json` fájl nevéből származik. Ha ehhez az azonosítóhoz már más fájlok tartoznak, kövesse a [Megosztott ébresztőszó cseréje](#replacing-a-shared-wake-word) részben leírtakat.

<a id="on-one-panel"></a>

### Egy panelen

Ha a Panel Assistant oldalsávján keresztül importálja a modellt, azzal más kompatibilis mikrofonos panelekkel is megosztja. Az importálás lecserélheti az ugyanilyen azonosítójú megosztott modellt. Ha csak erre a panelre szeretné importálni a modellt, nyissa meg közvetlenül a panelt a `http://<panel>:8888` címen.

1. A panel **Beállítás** oldalán keresse meg a **Hangvezérlés** kártya speciális beállításai között a **Betanított ébresztőszó importálása** lehetőséget.
2. Válassza ki együtt a `.json` és a `.tflite` fájlt, majd nyomja meg az **Importálás** gombot. Ha egy Hardened módban működő panelt közvetlenül egy másik eszközről nyitott meg, hagyja jóvá az importálást az adott panelen.
3. Jelölje be az ébresztőszót az **Ébresztőszavak** alatt, és válassza ki a hozzá tartozó folyamatot az **Ébresztőszóhoz rendelt folyamatok** alatt. Az 1.0-s verzióban ezt minden olyan panelen végezze el, amelyen használni szeretné az ébresztőszót.

Itt az azonosító a `.tflite` fájl nevéből származik. Betűvel kell kezdődnie, és nem egyezhet meg egyetlen beépített ébresztőszó azonosítójával sem. Ha ugyanazzal az azonosítóval újra importálja a modellt, az új példány felváltja a korábbit, kivéve, ha a panel nem tudja futtatni az új modellt.

A leírófájl legfeljebb 16 KiB, a modell legfeljebb 2 MiB lehet.

<a id="if-a-panel-does-not-take-the-model"></a>

### Ha egy panel nem fogadja el a modellt

A Home Assistant Javítások oldalán keresse az [Ébresztőszó megtartva](/hu/home-assistant/repairs/#wake-word-kept) vagy az [Ébresztőszó elutasítva](/hu/home-assistant/repairs/#wake-word-refused) jelzést. Ha a panel nem csatlakozik, előfordulhat, hogy nem jelenik meg javítási jelzés.

<a id="replacing-a-shared-wake-word"></a>

### Megosztott ébresztőszó cseréje

A Panel Assistant 1.1-ben:

1. Nevezze át a `.json` fájlt. Nem elég csak a `.tflite` fájlt átnevezni.
2. Nyissa meg az **Összes panel → Beállítások** oldalt, majd importálja mindkét fájlt a **Hangasszisztens** kártya speciális beállításainál.
3. Az új ébresztőszónál az **Indítja** alatt válassza ugyanazt a lehetőséget, mint a réginél, majd törölje a régi ébresztőszó jelölését. Ha mindkettőnek ugyanaz a neve, a régi az új fölött látható.
4. Ha az új ébresztőszó működik a paneljein, a réginél válassza az **Eltávolítás** lehetőséget. Ezzel minden panelről eltávolítja a régi ébresztőszót. Ha az új nem működik, jelölje be újra a régit, és az **Indítja** alatt válassza ki újra a hozzá tartozó folyamatot.

<a id="testing-and-tuning"></a>

## Tesztelés és finomhangolás

1. A Panel Assistant 1.1-ben nyissa meg az **Összes panel → Naplók** oldalt, és szűrjön az adott panel **Alkalmazás**-naplójára. Az 1.0-s verzióban nyissa meg a `http://<panel>:8888/logs` címet.
2. Jelenítse meg az **Információ** szintű üzeneteket, majd mondja ki az ébresztőszót, miközben a hangasszisztens figyel.
3. Keressen olyan próbálkozást, amelynek a pontszáma éppen elmaradt a küszöbtől. Ilyen például a `wake word my_wake_word heard at 0.86, short of its cutoff` bejegyzés.

**A pontszám gyakran éppen elmarad a küszöbtől:** növelje az **Ébresztési érzékenység** értékét a **Hangvezérlés** kártyán. Vagy kissé csökkentse a `probability_cutoff` értékét a leírófájlban.

**A panel tévesen ébred fel:** csökkentse az **Ébresztési érzékenység** értékét, vagy növelje a `probability_cutoff` értékét. A Panel Assistant 1.1-ben az [ébresztési hangrészletek](/hu/manage/voice-assistant/#wake-clips) segítségével visszahallgathatja, mi ébresztette fel a panelt.

**A naplóban nincs küszöbértékhez közeli pontszám:** ellenőrizze, hogy működik-e a mikrofon, és be van-e jelölve az ébresztőszó. A nagyon alacsony pontszámok nem kerülnek be a naplóba.

**A felismerés továbbra is pontatlan:** tanítsa be újra a modellt változatosabb mintákkal.

A leírófájl vagy a modell módosítása után importálja újra mindkét fájlt. Az 1.1-es verzióban megosztott ébresztőszó esetén kövesse a [Megosztott ébresztőszó cseréje](#replacing-a-shared-wake-word) részben leírtakat.

<a id="training-a-model"></a>

## Modell betanítása

Kövesse Kevin Ahrendt [microWakeWord-betanítási jegyzetfüzetének](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) útmutatását. Adja meg a kifejezést. A jegyzetfüzet beszédmintákat állít elő, betanítja a modellt, és exportál egy `.tflite` fájlt. Ezután [készítse el a leírófájlt](#writing-the-manifest).

A jegyzetfüzet szerint a példaként használt adatkészletekkel betanított modellek személyes, nem kereskedelmi használatra alkalmasak.

<a id="writing-the-manifest"></a>

## A leírófájl elkészítése

Igazítsa saját modelljéhez az alábbi példát, a beépített Hey Jarvis modell leírófájlját:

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

| Mező                  | Érték                                                                                                                                                         |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                       |
| `model`               | A `.tflite` fájl neve a könyvtár elérési útja nélkül                                                                                                          |
| `probability_cutoff`  | 0 és 1 között. Nagyobb értéknél kevesebb a téves ébresztés, de több a kihagyott ébresztés. A beépített modellek `0.9` és `0.97` közötti értékeket használnak. |
| `feature_step_size`   | Egész számú ezredmásodperc, az 1.1-es verzióban 1 és 30 között. A beépített modelleknél 10.                                                                   |
| `sliding_window_size` | Az átlagolt pontszámok száma, az 1.1-es verzióban 1 és 1000 között. Kisebb értéknél a modell gyorsabban reagál, nagyobbnál jobban kiszűri a rövid zajokat.    |
| `wake_word`           | Nem kötelező. A beállításokban megjelenő név, alapértelmezés szerint az azonosító.                                                                            |
| `tensor_arena_size`   | Nem kötelező, legfeljebb 1 MiB                                                                                                                                |

Az `author`, a `website`, a `trained_languages` és a `version` mező sem kötelező. A `minimum_esphome_version` az ESPHome metaadata. Kezdje a modell dokumentációjában vagy a jegyzetfüzet futtatásakor javasolt küszöbértékkel és ablakmérettel.
