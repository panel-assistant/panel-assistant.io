---
title: Firmware
description: Böngéssz a nyilvántartott Sonoff-, Shelly- és Meta Portal-firmware-buildek között modell és verzió szerint, rögzített elérhetőségi adatokkal és archívumhivatkozásokkal.
sidebar:
  label: Áttekintés
  order: 0
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

A falipanelek gyártói alig tesznek közzé információt a firmware-eikről. A letöltési URL-ek nincsenek felsorolva, előzetes jelzés nélkül változnak, és egy újabb kiadás megjelenésekor eltűnnek; gyakran kiadási megjegyzések sincsenek. A firmware-nyilvántartás rögzíti a megtalált buildeket, hogy egy ismert build a gyártói eltávolítás után is megkereshető, ellenőrizhető és – ha archiválták – visszaszerezhető legyen.

Ha szeretnél segíteni egy még nem támogatott panel támogatásának hozzáadásában, a [Firmware-mentés beküldése](/hu/hardware/firmware/submit/) útmutató alapján ADB-n keresztül, csak olvasással gyűjthetsz, majd az azonosítók kitakarása után megoszthatsz egy mentést.

<span id="what-the-index-records"></span>

## Mit rögzít a nyilvántartás?

A nyilvántartás minden firmware-objektum modelljét, verzióját, letöltési URL-jét és méretét rögzíti, az elérhetőségi ellenőrzésekkel és a Wayback-mentésekkel együtt, ahol ilyen adat szerepel. [Böngészd az összes nyilvántartott buildet modell és verzió szerint](/hu/hardware/firmware/builds/). A [forrásadatfájlok](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) a Sonoff és a Shelly katalógusadatait kézzel ellenőrzött Meta Portal-csomagmetaadatokkal egyesítik. A napi URL-figyelő a Sonoff és a Shelly elérhetőségi előzményeit biztosítja.

:::note
A nyilvántartás csak a megtalált buildeket sorolja fel. Egy hiányzó bejegyzésből nem állapítható meg, hogy a gyártó kiadta-e az adott buildet.
:::

<span id="firmware-by-vendor"></span>

## Firmware gyártónként

:::danger[Shelly Wall Display: maradj a 2.8.5-ös vagy korábbi firmware-nél]
**Ne frissítsd az újabb Shelly Wall Display modelleket (X2i, XL, X1i, U1 vagy D1) a 2.8.6-os vagy 2.8.7-es firmware-re, amíg a kompatibilitásukat nem igazolták.** A WallDisplayV2 modelleken a 2.8.6-os firmware megszünteti az eszköztulajdonosi zárolás modellfüggő kivételét, és az `ACTION_PREFERRED_ACTIVITY_CHANGED` eseményt figyelő mechanizmust vezet be, amely feltétel nélkül visszaállítja a Shelly Stargate alkalmazásindítóját tartósan előnyben részesített HOME alkalmazásként, valahányszor fut a Stargate fő tevékenysége vagy megváltozik a HOME alkalmazás (az 1. generációs `WallDisplay` egy művelet nélküli `DeviceAdminBridge` csonkot fordít le, és kihagyja a `ShellyDeviceAdminReceiver` és `PreferredActivityReceiver` összetevőket, így nem kényszeríti ki ezt a HOME zárolást); a 2.8.6-os firmware eltávolítja az **Összes frissítés eltávolítása** menüpontot is. A 2.8.7-es firmware megtartja ezt a zárolást. Lásd a [Shelly Wall Display firmware-figyelmeztetését](/hu/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/hu/hardware/firmware/nspanel-pro/): a CoolKit CDN URL-sémája, az URL ellenőrzése, a frissítési útvonal és a hardveren ellenőrzött firmware-írási eljárás. A [86P és 120P buildjei](/hu/hardware/firmware/builds/) külön szerepelnek.
- Shelly Wall Display: az OTA-ágakat, frissítési végpontokat és fájlformátumot a [Shelly Wall Display termékcsalád oldala](/hu/hardware/panels/shelly/#firmware-ota-mechanism) ismerteti. A [buildnyilvántartás](/hu/hardware/firmware/builds/) minden dokumentált modellhez hozzárendeli a közös OTA-ágakat.
- [Meta Portal](/hu/hardware/panels/meta/): a [buildnyilvántartás](/hu/hardware/firmware/builds/) kézzel ellenőrzött csomagmetaadatokat és az archivált gyártói letöltésekre mutató hivatkozásokat tartalmaz.
- Smatek S9E: a két elemzett gyári rendszerképet és különbségeiket a [Smatek S9E](/hu/hardware/panels/smatek/s9e/#firmware-versions) oldala ismerteti.

Mielőtt bármely panelen firmware-t cserélsz, olvasd el a [Firmware biztonsági mentése és visszaállítása](/hu/hardware/guides/firmware-backup-and-restore/) útmutatót.

<span id="firmware-updates-and-capabilities"></span>

## Firmware-frissítések és képességek

A Panel Assistant az új panelcsaládok és gyártói firmware-kiadások értékelésekor a biztonsági javításokat és a tulajdonos számára hasznos hozzáférést egyaránt figyelembe veszi, beleértve a lehetséges [CVE-2026-43499 hozzáférési módokat](/hu/hardware/guides/root-access/#potential-routes-on-other-firmware). Egy letöltés nyilvántartása önmagában nem bizonyítja, hogy a buildet értékelték.

Ha ellenőrzötten kiderül, hogy egy frissítés olyan hozzáférést zár le, amely hasznos Panel Assistant-funkciót biztosít, a modell útmutatójának meg kell neveznie a pontos működő és érintett buildeket, az elvesző képességet, a régebbi build megtartásának biztonsági következményét és az elérhető helyreállítási módot. Ezután javasolható az adott frissítés halasztása, ha az adott összeállításban a képesség előnye indokolja a biztonsági kompromisszumot. Ez nem ajánlás minden sérülékeny firmware megtartására vagy egy panel korábbi verzióra visszaállítására.

Döntés előtt ellenőrizd a pontos modelledet és buildedet az útmutató alapján. Az upstream Linux javítása nem bizonyítja, hogy azt a gyártó is kiadta; a változatlan kernelverzió nem bizonyítja a javítás hiányát. Ellenőrzött, buildspecifikus bizonyíték nélkül a képességek megőrzését és a sérülékenységi állapotot is tekintsd ismeretlennek.
