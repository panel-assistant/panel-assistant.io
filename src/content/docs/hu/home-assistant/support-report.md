---
title: A támogatási jelentés értelmezése
description: A Panel Assistant telepítési vagy frissítési hibájának értelmezése és a jelentés megosztása segítségkéréskor.
---

Ha egy hálózati telepítés vagy a panelalkalmazás frissítése sikertelen, nyisd meg a hozzá tartozó bejegyzést a Home Assistant **Beállítások → Rendszer → Javítások** (<span lang="en">**Settings → System → Repairs**</span>) menüjében, és válaszd a **Támogatási jelentés** (<span lang="en">**Support report**</span>) lehetőséget. A jelentés másolható szöveg, amelyben a mezőnevek és az értékek pontosan szerepelnek. A `panel_assistant.version` és a `panel_assistant.build` mezővel kezdődik. Utánuk következik a `home_assistant.version`, majd a javítás azonosítója a `repair.issue_id` mezőben. A mentett események az `events[N]` alatt szerepelnek, ahol `N` 0-tól indul. A Panel Assistant 1.0.7-es verziójában az integráció és a panelalkalmazás a zárójelben szereplő angol feliratokat használja. A magyar feliratok az 1.1-es előzetes verzióban jelennek meg, ha a magyar nyelv van kiválasztva.

A Panel Assistant 1.0.7-es verziójától a jelentés egy szövegmezőben jelenik meg. Kattints bele, válaszd az Összes kijelölése, majd a Másolás parancsot. A másolat a legújabb eseményt részletesen mutatja be, a korábbi eseményeket pedig összefoglalja az időponttal, a típussal és az okkal, ha ezek rendelkezésre állnak. Egy összefoglaló tartalmazhatja a célverziót és a kivétel utolsó sorát is, ha az eltér a legújabb esemény kivételének utolsó sorától. A közös értékek egyszer, az `events[*]` alatt szerepelhetnek. Az `events.count` az események számát adja meg. Ha a másolat még mindig túl hosszú egy GitHub-hibajegyhez, előbb kimaradhatnak belőle a legújabb esemény legrégebbi panelnaplósorai, majd szükség esetén a kivétel veremkövetésének eleje is. A `note:` kezdetű sor jelzi, mennyi maradt ki.

<a id="send-it-to-the-developer"></a>

## A jelentés elküldése a fejlesztőnek

