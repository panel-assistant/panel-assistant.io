---
title: Ismert problémák
description: A Panel Assistant és a hozzá tartozó panelalkalmazás ismert korlátai, valamint a teendők az egyes esetekben.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Minden egyéb problémát a [hibakövetőben](https://github.com/panel-assistant/ha-integration/issues) jelents be a panel modelljével és a tapasztalt jelenség leírásával együtt.

<a id="voice-can-start-switched-on"></a>

## A hangvezérlés induláskor be lehet kapcsolva

Ha azt szeretnéd, hogy a panel ne figyelje az ébresztőszót, nyisd meg a panel [**Beállítás** oldalát](/hu/manage/voice-assistant/#turn-it-on), és a **Hangvezérlés** szakaszban kapcsold ki a **Hangasszisztens** beállítást. Ha a Panel Assistant már tudja, hogy a panelnek van mikrofonja, a hangvezérlés induláskor be van kapcsolva, kivéve, ha korábban már kikapcsoltad.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## A panel ébresztéskor kérheti a PIN-kódját

Ha azt szeretnéd, hogy a panel ébredéskor rögtön az irányítópultot mutassa, távolítsd el a képernyőzár PIN-kódját. Egyes panelek a kijelző kikapcsolásakor zárolhatják magukat.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Rootolatlan panelen a visszaállítás kihagyhat egyes beállításokat

Ellenőrizd a visszaállítás eredményében, hogy voltak-e kihagyott beállítások vagy hibák. A rootolt panelről készült biztonsági mentés olyan beállításokat is tartalmazhat, amelyeket egy [rootolatlan panel](/hu/hardware/guides/root-access/#routes-by-panel) nem tud alkalmazni. A visszaállítás felsorolja a kihagyott beállításokat, a támogatottakat pedig alkalmazza.
