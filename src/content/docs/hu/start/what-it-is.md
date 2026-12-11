---
title: Hogyan működik?
description: Mit telepít a Panel Assistant a panelre, mi marad a Home Assistantban, és miért lehet a teljes projekt nyílt forráskódú.
---

A Panel Assistant két részből áll. Az egyik a Home Assistantban működik. Ezt látod és használod. A másik minden panelen fut, és ez gondoskodik arról, hogy a panel gyorsan reagáljon.

<a id="in-home-assistant-the-integration"></a>

## Az integráció a Home Assistantban

Az integrációt a Közösségi tárból (Marketplace) telepítheted. Itt adhatsz hozzá panelt. Minden panel önálló eszközként jelenik meg, saját állapottal és diagnosztikai adatokkal. A rendszergazdák a Panel Assistant oldalsávjában kiválaszthatják a panelt, és a panel saját webes felületét közvetlenül a Home Assistantban használhatják.

Az integráció egyben a telepítő is. Add meg egy új panel címét, vagy csatlakoztasd az új panelt a laptopodhoz. A telepítő ellenőrzi, mi van már a panelen, telepíti és elindítja a panelalkalmazást, és csak ezután hozza létre az eszközt. <span lang="en">If a panel is already running the app, it adopts it instead.</span>

<a id="on-the-panel-the-app"></a>

## Az alkalmazás a panelen

A fali panel egy kis, Androidot futtató számítógép. A legtöbb ilyen panel a hozzá mellékelt szoftver miatt tűnik lassúnak. A Panel Assistant ennek a szoftvernek a lényeges részét a saját alkalmazásával váltja ki, amely három feladatot lát el.

- **Megjeleníti az irányítópultot.** Az alkalmazás maga tölti be a meglévő Home Assistant-irányítópultot. Bekapcsolt entitásszűrésnél megtanulja, mely entitásokat használja az irányítópult, és csak ezeket kéri le a Home Assistanttól. Egy olcsó panelnél leginkább ezen múlik, hogy akadozik-e a felület vagy késés nélkül reagál.
- **Vezérli a panel hardverét.** Az alkalmazás közvetlenül vezérli a kijelzőt, annak fényerejét és alvó állapotát, valamint a LED-eket, a gombokat, a reléket, a közelség- és fényérzékelőket és a modell egyéb hardverelemeit. Ezek a Home Assistantban a panel eszközéhez tartozó entitásokként jelennek meg. Minden modellt hardverprofil ír le. Ez egy egyszerű szöveges leírás, amelyet fejlesztőeszközök nélkül, a panel böngészőből elérhető felületén olvashatsz, szerkeszthetsz és ellenőrizhetsz. Egy kompatibilis, ARM-alapú, Androidot futtató panel, amellyel a projekt még nem találkozott, az óvatosan összeállított Generic profillal indul. Ez azokat a funkciókat adja, amelyeket bármely Android-eszköz biztosíthat, így az irányítópultot, az érzékelőket, a fényerő-szabályozást, a hangot és a navigációt. A többi funkció a profil bővítésével válik elérhetővé. Működés közben a panel minden megadott képességet ellenőriz, mielőtt használná. A felületen látszik, melyik funkció nem érhető el és miért. Ha egy profil induláskor hibát okoz, a panel visszaáll az utolsó működő profilra.
- **Célkészülékként működik.** Az alkalmazás átveszi a gyári indítóprogram helyét, a gomb nélküli paneleken képernyőn elérhető navigációt ad, a hálózatodon elérhetővé teszi a saját állapotoldalát, és <span lang="en">recovers on its own when something goes wrong, so a panel can be fitted once and left alone.</span>

Az alkalmazás neve ha-paneld. A név abból az időből származik, amikor más irányítópult-alkalmazások támaszkodtak rá háttérszolgáltatásként. Azóta a termék teljes paneloldali része lett belőle. Találkozni fogsz ezzel a névvel a referenciadokumentációban és a panel saját állapotoldalán. Elég, ha felismered. A Panel Assistant használatához nem kell beírnod vagy fejben tartanod.

<a id="why-it-can-be-open-source"></a>

## Miért lehet nyílt forráskódú?

A legtöbb panelgyártó zárt forráskódú programkönyvtárakat mellékel a hardver kezeléséhez, amelyeket kizárólag a saját alkalmazásuk használhat. A ha-paneld ezeket nem használja. Minden panel hardverét közvetlenül, a saját, modellenként összeállított profiljaival vezérli. Sok munka volt ezek elkészítésével, és ezek teszik egyáltalán lehetővé, hogy a projekt kezelje a panelhardvert. A projekt ezért tehető ingyenesen hozzáférhetővé. Mivel nem tartalmaz gyártói kódot, a panelek márkájától függetlenül lehet szabad és nyílt forráskódú, megengedő licencekkel.

Ezért a projektnek a hardvertámogatáshoz van a legnagyobb szüksége segítségre. Minden panelről érkező beszámoló segít jobbá tenni a következő profilt, akár működik a panel, akár nem. A támogatás aktuális állapotát a [Panel kiválasztása](/hu/install/supported-panels/) oldalon találod.

<a id="where-the-pieces-live"></a>

## Hol találhatók az egyes részek?

| Rész                   | Feladata                                                                                                    | Hol található?                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Panel Assistant        | A Home Assistant-integráció részei a telepítő, az eszközök, <span lang="en">and the all-panels page.</span> | [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) |
| ha-paneld              | A panelen futó alkalmazás, benne az irányítópult, a hardvervezérlés, az indítóprogram és az állapotoldal.   | [panel-assistant/android](https://github.com/panel-assistant/android)               |
| Hardverprofilok        | Modellenként megadják az alkalmazásnak, milyen hardverelemek vannak a panelben, és hogyan vezérelje őket.   | [Hardverreferencia](/hu/hardware/)                                                  |
| Referenciadokumentáció | Az API, a hardverprofilok és a biztonsági modell részletes leírása.                                         | [Referencia](/hu/reference/api/)                                                    |

<a id="what-it-is-not"></a>

## A projekt határai

A Panel Assistant külön erre a célra használt fali panelekhez készült. Tableten és telefonon is futhat, de az akkumulátoros készülékekhez ilyen használatnál kábel kell. A kialakítás alapja egy hálózati áramról működő panel, amelyet egyszer beállítasz, aztán magára hagyhatsz. Az alkalmazás a meglévő irányítópultjaidat futtatja. Új irányítópultot nem lehet vele létrehozni. A fejlesztés még tart. A cél minden paneltípus hardverének támogatása és minden panel beavatkozás nélküli felügyelete.
