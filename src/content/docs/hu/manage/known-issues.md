---
title: Ismert problémák
description: A Panel Assistant és a hozzá tartozó panelalkalmazás ismert korlátai, valamint a teendők az egyes esetekben.
---

Itt találod az ismert korlátokat és a hozzájuk tartozó teendőket. Minden egyéb problémát a [hibakövetőben](https://github.com/panel-assistant/ha-integration/issues) jelents be a panel modelljével és a tapasztalt jelenség leírásával együtt.

<a id="voice-starts-on-where-the-device-profile-declares-a-microphone"></a>

## A hangvezérlés induláskor be van kapcsolva, ha az eszközprofil mikrofont ad meg

Ha a panel eszközprofilja mikrofont ad meg, a hangvezérlés alapértelmezés szerint be van kapcsolva, kivéve, ha korábban már kikapcsoltad. Ha azt szeretnéd, hogy a panel ne figyelje az ébresztőszót, kapcsold ki a **Hangasszisztens** beállítást a panel **Beállítás** oldalának **Hangvezérlés** szakaszában.

<a id="a-screen-lock-pin-may-be-needed-after-a-full-screen-off"></a>

## A kijelző teljes kikapcsolása után szükség lehet a feloldó PIN-kódra

Ha a panel az Android képernyő-időtúllépését vagy az eszközadminisztrációt használja a kijelző kikapcsolásához, ébresztéskor kérheti a beállított képernyőzár PIN-kódját. Ha azt szeretnéd, hogy a panel ébredéskor rögtön az irányítópultot mutassa, távolítsd el a PIN-kódot.

<a id="two-entities-are-gone"></a>

## Két entitás megszűnt

A kamera pillanatképeihez tartozó külön képentitás megszűnt. Használd a panel kameraentitását. A hangszórós paneleken a hangerő külön számentitása is megszűnt. A médialejátszó hangerejét állítsd a `media_player.volume_set` művelettel. Ha még használják a hangerő számentitását automatizálások vagy szkriptek, egy javítás felsorolja ezeket. A megszűnt pillanatkép-entitáshoz nem tartozik ilyen javítás, ezért ellenőrizd, mi használja.

<a id="restoring-a-backup-onto-a-panel-without-root-can-skip-settings"></a>

## Rootolatlan panelen a visszaállítás kihagyhat egyes beállításokat

A rootolt panel beállításairól készült biztonsági mentés olyan beállításokat is tartalmazhat, amelyeket egy rootolatlan panel nem tud alkalmazni. A visszaállítás felsorolja és kihagyja a nem elérhető beállításokat, a támogatottakat pedig alkalmazza. Ellenőrizd a visszaállítás eredményében, hogy voltak-e kihagyott beállítások vagy hibák.
