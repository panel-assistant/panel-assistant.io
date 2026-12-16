---
title: Referencia
description: A panelalkalmazás műszaki dokumentációja a Home Assistant-entitásokról, az eszközprofilokról, a biztonságról és az alkalmazás összeállításáról.
sidebar:
  label: Áttekintés
  order: 0
---

Ezek az oldalak a panelalkalmazás belső működését mutatják be. Ismertetik az interfészeit, a panelmodelleket leíró profilformátumot, valamint a mögöttük álló biztonsági döntéseket. A Panel Assistant telepítéséhez és használatához ezekre az ismeretekre nincs szükség.

<a id="interfaces"></a>

## Interfészek

- [Vezérlés és Home Assistant](/hu/reference/api/) – a panel automatizálására szolgáló entitások és szolgáltatások, valamint a panel HTTP-portján elérhető oldalak és végpontok. Az alapértelmezett port 8888.
- [Biztonsági modell](/hu/reference/security/) – a bizalmi modell, a támadási felület és a kapcsolódó döntések.

<a id="device-profiles"></a>

## Eszközprofilok

- [Futásidejű panelprofilok](/hu/reference/profiles/) – mi a profil, hogyan írható meg, tesztelhető és aktiválható.
- [Profilformátum és kompatibilitás](/hu/reference/profiles/format/) – a 2-es séma összes mezőjének leírása.
- [Profilok tesztelése és hibakeresése](/hu/reference/profiles/testing/) – a hardver tesztelése lépésenként és a helyreállítás menete.
- [Profilok megosztása és beküldése](/hu/reference/profiles/sharing/) – az eredet, a biztonságos megosztás és az alkalmazásba csomagolás követelményei.
- [Az eszközprofilok felépítése](/hu/reference/profiles/architecture/) – hogyan keresi ki és egyezteti az alkalmazás a profilokat, majd hogyan aktiválja a kiválasztott profilt.
- [Közösségi panelprofilok](/hu/reference/profiles/community/) – olyan panelekhez, amelyekhez az alkalmazás nem mellékel profilt.
  - [Echo Show 5 Gen 2 (LineageOS)](/hu/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/hu/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/hu/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 és 10](/hu/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/hu/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/hu/reference/profiles/community/sunworld-yc-sm55p/)

<a id="the-code"></a>

## Forráskód

- [Fejlesztői környezet](/hu/reference/development-environment/) – az eszközlánc, az összeállító szkriptek és a fork aláírásához szükséges tudnivalók.
- [A forráskód bemutatása a DeepWikin](https://deepwiki.com/panel-assistant/android) – útmutató a ha-paneld forrásához.
