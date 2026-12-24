---
title: Javítások
description: Mit jelentenek a Panel Assistant javításai, miért jelennek meg, és hogyan oldhatod meg őket.
---

Nyisd meg a Home Assistantban a **Beállítások → Rendszer → Javítások** menüt, és válaszd ki a Panel Assistant üzenetét. Az első hivatkozás a vonatkozó beállítást vagy a helyreállítás lépéseit nyitja meg. A **Learn more** (További információ) az alábbi magyarázathoz vezet.

Ha a Panel Assistant 1.1-ben egy javításnál a **Mehet** gombot választod, és az oldal hibaüzenettel nyitva marad, ugyanott választhatsz a következő lehetőségek közül: **Próbáld újra**, **Küldés a fejlesztőnek** vagy **Támogatási jelentés**.

Sikertelen telepítés vagy frissítés kivizsgálásakor őrizd meg a mentett támogatási jelentést. A **Clear error** (1.1-ben **Hiba törlése**) eltávolítja a jelentést. A panel állapota ettől nem változik.

Csak akkor használd a meglévő javítás ellenőrzésekkel védett **Try again** (1.1-ben **Próbáld újra**) műveletét, ha már megnézted a jelentést és ellenőrizted a panelt. Amíg nem tudod, mi van telepítve a panelre, ne indíts új automatikus telepítést, ne távolíts el alkalmazást, és ne állítsd vissza a panelt. Lásd a [telepítés helyreállítását](/hu/manage/troubleshooting/#a-network-install-stopped-partway) és a [támogatási jelentéseket](/hu/home-assistant/support-report/).

A Panel Assistant alább megadott magyar feliratai az 1.1-es előzetes verzióban láthatók. Az 1.0.7-es verzió az angol feliratokat jeleníti meg.

<a id="find-your-repair"></a>

## Keresd meg a javítást

- [A Panel Assistant eltávolítása a(z) &lt;panel&gt; panelről](#remove-panel-assistant-from-panel)
- [A panelalkalmazás túl régi](#panel-app-too-old)
- [A panelen még a régi alkalmazás fut](#old-app-needs-090)
- [A panel engedélyei](#panel-permissions)
- [A beállítás befejezése](#finish-setting-up)
- [A közelségérzékelés beállítása](#panel-proximity-setup)
- [Az irányítópult szűrés nélkül jelenik meg](#dashboard-unfiltered)
- [A mikrofon csak csendet rögzít](#voice-microphone-silent)
- [A mikrofonról nem érkezik hang](#voice-microphone-no-audio)
- [A mikrofonról nem érkezik hang, részletes hibajelzéssel](#voice-microphone-no-audio-detail)
- [A panel megtartotta a saját ébresztőszavát](#wake-word-kept)
- [A panel elutasította az ébresztőszót](#wake-word-refused)
- [A külön hangerő-entitás megszűnt](#volume-number-removed)
- [Újraindítás szükséges](#restart-required)
- [A panel felhasználójának megerősítése](#panel-user-mismatch)
- [Nincs használható frissítési mód](#no-update-route)
- [Azonos eszközként kezelt panelek](#merged-panel-identity)
- [Telepítési hiba](#installer-failure)
- [Telepítési hiba – hiányzó engedély](#installer-failure-authorization-failed)
- [Telepítési hiba – sikertelen előzetes ellenőrzés](#installer-failure-preflight-rejected)
- [Telepítési hiba – elutasított telepítőfájl](#installer-failure-artifact-rejected)
- [Telepítési hiba – átviteli hiba](#installer-failure-transport-failed)
- [Telepítési hiba – az Android elutasította a telepítést](#installer-failure-install-failed)
- [Telepítési hiba – sikertelen indítás](#installer-failure-launch-failed)
- [Telepítési hiba – sikertelen működésellenőrzés](#installer-failure-health-check-failed)
- [Telepítési hiba – ismeretlen, változott-e a panel](#installer-failure-ambiguous-mutation)
- [Telepítési hiba – ellenőrzés szükséges](#installer-failure-verification-required)
- [Telepítési hiba – befejezetlen frissítés](#installer-failure-update)
- [Telepítési hiba – visszatartott újrapróbálkozás](#installer-failure-retry-hold)
- [A panel címe nem érhető el](#panel-address-unreachable)
- [A panel címe nem igazolt](#panel-address-unverified)
- [A panel azonossága nem egyezik](#panel-identity-mismatch)
- [Több bejegyzéshez tartozó panelhivatkozás](#panel-link-shared)
- [A panel azonosságának megerősítése](#panel-identity-confirmation)
- [Telepítési hiba – ADB-jóváhagyás](#installer-failure-adb-authorization)
- [ADB-jóváhagyás a frissítéshez](#adb-update-authorization)
- [A Home Assistant tanúsítványa](#home-assistant-certificate)
- [Kevés a szabad tárhely a panelen](#panel-storage-low)
- [Másik Home Assistant](#another-home-assistant)

<a id="remove-panel-assistant-from-panel"></a>

## A Panel Assistant eltávolítása a(z) &lt;panel&gt; panelről

**Mit jelent?** Valaki megnyomta a panel eszközoldalán a **Remove from this panel** (1.1-ben **Eltávolítás erről a panelről**) gombot. A gomb függőben lévő kérést hoz létre. A panel egyelőre változatlan marad.

**Miért jelenik meg?** A Panel Assistant megerősítést kér, mielőtt megpróbálja visszaadni a kezdőképernyőt a panelnek és eltávolítani a ha-paneld alkalmazást. Sikeres eltávolítás után a panel bejegyzése is törlődik a Home Assistantból.

**Mit tehetsz?** A kérés visszavonásához a javítás menüjében válaszd a **Keep Panel Assistant** (1.1-ben **A Panel Assistant megtartása**) lehetőséget. A folytatáshoz válaszd a **Remove Panel Assistant** (1.1-ben **A Panel Assistant eltávolítása**) lehetőséget, olvasd el, [mivel jár az eltávolítás és hogyan telepítheted újra az alkalmazást](/hu/manage/removal-risks/), majd küldd be az űrlapot a **Mehet** (**Submit**) gombbal. Ha a javítás arra kér, hogy a panelen engedélyezd a Home Assistant hozzáférését, kövesd az utasításokat. Amikor újra megjelenik a megerősítő űrlap, erősítsd meg ismét az eltávolítást.

<a id="panel-app-too-old"></a>

## A panelalkalmazás túl régi

**Mit jelent?** A Home Assistant az aktuális kapcsolati protokollon keresztül nem látja és nem vezérli a panelt.

**Miért jelenik meg?** A panelalkalmazás nem jelez támogatott kapcsolati protokollt, vagy az általa támogatott verziótartomány nem fedi át a Panel Assistant által kiszolgált tartományt.

**Mit tehetsz?** Nyisd meg a Home Assistant **Frissítések** oldalát. Ha a panelhez elérhető kompatibilis alkalmazásfrissítés, telepítsd, majd várd meg, amíg a panel újracsatlakozik. Ha nincs ilyen frissítés, kövesd a frissítés helyreállítási útmutatóját. Ne válts találomra régebbi verzióra.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## A panelen még a régi alkalmazás fut

**Mit jelent?** A panelen továbbra is a régi ha-paneld alkalmazás fut. A jelenlegi Panel Assistant nem tudja automatikusan áttelepíteni.

**Miért jelenik meg?** Az 1.0-s verzióból kikerült a régi ha-paneld alkalmazás automatikus áttelepítése.

**Mit tehetsz?** A jelenlegi Panel Assistant segítségével cseréld le a régi alkalmazást. A Home Assistantban új eszköz jön létre új előzményekkel. Ellenőrizd a régi entitásokat használó automatizálásokat.

1. A régi alkalmazás webes felületén nyisd meg az **Install** oldalt, és válaszd az **Export settings** lehetőséget. Az eltávolítás előtt mentsd el a fájlt. Az export alapértelmezés szerint kihagyja a jelszavakat és tokeneket, ezért őrizd meg azokat a hitelesítő adatokat, amelyeket újra meg kell majd adnod.
2. Ha a régi alkalmazással letiltottál gyártói alkalmazásokat, az eltávolítás előtt válaszd a régi alkalmazás **Install** oldalán a **Restore the home screen** lehetőséget. Hagyd bekapcsolva a hálózati ADB-t az **5555**-ös porton, hogy a Panel Assistant telepíthesse az új alkalmazást.
3. Csatlakozz a panelhez ADB-vel, és csak a régi alkalmazást távolítsd el.

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   A `PANEL_IP` helyére a panel címét írd. Ne állítsd vissza a panelt.

4. Ha a panelnek már van bejegyzése a Home Assistantban a Panel Assistant alatt, távolítsd el. Miután telepítetted a jelenlegi Panel Assistant integrációt, [add hozzá a panelt](/hu/install/installing-ha-paneld/) a jelenlegi alkalmazás telepítéséhez. Fejezd be a hivatkozásról megnyíló panelbeállítást, beleértve a nevet, a Home Assistant-címet, a bejelentkezést és az irányítópultot. Ezután térj vissza a Home Assistantba, és küldd be az űrlapot a **Mehet** (**Submit**) gombbal.
5. Az új alkalmazás webes felületén nyisd meg az **Install** (1.1-ben **Telepítés**) oldalt, válaszd az **Import settings…** (1.1-ben **Beállítások importálása…**) lehetőséget, és válaszd ki az exportált fájlt. Alkalmazás előtt nézd át a változások listáját. Az MQTT-beállítások nem kerülnek át. A régi alkalmazásban alapértéken mentett beállítások felülírhatják az új alapértékeket, ezért utána ellenőrizd a hangasszisztenst és az entitásszűrőt a **Configure** (1.1-ben **Beállítás**) oldalon.
6. Importálás után nyisd meg a **Configure → Home Assistant connection** (1.1-ben **Beállítás → Home Assistant-kapcsolat**) részt, majd a **Browser sign-in** (1.1-ben **Bejelentkezés böngészőben**) mellett válaszd a **Reconnect** (1.1-ben **Újracsatlakozás**) lehetőséget a bejelentkezéshez. Az import törölheti a bejelentkezési adatok egy részét, így a token következő frissítésekor megjelenhet a **Home Assistant sign-in rejected** hiba. Ellenőrizd, hogy betöltődik-e az irányítópult, hogy a panel csatlakozik-e a Home Assistantban, majd nézd át a beállításokat és az automatizálásokat.

<a id="panel-permissions"></a>

## A panel engedélyei

**Mit jelent?** A panel egyes funkciói nem tudnak működni, mert az Android nem adta meg a szükséges engedélyeket. Az irányítópult továbbra is elérhető.

**Miért jelenik meg?** Egy régebbi telepítés vagy az Android-engedélyek módosítása után hiányozhat egy szükséges engedély. A kameraengedély akkor számít, ha a kamera be van kapcsolva. A mikrofonengedély akkor számít, ha a kamera vagy a hangasszisztens aktív. Ha egy funkció állapota ismeretlen, a figyelmeztetés az ellenőrzésig megmarad.

**Mit tehetsz?** A panelen nyisd meg az Android **Beállítások → Alkalmazások → Panel Assistant** oldalát. Engedélyezd a kamerát, a mikrofont és az értesítéseket, ha szerepelnek a listán. A speciális alkalmazás-hozzáférésnél engedélyezd a rendszerbeállítások módosítását és a más alkalmazások fölötti megjelenítést. Ezután a kisegítő lehetőségeknél engedélyezd a Panel Assistantot. Ha a navigáció **Swipe reveal** (1.1-ben **Megjelenítés csúsztatással**) vagy **Always on** (1.1-ben **Mindig látható**) módban van, és hiányzik a más alkalmazások fölötti megjelenítés engedélye, húzd felfelé az ujjad az irányítópult aljáról a megfelelő engedélyoldal megnyitásához. Add meg az engedélyt, térj vissza, és húzd fel ismét az ujjad. Térj vissza a javításhoz, majd küldd be az űrlapot. A Home Assistantnak újra ellenőriznie kell minden szükséges engedélyt. Egy sikertelen lekérdezés vagy egy alkalmazásfrissítés önmagában nem zárja le a javítást.

<a id="finish-setting-up"></a>

## A beállítás befejezése

**Mit jelent?** Egy telepítés vagy frissítés után befejezetlen maradt a beállítás utolsó lépése. Ez a lépés alkalmazza a panelmodellhez tartozó beállításokat, és kérés esetén a Panel Assistantot állítja be kezdőképernyőként. A panelalkalmazás ekkor eszközadminisztrátori hozzáférést is kaphat, hogy lezárhassa a képernyőt.

**Miért jelenik meg?** A Panel Assistantnak friss válaszra van szüksége a megfelelő paneltől. Ehhez be kell fejeződnie a panel saját beállításának, és működő kapcsolat kell a hátralévő lépéshez. A javítás akkor zárul le, ha a beállítás ellenőrzései sikeresek, és a panel megerősíti, hogy már nincs függőben a kezdőképernyőre vonatkozó kérés. Ha a beállítás során eszközadminisztrátori hozzáférést kér az alkalmazás, az Androidnak meg kell erősítenie a hozzáférést. Ha beküldés után megjelenik az **Az ellenőrzés eredménye** (**What the check found**) üzenet, ott olvashatod, melyik ellenőrzés állította meg a próbálkozást.

**Mit tehetsz?** Ellenőrizd, hogy a panel be van kapcsolva és csatlakozik. Szükség esetén fejezd be a saját beállítóvarázslóját, majd várd meg a folyamatban lévő telepítés vagy frissítés végét. Nyisd meg a javítást, válaszd a **Finish the setup now** (1.1-ben **Beállítás befejezése most**) lehetőséget, ha elérhető, majd küldd be az űrlapot. Ha a panel kéri, engedélyezd rajta a Home Assistant hozzáférését. Ha az ellenőrzés továbbra sem sikerül, az újabb próbálkozás előtt hárítsd el a jelzett okot.

Ha a javításban elérhető a **Stop asking** (1.1-ben **Ne kérdezze újra**), ezzel lezárhatod a javítást úgy, hogy a panel változatlan marad. A panelen általad indított következő telepítés vagy frissítés újra lefuttatja a lépést. A Panel Assistant 1.0.4 közvetlenül a **Mehet** (**Submit**) gombot jeleníti meg, és általános hibajelzést ad, ha a panel még nem áll készen.

<a id="panel-proximity-setup"></a>

## A közelségérzékelés beállítása

**Mit jelent?** A panel csak a közelségérzékelő beállítása után ébreszthető fel kézmozdulattal. A közelségérzékelés opcionális. Érintéssel mindig felébresztheted a képernyőt. Érzékelőre csak a **Wake on wave** (1.1-ben **Ébresztés kézmozdulattal**) funkcióhoz van szükség.

**Miért jelenik meg?** A kézmozdulatos ébresztés be van kapcsolva, és a panel szerint nincs mentett kalibráció a közelségérzékelőhöz. A kalibrálás az adott telepítési helyen mér, ezért valakinek a panel előtt kell állnia.

**Mit tehetsz?** A kézmozdulatos ébresztéshez nyisd meg a panel **Configure** (1.1-ben **Beállítás**) oldalán a **Presence & wake** (1.1-ben **Jelenlét és ébresztés**) részt, majd válaszd a **Set up proximity on panel** (1.1-ben **Közelségérzékelés beállítása a panelen**) lehetőséget. Kövesd a panel utasításait. Ez körülbelül egy percet vesz igénybe. A panelen az irányítópult **Open proximity setup** (1.1-ben **A közelségérzékelés beállítása**) műveletével is elindítható. A javítás automatikusan lezárul, ha a panel mentett kalibrációt jelez. Ha nem szeretnéd kézmozdulattal ébreszteni a panelt, vagy nem fejezhető be a beállítás, kapcsold ki a kézmozdulatos ébresztést, vagy válaszd az **Ignore** (**Mellőzés**) műveletet a javításban.

<a id="dashboard-unfiltered"></a>

## Az irányítópult szűrés nélkül jelenik meg

**Mit jelent?** A panel irányítópultja a Home Assistant összes entitását megkapja, ahelyett hogy csak az irányítópult által használt entitásokat kapná meg.

**Miért jelenik meg?** Miközben a panel megállapítja, mely entitásokat használja az irányítópult, egy várakozási képernyő jelzi, mire vár. Ha a várakozás tovább tart 90 másodpercnél, a panel szűrés nélkül jeleníti meg az irányítópultot, hogy használható maradjon. A rövid ideig tartó szűretlen működés csak figyelmeztetésként jelenik meg a Home Assistant naplójában. A javítás akkor jelenik meg, ha 30 perc elteltével sincs szűrés. Gyakori ok a Home Assistant által megválaszolatlanul hagyott vizsgálat, az elutasított bejelentkezés, egy döntésre váró irányítópult-szabály vagy egy szűréshez túl régi böngészőmotor. A panel az irányítópult mögött tovább próbálkozik.

**Mit tehetsz?** A Panel Assistant oldalsávjában nyisd meg a panelt, majd az **Entities** (1.1-ben **Entitások**) oldalt, ahol láthatod, mire vár. Ha valamelyik szabályhoz döntés szükséges, hozd meg ott. Ha a Home Assistant elutasította a bejelentkezést, jelentkezz be újra a **Configure** (1.1-ben **Beállítás**) oldalon. Ha a Panel Assistant újabb böngészőmotort kínál a panelhez, telepítsd. A panel magától visszatér a szűrt irányítópulthoz, és a javítás lezárul.

<a id="voice-microphone-silent"></a>

## A mikrofon csak csendet rögzít

**Mit jelent?** A panel nem figyel az ébresztőszóra, mert a mikrofon rögzítési ellenőrzése csak csendet vett fel.

**Miért jelenik meg?** Az ellenőrzés csak csendet vagy állandó háttérzajszintet érzékelt.

**Mit tehetsz?** A Panel Assistant oldalsávjában nyisd meg a panelt, majd a **Configure → Voice assistant** (1.1-ben **Beállítás → Hangasszisztens**) részt. Az új ellenőrzéshez kapcsold ki, majd vissza a hangasszisztenst. Ha ezután is hibát jelez, ugyanott módosítsd az **Audio source** (1.1-ben **Hangforrás**) beállítást. A közvetlen hivatkozása megjeleníti a speciális beállítást. A javítás sikeres ellenőrzés esetén lezárul. A hangasszisztens kikapcsolása is visszavonja a javítást, mert a paneltől ekkor már nem kérsz hangfigyelést.

<a id="voice-microphone-no-audio"></a>

## A mikrofonról nem érkezik hang

**Mit jelent?** A panel nem figyel az ébresztőszóra, mert a mikrofon rögzítési ellenőrzése nem kapott hangot.

**Miért jelenik meg?** Az Android hangrögzítése nem adott hangot, és részletesebb hibát sem jelzett.

**Mit tehetsz?** A Panel Assistant oldalsávjában nyisd meg a panelt, majd a **Configure → Voice assistant** (1.1-ben **Beállítás → Hangasszisztens**) részt. Az új ellenőrzéshez kapcsold ki, majd vissza a hangasszisztenst. Ha ezután is hibát jelez, ugyanott módosítsd az **Audio source** (1.1-ben **Hangforrás**) beállítást. A közvetlen hivatkozása megjeleníti a speciális beállítást. A javítás sikeres ellenőrzés esetén lezárul. A hangasszisztens kikapcsolása is visszavonja a javítást, mert a paneltől ekkor már nem kérsz hangfigyelést.

<a id="voice-microphone-no-audio-detail"></a>

## A mikrofonról nem érkezik hang, részletes hibajelzéssel

**Mit jelent?** A panel nem figyel az ébresztőszóra, mert a mikrofon rögzítési ellenőrzése nem kapott hangot.

**Miért jelenik meg?** Az Android hangrögzítése nem adott hangot. A panel által közölt részletek leírják a rögzítési hibát.

**Mit tehetsz?** A Panel Assistant oldalsávjában nyisd meg a panelt, majd a **Configure → Voice assistant** (1.1-ben **Beállítás → Hangasszisztens**) részt. Az új ellenőrzéshez kapcsold ki, majd vissza a hangasszisztenst. Ha ezután is hibát jelez, ugyanott módosítsd az **Audio source** (1.1-ben **Hangforrás**) beállítást. A közvetlen hivatkozása megjeleníti a speciális beállítást. A javítás sikeres ellenőrzés esetén lezárul. A hangasszisztens kikapcsolása is visszavonja a javítást, mert a paneltől ekkor már nem kérsz hangfigyelést.

<a id="wake-word-kept"></a>

## A panel megtartotta a saját ébresztőszavát

**Mit jelent?** A panel a megosztott ébresztőszó azonosítójához megtartotta a saját modelljét. Az adott panel ezen az azonosítón továbbra is a saját modelljét használja.

**Miért jelenik meg?** A telepített modell SHA-256 értéke eltér a megosztott modellétől, és a telepített modell nem egy korábban megosztott példány. A Panel Assistant megőrzi az önállóan importált modellt.

**Mit tehetsz?** A Panel Assistantban nyisd meg a panel **Configure → Wake words** (1.1-ben **Beállítás → Ébresztőszavak**) részét. Ha ezen a panelen is a megosztott modellt szeretnéd használni, importáld a hozzá tartozó .json leírófájlt és .tflite modellt ezen a panelen. Ha szándékosan választottad a jelenlegi modellt, hagyd változatlanul. Az automatikus megosztás nem írja felül. Az oldalsávból importált modell egyúttal a megosztott példány lesz. Az ébresztőszó a megosztástól még nem válik aktívvá.

Az oldalsávból importálva lecseréled a megosztott példányt, és ezzel más panelek is frissülhetnek. Lásd az [egyéni ébresztőszavakat](/hu/manage/custom-wake-words/).

<a id="wake-word-refused"></a>

## A panel elutasította az ébresztőszót

**Mit jelent?** A megosztott ébresztőszó telepítése sikertelen volt ezen a panelen. A többi telepített ébresztőszó továbbra is elérhető.

**Miért jelenik meg?** A panel elutasította az importált modellt, és megadta az okot. Lehet, hogy érvénytelen a leírófájl, a modell túllép egy korlátot, nem megy át az ébresztőszó-motor ellenőrzésén, vagy nem menthető. Előfordulhat, hogy egy másik panel elfogadja ugyanazt a modellt.

**Mit tehetsz?** A Panel Assistantban nyisd meg a panel **Configure → Wake words** (1.1-ben **Beállítás → Ébresztőszavak**) részét. A jelzett ok alapján javítsd vagy tanítsd újra a microWakeWord modellt, majd ott importáld a hozzá tartozó .json leírófájlt és .tflite fájlt. Importáláskor megjelenik a panel válasza. Elutasítás esetén a panel megőrzi az utolsó működő modellt. A megosztás után külön válaszd ki az ébresztőszót, ha szeretnéd, hogy a panel figyeljen rá. Ha egy régebbi alkalmazás nem támogat egy parancsot, vagy a kapcsolat időtúllépés miatt megszakad, figyelmeztetés jelenik meg, de ez a javítás nem.

Az oldalsávból importálva lecseréled a megosztott példányt, és ezzel más panelek is frissülhetnek. Lásd az [egyéni ébresztőszavakat](/hu/manage/custom-wake-words/).

<a id="volume-number-removed"></a>

## A külön hangerő-entitás megszűnt

**Mit jelent?** Automatizálások vagy szkriptek még egy külön hangerő-entitásra hivatkoznak. Ezt az entitást eltávolították a panelről, amelynek most már médialejátszója van. Az érintett műveleteket frissíteni kell.

**Miért jelenik meg?** A hangerőt most a panel médialejátszója kezeli. A Home Assistant indulása után a Panel Assistant csak az adott panel korábbi numerikus hangerő-entitását távolítja el. Megnevezi azokat az automatizálásokat és szkripteket, amelyek még erre hivatkoznak.

**Mit tehetsz?** Az **Automatizálások** vagy a **Szkriptek** oldalon keresd meg a javításban felsorolt elemeket. Az eltávolított entitást célzó number.set_value műveleteket cseréld a panel médialejátszóját célzó media_player.volume_set műveletekre. A volume_level értéke 0 és 1 közé essen. Például a 0.5 érték 50%-ot jelent. A többi hivatkozást a céljuknak megfelelően módosítsd. Ments, ellenőrizd az automatizálás vagy szkript működését, majd mellőzd a javítást. A Panel Assistant nem írja át ezeket automatikusan.

<a id="restart-required"></a>

## Újraindítás szükséges

**Mit jelent?** A Home Assistant még a Panel Assistant előző verzióját futtatja.

**Miért jelenik meg?** A telepített integráció verziója vagy buildje eltér a Home Assistantban már betöltött kódtól.

**Mit tehetsz?** Nyisd meg a javítást, és ellenőrizd a telepített és a futó verziót. Amikor készen állsz, küldd be az űrlapot a Home Assistant újraindításához és a telepített verzió betöltéséhez.

<a id="panel-user-mismatch"></a>

## A panel felhasználójának megerősítése

**Mit jelent?** Egy panelhez tartozó fiókkérés a jóváhagyásodra vár.

**Miért jelenik meg?** A Home Assistantba bejelentkezett felhasználó azt kérte, hogy ennek a panelnek a nevében csatlakozzon. A fiók első hozzárendeléséhez és a mentett fiók cseréjéhez egyaránt jóváhagyás szükséges.

**Mit tehetsz?** Nyisd meg a javítást, és hasonlítsd össze a megnevezett panelt és felhasználót azzal a fiókkal, amelyet te állítottál be. Csak akkor küldd be az űrlapot, ha felismered a kérést. Ha a panelhez már másik fiók tartozik, a csere jóváhagyása megszünteti a korábbi fiók elfogadását. Ha váratlanul érkezett a kérés, zárd be a párbeszédablakot, és mellőzd a javítást. Bármely bejelentkezett felhasználó kérhet panelkapcsolatot.

<a id="no-update-route"></a>

## Nincs használható frissítési mód

**Mit jelent?** A Panel Assistant nem tud alkalmazásfrissítést telepíteni. A panel az alkalmazás jelenlegi verzióján marad, a többi funkciója tovább működik.

**Miért jelenik meg?** A panel már nem kínál használható frissítési módot. Ez előfordulhat a firmware módosítása vagy a panel visszaállítása után.

**Mit tehetsz?** Kövesd [a nem frissíthető panelek útmutatóját](/hu/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). A helyreállítás módja a modelltől és a firmware-től függ. Csak akkor állítsd helyre a hibakeresési hozzáférést vagy csatlakozz újra USB-n, ha erre kér az útmutató. A javítás lezárul, ha a Home Assistantnak ismét van működő frissítési módja.

<a id="merged-panel-identity"></a>

## Azonos eszközként kezelt panelek

**Mit jelent?** Több bejegyzés ugyanazt az azonosítót jelenti. Emiatt nem rendelhető biztonságosan a kapcsolat a megfelelő bejegyzéshez.

**Miért jelenik meg?** A másolt vagy korábban megosztott azonosítók miatt nem egyértelmű, melyik panelhez tartozik a kapcsolat. Az integráció ilyenkor nem választ találomra.

**Mit tehetsz?** Minden érintett fizikai panelen frissítsd az alkalmazást, hogy mindegyik a saját azonosítóját jelentse. Ezután töröld az egyesített eszközt a Home Assistantban, és hagyd, hogy a panelek újból regisztráljanak. Nézd át a korábbi kiadás által letiltott entitásokat is. Ezek nem állnak vissza automatikusan.

<a id="installer-failure"></a>

## Telepítési hiba

**Mit jelent?** A telepítés vagy a frissítés nem fejeződött be.

**Miért jelenik meg?** A hiba egyik részletesebb javítási okhoz sem sorolható.

**Mit tehetsz?** Nyisd meg a javítás **Support report** (1.1-ben **Támogatási jelentés**) lehetőségét, hogy lásd, mi történt. A jelzett ok elhárítása után válaszd a **Try again** (1.1-ben **Próbáld újra**) műveletet.

<a id="installer-failure-authorization-failed"></a>

## Telepítési hiba – hiányzó engedély

**Mit jelent?** A telepítő nem tudott csatlakozni a panel Android-rendszeréhez.

**Miért jelenik meg?** A panel nem engedélyezte a Home Assistant ADB-kapcsolatát.

**Mit tehetsz?** A panel előkészítéséről szóló útmutató alapján ellenőrizd a panel hibakeresési beállításait és a jóváhagyási kérését, majd válaszd a javítás **Try again** (1.1-ben **Próbáld újra**) műveletét.

<a id="installer-failure-preflight-rejected"></a>

## Telepítési hiba – sikertelen előzetes ellenőrzés

**Mit jelent?** A kért alkalmazást nem telepítette a rendszer.

**Miért jelenik meg?** A panel nem ment át a telepítő telepítés előtti ellenőrzésein.

**Mit tehetsz?** Nyisd meg a támogatási jelentést, hárítsd el a jelzett problémát, majd válaszd a **Try again** (1.1-ben **Próbáld újra**) műveletet, ha továbbra is a megfelelő panel és kiadás van kiválasztva.

<a id="installer-failure-artifact-rejected"></a>

## Telepítési hiba – elutasított telepítőfájl

**Mit jelent?** A kért alkalmazást nem telepítette a rendszer.

**Miért jelenik meg?** A kiadás hitelességét nem sikerült igazolni, vagy hibát jelzett a telepítés előkészítésének helyi ellenőrzése. Például az előkészítéshez használt fájlútvonal nem biztonságos vagy már foglalt.

**Mit tehetsz?** A támogatási jelentésből állapítsd meg, melyik kiadás vagy előkészítési ellenőrzés okozta a hibát. Miután elhárítottad az okot, indíts újabb próbálkozást a javításból.

<a id="installer-failure-transport-failed"></a>

## Telepítési hiba – átviteli hiba

**Mit jelent?** A Home Assistant nem tudta befejezni az alkalmazás átvitelét vagy telepítését.

**Miért jelenik meg?** Sikertelen volt egy átviteli művelet. Ennek oka lehet kapcsolati probléma, illetve elutasított átviteli vagy telepítési művelet.

**Mit tehetsz?** Állítsd helyre a panel kapcsolatát, majd válaszd a javítás **Try again** (1.1-ben **Próbáld újra**) műveletét. A Panel Assistant folytatás előtt ellenőrzi a panel jelenlegi állapotát.

<a id="installer-failure-install-failed"></a>

## Telepítési hiba – az Android elutasította a telepítést

**Mit jelent?** Az Android elutasította a kért telepítést.

**Miért jelenik meg?** Sikertelen volt a csomag telepítése a panelen. Az eredmény a támogatási jelentésben található.

**Mit tehetsz?** Olvasd el a támogatási jelentést, és hárítsd el az Android által jelzett hibát. Ezután válaszd a javítás **Try again** (1.1-ben **Próbáld újra**) műveletét.

<a id="installer-failure-launch-failed"></a>

## Telepítési hiba – sikertelen indítás

**Mit jelent?** Az alkalmazás telepítve van, de nem indult el.

**Miért jelenik meg?** A telepítő a telepítés után nem tudta elindítani a Panel Assistantot.

**Mit tehetsz?** Nyisd meg a Panel Assistantot a panel alkalmazáslistájából, majd válaszd a javítás **Try again** (1.1-ben **Próbáld újra**) műveletét. Ezzel ellenőrizheted és befejezheted a próbálkozást. Ha az alkalmazás nem nyílik meg, a javítás támogatási jelentésében keress segítséget.

<a id="installer-failure-health-check-failed"></a>

## Telepítési hiba – sikertelen működésellenőrzés

**Mit jelent?** Az alkalmazás elindult, de a működését nem sikerült igazolni.

**Miért jelenik meg?** A telepítő nem kapta meg az alkalmazás működését igazoló választ.

**Mit tehetsz?** Ellenőrizd az alkalmazást a panelen, majd válaszd a javítás **Try again** (1.1-ben **Próbáld újra**) műveletét az állapot ellenőrzéséhez. Ha az alkalmazás továbbra sem működik megfelelően, a támogatási jelentésben keress segítséget.

<a id="installer-failure-ambiguous-mutation"></a>

## Telepítési hiba – ismeretlen, változott-e a panel

**Mit jelent?** A Panel Assistant nem tudja megállapítani, hogy a sikertelen próbálkozás változtatott-e a panelen.

**Miért jelenik meg?** A telepítés eredménye nem igazolta a csomag végső állapotát a panelen.

**Mit tehetsz?** Nézd meg, mi van a fizikai panelen, és nyisd meg a javítás támogatási jelentését. A jelzett állapot ellenőrzése után válaszd csak az ellenőrzésekkel védett **Try again** (1.1-ben **Próbáld újra**) műveletet. Az üzenet eltüntetéséhez ne távolítsd el az alkalmazást, ne töröld az alkalmazás adatait, és ne állítsd vissza a panelt.

<a id="installer-failure-verification-required"></a>

## Telepítési hiba – ellenőrzés szükséges

**Mit jelent?** Újabb telepítés csak a panel ellenőrzése után indítható.

**Miért jelenik meg?** Az előző próbálkozás miatt a következő telepítés előtt ellenőrizni kell a panelt.

**Mit tehetsz?** Ellenőrizd a panelt és a támogatási jelentést, majd válaszd a javítás **Try again** (1.1-ben **Próbáld újra**) műveletét az aktuális állapot újbóli ellenőrzéséhez. Az üzenet eltüntetéséhez ne távolítsd el az alkalmazást, ne töröld az alkalmazás adatait, és ne állítsd vissza a panelt.

<a id="installer-failure-update"></a>

## Telepítési hiba – befejezetlen frissítés

**Mit jelent?** A Home Assistant nem tudta igazolni, hogy a frissítés befejeződött. Lehet, hogy a panelalkalmazás már telepítve van, miközben a böngészőmotor frissítése még nem fejeződött be.

**Miért jelenik meg?** Az alkalmazás vagy a böngészőmotor frissítése sikertelen volt, vagy nem lehetett igazolni az eredményét. A javítás megőrzi a teljes próbálkozás jelentését.

**Mit tehetsz?** Olvasd el a támogatási jelentést, állítsd helyre a jelzett kapcsolatot vagy teljesítsd a jelzett telepítési feltételt, majd válaszd a **Try again** (1.1-ben **Próbáld újra**) műveletet. Ha csak a böngészőmotor frissítése maradt befejezetlen, és a Panel Assistant igazolja, hogy a kért alkalmazásverzió telepítve van, az alkalmazás újratelepítése nélkül folytatja ezt a lépést. Ha elérhető az **Allow updates** (1.1-ben **Frissítések engedélyezése**), először ezzel hagyd jóvá a panelen a Home Assistant hozzáférését. Ha a böngészőmotor nem frissíthető, nézd meg a [WebView frissítési útmutatóját](/hu/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Telepítési hiba – visszatartott újrapróbálkozás

**Mit jelent?** Az újrapróbálkozás szünetel. A folytatáshoz még nincs engedély.

**Miért jelenik meg?** Egy biztonsági ellenőrzés vagy váratlan hiba leállította a próbálkozást. A mentett jelentés rögzíti, mit észlelt a rendszer. A visszatartás nem ad engedélyt az újratelepítésre.

**Mit tehetsz?** Olvasd el az újrapróbálkozás jelzett hibáját és a támogatási jelentést. Ellenőrizd, hogy továbbra is a megfelelő panel és kiadás van kiválasztva. Az ok elhárítása után válaszd a **Try again** (1.1-ben **Próbáld újra**) műveletet. A hiba törlésével csak a hozzá tartozó javítást és mentett jelentést törlöd.

<a id="panel-address-unreachable"></a>

## A panel címe nem érhető el

**Mit jelent?** Az élő kapcsolaton keresztül továbbra is elérhetők a kezelőszervek. A HTTP-műveletekhez azonban nincs ellenőrzött, elérhető cím.

**Miért jelenik meg?** A mentett cím nem válaszol. Az automatikus helyreállítás nem talált használható másik címet, vagy nem tudta ellenőrizni.

**Mit tehetsz?** Állítsd helyre a panel hálózati vagy HTTP-elérhetőségét, vagy add hozzá ugyanazt a panelt a jelenlegi címén. Ne kerüld meg az azonosság ellenőrzését.

<a id="panel-address-unverified"></a>

## A panel címe nem igazolt

**Mit jelent?** Az élő kapcsolaton keresztül továbbra is elérhetők a kezelőszervek. A HTTP-műveletekhez azonban nincs ellenőrzött, elérhető cím.

**Miért jelenik meg?** A mentett cím nem válaszol. Az automatikus helyreállítás nem talált használható másik címet, vagy nem tudta ellenőrizni.

**Mit tehetsz?** Állítsd helyre a panel hálózati vagy HTTP-elérhetőségét, vagy add hozzá ugyanazt a panelt a jelenlegi címén. Ne kerüld meg az azonosság ellenőrzését.

<a id="panel-identity-mismatch"></a>

## A panel azonossága nem egyezik

**Mit jelent?** Ha a végponton más eszközazonosság válaszol, a rendszer elutasítja az állapotlekérést és a vezérlést.

**Miért jelenik meg?** A címen most másik telepítés válaszol, vagy az azonosságra vonatkozó mentett adatokat nem lehet biztonságosan egyeztetni.

**Mit tehetsz?** Ellenőrizd a fizikai panelt és a címet. Ha a panel címe megváltozott, add hozzá újra az ismert panelt. Másik panel azonosságát soha ne hagyd jóvá pusztán azért, mert a régi címen válaszol.

<a id="panel-link-shared"></a>

## Több bejegyzéshez tartozó panelhivatkozás

**Mit jelent?** Az újratelepített panelt nem lehet biztonságosan egyetlen meglévő konfigurációhoz rendelni.

**Miért jelenik meg?** Több bejegyzésben ugyanaz a régi eszközhivatkozás szerepel. A cím elérhetősége önmagában rendben lehet.

**Mit tehetsz?** A többi működő panelt hagyd meg. Csak a nem használt bejegyzéseket töröld, vagy külön eszközként add hozzá az újratelepített panelt.

<a id="panel-identity-confirmation"></a>

## A panel azonosságának megerősítése

**Mit jelent?** A meglévő panelkonfigurációk a megerősítésedre várnak, miután a panelek új eszközazonosítót jelentettek.

**Miért jelenik meg?** A Panel Assistant nem tudta automatikusan igazolni, hogy az egyes új azonosítók a megfelelő korábbi konfigurációhoz tartoznak.

**Mit tehetsz?** Nézd át a listában az összes panel nevét és címét. Csak akkor küldd be az űrlapot, ha minden felsorolt panel a saját meglévő konfigurációjához tartozik. A párbeszédablak megnyitása önmagában semmit sem módosít.

<a id="installer-failure-adb-authorization"></a>

## Telepítési hiba – ADB-jóváhagyás

**Mit jelent?** A sikertelen frissítés csak akkor folytatható, ha a panel engedélyezi a Home Assistant hozzáférését.

**Miért jelenik meg?** Az ADB-kapcsolatot még jóvá kell hagyni. A sikertelen frissítés jelentése továbbra is elérhető.

**Mit tehetsz?** A javításban válaszd az **Allow updates** (1.1-ben **Frissítések engedélyezése**) lehetőséget, majd küldd be az űrlapot. A megnevezett panelen jelöld be az **Always allow from this computer** (Mindig engedélyezze erről a számítógépről) lehetőséget, és koppints az **Allow** (Engedélyezés) gombra. Térj vissza a javításhoz, és válaszd a sikertelen frissítés **Try again** (1.1-ben **Próbáld újra**) műveletét.

<a id="adb-update-authorization"></a>

## ADB-jóváhagyás a frissítéshez

**Mit jelent?** A Home Assistant ADB-n keresztül csak akkor frissítheti a panelt, ha a panel megadja az engedélyt.

**Miért jelenik meg?** Ehhez a frissítési módhoz a panelen külön jóvá kell hagyni a kapcsolatot.

**Mit tehetsz?** Nyisd meg a javítást, és küldd be az űrlapot. A megnevezett panelen jelöld be az **Always allow from this computer** (Mindig engedélyezze erről a számítógépről) lehetőséget, és koppints az **Allow** (Engedélyezés) gombra. Előfordulhat, hogy az Android számítógépként említi a Home Assistantot. A folyamat a jóváhagyás után folytatódik.

<a id="home-assistant-certificate"></a>

## A Home Assistant tanúsítványa

> A tanúsítvány helyreállítása és a helyi HTTPS a Panel Assistant 1.1-es verziójában érhető el. Az alábbi lépésekhez ezeket a funkciókat támogató panelalkalmazás és Home Assistant-integráció egyaránt szükséges.

**Mit jelent?** A panel be van jelentkezve, de nem tudja ellenőrizni a beállított Home Assistant-cím tanúsítványát. Az újracsatlakozásig előfordulhat, hogy az irányítópult és a Home Assistant kezelőszervei nem érhetők el.

**Hogyan áll helyre a kapcsolat?** Ha a HTTPS-t maga a Home Assistant szolgálja ki, a Panel Assistant egy már engedélyezett Android Debug Bridge (ADB) kapcsolaton keresztül elküldheti a tanúsítványát. Ha a panel támogatja a felügyelt hálózati ADB-t, öt percnyi Panel Assistant-kapcsolat nélkül újra megnyithatja azt, amennyiben a tanúsítványhiba továbbra is fennáll. Újracsatlakozáskor a panel ismét lezárja a felügyelt hálózati ADB-t.

**Mit tehetsz?** Ha a javítás szerint folyamatban van a helyreállítás, adj időt a panelnek az újracsatlakozásra. Máskülönben nyisd meg a panel **Naplók** (**Logs**) oldalát, és nézd meg a sikertelen kapcsolatot. Ellenőrizd, hogy a panelen beállított URL a saját Home Assistantodra mutat-e, a tanúsítvány érvényes-e, és kiterjed-e erre a címre. Ha fordított proxy szolgálja ki a tanúsítványt, állíts be a proxyn a panel által már megbízhatónak tekintett tanúsítványt, vagy használj megbízható tanúsítvánnyal rendelkező Home Assistant-címet. A javítás a panel újracsatlakozásakor lezárul.

<a id="local-https-for-new-panels"></a>

### Helyi HTTPS új panelekhez

Ha a Home Assistant titkosítatlan HTTP-n érhető el, külön HTTPS-címet állíthatsz be a paneleknek. Add hozzá a következő beállítást a Home Assistant `configuration.yaml` fájljához. Ha már van `panel_assistant` szakasz, annak részeként add hozzá. Ezután indítsd újra a Home Assistantot.

```yaml
panel_assistant:
  local_https: true
```

A Panel Assistant a Home Assistant észlelt privát címén a 8124-es TCP-portot használja. A Home Assistant jelenlegi HTTP-portja, valamint a meglévő kliensek és a már konfigurált panelek URL-je változatlan marad. Egy kompatibilis új panel beállításkor megkaphatja a HTTPS-címet és a tanúsítványt. Fejezd be a bejelentkezést a panelen, hogy használni tudja a kapott tanúsítványt.

<a id="panel-storage-low"></a>

## Kevés a szabad tárhely a panelen

**Mit jelent?** A panel továbbra is működik, de a következő alkalmazásfrissítéshez kevés lehet a hely. Az 1.1.0-rc2 verziótól a Panel Assistant csak akkor küldi el a frissítést, ha az elfér a panelen. Az automatikus frissítések megvárják, amíg lesz elég hely.

**Miért jelenik meg?** A telepítéshez egyszerre több alkalmazáspéldánynak kell elférnie. Az Android is fenntart magának tárhelyet. Android 11 alatt a régebbi verziók minden frissítés után hátrahagyhattak egy régi példányt a panel újraindításáig. Az 1.1.0-rc2 ezt megakadályozza, de a telepítésekor még maradhat egy utolsó példány.

**Mit tehetsz?** Indítsd újra a panelt, és kérésre oldd fel a zárolását. Ha tíz perc múlva még látható a javítás, távolítsd el a nem használt alkalmazásokat a panel Android-beállításaiban. Tartsd meg a Panel Assistant alkalmazást és adatait. Az alkalmazásadatok törlése a beállításokat és a párosítást is eltávolítja. A javítás magától eltűnik, ha van elég hely.

<a id="another-home-assistant"></a>

## Másik Home Assistant

**Mit jelent?** A panel hozzáadása ehhez a Home Assistant-példányhoz nem változtatja meg a mentett kiszolgálót vagy fiókot.

**Miért jelenik meg?** A panelen mentett Home Assistant-cím egy másik kiszolgálót azonosít.

**Mit tehetsz?** Ha ehhez a példányhoz szeretnéd csatlakoztatni a panelt, a javítás hivatkozásával nyisd meg a **Configure** (1.1-ben **Beállítás**) oldalt. Add meg ennek a Home Assistantnak a címét, ments, majd csatlakozz újra, és jelentkezz be azzal a fiókkal, amelyet a panelhez szeretnél használni. Ha a panel a másik kiszolgálóhoz tartozik, hagyd változatlanul a beállításait, és mellőzd a javítást. Ha az oldalsávról nem érhető el, nyisd meg a beállításokat közvetlenül a panel hálózatáról.

<a id="entity-filter-not-converged"></a>

## A panel nem fogadta el az entitásszűrőt

> A kiszolgáló által kezelt entitásszűrés a Panel Assistant 1.1-es verziójában érhető el.

A panel legalább 30 perce elutasítja ugyanazt az entitásszűrő-frissítést, vagy sikertelenül próbálja alkalmazni. Az irányítópult továbbra is a korábbi entitáskészletet használja.

A javításból nyisd meg az **Entitások** oldalt, és ellenőrizd a panel szűrőjét és a kapcsolat állapotát. Kövesd az ott megjelenő utasításokat. A figyelmeztetés akkor tűnik el, ha a panel elfogadja a frissítést, vagy jelzi, hogy az egyező készletet már alkalmazta, illetve alkalmazásra vár.

<a id="entity-filter-analysis-unavailable"></a>

## Az entitásszűrés elemzése nem érhető el

> A kiszolgáló által kezelt entitásszűrés a Panel Assistant 1.1-es verziójában érhető el.

Ez az irányítópult elemzésének állapotjelzése. Akkor jelenhet meg, ha a Panel Assistant nem tudja beolvasni vagy elemezni az irányítópultot. Ellenőrizd, hogy az irányítópult megnyílik-e a Home Assistantban. Ha az állapotjelzés nem tűnik el, nézd meg a Panel Assistant hibáit a **Beállítások → Rendszer → Napló** (**Settings → System → Logs**) oldalon.
