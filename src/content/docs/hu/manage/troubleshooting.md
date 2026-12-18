---
title: Hibaelhárítás
description: A fali panelek leggyakoribb hibái és az első ellenőrzési lépések.
---

Kezdd a panel eszközoldalán a Home Assistantban. Itt állapotérzékelőt és letölthető diagnosztikát találsz. Az **Eszköz kezelőfelülete** (**Visit**) gomb a panel saját állapotoldalát nyitja meg. A panel `/diag` jelentéséből az alábbi kérdések legtöbbjére választ kaphatsz.

Ha valós időben szeretnéd látni, mi történik a panelen, az állapotoldal **Logs** (Naplók) lapján követheted a panelalkalmazás saját naplóját. A hozzáférési tokenek és a jelszavak ki vannak takarva. A Panel Assistant 1.1-ben az összes csatlakoztatott panel naplósorait egy listában láthatod. Ehhez nyisd meg a Panel Assistant oldalsávjában az **Összes panel** oldalt, majd válaszd a **Naplók** lapot. Panel, forrás (Alkalmazás, Rendszer vagy Böngészőkonzol) és minimális naplózási szint szerint szűrhetsz. Ha ugyanezen az oldalon a **Beállítások** lapon a cél **Kikapcsolva**, a **Naplók** lap csak addig jeleníti meg élőben az érkező sorokat, amíg nyitva van. A lap csak a memóriában tartja a sorokat, így a Home Assistant újraindításakor törlődnek. A kiválasztott cél saját másolatot őrizhet meg.

![A panel webes felületének Naplók lapja a panelalkalmazás élő naplójával, szűrőmezővel, valamint a követés és a szüneteltetés vezérlőivel](/screenshots/ui-logs-dark.png)

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Az irányítópult üres, hiányosan jelenik meg, vagy tele van szkripthibákkal

Először a rendszer-WebView-t ellenőrizd. Az elavult WebView messze a leggyakoribb oka az első indításkor jelentkező hibáknak. Pontosan ilyen tüneteket okozhat, így könnyű a panelalkalmazás hibájának hinni. [A rendszer-WebView frissítése](/hu/hardware/guides/update-the-webview/) útmutató megmutatja, melyik panelen hogyan lehet frissíteni.

