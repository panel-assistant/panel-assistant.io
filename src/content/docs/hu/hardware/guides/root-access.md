---
title: adb- és root-hozzáférés megszerzése
description: Hogyan szerezhetsz adb- és root-hozzáférést az egyes dokumentált fali paneleken, és mire használja a panelalkalmazás a root-jogosultságot.
sidebar:
  label: adb- és root-hozzáférés
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

A panelalkalmazás root-jogosultság nélkül is telepíthető és futtatható. A root teljes körű vezérlést biztosít az Android felett, amire a hagyományos alkalmazásoknak nincs lehetőségük. A [root-jogosultságot igénylő extra funkciókhoz](#what-root-is-for) nézd át az alábbi ellenőrzőlistát, majd kövesd a [paneled oldalán](#routes-by-panel) található útmutatót.

<a id="before-you-change-anything"></a>

## Mielőtt bármit módosítanál

:::caution
Győződj meg arról, hogy az adb megbízhatóan működik, mielőtt letiltod a gyártó kezdőképernyőjét (alkalmazásindítóját), beállításait vagy bármely más alkalmazását. Ellenkező esetben kizárhatod magad a panelből.
:::

- **Engedélyezd a számítógéped adb-kulcsát**, lehetőleg hálózati adb-kapcsolaton keresztül.
- **Gondoskodj róla, hogy továbbra is tudj navigálni.** Ha a panelen nincsenek gombok, használd a panelalkalmazás Vissza és Legutóbbi alkalmazások navigációs műveleteit.
- **A firmware módosítása előtt készíts biztonsági mentést.** Ha megszerezted a root-jogosultságot egy Tuya TPA10 vagy Electron WF1589T panelen, [készíts biztonsági mentést a firmware-ről](/hu/hardware/guides/firmware-backup-and-restore/). NSPanel Pro, Smatek S9E vagy Shelly esetén ehelyett olvasd el az [egyes panelekre vonatkozó megjegyzéseket](/hu/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Tudd, hogyan állíthatod helyre a panelt.** Ha a panel elakad, kövesd az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) című útmutatót.
- **Ha a panelen PIN-kód van beállítva, legyél a panelnél.** Egyes módszerekhez az `adb disable-verity` parancs szükséges, amely újraindítja a panelt. Az alkalmazások addig nem tudnak elindulni, amíg valaki meg nem adja a PIN-kódot.
- **Nézd át a [gyártói frissítéseket](/hu/hardware/firmware/#firmware-updates-and-capabilities), mielőtt telepíted vagy [szünetelteted őket](/hu/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Visszavonhatják a hozzáférést érintő módosításokat, de biztonsági hibákat is javíthatnak.

<a id="routes-by-panel"></a>

## Módszerek panelenként

- **[Sonoff NSPanel Pro](/hu/hardware/panels/sonoff/#gaining-adb-and-root-access)**: Az adb-hez nem kell jelszó. A `userdebug` build engedélyezi az `adb root` parancsot. A fejlesztői mód elérhetősége az eWeLink firmware-től függ.
- **[Tuya TPA10](/hu/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: az adb jelszóval védett. A tesztelt `2.6.8-beta.33` verzión USB-n keresztül használd a panel saját diagnosztikai alkalmazását. A rootjog (`su`) már elérhető. A tulajdonosok szerint a `2.9.604`, `3.0.605` és `3.6.023` verziókon nincs `su`.
- **[Electron WF1589T](/hu/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: A `userdebug` build engedélyezi az `adb root` parancsot. Az alkalmazás root-jogosultság nélkül is vezérli a LED-et.
- **[Electron WF2489T (ZHICAI SMT1019)](/hu/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: A kereskedelmi forgalomba kerülő gyári buildben nincs root-hozzáférés, a beszállító `userdebug` buildjében viszont van.
- **[SMT156](/hu/hardware/panels/electron/smt156/)**: A beszámolóban szereplő telepítésen nincs az alkalmazások számára használható `su`. Az USB-n keresztüli `adb root` parancsot, a gyártói mérnöki módot és a tartós feloldást még nem tesztelték.
- **[Smatek S9E](/hu/hardware/panels/smatek/s9e/)**: Egyes készülékeken már gyárilag fel van oldva a fejlesztői mód. Beszámolók szerint az 1.1.0-s firmware-en az alkalmazások is használhatják az `su` parancsot, de a hozzáférés készülékenként és firmware-enként eltér.
- **[Shelly Wall Display X2i](/hu/hardware/panels/shelly/wall-display-x2i/)**: A tesztelt 2.5.4-es gyári firmware-en az USB-hibakeresés a Beállítások alkalmazásban oldható fel. Nincs root-hozzáférés. A képernyő teljes kikapcsolásához és a relék vezérléséhez nincs is rá szükség.
- **[Egyéb Shelly Wall Display modellek](/hu/hardware/panels/shelly/)**: Még nem tesztelték őket. Ha sikerül adb-kapcsolatot létesítened, az `adb root` parancs működhet a régi firmware-en, amelyet `userdebug` alapbuildhez terveztek.

<a id="what-root-is-for"></a>

## Mire jó a root-jogosultság?

Az irányítópult, a szokásos érzékelők, a fényerő-szabályozás és a támogatott navigációs műveletek root-jogosultság nélkül is működnek. Paneltől függően a root-jogosultság a következőket is lehetővé teheti:

- **A LED, a gombok háttérvilágítása és a klímaérzékelők elérése**, ha az Android nem enged hozzáférést a hagyományos alkalmazásoknak.
- **A háttérvilágítás teljes kikapcsolása.** Root-jogosultság nélkül egyes paneleken csak nullára csökkenthető a fényerő.
- **A panel újraindítása az alkalmazásból és a CPU frekvenciaszabályozójának módosítása.** Root-jogosultság nélkül egyik sem működik.
- **Az Android zárolása az irányítópultra**, amely a Konfigurálás menüben állítható be.
- **A relék és a GPIO-vonalak elérése**, ha a panel csak root-jogosultsággal enged hozzáférést.

Root-jogosultság nélkül előfordulhat, hogy egyes vezérlők láthatók, de nem működnek.

<a id="potential-routes-on-other-firmware"></a>

## Lehetséges módszerek más firmware-verziókon

A [CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) a Linux kernel egyik hibája, amely egyelőre csak lehetséges kutatási irány. A Panel Assistant nem használja ki.

Önmagában a kernel verziójából nem derül ki, hogy a hiba kihasználható-e a paneled firmware-én. A [Meta Portal kutatási eredményei](/hu/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) felsorolják a beszámolókban szereplő buildeket és a korlátokat. Shelly paneleken és a javított gyártói buildeken nem igazolták a hiba kihasználhatóságát.
