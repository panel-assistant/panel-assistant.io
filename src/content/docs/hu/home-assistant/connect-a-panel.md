---
title: Panel csatlakoztatása
description: Hogyan jelenítheti meg az irányítópultot a panelen, és hogyan jelenik meg a panel saját hardvere a Home Assistant felületén.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Az irányítópult kiválasztása

Ha módosítani szeretné a beállításkor kiválasztott irányítópultot:

1. A Home Assistant felületén nyissa meg a **Beállítások → Eszközök és szolgáltatások → Panel Assistant** menüpontot, és válassza ki a panel eszközét.
2. Válassza a **Megnyitás** lehetőséget.
3. Nyissa meg a **Beállítások** lapot.
4. A **Kezdő irányítópult** alatt válasszon másik irányítópultot.

Ha az irányítópult nem töltődik be, lásd az [Indítás és helyreállítás](/hu/manage/built-in-renderer/#startup-and-recovery) című részt. Ha lassú, lásd a [teljesítményről szóló oldalt](/hu/manage/performance/). A panel által használt Home Assistant-fiók módosításához lásd [A panel fiókja](/hu/manage/panel-security/) című oldalt.

<a id="use-the-panels-hardware"></a>

## A panel hardverének használata

A modell kijelzője, LED-jei, gombjai, érzékelői és reléi a panel eszközének entitásaiként jelennek meg. Ezeket automatizálásokban is használhatja. A [hardveroldalak](/hu/hardware/) felsorolják, melyik panel milyen hardverrel rendelkezik.

<a id="open-the-status-page"></a>

## Az állapotoldal megnyitása

A **Megnyitás** lehetőség a Panel Assistant oldalsávjában nyitja meg az állapotoldalt. Itt láthatja, mit csinál éppen a panel, elolvashatja a diagnosztikai jelentését, és elérheti a **Beállítások** lapot.

Minden panel a helyi hálózaton is elérhetővé teszi ezt az oldalt, alapértelmezés szerint a `http://<panel>:8888/` címen. A `<panel>` helyére írja be a panel címét, amelyet az útválasztó eszközlistájában talál. Ha a Home Assistant nem éri el a panelt, a **Megnyitás** hivatkozás erre a helyi oldalra mutat.

Az oldal [megbízható otthoni hálózatra](/hu/reference/security/) készült. Az oldalhoz való hozzáférést ugyanúgy kezelje, mint a panelhez való hozzáférést.