Ha a WebView naprakész, az [indítás és helyreállítás](/hu/manage/built-in-renderer/#startup-and-recovery) szakaszban megtalálod, mit tesz a panel, ha az irányítópult nem töltődik be, és hogyan derítheted ki az okát.

<a id="the-dashboard-is-slow"></a>

## Lassú az irányítópult

A sebességet a panel és maga az irányítópult is befolyásolja. A [Teljesítmény](/hu/manage/performance/) leírja, mit mérhetsz a panel állapotoldalán, és mi szokott segíteni. A [hardverleírás](/hu/hardware/) teljesítmény szerint rangsorolja a támogatott paneleket, így felmérheted, hogy elbír-e a paneled az irányítópulttal.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- és Let's Encrypt-tanúsítványhibák

Ha a Home Assistant asztali böngészőben betöltődik HTTPS-en, a falipanel viszont nem megbízható tanúsítványt jelez, ellenőrizd, melyik Let's Encrypt-gyökértanúsítványra vezeti vissza a tanúsítványláncot a fordított proxy. Vesd össze az alábbi gyökértanúsítványokkal. A Panel Assistant 1.1-ben a panel `/diag` jelentésének `[tls-trust]` sora mutatja, hogy ezek közül melyekben bízik meg a panel.

- **ISRG Root X1 (`6187b673.0`):** minden archivált teljes falipanel-ROM Android-rendszerszintű tanúsítványtára tartalmazza. A szokásos Let's Encrypt RSA-láncokat és az alapértelmezett, X1-re visszavezethető ECDSA-tanúsítványokat ezek a panelek külön beállítás nélkül elfogadják.
- **ISRG Root X2 (`8794b4e3.0`):** az archivált teljes falipanel-ROM-ok közül csak az Android 14-es panelek (például a Sunworld P76S01 és a ZHICAI SMT1019) és a Shelly Wall Display 2.8.5-ös vagy újabb firmware-ének rendszerszintű tanúsítványtára tartalmazza. A többi archivált Android 8.1-es, 9-es, 10-es és 11-es panelen nincs jelen.

Ha az asztali böngésző elfogadja a Let's Encrypt-tanúsítványt, de az `ISRG Root X2` nélküli panel TLS-ellenőrzése sikertelen, nézd meg, hogy a proxy kizárólag ECDSA-alapú `ISRG Root X2` láncot küld-e az `ISRG Root X1` keresztaláírása nélkül. Állítsd be a fordított proxyt vagy az ACME-klienst az alapértelmezett, `ISRG Root X1`-re visszavezethető tanúsítvány használatára. Így minden panel ellenőrizheti a teljes láncot a TLS-ellenőrzés gyengítése nélkül.

<a id="the-installer-cannot-reach-the-panel"></a>

## A telepítő nem éri el a panelt

Hálózati telepítésnél ellenőrizd a panel címét, valamint azt, hogy a panel saját beállításaiban továbbra is be van-e kapcsolva a hálózati hibakeresés (hálózati ADB, 5555-ös TCP-port). Egyes panelek ezt újraindítás után kikapcsolják. Ha a panel engedélyt kér, hagyd jóvá a kérést a képernyőjén. USB-s telepítésnél használj Chromium-alapú böngészőt, csatlakoztasd a kábelt ahhoz a számítógéphez, amelyen a böngésző fut, és ellenőrizd, hogy be van-e kapcsolva az USB-hibakeresés. A fejlesztői beállítások megnyitása és a hibakeresés bekapcsolása modellenként eltér. A lépéseket [A panel előkészítése](/hu/install/prepare-a-panel/) útmutató és a [hardveroldalak](/hu/hardware/) ismertetik. Ha a panel nem fogadja a hálózati kapcsolatot, [telepíts USB-n keresztül](/hu/install/install-over-usb/). Ehhez a panelen nem szükséges a hálózati ADB. A böngésző a Home Assistantból kapja meg az ellenőrzött kiadást, ezért maradjon hozzá csatlakoztatva.

<a id="a-network-install-stopped-partway"></a>

## A hálózati telepítés megszakadt

Ha a Home Assistant leállít egy hálózati telepítést, az üzenetből megtudhatod, meddig jutott. Keresd meg lent a saját üzenetednek megfelelő részt. Egyik esetben se távolítsd el a Panel Assistant alkalmazást, ne töröld az adatait, és ne állítsd alaphelyzetbe a panelt. A panel jelenlegi állapotából állapítható meg, hol akadt el a telepítés.

Ahol az alábbi lépések az integráció ismételt hozzáadását írják elő, előbb ellenőrizd, hogy a panel szerepel-e már benne. Ha egy már hozzáadott panelnél a frissítések engedélyezése közben kaptad az üzenetet a **Konfigurálás** menüben vagy egy javításban, ugyanott próbálkozz újra. Az integrációt ilyenkor ne add hozzá ismét.

<a id="no-apk-was-installed"></a>

### Nem települt APK

<span lang="en">If the message says that no APK was installed or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address.</span> A Home Assistant újra ellenőrzi a panelt, mielőtt bármit módosítana. Ha a telepítés másodszor is ugyanott áll le, nézd meg a panelt. Ha rajta van a Panel Assistant, kövesd a következő szakasz lépéseit.

<a id="installed-but-not-started-or-checked"></a>

### Az alkalmazás települt, de nem indult el, vagy az ellenőrzés nem sikerült

Ha az üzenet szerint az APK települt, de a Panel Assistant nem indult el vagy nem ment át az ellenőrzésen, az alkalmazás már a panelen van. Csak az utolsó lépés maradt hátra. Nyisd meg a Panel Assistantot a panel alkalmazáslistájából, és várd meg, amíg megjelenik a beállítóképernyője. Ezután add hozzá újra a Panel Assistant integrációt ugyanazzal a címmel. Ha az alkalmazás válaszol, a Home Assistant felajánlja a csatlakoztatását („A Panel Assistant telepítve van, de még nincs csatlakoztatva”), és nem telepít semmit. <span lang="en">If Home Assistant says the installed app is not the release you chose, choose the version that is installed, which the panel's Android Settings show under Apps › Panel Assistant.</span> Ha a Panel Assistant nem nyílik meg, vagy a beállítóképernyője nem jelenik meg, ne indíts újabb automatikus telepítést. Kérj segítséget a következő szakasz szerint.

<a id="the-install-may-have-changed-the-panel"></a>

### Lehet, hogy a telepítés módosította a panelt

Ha az üzenet szerint a telepítő ismeretlen eredménnyel állt le, a telepítés módosíthatta a panelt, a Home Assistant nem tudta ellenőrizni az eredményt, vagy nem tudta igazolni, hogy biztonságos a folytatás, akkor a Home Assistant nem tudta megállapítani, meddig jutott a telepítés. Ilyen esetben leállítja a folyamatot. Még ne próbáld újra az automatikus telepítést. Először nézd meg a panelt. Ha a Panel Assistant beállítóképernyője vagy az irányítópult látható, vagy az alkalmazást meg tudod nyitni a panel alkalmazáslistájából, a csatlakoztatáshoz kövesd az előző szakasz lépéseit. Ha a Panel Assistant nincs a panelen, kérj segítséget [az integráció hibajegyei között](https://github.com/panel-assistant/ha-integration/issues). Add meg a panel modelljét, a választott verziót, a teljes hibaüzenetet és a telepítéshez tartozó Home Assistant-naplósorokat. A naplóban a `panel_assistant` kifejezésre keress.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## A panel hardvere nem jelenik meg a Home Assistantban

Ha egyes entitások megjelennek, mások pedig hiányoznak, azt általában a modell hardverprofilja magyarázza. A [hardveroldalak](/hu/hardware/) felsorolják, hogy az egyes panelek mit tesznek elérhetővé.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## A panel képernyője elsötétült vagy lefagyott egy alkalmazás

A legtöbb falipanelen nincs fizikai hangerő- vagy bekapcsológomb, így a szokásos androidos helyreállítási tanácsok nem használhatók. Az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) az elektromos biztonsággal és az adatvesztés nélküli javítással kezdődik, majd panelenként ismerteti a gyártói helyreállítást.

## A panel órája vagy időzónája pontatlan

A Panel Assistant 1.1-ben az 1.1-es panelalkalmazással **A Home Assistant idejének és időzónájának használata** alapból be van kapcsolva. A panel ötpercenként ellenőrzi a Home Assistant idejét a meglévő kapcsolaton keresztül, és módosítja az órát és az időzónát, ha a készülék engedi. Ha az óra jelentősen eltér, vagy a panel nem tudja javítani az időzóna-eltérést, figyelmeztetést jelenít meg. Az Android automatikus időbeállításai és az általad megadott NTP-kiszolgáló megmaradnak. Ha az idő kezelését az Androidra bíznád, kapcsold ki a beállítást. Ha az óra annyira pontatlan, hogy a panel nem tud biztonságos kapcsolatot létesíteni, előfordulhat, hogy kézzel kell beállítanod.

<a id="something-else"></a>

## Egyéb problémák

Ha ezen a webhelyen és a hivatkozott dokumentációban sem találod a választ, kérj segítséget [az integráció hibajegyei között](https://github.com/panel-assistant/ha-integration/issues). Ha magával a panelalkalmazással van gond, a [ha-paneld hibajegyei között](https://github.com/panel-assistant/android/issues) kérdezz. Add meg a panel modelljét és az eszközoldalán látható verziót, és mellékeld a letöltött diagnosztikát. A diagnosztikából a rendszer már kitakarta az érzékeny adatokat, de nyilvános közzététel előtt olvasd végig, és töröld, ami még azonosíthatja a panelt, a hálózatot vagy a Home Assistant beállításait.
