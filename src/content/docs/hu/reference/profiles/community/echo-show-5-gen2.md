---
title: Echo Show 5 Gen 2 (tulajdonosi beszámoló a LineageOS használatáról)
description: Egy tulajdonos tapasztalatai a LineageOS 18.1-et futtató 2021-es Echo Show 5 készülékkel, és amit még nem ellenőriztünk.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ha Home Assistant-irányítópulthoz vásárolsz kijelzőt, válassz másik panelt a [panelútmutatóból](/hu/install/supported-panels/). Vásárlás előtt ellenőrizd a pontos modellt és firmware-t. A fali panelekhez szerelődobozra, hálózati bekötésre és szerelőre is szükség lehet.

A brit árakat 2026. november 22-én ellenőriztük:

- Használt 2021-es Echo Show 5: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) szállítással együtt, jó állapotban.
- Új [Sonoff NSPanel Pro 86P](/hu/hardware/panels/sonoff/nspanel-pro-86p/), kompakt fali panel néhány vezérlőelemhez: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/) normál szállítással együtt.
- Új [Shelly Wall Display X2i](/hu/hardware/panels/shelly/wall-display-x2i/), nagyobb fali panel: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), az eladó feltételeinek teljesülése esetén ingyenes normál szállítással.

Ha már van 2021-es Echo Show 5 készüléked (2. generáció, `cronos`), ellenőrizd, milyen rendszer fut rajta:

- **Fire OS (az Amazon saját szoftvere):** nem támogatott, ezért Echo készülékként használd. A projekt nem nyújt támogatást a LineageOS telepítéséhez, a közösségi ROM-ok karbantartásához vagy a készülék helyreállításához.
- **LineageOS 18.1 (az Android 11 közösségi változata):** kipróbálhatsz egy profiltervezetet, azaz egy beállításokat tartalmazó fájlt. Egy tulajdonos szerint a panelalkalmazás (ha-paneld) jól futott. A projekt ezt még nem igazolta készüléken.

<a id="try-the-draft-profile"></a>

## A profiltervezet kipróbálása

1. Töltsd le a panelalkalmazásod verziójához tartozó `cronos` profiltervezetet:
   - **1.1.0-rc1 vagy újabb:** a [hivatkozott fájl](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) az 1.1-es tervezet. A panelalkalmazás 1.0-s verziója elutasítja.
   - **1.0:** a korábbi [1.0-s tervezet](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) is a `brightness-zero` módot használja a képernyő kikapcsolásához. Nem ellenőrzi, hogy LineageOS fut-e a készüléken, és az alkalmazások számára elérhető rootjogot igényel. Csak akkor illeszkedik, ha az Android a modell nevét `AMZN Echo Show 5 (2nd Generation)` formában adja meg, az `AMZN` előtaggal együtt.
2. Kövesd a [kézi importálás lépéseit](/hu/reference/profiles/community/#trying-a-community-profile-safely).
3. A panelalkalmazás újraindulása után ellenőrizd az aktív profilt és a Home Assistant-kapcsolatot. Próbáld ki a kijelző minden szükséges funkcióját, mielőtt felügyelet nélkül hagynád a panelt.

<a id="what-is-unverified"></a>

## Amit még nem ellenőriztünk

A 2026. júliusi beszámolók egyetlen készülékre vonatkoznak. Az alkalmazás futott a Generic profillal, és egy későbbi előzetes, beépített profil felismerte a készüléket. A következők ellenőrzése még hátravan:

- a Home Assistant-kapcsolat, az irányítópult és az érintéses vezérlés
- a fényerő csökkentése, az alvó mód és az ébresztés
- a környezeti fény mérése
- a jelenlegi profiltervezet
- a többi Echo Show modell és a Kids kiadás

A háttérvilágításról közölt értékek nem igazolják sem a támogatott fényerő-illesztőprogram meglétét, sem a hardver biztonságos határértékeit. A beszámolóban szereplő készülék 5,5 hüvelykes kijelzővel és 1 GB RAM-mal rendelkezik.

Olvasd el a tulajdonos [első beszámolóját](https://github.com/panel-assistant/android/issues/28), [későbbi diagnosztikai eredményeit](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) és [nyers megfigyeléseit](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="profiles-in-panel-assistant-11"></a>

## Profilok a Panel Assistant 1.1-ben

Az MT8163-családhoz három, kizárólag importálással használható profil érhető el. Az utolsó kettőt töltsd le a [profilok mappájából](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), majd kövesd ugyanazokat az importálási lépéseket:

| Profil                                        | Revízió | Modellek                                                                                             | Megjegyzések                                                                                                       |
| --------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `community-cronos-lineageos18.yaml`           | `1.2.0` | `cronos`                                                                                             | `setting_defaults.dashboard_zoom: 85` a 960×480-as kijelzőhöz                                                      |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0` | Echo Show 5: `checkers` (1. generáció), `cronos` (2. generáció); Echo Show 8: `crown` (1. generáció) | Solteam `JSA1214` érzékelő                                                                                         |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0` | 1. generációs Echo Spot `rook`, 2,5 hüvelykes, 480×480-as kör alakú kijelző                          | Kizárólag környezeti fényt mérő TI `OPT3001` érzékelő, `sensors.proximity: false`, nincs kameratakaró-szolgáltatás |

A `rook` nem a 2. generációs Echo Show 8 kódneve. Mindhárom profilra az alábbi szabályok vonatkoznak:

- **Illeszkedés:** a `ro.product.system.device` mellé egy hozzá illő LineageOS-buildazonosító (`ro.build.display.id` vagy `ro.lineage.device`) szükséges. A gyári Fire OS soha nem illeszkedik.
- **Vezérlés:** a profilok rootjog nélküli üzemmódban működnek (`platform.su_form: none`, `platform.app_can_su: false`). A távoli érintést, a képernyőképek készítését és a navigációs sáv vezérlését az Android `AccessibilityService` végzi.
- **Képernyő kikapcsolása:** az alapértelmezett mód a `brightness-zero`. Még nem teszteltük, hogy az `accessibility-lock` használatakor érintésre felébred-e a panel, vagy hangerőgomb kell hozzá.
- **Kameratakaró:** az alkalmazás a Show 5/8 fizikai adatvédelmi kapcsolójának állását le tudja olvasni, de soha nem változtatja meg.
