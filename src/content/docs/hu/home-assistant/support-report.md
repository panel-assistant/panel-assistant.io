---
title: 'Kérdezd a fejlesztőt'
description: 'Kérdezd a fejlesztőt egy problémáról vagy ötletről, és nézd meg, mit tartalmaz a jelentés.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Az 1.1.0-rc2 verziótól a **Kérdezd a fejlesztőt** funkcióval közvetlenül a Panel Assistant fejlesztőjének küldhetsz hibajelzést, ötletet vagy köszönetet. A funkció a Panel Assistant oldalsávján, a Javítások között, a panel **Konfigurálás** menüjében és a panel saját oldalán érhető el.

<a id="ask-from-the-sidebar"></a>

## Kérdés küldése az oldalsávról

1. A Home Assistant oldalsávján nyisd meg a **Panel Assistant** felületét, és válaszd ki azt a panelt, amelyről kérdezni szeretnél. Minden más esetben maradj az **Összes panel** nézetben.
2. Válaszd a **Kérdezd a fejlesztőt** lehetőséget. Telefonon a **⋮** menüben találod.
3. Írd meg az üzenetedet, hagyd kijelölve az **Automatikus** beállítást, majd válaszd a **Küldés** gombot.
4. Jegyezd fel a hivatkozási számot, például ezt: `PA-482913`. Ha választ szeretnél, add meg a [GitHub](https://panel-assistant.io/go/report-issue) vagy a [Discord](https://panel-assistant.io/go/discord) felületén. A beküldés névtelen, így a fejlesztő a hivatkozási szám alapján találja meg a jelentésedet.

Csak az oldalsávon van üzenetmező. A használatához Home Assistant-rendszergazdának kell lenned. Mindenki más egy GitHub-hivatkozást lát helyette.

<a id="what-is-in-the-report"></a>

## Mit tartalmaz a jelentés?

| Honnan küldted a kérdést? | A jelentés tartalma                                                                                                           |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Megnyitható panel         | A panel diagnosztikai adatai: a hardver, a szoftververziók, az aktuális állapot és a legutóbbi naplóbejegyzések, ha elérhetők |
| Nem megnyitható panel     | A Home Assistant legutóbbi adatai a panel kapcsolatáról                                                                       |
| **Összes panel**          | A Panel Assistant és a Home Assistant verziója                                                                                |
| Javítás                   | A hibáról rögzített összes adat, beleértve az összes mentett eseményt is                                                      |

<a id="ask-about-a-failed-installation-or-update"></a>

## Kérdés sikertelen telepítésről vagy frissítésről

1. A Home Assistantban nyisd meg a **Beállítások → Rendszer → Javítások** menüpontot, és válaszd ki a sikertelen művelethez tartozó elemet.
2. Válaszd a **Kérdezd a fejlesztőt** lehetőséget, hagyd kijelölve az **Automatikus** beállítást, majd válaszd a **Mehet** gombot. Az 1.1.0-rc2 előtti verziókban a **Küldés a fejlesztőnek** lehetőséget válaszd helyette. Az 1.0.7-nél régebbi verziókban [másold ki a jelentést](#copy-the-report-instead).
3. Add meg a hivatkozási azonosítót egy [új hibajegyben](https://panel-assistant.io/go/report-issue) vagy a [Discordon](https://panel-assistant.io/go/discord). Írd le, mit csináltál, és mi történt a panelen.

Ha az [USB-s telepítés](/hu/install/install-over-usb/) sikertelen volt, inkább a telepítő támogatási adatait nyisd meg.

<a id="ask-from-configure-or-the-panels-page"></a>

## Kérdésfeltevés a Konfigurálás menüpontban vagy a panel oldalán

A Home Assistantban nyisd meg a **Beállítások → Eszközök és szolgáltatások** menüpontot, válaszd ki a Panel Assistant integrációt, majd a panel bejegyzésénél a **Konfigurálás**, végül a **Kérdezd a fejlesztőt** lehetőséget. Az 1.1.0-rc2 előtti verziókban ehelyett a **Jelentés küldése erről a panelről** lehetőséget válaszd.

A panel saját oldalán a **Kérdezd a fejlesztőt** lehetőség a **Képességek** kártyán található. Az 1.1.0-rc2 előtti verziókban nyomd meg a **Küldés a fejlesztőnek**, majd a **Küldés** gombot. Ha a küldés sikertelen, válaszd a **Kézi** lehetőséget, hogy a panel diagnosztikai adatait egy hibajegybe másolhasd.

<a id="copy-the-report-instead"></a>

## A jelentés másolása küldés helyett

1. Válaszd a **Kérdezd a fejlesztőt**, majd a **Kézi**, végül a **Mehet** lehetőséget. Az 1.1.0-rc2 előtti verziókban ehelyett nyisd meg a javítást, és válaszd a **Támogatási jelentés** lehetőséget.
2. Másold ki a szöveget. A Panel Assistant 1.0.7-es verziójától kattints a szövegmezőbe, majd válaszd az Összes kijelölése, végül a Másolás parancsot.
3. [Nyiss hibajegyet](https://panel-assistant.io/go/report-issue), és illeszd be a jelentést. Írd le azt is, mit csináltál, és mi történt.

<a id="how-to-read-the-fields"></a>

## A mezők értelmezése

| Mező                                                                         | Jelentés                                                                                                                  |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Szoftververziók                                                                                                           |
| `repair.issue_id`                                                            | Javítás azonosítója                                                                                                       |
| `events[N]`                                                                  | A mentett események időrendben. Egy későbbi esemény lehet szüneteltetett újrapróbálkozás is, nem feltétlenül az első hiba |
| `events[*]`                                                                  | Az események közös értékei                                                                                                |
| `events.count`                                                               | Események száma                                                                                                           |
| `kind`                                                                       | `install`, `update` vagy `retry_hold`                                                                                     |
| `at`                                                                         | A rögzített időpont, ha van                                                                                               |
| `panel`                                                                      | A panel neve vagy címe                                                                                                    |
| `address`                                                                    | A cím, amelyen a Home Assistant elérte a panelt                                                                           |
| `entry_id`                                                                   | Integrációs bejegyzés                                                                                                     |
| `job_id`                                                                     | Telepítési kísérlet                                                                                                       |
| `reason`                                                                     | Mentett eredmény vagy hibaüzenet                                                                                          |
| `target_version`, `artifact.*`                                               | A frissítéshez kiválasztott kiadás                                                                                        |
| `receipt.*`                                                                  | A telepítés célja és a lépés részletei                                                                                    |
| `receipt.result_code`                                                        | Az eredmény általános besorolása                                                                                          |
| `receipt.failure_stage`                                                      | A hiba bekövetkezésekor folyamatban lévő lépés                                                                            |
| `receipt.result_subcode`                                                     | Pontosabb diagnózis. Az értékek kiadásonként változhatnak                                                                 |
| `exception`                                                                  | A hiba technikai részletei. Az utolsó sorokból gyakran kiderül, mi hibásodott meg közvetlenül                             |
| `note:`                                                                      | Mennyivel kellett rövidíteni a jelentést, hogy egyetlen GitHub-hibajegybe beleférjen                                      |

<a id="installation-results"></a>

### Telepítési eredmények

Keresd meg alább a `receipt.result_code` értékét. Frissítés vagy újrapróbálkozás esetén ehelyett a `reason` mezőben jelenhet meg üzenet.

| Eredmény                                      | Jelentés                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------- |
| `authorization_failed`                        | A Home Assistant nem kapott engedélyt arra, hogy műveleteket végezzen a panelen |
| `preflight_rejected`                          | A telepítés előtti ellenőrzések sikertelenek voltak                             |
| `artifact_rejected`                           | A rendszer nem fogadta el az alkalmazásfájlt                                    |
| `transport_failed`                            | Nem sikerült kommunikálni a panellel                                            |
| `install_failed`                              | A telepítési lépés sikertelen volt                                              |
| `launch_failed`                               | Az alkalmazás indítása sikertelen volt                                          |
| `health_check_failed`                         | A telepítés utáni ellenőrzés sikertelen volt                                    |
| `ambiguous_mutation`, `verification_required` | A Home Assistant nem tudta megerősíteni a panel állapotát                       |

Az `ambiguous_mutation` vagy a `verification_required` eredmény után [ellenőrizd a panelt](/hu/manage/troubleshooting/#the-install-may-have-changed-the-panel), mielőtt újra próbálkoznál. A többi eredménynél a [Javítások](/hu/home-assistant/repairs/#installer-failure) menüpontban megtudhatod, mit kell javítani, és mikor próbálkozhatsz újra.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Kérj segítséget egy MI-asszisztenstől a jelentés értelmezéséhez

Másold ki az alábbi utasítást, majd illeszd utána az átnézett jelentést. A jelentés nem mutatja a panel aktuális állapotát.

```text
Segíts értelmezni a Panel Assistant támogatási jelentését a Home Assistant Javítások menüpontjából. A Panel Assistant egy Home Assistant-integráció, amely alkalmazást telepít vagy frissít egy Android rendszerű fali panelen. A jelentés egy szövegblokk, amely a pontokkal tagolt mezőneveket és értékeiket pontosan tartalmazza. A telepítéshez, a frissítéshez vagy az újrapróbálkozás szüneteltetéséhez kapcsolódó mentett események az events[N] alatt szerepelnek, az events[0] elemtől kezdve. A rövidített másolatban csak a legújabb esemény szerepel részletesen, a korábbi eseményekről összefoglaló látható, a közös értékek pedig egyszer, az events[*] alatt jelenhetnek meg. A legújabb esemény naplója vagy veremkivonata rövidítve is szerepelhet.

Magyarázd el közérthetően, időrendben, mi történt. Azonosítsd a hiba okát, a telepítési lépést, ha szerepel a receipt.failure_stage mező, valamint a jelentésben található legerősebb bizonyítékot. A receipt.result_subcode értékét diagnosztikai részletként kezeld, ne tekintsd garantáltan nyilvános hibakódnak. Különítsd el a megfigyelt tényeket a feltételezésektől. Javasolj olyan ellenőrzéseket, amelyeket biztonságosan elvégezhetek a Home Assistantban vagy a panelen. Ha bizonytalan, hogy mi van telepítve a panelre, az állapot ellenőrzéséig ne javasolj újratelepítést, adattörlést vagy újrapróbálkozást. Mondd el, milyen információk hiányoznak, és mit érdemes beleírni egy GitHub-hibajegybe. A válaszodban ne ismételd meg a privát címeket vagy azonosítókat.

Támogatási jelentés:
```
