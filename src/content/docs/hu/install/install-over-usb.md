---
title: Telepítés USB-n
description: Új panel üzembe helyezése a böngészőből, USB-kábellel, még a falra szerelés előtt.
---

Az USB-s telepítés akkor jön jól, ha a panel még a dobozában van, vagy a gyártói szoftver megnehezíti a hálózati elérést. Kösd össze a panelt azzal a számítógéppel, amelyiknél ülsz, és a böngésző közvetlenül a kábelen keresztül telepíti a panel alkalmazását. Ehhez nincs szükség hálózati ADB-re. A böngészőnek végig kapcsolódnia kell a Home Assistanthoz, amely az ellenőrzött kiadást biztosítja. Erre általában csak egyszer van szükség, a panel felszerelése előtt.

<a id="it-starts-inside-home-assistant"></a>

## A telepítés a Home Assistantban indul

Rendszergazdaként lépj be a Home Assistantba, majd a **Beállítások** → **Eszközök és szolgáltatások** → **Integráció hozzáadása** útvonalon válaszd a **Panel Assistant** lehetőséget, utána a **Telepítés USB-n erről a számítógépről** menüpontot. Ugyanezeket a lehetőségeket nyitja meg a Home Assistant oldalsávjából elérhető Panel Assistant oldalon a **Panel hozzáadása** hivatkozás. A Home Assistant ellenőrzi a kiadást, és átadja a külön, biztonságos ablakban megnyíló telepítőnek. Ezért nincs telepítőgomb ezen a webhelyen. A telepítést végző oldal csak a saját Home Assistantodtól fogad el kiadást, így csak olyan kiadás kerülhet a panelre, amelyet a Home Assistant ellenőrzött.

## Amire szükséged lesz

- Telepített [integráció](/hu/home-assistant/custom-integration/) és rendszergazdai fiók.
- Chromium-alapú böngésző, például Chrome vagy Edge. A Firefox és a Safari nem tud USB-eszközökkel kommunikálni.
- Adatátvitelre alkalmas USB-kábel, amellyel a panelt a böngészőt futtató számítógéphez csatlakoztatod. A kábelt ne a Home Assistant-kiszolgálóhoz csatlakoztasd.
- Hozzáférés a panel USB-portjához. Fali panelen a port a hátlapon vagy a burkolaton belül is lehet. Először nézd meg a modelled [hardveroldalát](/hu/hardware/). Ha ott nincs feltüntetve a port helye, kérdezd meg az eladót. Ha a panel közvetlenül a villamos hálózatra van bekötve, kapcsold le a hozzá tartozó kismegszakítót, mielőtt leveszed a falról. Hagyd lekapcsolva, amíg a panel számítógéphez csatlakozik.
- Bekapcsolt USB-hibakeresés a panel fejlesztői beállításaiban. Ha csatlakozáskor a panel engedélyt kér, valakinek helyben jóvá kell hagynia. Egyes panelek nem kérnek engedélyt. A [hardveroldalakon](/hu/hardware/) megtalálod az ismert hibakeresési eljárásokat és azokat a modelleket, amelyeknél a kezdeti USB-hozzáférés még nincs igazolva.

## A telepítés menete

1. Válaszd **Az USB-telepítő megnyitása** lehetőséget. A megnyíló oldalon hagyd kiválasztva az ajánlott verziót, majd kattints a **Tovább** gombra. A Home Assistant a legfrissebb kompatibilis verziókat kínálja, amelyeket ellenőrizni tud. A tesztverziók külön jelölést kapnak, és akkor jelennek meg, ha a futó integráció engedélyezi őket.
2. A telepítő új ablakban nyílik meg, és ellenőrzi a kiadást. Kattints a **Panel keresése** gombra, majd válaszd ki a panelt a böngésző listájából.
3. Ha a panel az USB-hibakeresés engedélyezését kéri, jelöld be a **Mindig engedélyezze erről a számítógépről** (**Always allow from this computer**) jelölőnégyzetet, majd hagyd jóvá a panel képernyőjén. Egyes panelek nem kérnek engedélyt, és a telepítő rögtön továbblép.
4. Új telepítésnél erősítsd meg a műveletet, mielőtt a telepítő másolná vagy telepítené az alkalmazást. Ha pontosan a kiválasztott build van már telepítve, a **Tovább** gomb befejezi a beállítását. Ha az alkalmazás másik buildje van telepítve, a telepítő szükség esetén bekapcsolja a hálózati ADB-t, hogy újra csatlakoztassa a Panel Assistanthoz. Ilyenkor nem telepít frissítést.
5. Hagyd csatlakoztatva a kábelt és nyitva a telepítőablakot, amíg a telepítő nem jelzi, hogy a telepítés befejeződött. Ha a panel még nincs Wi-Fi-hálózaton, a telepítő USB-n keresztül megnyitja a panel Wi-Fi-beállításait, megvárja, amíg ott csatlakoztatod, majd amint a panel címet kap a hálózatodon, ugyanabban a lapban folytatja a beállítást. Ezt a lépést ki is hagyhatod, és később a panel kijelzőjéről csatlakozhatsz Wi-Fihez. Ha a számítógép ugyanazon a hálózaton van, a telepítő automatikusan megnyitja a panel beállítóvarázslóját; ha arra kér, hogy a panel kijelzőjén fejezd be a beállítást, vagy azt jelzi, hogy a panel egy másik Home Assistant-rendszerbe van bejelentkezve, kövesd a megjelenő utasításokat.

Ha a panel nem jelenik meg a böngésző listájában, ellenőrizd, hogy be van-e kapcsolva az USB-hibakeresés, majd próbálj ki egy másik kábelt. Egyes kábelek árammal látják el a panelt, de adatot nem továbbítanak. Windows alatt egy hiányzó USB-illesztőprogram miatt is kimaradhat a panel a listából. Mac és Linux rendszerű számítógépeken általában nincs szükség külön illesztőprogramra.

Ha közben kihúzódik a kábel, csatlakoztasd újra, és várd meg, amíg a panel elindul. Ha a hibaüzenet újrapróbálkozást kér, kattints a **Próbálja újra**, majd a **Panel keresése** gombra. Ha bezártad a telepítőablakot, nyisd meg újra a Home Assistantból ugyanabban a böngészőben, és válaszd ki ugyanazt a verziót. Az USB-telepítő folytathatja a mentett folyamatot ugyanazon a panelen, ugyanazzal a kiadással, ha az ellenőrzések sikeresek. Ha a telepítő megáll, kövesd a képernyőn megjelenő utasításokat.

## A telepítés után

Az alkalmazás már fut a panelen. Ha a telepítés közben kihagytad a Wi-Fi-csatlakozást, a panel kijelzőjén lévő **Hálózati beállítások** gombbal (vagy a panel saját **Beállítások** alkalmazásában) csatlakoztasd a hálózatodhoz: erre a panel beállítóvarázslójának és a Home Assistant-kapcsolatnak is szüksége van. Ha a beállítás végén a panel nem jelenik meg a Home Assistantban, a **Beállítások** → **Eszközök és szolgáltatások** → **Integráció hozzáadása** útvonalon válaszd a **Panel Assistant**, majd a **Hálózati panel hozzáadása** lehetőséget, és add meg a panel címét. Az USB-telepítő nem frissít olyan panelt, amelyen már van alkalmazás. A frissítés menetét a [Frissítés és helyreállítás](/hu/manage/updates-and-recovery/) oldalon találod.