Ugyanebben a javításban elérhető a **Küldés a fejlesztőnek** lehetőség is. Ez a teljes jelentést, az összes eseményt minden mezőjével együtt privát csatornán küldi el a Panel Assistant fejlesztőjének. Ott csak a fejlesztő olvashatja a jelentést. Küldés után megjelenik egy hivatkozási azonosító, például `PA-482913`. Egy [új hibajegyben](https://panel-assistant.io/go/report-issue) vagy a Discordon csak ezt az azonosítót add meg. Írd le azt is, hogy mit csináltál, és mi történt a panelen. A jelentés elküldése nem kötelező. Az azonosító akkor használható, ha közlöd a fejlesztővel.

A Panel Assistant 1.0.7-es verziójától egyes, telepítéstől és frissítéstől független hibákhoz tartozó javításoknál is elérhető a **Küldés a fejlesztőnek** (<span lang="en">**Send to the developer**</span>) lehetőség. Ha a javításnál nincs küldési lehetőség, vagy egyik javítás sem írja le a problémát, a Home Assistantban a **Beállítások → Eszközök és szolgáltatások** alatt nyisd meg a Panel Assistant integrációt. A panel bejegyzésén válaszd a **Konfigurálás**, majd a **Jelentés küldése erről a panelről** (<span lang="en">**Send a report about this panel**</span>) lehetőséget. Amikor megerősíted a küldést, a Panel Assistant a panel diagnosztikai adatait és legfrissebb naplósorait is mellékeli, ha össze tudja őket gyűjteni.

A Panel Assistant 1.0.7-es verziójától a panel saját állapotoldaláról is küldhetsz jelentést. A Home Assistantban a panel eszközoldalán válaszd az **Eszköz kezelőfelülete** (<span lang="en">**Visit**</span>) lehetőséget. A **Képességek** (<span lang="en">**Capabilities**</span>) kártyán kattints a **Küldés a fejlesztőnek** (<span lang="en">**Send to the developer**</span>), majd a **Küldés** (<span lang="en">**Send**</span>) gombra. Ha a panel át tudja adni a jelentést a Panel Assistantnak, az integráció küldi el, így magának a panelnek nincs szüksége internetelérésre. Ellenkező esetben a panel közvetlenül próbálja elküldeni a jelentést, amihez internetelérésre van szüksége. Ha a küldés sikertelen, töltsd le a diagnosztikát ugyanarról a kártyáról, és csatold egy hibajegyhez.

Ha a Panel Assistant 1.1-ben egy javításnál a **Mehet** gombot választod, és az oldal hibaüzenettel nyitva marad, ugyanott választhatsz a következő lehetőségek közül: **Próbáld újra**, **Küldés a fejlesztőnek** vagy **Támogatási jelentés**.

Sikertelen [USB-s telepítés](/hu/install/install-over-usb/) esetén a telepítő támogatási adatait nyisd meg.

Mielőtt a másolt jelentést bárhová nyilvánosan beilleszted, olvasd át. Szerepelhet benne a panel címe, eszközazonosítók, a kiadás adatai és a kivétel veremkövetése. Töröld belőle, amit nem szeretnél nyilvános hibajegyben megosztani. Ha teheted, hagyd meg a hiba okát és a hozzá kapcsolódó részleteket. Ezekből derülhet ki, mi történt.

Ha a másolt jelentést szeretnéd használni, [nyiss hibajegyet a Home Assistant-integrációhoz](https://panel-assistant.io/go/report-issue), és illeszd be a jelentést a hibajegy leírásába. Írd le, mit csináltál, milyen eredményt vártál, és mi történt a panelen. Ha a panel elérhető, a [letölthető diagnosztika](/hu/manage/troubleshooting/) további támpontot adhat.

<a id="how-to-read-the-fields"></a>

## A mezők jelentése

- Az `events[N]` a mentett eseményeket sorrendben sorolja fel az `events[0]` bejegyzéstől kezdve. Egy későbbi esemény az eredeti hiba helyett az újrapróbálkozás visszatartását is jelezheti.
- A `kind` az esemény típusát adja meg. Az `install` telepítést, az `update` frissítést, a `retry_hold` visszatartott újrapróbálkozást jelöl. Ha szerepel az `at` mező, az a rögzített időpont.
- A `panel` a panel megjelenített neve vagy címe. Az `address` a Home Assistant által használt hálózati célcím. Az `entry_id` a Home Assistant integrációs bejegyzését azonosítja. A `job_id` egy telepítési kísérlet azonosítója.
- A `reason` a rögzített eredmény vagy hibaüzenet. Telepítésnél a `receipt.result_code` az eredmény fő kategóriája, a `receipt.failure_stage` pedig megadja, melyik lépés volt folyamatban a hiba bekövetkezésekor. Ha szerepel a `receipt.result_subcode`, az pontosítja a diagnózist. Értéke kiadásonként változhat.
- A `target_version` és az `artifact.*` mezők a frissítésre kiválasztott kiadást írják le. A `receipt.*` mezőkben található a telepítés visszaigazolása a cél és a lépések részleteivel. Az `exception` a kivétel technikai veremkövetése. Az utolsó sorai gyakran a közvetlen hibára utalnak.

Az `authorization_failed` telepítési eredmény azt jelzi, hogy a Home Assistant nem kapott engedélyt a panelen végzendő művelethez. A `preflight_rejected` azt jelzi, hogy a panel nem ment át a telepítés előtti ellenőrzéseken. Az `artifact_rejected` azt jelenti, hogy a rendszer nem fogadta el a kiválasztott alkalmazásfájlt. A `transport_failed` esetében megszakadt vagy nem jött létre a kommunikáció a panellel. Az `install_failed` a telepítési lépés, a `launch_failed` az alkalmazás indításának hibáját jelzi. A `health_check_failed` azt jelenti, hogy az alkalmazás nem ment át a telepítés utáni működésellenőrzésen. Az `ambiguous_mutation` vagy a `verification_required` azt jelzi, hogy a Home Assistant nem tudta igazolni a panel állapotát. Újabb próbálkozás előtt nézd meg a panelt. Frissítés vagy újrapróbálkozás esetén a `reason` mező szöveges hibaüzenetet is tartalmazhat.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Segítség kérése mesterségesintelligencia-asszisztenstől

Másold ki az alábbi szöveget, és illeszd utána az átnézett jelentést. Az asszisztens elmagyarázhatja a jelentés adatait és ellenőrzéseket javasolhat. A panel aktuális állapotát csak a jelentésből nem tudja megállapítani.

```text
Egy Panel Assistant támogatási jelentés értelmezéséhez kérek segítséget. A jelentés a Home Assistant Javítások menüjéből származik. A Panel Assistant a Home Assistant olyan integrációja, amely egy Android-alapú fali panelre telepít, illetve azon frissít egy alkalmazást. A jelentésben a pontokkal tagolt mezőnevek és az értékek pontosan szerepelnek. A panel_assistant.version és a panel_assistant.build mezővel kezdődik. Utánuk következik a home_assistant.version, majd a javítás azonosítója a repair.issue_id mezőben. A mentett telepítési, frissítési vagy visszatartott újrapróbálkozási események az events[N] alatt jelennek meg az events[0] bejegyzéstől kezdődően. A rövidített másolatban az events.count az események számát adja meg, és a legújabb esemény részletesen szerepel. A korábbi események összefoglalói tartalmazhatják a célverziót és a kivétel utolsó sorát, ha az eltér a legújabb esemény kivételének utolsó sorától. A közös értékek egyszer, az events[*] alatt szerepelhetnek. Ha a rövidített másolat túl hosszú volt, a legújabb esemény naplója vagy veremkövetése rövidebb lehet.

Magyarázd el közérthetően, időrendben, hogy mi történt. Nevezd meg a hiba okát, az érintett telepítési lépést, ha szerepel a receipt.failure_stage mező, valamint a jelentés legerősebb bizonyítékát. A receipt.result_subcode értékét kezeld diagnosztikai részletként, mert ez nem garantáltan állandó nyilvános hibakód. Különítsd el a megfigyelt tényeket a feltételezésektől. Javasolj biztonságos ellenőrzéseket a Home Assistantban vagy a panelen. Amíg nem ismert, mi van telepítve a panelre, ne javasolj újratelepítést, adattörlést vagy újrapróbálkozást az állapot ellenőrzése előtt. Mondd el, milyen adatok hiányoznak, és mi kerüljön a GitHub-hibajegybe. A válaszodban ne ismételj meg privát címeket vagy azonosítókat.

Támogatási jelentés:
```
