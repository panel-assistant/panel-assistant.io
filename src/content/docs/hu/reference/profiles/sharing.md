---
title: Profilok megosztása és beküldése
description: Közösségi panelprofil összeállítása, ellenőrzése és biztonságos megosztása, valamint az alkalmazásba való felvétel feltételei.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

A futásidejű profilokkal úgy lehet paneltámogatást megosztani, hogy nem kell minden felhasználónak lefordítania a ha-paneld-t. Ettől egy megosztott fájl még nem válik hivatalosan támogatott profillá. A közösségi kísérletezés maradjon egyszerű, de az eredet, a bizonyítékok és az érettség legyen jól látható.

<a id="community-and-curated-profiles"></a>

## Közösségi és felülvizsgált beépített profilok

A **közösségi profilt** a projekttől függetlenül készítik és osztják meg. A panel rendszergazdája tudatosan telepíti. Használhatja a teljes nyilvános profilsémát és a beépített illesztőprogramok katalógusát. Közzététele egy hibajegyben, fórumbejegyzésben vagy külső tárolóban nem jelent projektbeli támogatást vagy biztonsági jóváhagyást.

A **beépített, felülvizsgált profil** a ha-paneld részeként érkezik. A telepített alkalmazásban változtathatatlan, és a projekt kiadási, felülvizsgálati, tesztelési és dokumentációs szabályait követi. A felhasználó exportálhatja vagy készíthet róla helyi másolatot. A helyi módosítás nem írja át a beépített forrást.

A közösségi profil felvétele a beépített profilok közé külön döntés. A népszerűség vagy az érvényes séma önmagában nem elegendő. Ellenőrizhető bizonyíték kell az illesztéshez, a futáskor nem vizsgálható hardverjellemzőkhöz, az emelt jogosultságú útvonalakhoz, a firmware-lefedettséghez és a funkciók biztonságos korlátozásához.

<a id="metadata-and-provenance"></a>

## Metaadatok és eredet

Megosztás előtt töltsd ki a profil metaadatait:

- állandó profilazonosító és tartalmi verzió,
- olvasható panelcsalád vagy modellnév,
- szerző vagy karbantartó szervezet,
- a frissítések és bizonyítékok forrása vagy honlapja,
- opcionális termék-, gyártói, közösségi vagy műszaki hivatkozások, a cél gépnevével együtt megjelenítve,
- továbbterjesztést megengedő licenc,
- érettség, például vázlat, kísérleti vagy igazolt,
- a tesztelt pontos modellek, Android-buildek és firmware-verziók,
- fontos, nem tesztelt változatok,
- korlátozások, csökkentett képességek és helyreállítási megjegyzések,
- források a futáskor nem ellenőrizhető hardverjellemzőkhöz.

A **draft** (vázlat) jelölést használd, ha a fájl főleg a Generic profilból vagy firmware-adatokból, illetve termékoldalakról készült. Az **experimental** (kísérleti) jelölést akkor használd, ha hardveren már aktiválták, de fontos kezelőszervek vagy firmware-változatok teszteletlenek. A **verified** (igazolt) jelöléshez a megadott hardveren ki kell próbálni az állított működést, és bizonyítani kell a visszagörgetést vagy helyreállítást. Ezek a címkék a bizonyítékokról szólnak, nem a kódaláírásba vetett bizalomról.

A feltételezéseket korlátozásként rögzítsd, ne működő képességként. Például ha a kernel konfigurációjában szerepel egy érzékelő illesztőprogramja, az nem bizonyítja, hogy az érzékelő be van szerelve, be van kötve, elérhető az Androidból vagy használható a ha-paneld számára.

A profil hivatkozásai tájékozódásra szolgálnak. Nem futtatható beállítások és nem jelentenek jóváhagyást. HTTPS-t kell használniuk, és csak akkor nyílnak meg, ha a rendszergazda kiválasztja őket. A ha-paneld ezekről az URL-ekről nem tölt le távoli képeket, metaadatokat, szkripteket vagy profilfrissítéseket. A profil hivatalos forrását a `metadata.source` mezőben, a további termék-, gyártói, Wikipédia-, tároló- vagy műszaki hivatkozásokat a `metadata.links` mezőben add meg.

<a id="what-to-share"></a>

## Mit érdemes megosztani?

Egy közösségi profilhoz általában elég:

1. az exportált YAML-verzió,
2. rövid README vagy bejegyzés a tesztelt hardver és firmware megnevezésével,
3. érzékeny adatoktól megtisztított passzív diagnosztika,
4. a [Tesztelés és hibaelhárítás](/hu/reference/profiles/testing/) szakaszainak eredménye,
5. forráshivatkozások a nem magától értetődő tényekhez,
6. ismert helyreállítási lépések és korlátozások.

A profilba ne ágyazz APK-t, natív könyvtárat, shellszkriptet, firmware-fájlt, hitelesítő adatot vagy privát diagnosztikai archívumot. Új illesztőprogramot külön küldj be a ha-paneldhez. A profil csak akkor követelje meg, amikor a megvalósítás már megjelent egy kiadott alaprendszerben.

<a id="safe-exchange"></a>

## Biztonságos megosztás és átvétel

A profilt olyan konfigurációként vizsgáld át, amelynek a hardveren is következménye van.

