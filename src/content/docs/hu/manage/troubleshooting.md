---
title: Hibaelhárítás
description: A fali panelek leggyakoribb hibái és az első ellenőrzési lépések.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ha az alábbi szakaszok egyike sem illik a problémádra, nyisd meg a panel saját jelentését:

1. A Home Assistantban nyisd meg a **Beállítások → Eszközök és szolgáltatások → Panel Assistant** menüpontot. Nyisd meg a panel eszközoldalát, és ellenőrizd az állapotérzékelőjét.
2. Válaszd az **Eszköz kezelőfelülete** lehetőséget.
3. A **Képességek** kártyán nyisd meg a **Diagnosztikai jelentést** (`/diag`).

Ha a Home Assistant nem éri el a panelt, ellenőrizd a panel tápellátását és hálózati kapcsolatát. Ezután nyisd meg a `http://<panel-address>:8888/diag` címet egy böngészőben.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Az irányítópult üres, hiányosan jelenik meg, vagy tele van szkripthibákkal

1. Ellenőrizd az irányítópultot megjelenítő rendszer-WebView-t. A hibát leggyakrabban az elavult WebView okozza. [A rendszer-WebView frissítése](/hu/hardware/guides/update-the-webview/) című útmutató megmutatja, hogyan frissítheted a panelen.
2. A panel eszközoldalán nyomd meg az **Irányítópult újratöltése** gombot.
3. Ha a beépített irányítópult továbbra sem reagál, a Panel Assistant 1.1-ben [engedélyezd, majd nyomd meg **Az irányítópult alkalmazás újraindítása** gombot](/hu/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app). Ez csak a támogatott paneleken érhető el.

