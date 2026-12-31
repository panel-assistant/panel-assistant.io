---
title: Biztonsági modell
description: Hogyan korlátozhatod a panel elérését, mit tesz elérhetővé a panelalkalmazás a hálózatodon, és milyen védelem vonatkozik az egyes részekre.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Tartsd a panelt megbízható hálózaton, és az útválasztón vagy a tűzfalon [korlátozd, hogy mely eszközök érhetik el](/hu/manage/panel-security/#put-the-panel-on-a-separate-network).

A panel webszolgáltatása titkosítatlan HTTP-t használ. A hálózatodon lévő eszközök bejelentkezés nélkül is elérhetik.

Ezután ellenőrizd a következőket:

- **[Régi REST API](/hu/reference/api/#the-rest-api-is-deprecated)**: az 1.1-es panelalkalmazással, ha a panelt a Panel Assistant 1.1 kezeli, alapértelmezés szerint ki van kapcsolva.
- **APK-telepítés engedélyezése ezen a panelen**: alapértelmezés szerint be van kapcsolva. Töröld a jelölést az **APK telepítése** funkció kikapcsolásához.
- **Hálózati ADB**: ez a beállítás alapértelmezés szerint ki van kapcsolva, de új USB-s telepítéskor a telepítő megpróbálja megnyitni az ADB-t az 5555-ös porton. A panel saját firmware-e által megnyitott ADB nyitva marad.
- **[Hangasszisztens](/hu/manage/voice-assistant/#turn-it-on)**: sok mikrofonos panelen bekapcsolva indul, és az ébresztőszóra figyel.
- **ADB kikapcsolva tartása**: a támogatott rootolt paneleken alapértelmezés szerint ki van kapcsolva. Amíg a panel csatlakozik a Home Assistanthoz, lezárja az ADB-t. Ha a kapcsolat megszakad, az ADB újra megnyílhat.

<a id="who-the-panel-trusts"></a>

## Kiben bízik meg a panel?

- **Panel Assistant**: a kérések a panel hitelesített Home Assistant-kapcsolatán keresztül érkeznek, és rendszergazdai jogosultságot igényelnek a Home Assistantban.
- **A helyi hálózatod**: a webszolgáltatásnak nincs API-tokenje, és nem vezet listát az engedélyezett eszközökről. A Home Assistant IP-engedélyezési listája és `ip_ban` beállítása nem vonatkozik rá.
- **A panelen lévő szoftverek**: a panel megbízik a már telepített alkalmazásokban. A modell nem terjed ki a rootjogosultsággal vagy fájlhozzáféréssel rendelkező támadók elleni védelemre, sem a tárolt hitelesítő adatok titkosítására.

<a id="what-the-panel-opens"></a>

## Mit tesz elérhetővé a panel?

| Felület                                                                 | Elérés                                                                                                                                                                                                                                                                                                                                                                                           | Korlátok                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Webszolgáltatás** (alapértelmezés szerint `:8888`)                    | Minden interfészen (`::`, IPv4 és IPv6), hitelesítés nélkül, titkosítatlan HTTP-n                                                                                                                                                                                                                                                                                                                | Lásd a [böngészős ellenőrzéseket](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **WebView távoli hibakeresése** (DevTools-továbbító, CDP) `:9222`       | Ki van kapcsolva, amíg el nem indítod a panel oldalairól. Ezután a `0.0.0.0` címen figyel, hitelesítés nélkül.                                                                                                                                                                                                                                                                                   | Amíg fut, teljes hozzáférést ad az irányítópult munkamenetéhez.                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **RTSP-kamera** `:8554`                                                 | Minden interfészen, hitelesítés nélkül. A port addig van nyitva, amíg a kamera be van kapcsolva. A kamera alapértelmezés szerint ki van kapcsolva. Az 1.1.0-rc2 verziótól a hangszóróval felszerelt panel a Panel Assistanthoz való csatlakozás után a Kamera beállításától függetlenül hívásokhoz is megnyitja a portot, és nyitva tartja, amíg el nem távolítod a panelt a Panel Assistantból. | H.264-videó, igény szerint a helyiség hangjával, ha a mikrofonhoz való hozzáférés engedélyezett. A rögzítéshez látható jelzés kell a kamera használatáról. A Home Assistant kameraentitásának bekapcsolásakor a panel jóváhagyást kér. A **Beállítás** külön lehetőséget kínál a kamera bekapcsolására. Kikapcsolt kameránál nincs kép. Híváskor a panel lejátssza a hozzá érkező beszédhangot, és csak akkor továbbítja a helyiség hangját, ha valaki megnyomja rajta a **Fogadás** gombot. |
| **Hálózati ADB** `5555`                                                 | A beállítás alapértelmezés szerint ki van kapcsolva, de új USB-s telepítéskor a telepítő megpróbálja megnyitni az ADB-t. Bekapcsolva a helyi hálózatról elérhető.                                                                                                                                                                                                                                | Az Android dinamikus TLS-porton párosított vezeték nélküli hibakeresést is megnyithat.                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Root segédszolgáltatás** (absztrakt UNIX-foglalat `@hapaneld-helper`) | Csak a ha-paneld alkalmazás és a root felhasználó számára                                                                                                                                                                                                                                                                                                                                        | Lásd a [root segédszolgáltatást](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Kisegítő szolgáltatás**                                               | Az alkalmazás minden indításkor bekapcsolja                                                                                                                                                                                                                                                                                                                                                      | Olvassa az ablakok tartalmát, rögzíti a gombnyomásokat és koppintásokat küld. Android 11-től képernyőképeket készít. Korlátozottan támogatja a HOME kiválasztását, és kezeli az alkalmazás saját frissítésének jóváhagyását.                                                                                                                                                                                                                                                                 |
| **`su`-hívások**                                                        | Az alkalmazáson belül                                                                                                                                                                                                                                                                                                                                                                            | A CPU-szabályozót minta, a Zigbee-szerepkört engedélyezési lista alapján ellenőrzi a rendszer.                                                                                                                                                                                                                                                                                                                                                                                               |

<a id="what-the-web-service-can-do"></a>

## Mire képes a webszolgáltatás?

Amíg a **REST API** ki van kapcsolva, más eszközről csak olvasni lehet a weboldalakat.

- **A Home Assistant címének módosítása**: törli a tárolt hitelesítő adatot, kivéve, ha ugyanabban a mentésben újat adsz meg. A kapcsolat megszakadhat.
- **Média lejátszása**: bármilyen HTTP- vagy HTTPS-URL-ről. A HTTPS a platform megbízhatósági tárát és szokásos gépnév-ellenőrzését használja. A Panel Assistant 1.1 és az 1.1-es panelalkalmazás használatakor a panel a saját Home Assistantod tanúsítványában is megbízik.
- **Profil módosítása**: a mentés, az aktiválás vagy a visszaállítás a szolgáltatás újraindítása után megváltoztathatja a hardverillesztőket és az elérhető képességeket.
- **Diagnosztikai adatok lekérése**: a `GET /diag` az eszközről és a képességeiről ad vissza információkat.
- **A képernyő megtekintése és vezérlése**: root jogosultsággal, a segédszolgáltatáson vagy a kisegítő szolgáltatáson keresztül. A kisegítő szolgáltatással történő képernyőkép-készítéshez Android 11 vagy újabb verzió kell.
- **Összetevők telepítése**: a ha-paneld vagy a minimális Home Assistant mobilalkalmazás előre rögzített aláíróval rendelkező verziói telepíthetők.
- **APK telepítése**: más alkalmazások telepítése feltöltött fájlból vagy `https` hivatkozásról. Ehhez root jogosultság vagy a segédszolgáltatás kell. Ezeknél az alkalmazásoknál nincs előre rögzített aláíró, ezért telepítés előtt ellenőrizd a megjelenített aláírót.
- **Biztonsági mentés és visszaállítás**: a teljes biztonsági mentés bizalmas beállítási adatokat is tartalmazhat. Root jogosultsággal vagy a segédszolgáltatással a Home Assistant mobilalkalmazás bejelentkezési adatait is mentheted, ha ezt külön kiválasztod. Használd a titkosított `.hpb` formátumot.

<a id="browser-checks"></a>

## Böngészős ellenőrzések

Az [`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) a webhelyek közötti kéréshamisítás (CSRF) és a DNS-újrakötés ellen véd.

- **Módosítások** (`POST`, `PUT`, `PATCH`, `DELETE`): az `Origin` értékének egyeznie kell a kérés `Host` fejlécével. Ha az előbbi hiányzik, üres vagy csak térközkaraktereket tartalmaz, a `Referer` értékének kell egyeznie. Ha a kérés bármelyik fejlécet tartalmazza, de a `Host` hiányzik vagy az eredet nem olvasható ki, a rendszer elutasítja a kérést. A mindkét fejléc nélkül érkező kérések átmennek az ellenőrzésen, például a curl és a Home Assistant `rest_command` kérései.
- **Host-ellenőrzés**: minden HTTP-metódusra vonatkozik. A `Host` fejléc nélküli kérések és az alábbi nevek átmennek az ellenőrzésen. Más neveket a rendszer elutasít, ezért helyettük használd a panel IP-címét.
  - IP-címek, `localhost` és `*.local` (mDNS).
  - A panel saját gépneve és eszközneve önmagában vagy a hálózatod keresési tartományával kiegészítve.
  - A `http_allowed_hosts` listában szereplő nevek.
- **Aktív `GET` kérések** (rögzítés, alfolyamat, mintavétel vagy hálózati frissítés): a rendszer elutasítja a kérést, ha a `Sec-Fetch-Site` értéke `cross-site` vagy `same-site`.
  - Egyébként a megadott `Origin` vagy `Referer` értékének egyeznie kell.
  - A rendszer elutasítja a böngészőből érkezőnek tűnő kéréseket, ha egyik fejléc sincs jelen. Az automatizálásból érkező, fejléc nélküli kéréseket engedélyezi.
- **Közönséges `GET` kérések**: csak a Host-ellenőrzés vonatkozik rájuk.

<a id="root-helper"></a>

## Root segédszolgáltatás

- **Hívók**: mindkét fél ellenőrzi a másik felhasználóazonosítóját (`SO_PEERCRED`). A kiszolgálónak rootnak, az ügyfélnek ha-paneldnek vagy rootnak kell lennie. A rendszer elutasítja a közönséges ADB shellt.
- **Parancsok**: a szokásos parancsokat engedélyezési lista szabályozza, és a rendszer kiszűri a tiltott karaktereket. Egy kizárólag ezeknek a hívóknak elérhető rendszergazdai parancs bármilyen programot futtathat rootként, idő- és kimeneti korlátokkal.
- **A Home Assistant mobilalkalmazás bejelentkezési adatai**: a biztonsági mentés és a visszaállítás egy engedélyezési listán szereplő csomagra és előre meghatározott fájlokra korlátozódik.

<a id="downloads"></a>

## Letöltések

Az [`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) kizárólag HTTPS-en tölt le APK-kat, az összes átirányítást is beleértve. Ezután az aláíró és a csomag ellenőrzése megakadályozza a kicserélt APK telepítését, kivéve az **APK telepítése** funkció használatakor.

A WebView-frissítések HTTPS-címe, verziója, ellenőrző összege és az aláíró kivonata be van építve az alkalmazásba. Az általad indított frissítés csak akkor fut le, ha a telepített szolgáltató, az aláíró, az Android-verzió, az ABI és a telepítési mód kompatibilis.

<a id="profiles"></a>

## Profilok

A rendszer a profilfájlokat nem megbízható adatként kezeli. Csak a ha-paneld alkalmazásba fordított illesztőprogramokat választhatják ki. Nem adhatnak jogosultságot, és nem tartalmazhatnak shellparancsokat, segédszolgáltatás-műveleteket, natív kódot vagy szkripteket.

- **Panel Assistant 1.1**: az **Ellenőrzés** megállapítja, hogy érvényes-e a fájl, de nem figyelmeztet a kockázatos beállításokra. [Keresd meg ezeket](/hu/reference/profiles/architecture/#before-you-save-or-activate) mentés előtt, mert a mentés minden olyan panelt frissíthet, amely követi a profilt.
- **Az 1.0-s verzió Profil oldala**: az előnézet kiemeli a kockázatos deklarációkat. Csak az előnézetben látott YAML-lal pontosan egyező tartalom menthető, amelyet a rendszer módosíthatatlan verzióként tárol. Ezután pontosan ezt a verziót és kivonatot aktiválod.
- **Indítás**: az alkalmazás szükség esetén visszatér az utolsó ismerten működő verzióra.
- **Hardver**: minden illesztőprogram maga ellenőrzi a biztonságot érintő paramétereit. A deklarációk sosem helyettesítik a rootjogosultság, a segédszolgáltatás vagy a hardver futás közbeni ellenőrzését.

Lásd [a profilok felépítését](/hu/reference/profiles/architecture/).