- Olvasd el az illesztési szabályokat, és ellenőrizd, hogy a készülékedet azonosítják, nem csupán a SoC-ját.
- Nézd át az egyes illesztőprogramokat és a szükséges jogosultságokat.
- Ellenőrizd a fájlrendszer- és eszközútvonalakat, a csomagajánlásokat és az alaprendszer által kezelt frissítőcsomag-azonosítókat.
- Ellenőrizd a szerzőt, a forrást, a licencet és a közzétevőtől kapott fájlkivonatot.
- Mentés vagy hozzárendelés előtt a célpanelen nézd meg az előnézetet, ellenőrizd a jelöltet és hasonlítsd össze az aktív verzióval.
- A kiadott 1.0-s <span lang="en">**Profile**</span> (Profil) lapon mentsd helyben, majd csak az átvizsgált pontos verziót aktiváld.
- A kompatibilis Panel Assistant 1.1-es fejlesztői összeállításában válaszd az **Összes panel** → **Profilok** menüpontot, a célpanelt az **Ellenőrzés ezen a panelen** mezőben, majd az **Ellenőrzés** műveletet. A **Profil mentése** a könyvtári tartalmat tárolja. Egy megosztott profil frissítésének mentése automatikusan frissítheti a hozzárendelt paneleket. Az offline panelek újracsatlakozáskor frissülhetnek. Az első, helyszínen felügyelt próbához önálló profilt és egyetlen panelre szóló, kifejezett hozzárendelést használj.
- Tarts meg egy igazoltan működő visszagörgetési verziót, és ellenőrizd, hogy a központi hozzárendelés vagy alapértelmezés engedi a kívánt helyreállítást.

A szerző külön közzétett aláírása segíthet igazolni az eredetet. A ha-paneld nem tekinti jogosultságnak, és nem engedi vele megkerülni az ellenőrzést, a hozzáférési próbát vagy az aktiválás jóváhagyását. Az aláírás hiánya önmagában nem jelent rosszindulatot. Egy aláírt fájl sem feltétlenül megfelelő a pontos hardveredhez.

<a id="privacy-and-redaction"></a>

## Adatvédelem és kitakarás

Mielőtt egy profilt vagy diagnosztikai jelentést nyilvánosan csatolsz, távolítsd el:

- a panelneveket, panelazonosítókat és helyiségneveket,
- az IP- és MAC-címeket, valamint a globálisan útválasztható IPv6-címeket,
- a Wi-Fi SSID-ket és hitelesítő adatokat,
- az MQTT-gépneveket, felhasználóneveket és jelszavakat,
- a Home Assistant URL-jeit, tokenjeit, az entitások állapotát és az irányítópult tartalmát,
- a privát csomag- és alkalmazásadatokat,
- az egyedi sorozatszámokat és gyártói azonosítókat, kivéve ha feltétlenül szükségesek, és tudatosan teszed közzé őket.

Az illesztéshez jellemzően a buildmodell, a buildeszköz, az Android-verzió, az ABI, a gyártói termékverzió és a szűk körű hardverútvonalak hasznosak. A program által már megtisztított jelentést is nézd át közzététel előtt.

<a id="requirements-for-a-bundled-contribution"></a>

## A beépítés feltételei

Beépítési javaslatnál az összes közösségi profilanyag mellett add meg:

- a pontos találatokat előnyben részesítő illesztési tesztadatokat valódi találatokkal és majdnem illeszkedő esetekkel,
- a séma és a profilok közötti képességinvariánsok tesztlefedettségét,
- bizonyítékot minden emelt jogosultságú útvonalra, kiválasztott alaprendszerhez tartozó frissítőcsomagra és futáskor nem ellenőrizhető hardverjellemzőre,
- ellenőrzést minden állított firmware-családon, vagy a külön változatok és korlátok megadását, ha a lefedettség nem teljes,
- helyszíni tesztet a látható hardverműködéshez, a visszagörgetéshez és annak igazolásához, hogy a panel nem maradhat elsötétítve és használhatatlanul,
- nyilvános hardveroldalt a SoC és az ABI, a kijelző, az érzékelők, a LED-ek, relék, gombok és rádiók, a hozzáférés és a telepítési mód leírásával,
- a támogatott hardverek jegyzékének és mindkét panelhardver-hibajegysablon listájának frissítését,
- az újraterjesztés jogi feltételeinek megfelelő nyilvános firmware-beszerzési vagy archiválási adatokat, a firmware-fájlok hozzáadása nélkül,
- kiadási megjegyzést a beállításokra gyakorolt hatásról és a meglévő telepítések esetleges teendőiről.

A projekt egy hasznos profilt is közösségi vagy kísérleti szinten tarthat, amíg nincs fizikai bizonyíték. A Generic óvatos működése jobb, mint alaptalan feltételezéseket beépíteni.

<a id="maintaining-a-shared-profile"></a>

## Megosztott profil karbantartása

A közzétett kiadások maradjanak változtathatatlanok. Változáskor adj ki új tartalmi verziót, a régi fájlokat és kivonatokat pedig őrizd meg, hogy a felhasználók megismételhessenek egy működő telepítést. Jól láthatóan írd le az illesztés, az illesztőprogramok, a jogosultságok és az alapértelmezések változásait. A csak metaadatokat érintő javítások legyenek megkülönböztethetők a működésbeli módosításoktól.

Tesztelj a legrégebbi támogatottnak állított ha-paneld-verzióval, és az alaprendszer sémájának vagy illesztőprogramjainak változása után ellenőrizz újra. Ha leáll a karbantartás, jelezd a forrás metaadataiban, és szűkítsd a tesztelt firmware-tartományt, hogy a profil ne sugalljon folyamatos kompatibilitást.