Ha a WebView naprakész, lásd az [indítás és helyreállítás](/hu/manage/built-in-renderer/#startup-and-recovery) szakaszt.

<a id="the-dashboard-is-slow"></a>

## Lassú az irányítópult

A [Teljesítmény](/hu/manage/performance/) oldalon megtalálod, mit érdemes mérni, és mi szokott segíteni.

<a id="the-installer-cannot-reach-the-panel"></a>

## A telepítő nem éri el a panelt

Hálózaton keresztül:

1. Ellenőrizd a panel címét a router eszközlistájában.
2. A panel beállításaiban ellenőrizd, hogy továbbra is be van-e kapcsolva a hálózati hibakeresés (hálózati ADB, 5555-ös TCP-port). Egyes panelek ezt újraindítás után kikapcsolják.
3. Ha a panel engedélyt kér a csatlakozáshoz, hagyd jóvá a kérést.

USB-n keresztül:

1. Azon a számítógépen, amelyhez a kábel csatlakozik, használj Chrome-ot, Edge-et vagy más Chromium-alapú böngészőt.
2. Ellenőrizd, hogy be van-e kapcsolva az USB-hibakeresés, majd próbálj ki egy másik kábelt.

[A panel előkészítése](/hu/install/prepare-a-panel/) című útmutató és a [hardveroldalak](/hu/hardware/) ismertetik a hibakeresés bekapcsolását. Ha a panel nem fogadja a hálózati kapcsolatot, [telepíts USB-n keresztül](/hu/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## A hálózati telepítés megszakadt

Ne távolítsd el a Panel Assistant alkalmazást, ne töröld az adatait, és ne állítsd alaphelyzetbe a panelt.

Keresd meg lent a saját üzenetednek megfelelő részt, és kövesd a lépéseit.

Már hozzáadtad a panelt, és a **Konfigurálás** menüben vagy egy javításban próbáltad engedélyezni a frissítéseket? Akkor ugyanott próbálkozz újra. Az integrációt ilyenkor akkor se add hozzá ismét, ha valamelyik lépés ezt írja elő.

<a id="no-apk-was-installed"></a>

### Nem települt APK

Az üzenet szerint semmi sem települt, vagy az alkalmazás, illetve az APK (az alkalmazás telepítőfájlja) nem települt. Az is lehet, hogy az üzenet szerint semmi sem változott a panelen.

1. Ellenőrizd, hogy a panel be van-e kapcsolva, és ugyanazon a címen érhető-e el a hálózatodon.
2. Add hozzá újra a Panel Assistant integrációt, és add meg ezt a címet.
3. Ha a telepítés újra ugyanott áll le, és a Panel Assistant rajta van a panelen, kövesd a következő szakasz lépéseit. Ha nincs rajta, [kérj segítséget](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Az alkalmazás települt, de nem indult el, vagy az ellenőrzés nem sikerült

Az üzenet szerint a Panel Assistant települt, de a Home Assistant nem tudta elindítani vagy elérni az alkalmazást, illetve nem tudta befejezni az ellenőrzését.

1. Nyisd meg a Panel Assistantot a panel alkalmazáslistájából, és várd meg, amíg megjelenik a beállítóképernyő vagy az irányítópult. Ha egyik sem jelenik meg, ne próbáld újra az automatikus telepítést: [kérj segítséget](#the-install-may-have-changed-the-panel).
2. Add hozzá újra a Panel Assistant integrációt ugyanazzal a címmel. Ha az alkalmazás válaszol, a Home Assistant nem telepít semmit.
3. Ha megjelenik „A panel beállításának befejezése” üzenet, válaszd a **Beállítóvarázsló megnyitása** lehetőséget, és végezd el a varázsló lépéseit.
4. Ha megjelenik „A Panel Assistant telepítve van, de még nincs csatlakoztatva” üzenet, válaszd a **Csatlakozás a Home Assistanthoz** lehetőséget.

A Home Assistant jelezheti, hogy a panelen már egy másik build van. Ilyenkor nyisd meg az alkalmazást a panelen, zárd be a párbeszédablakot, és add hozzá újra a panelt.

<a id="the-install-may-have-changed-the-panel"></a>

### Lehet, hogy a telepítés módosította a panelt

Az üzenet szerint a telepítés menet közben leállt, esetleg nem fejeződött be, vagy nem sikerült megerősíteni a befejezését. A korábbi verziókban az üzenet szerint a telepítő „ismeretlen eredménnyel állt le”, vagy nem tudja igazolni, hogy biztonságos a folytatás.

Egyelőre ne próbálkozz újra az automatikus telepítéssel. A javításnál csak akkor válaszd az **Újrapróbálkozás** lehetőséget, ha már ellenőrizted a panelt és a [támogatási jelentést](/hu/home-assistant/support-report/). Nézd meg a panelt:

- **A Panel Assistant látható, vagy megnyitható az alkalmazáslistából:** a csatlakoztatáshoz kövesd [az előző szakasz](#installed-but-not-started-or-checked) lépéseit.
- **A Panel Assistant nincs a panelen:** kérj segítséget [az integráció hibajegyei között](https://github.com/panel-assistant/ha-integration/issues). Add meg a panel modelljét, a választott verziót, a teljes üzenetet és a Home Assistant naplójának a `panel_assistant` kifejezést tartalmazó sorait.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## A panel hardvere nem jelenik meg a Home Assistantban

A [hardveroldalak](/hu/hardware/) felsorolják, hogy az egyes panelek mit tesznek elérhetővé.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## A panel képernyője fekete marad, vagy lefagyott egy alkalmazás

Kövesd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) útmutató lépéseit. Először olvasd el az elektromos biztonságra vonatkozó tanácsokat. Ha a panel nem állítható helyre, lásd a [Meghibásodott panel cseréje](/hu/manage/replace-a-panel/) útmutatót.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- és Let's Encrypt-tanúsítványhibák

Ez a szakasz akkor vonatkozik rád, ha csak a panel jelez nem megbízható tanúsítványt. Ellenőrizd, hogy a fordított proxy kizárólag ECDSA-alapú `ISRG Root X2` láncot küld-e az `ISRG Root X1` keresztaláírása nélkül. Ha igen, állítsd be a proxyt vagy az ACME-klienst az alapértelmezett, `ISRG Root X1`-re visszavezethető tanúsítvány küldésére.

Azok a fali panelek, amelyeknek a teljes ROM-ját archiváltuk, a következő gyökértanúsítványokat tartalmazzák:

- **ISRG Root X1 (`6187b673.0`):** mindegyiken megtalálható.
- **ISRG Root X2 (`8794b4e3.0`):** megtalálható az Android 14-es paneleken, például a Sunworld P76S01 és a ZHICAI SMT1019 modelleken. A Shelly Wall Display 2.8.5-ös és újabb firmware-e is tartalmazza. A többi archivált Android 8.1-es, 9-es, 10-es és 11-es panelen nincs jelen.

A Panel Assistant 1.1-ben a panel `/diag` jelentésének `[tls-trust]` sora mutatja, hogy ezek közül melyekben bízik meg a panel.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## A panel órája vagy időzónája hibás

A Panel Assistant 1.1-ben az 1.1-es panelalkalmazással ellenőrizd, hogy be van-e kapcsolva **A Home Assistant idejének és időzónájának használata**. A panel ötpercenként ellenőrzi a Home Assistant idejét.

Ha az óra annyira pontatlan, hogy a panel nem tud biztonságos kapcsolatot létesíteni, előfordulhat, hogy kézzel kell beállítanod.

<a id="see-the-panels-live-log"></a>

## A panel élő naplójának megtekintése

- **Panel Assistant 1.1:** nyisd meg a Panel Assistant oldalsávjában az **Összes panel** oldalt, majd válaszd a **Naplók** lapot.
- **Panel Assistant 1.0:** használd a panel saját oldalán a **Naplók** lapot.

Az 1.1-es verzióban hagyd nyitva a lapot: ha nem állítasz be naplózási célt, csak addig jeleníti meg az érkező sorokat, amíg nyitva van. A Home Assistant újraindításakor a sorok törlődnek.

<a id="something-else"></a>

## Egyéb problémák

Kérj segítséget [az integráció hibajegyei között](https://github.com/panel-assistant/ha-integration/issues). Ha magával a panelalkalmazással van gond, a [ha-paneld hibajegyei között](https://github.com/panel-assistant/android/issues) kérdezz. Add meg a panel modelljét és az eszközoldalán látható verziót, és mellékeld az onnan letöltött diagnosztikát.

Közzététel előtt olvasd végig a diagnosztikát. Törölj mindent, ami azonosíthatja a panelt, a hálózatot vagy a Home Assistant beállításait.
