---
title: Echo Show 5 Gen 2 (tulajdonosi beszámoló a LineageOS használatáról)
description: Egy tulajdonos tapasztalatai a LineageOS 18.1-et futtató 2021-es Echo Show 5 készülékkel, a nyitott kérdések és a Home Assistanthoz szóba jöhető egyéb panelek.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Egy közreműködő szerint a ha-paneld jól futott a 2021-es Echo Show 5 készülékén (2. generáció, `cronos`), közösségi LineageOS 18.1 rendszerképpel. A Panel Assistant ezt még nem igazolta készüléken. A gyári Fire OS nem támogatott. Ha Home Assistant-irányítópulthoz vásárolsz kijelzőt, másik panelt ajánlunk. [A közreműködő beszámolója](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Ha már van ilyen készüléked

A beszámoló egyetlen, már LineageOS 18.1-et (Android 11) futtató készülékre vonatkozik. A 2026. júliusi beszámolók szerint a ha-paneld futott a Generic profillal, és egy későbbi előzetes, beépített profil felismerte a készüléket. A Home Assistant-kapcsolat, az irányítópult, az érintéses működés, a fényerő-csökkentés, az alvás és az ébresztés, a környezeti fény mérése és a jelenlegi profiltervezet ellenőrizetlen maradt. A beszámoló a többi Echo Show modellre és a Kids kiadásra sem ad megerősítést. [Első beszámoló](https://github.com/panel-assistant/android/issues/28), [későbbi diagnosztika](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [nyers megfigyelések](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Ha már LineageOS 18.1 fut a panelen, kipróbálhatod a `cronos` [YAML-tervezetét](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) a [kézi importálás útmutatója](/hu/reference/profiles/community/) alapján. A hivatkozott 1.0-s `cronos` tervezetben már `brightness-zero` a képernyő-kikapcsolási mód, de még nem tartalmazza a LineageOS-azonosító ellenőrzéseit, és megelőzi a rootjog nélküli működés bevezetését. A Panel Assistant 1.1-ben három, kizárólag importálható profil fedi le az MT8163-családot: a `community-cronos-lineageos18.yaml` (`1.2.0` profilrevízió, a 960×480-as `cronos` nézethez hozzáadott `setting_defaults.dashboard_zoom: 85` beállítással), a `community-amazon-echo-show-lineageos18.yaml` (`1.1.0` profilrevízió, a három Solteam `JSA1214` érzékelős Echo Show 5/8 modellhez, `checkers`, `cronos` és `crown`), valamint a `community-amazon-echo-spot-lineageos18.yaml` (`1.0.0` profilrevízió, az első generációs `rook` Echo Spothoz, amelynek 2,5 hüvelykes, 480×480-as kör alakú kijelzője van, nincs kameratakaró-szolgáltatása, a TI `OPT3001` pedig kizárólag környezeti fényt mér, `sensors.proximity: false`). Mindháromhoz a `ro.product.system.device` és egy hozzá illő LineageOS-buildazonosító (`ro.build.display.id` vagy `ro.lineage.device`) együtt szükséges, így a gyári Fire OS soha nem illeszkedik. A profilok rootjog nélkül működnek (`platform.su_form: none`, `platform.app_can_su: false`): a távoli érintést, a képernyőkép készítését és a navigációs sáv vezérlését az Android `AccessibilityService` végzi, az alkalmazásnak nem kell `su`. Alapértelmezésben `brightness-zero` kapcsolja ki a képernyőt, amíg a készülékes teszt nem tisztázza, hogy az `accessibility-lock` után érintésre felébred-e a panel, vagy hangerőgomb kell hozzá. A Show 5/8 fizikai kamera-adatvédelmi takarójának kapcsolója szigorúan csak olvasható. A `rook` kódnév az első generációs Echo Spotot jelöli, nem a második generációs Echo Show 8-at. Az újraindítás után ellenőrizd az aktív profilt, a Home Assistant-kapcsolatot és a kijelző minden szükséges funkcióját, mielőtt felügyelet nélkül használnád.

A háttérvilágításhoz jelentett eszközfájl és értékek nem igazolják sem a támogatott fényerő-illesztő meglétét, sem a hardver biztonságos határértékeit.

Gyári Fire OS-szel Echo készülékként használd, vagy válassz másik panelt a Home Assistanthoz. A projekt nem kínál támogatott eljárást a gyári Fire OS LineageOS-re cserélésére. A közösségi ROM karbantartása és a készülék helyreállítása kívül esik a projekt támogatási körén.

<a id="amazons-platform"></a>

## Az Amazon platformja

<a id="verified-facts"></a>

### Ellenőrzött tények

Az Amazon listája szerint a 2021-es Echo Show 5 legalább 2029. december 31-ig kap biztonsági frissítéseket. Az Amazon a modellt a Matter-alapú okosotthon-vezérlésre alkalmas készülékek között is felsorolja. Ha sok elemet szeretnél az irányítópulton megjeleníteni, vedd figyelembe a beszámolóban szereplő 5,5 hüvelykes kijelzőt és az 1 GB RAM-ot. [Az Amazon biztonsági frissítési listája](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [az Amazon Matter-kompatibilitási listája](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [beszámoló a készülékről](https://github.com/panel-assistant/android/issues/28).

Az Amazon szponzorált hirdetési helyeket értékesít az Echo Show kezdőképernyőjén. A súgója szerint a tulajdonosok kikapcsolhatják a hirdetések személyre szabását, szponzorált hirdetések azonban ezután is megjelenhetnek. [Az Amazon Ads bejelentése](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [az Amazon hirdetési beállításai](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Közösségi vélemények

Egyes Echo-tulajdonosok kifogásolják a fizetett hirdetések megjelenését a már megvásárolt eszközeiken, és ezt a készülék további pénzzé tételének tekintik. Egyes barkácsolók a gyártóhoz kötésnek tartják az Echo hardver más célú használatát korlátozó megkötéseket. [Echo-tulajdonosok beszélgetése](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [barkácsolók beszélgetése](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### A Panel Assistant álláspontja

Azokat az eszközöket részesítjük előnyben, amelyek dokumentált lehetőséget adnak a tulajdonosoknak saját szoftverük telepítésére és futtatására. Túlzásnak tartjuk a feltételek egyoldalú módosítását vásárlás után és a háztartás adatainak kiterjedt gyűjtését. Home Assistant-irányítópult esetén fontosabbnak tartjuk a dokumentált telepítési módot és a ténylegesen használható firmware-en igazolt működést.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Jobb lehetőségek Home Assistant-irányítópulthoz

A [panelútmutató](/hu/install/supported-panels/) segítségével hasonlítsd össze, milyen bizonyítékok állnak rendelkezésre az egyes modellekről. Vásárlás előtt ellenőrizd a pontos modellt és firmware-t. Az Echo asztali kijelző. A falipanelekhez megfelelő szerelődobozra, hálózati áram bekötésére és szakemberre is szükség lehet. Az összehasonlításnál ezekkel a költségekkel is számolj.

Az alábbi brit ajánlatokat 2026. november 22-én ellenőriztük. A jó állapotú, használt 2021-es Echo Show 5 ára **£44.98 volt szállítással együtt**. Egy **új** Echo Show 5 Gen 3 ára **£69.99** volt, a normál szállítás az irányítószámtól függött. A Gen 3 ajánlata külön ár-összehasonlítási alap, és nem ad támpontot a Gen 2 kompatibilitásához. Az alább beárazott két új falipanel egyike sem volt olcsóbb a használt Echónál. [Használt Gen 2 ajánlat](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [új Gen 3 ajánlat](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panel                                                                                                                                | Mikor érdemes számításba venni                                                                                                                                                                                                                                                              | Ellenőrzött ár                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/)                                                                | Kompakt falipanel néhány vezérlőelemhez. Ellenőrizd, hogy a firmware-en elérhető-e a hibakeresés, és számolj a kisebb kijelzővel. Ez az eredeti 86P.                                                                                                                                        | **Újonnan £75**, az ajánlat tartalmazta a normál szállítást. [SONOFF üzlet](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                        |
| [Shelly Wall Display X2i](/hu/hardware/panels/shelly/wall-display-x2i/)                                                              | Nagyobb falipanel, meghatározott firmware-en tesztelt, rootjog nélküli telepítési lehetőséggel. Ellenőrizd, hogy a készülékkel érkező firmware-verzión hogyan férhetsz hozzá első alkalommal a hibakereséshez. A Shelly családon belül az X2i-ről külön megfigyelések állnak rendelkezésre. | **Újonnan £159.99**, áfával, az eladó feltételeinek teljesülése esetén ingyenes normál szállítással az Egyesült Királyságban. [Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/hu/hardware/panels/tuya/tpa10/)                                                                                        | 10,1 hüvelykes falipanel nagyobb irányítópulthoz. Rendelés előtt ellenőrizd a rootolt firmware és a WebView követelményeit.                                                                                                                                                                 | Készleten lévő készülékre nem sikerült szállítással együtt értendő brit árat ellenőrizni.                                                                                                                      |
| [Sonoff NSPanel Pro 120P](/hu/hardware/panels/sonoff/nspanel-pro-120p/) és [Electron WF1589T](/hu/hardware/panels/electron/wf1589t/) | További két, a projekt által tesztelt modell. A hardveroldalakon hasonlítsd össze a kialakításukat és a firmware-hez tartozó telepítési eljárást.                                                                                                                                           | Nincs megadott ár.                                                                                                                                                                                             |
