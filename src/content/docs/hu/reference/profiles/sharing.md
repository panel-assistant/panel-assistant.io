---
title: Profilok megosztása és beküldése
description: Hogyan oszthatsz meg egy panelprofilt, hogyan ellenőrizheted használat előtt, és hogyan javasolhatod a felvételét a panelalkalmazásba.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Profil megosztása

1. Szerezd be a megosztani kívánt verzió teljes YAML-szövegét:
   - Az 1.0-s verzióban a **Profil** lapon válaszd az **Exportálás** lehetőséget.
   - A Panel Assistant 1.1-ben nyisd meg a profilt az **Összes panel** → **Profilok** menüpontban, és másold ki a teljes szöveget.
2. [Töltsd ki a metaadatokat](#metadata-to-fill-in).
3. Írj rövid README-fájlt vagy bejegyzést a tesztelt hardver és firmware megnevezésével.
4. Mellékeld a [tesztelés egyes szakaszainak eredményeit](/hu/reference/profiles/testing/) és az érzékeny adatoktól megtisztított passzív diagnosztikát. Nézd meg, [mit kell rögzíteni](/hu/reference/profiles/testing/#what-to-record).
5. Közzététel előtt minden fájlból [távolítsd el a privát adatokat](#privacy-and-redaction).

A profilba ne ágyazz APK-t, natív könyvtárat, shellszkriptet, bináris firmware-fájlt, hitelesítő adatot vagy privát diagnosztikai archívumot. Az új illesztőprogramot külön küldd be a ha-paneld panelalkalmazáshoz. A profil akkor követelheti meg, ha már szerepel egy kiadott verzióban.

<a id="privacy-and-redaction"></a>

## Adatvédelem és kitakarás

Távolítsd el:

- a panelneveket, panelazonosítókat és helyiségneveket,
- az IP-címeket, köztük a nyilvános IPv6-címeket, valamint a MAC-címeket,
- a Wi-Fi SSID-ket és hitelesítő adatokat,
- az MQTT-gépneveket, felhasználóneveket és jelszavakat,
- a Home Assistant URL-jeit, tokenjeit, az entitások állapotát és az irányítópult tartalmát,
- a privát csomag- és alkalmazásadatokat,
- az egyetlen eszközre jellemző sorozatszámokat és gyártói azonosítókat, kivéve ha feltétlenül szükségesek, és tudatosan teszed közzé őket.

Tartsd meg a buildben megadott modell- és eszköznevet, az Android-verziót, az ABI-t, a gyártói termékverziót és a hardverútvonalakat. Ezek általában segítik az illesztést. Közzététel előtt a már megtisztított jelentést is nézd át.

<a id="check-a-profile-before-you-use-it"></a>

## Profil ellenőrzése használat előtt

Attól, hogy valaki közzétett egy profilt, a projekt még nem támogatja és nem is ajánlja azt. Az aláírás nem igazolja, hogy a profil megfelel a panelednek. Az olyan érettségi címkék, mint a `verified`, a tesztelés bizonyítékait jelzik, és nem minősülnek megbízható aláírásnak.

1. Ellenőrizd, hogy az [illesztési szabályok](/hu/reference/profiles/format/#match) a készülékedet azonosítják, nem csupán a chipjét (SoC).
2. Nézd át az [illesztőprogramokat](/hu/reference/profiles/format/#capabilities-and-compiled-drivers), a szükséges jogosultságokat, a fájlrendszer- és eszközútvonalakat, a csomagajánlásokat és az alaprendszer által kezelt frissítőcsomagok azonosítóit.
3. Ellenőrizd a szerzőt, a forrást, a licencet és a közzétevőtől kapott fájlkivonatot.
4. Őrizz meg egy igazoltan működő verziót, és ellenőrizd, hogy a központilag kezelt hozzárendelés vagy alapértelmezés lehetővé teszi a visszaállítást erre a verzióra.
5. A célpanelen nézd meg a profil előnézetét, ellenőrizd az érvényességét, és hasonlítsd össze az aktív verzióval.
6. Az alábbiak szerint mentsd és használd a profilt. Az első tesztnél legyen valaki a panelnél.

A [közösségi profil kipróbálásának lépései](/hu/reference/profiles/community/#trying-a-community-profile-safely) bemutatják, hogyan töltheted be a fájlt, és hogyan térhetsz vissza a korábbi verzióhoz.

**Az 1.0-s verzióban:** a **Profil** lapon mentsd helyben a profilt, és csak azt a verziót aktiváld, amelyet átvizsgáltál.

**A Panel Assistant 1.1-ben, az 1.1-es panelalkalmazással:**

1. Nyisd meg az **Összes panel** → **Profilok** menüpontot, válaszd ki a célpanelt az **Ellenőrzés ezen a panelen** mezőben, majd válaszd az **Ellenőrzés** lehetőséget.
2. Az első teszthez válaszd az **Új profil** vagy a **Másolat szerkesztése** lehetőséget. Egy megosztott profil frissítésének mentése automatikusan frissítheti a hozzárendelt paneleket, köztük az offline paneleket is, amikor újracsatlakoznak.
3. Válaszd a **Profil mentése** lehetőséget, majd rendeld hozzá a profilt ehhez az egy panelhez.

<a id="metadata-to-fill-in"></a>

## Kitöltendő metaadatok

- állandó profilazonosító és a profil tartalmi verziója,
- a panelcsalád és a modell közérthető megnevezése,
- szerző vagy karbantartó szervezet,
- `metadata.source`: a profil honlapja,
- `metadata.links`: opcionális termék-, gyártói, közösségi vagy referenciaoldalak,
- továbbterjesztést megengedő licenc,
- érettség az alábbi táblázat szerint,
- a tesztelt pontos modellek, Android-buildek és firmware-verziók, valamint a fontos, nem tesztelt változatok,
- korlátozások, csökkentett képességek és helyreállítási megjegyzések,
- források a nem magától értetődő vagy futáskor nem ellenőrizhető hardverjellemzőkhöz.

A hivatkozásoknak HTTPS-t kell használniuk. A pontos mezőket a [formátum leírása](/hu/reference/profiles/format/#metadata-and-requires) sorolja fel.

| Érettség       | Mikor használd?                                                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | A fájl főleg a [Generic](/hu/reference/profiles/#starting-from-generic) profilból, firmware-adatokból vagy kereskedelmi termékinformációkból készült. |
| `experimental` | A profil már futott hardveren, de fontos kezelőszervek vagy firmware-változatok még nincsenek ellenőrizve.                                            |
| `verified`     | A leírt működést kipróbálták a megadott hardveren, és bizonyíték van a korábbi verzióra való visszaállításra és a helyreállításra is.                 |

A feltételezéseket mindig korlátozásként rögzítsd, soha ne képességként.

<a id="propose-a-profile-for-the-panel-app"></a>

## Profil beküldése a panelalkalmazásba való felvételre

A beépített profil a ha-paneld részeként érkezik, és a telepített alkalmazásban nem szerkeszthető. A népszerűség vagy az érvényes fájl önmagában nem elegendő. Mellékelj mindent, amit [megosztáskor](#share-your-profile) is megadnál, továbbá:

- illesztési tesztadatokat egyező és majdnem egyező esetekkel annak igazolására, hogy a pontos egyezés elsőbbséget élvez a tágabb egyezéssel szemben,
- a sémát és a képességekre vonatkozó, minden profilban érvényes szabályokat lefedő teszteket,
- bizonyítékot minden emelt jogosultságú útvonalra, az alaprendszer által kezelt minden kiválasztott frissítőcsomagra és minden olyan hardverjellemzőre, amelyet az alkalmazás nem tud felismerni,
- bizonyítékot arra, hogy a profil csökkentett funkcionalitással is biztonságosan működik,
- ellenőrzési eredményeket minden támogatottnak jelölt firmware-családra, vagy hiányos lefedettség esetén a változatok vagy korlátozások pontos megnevezését,
- helyszíni felügyelettel végzett teszteket, amelyek ellenőrzik a hardver felhasználó számára látható működését, a korábbi verzióra való visszaállítást és azt, hogy a képernyő soha nem marad üresen,
- nyilvános hardveroldalt a SoC és az ABI, a kijelző, az érzékelők, a LED-ek, a relék, a gombok, a rádiók, a jogosultságok és a telepítési mód leírásával,
- a támogatott hardverek jegyzékének és a panelhardverekhez tartozó hibajegysablonok mindkét listájának frissítését,
- a firmware nyilvános letöltési helyére vagy archívumára vonatkozó információkat, ha a továbbterjesztés jogszerű, de bináris firmware-fájlokat ne mellékelj,
- kiadási megjegyzéseket a beállítás menetére gyakorolt hatásról és a meglévő telepítéseknél szükséges esetleges teendőkről.

A profil érettsége `draft` vagy `experimental` maradhat, amíg nincs bizonyíték a fizikai hardveren végzett tesztelésre.

<a id="maintain-a-shared-profile"></a>

## Megosztott profil karbantartása

- Minden módosítást [új tartalmi verzióként](/hu/reference/profiles/format/#identity-and-versions) tegyél közzé. Soha ne módosíts egy már közzétett kiadást.
- Őrizd meg a régi fájlokat és kivonatokat.
- Jól láthatóan írd le az illesztés, az illesztőprogramok, a jogosultságok és az alapértelmezések változásait. A csak metaadatokat érintő javításokat különítsd el a működésbeli módosításoktól.
- Tesztelj a legrégebbi támogatottnak jelölt ha-paneld-verzióval, majd az alaprendszer sémájának vagy illesztőprogramjainak változása után tesztelj újra.
- Ha abbahagyod a karbantartást, jelezd a forrás metaadataiban, és szűkítsd a tesztelt firmware-verziók tartományát.
