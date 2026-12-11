---
title: Panel csatlakoztatása
description: Az irányítópult megjelenítése a panelen és a panel saját hardverének megjelenése a Home Assistant felületén.
---

A Home Assistant rendszeréhez hozzáadott panel kétféleképpen kapcsolódik hozzá. Az egyik kapcsolat az irányítópultot jeleníti meg a kijelzőn. A másik a panel saját hardverét teszi elérhetővé entitásként.

## Az irányítópult a kijelzőn

A panel hozzáadásakor az irányítópultot a panel saját beállítási varázslójában választhatja ki. Ha később módosítaná, a Home Assistant felületén a panel eszközoldalán válassza az **Eszköz kezelőfelülete** (**Visit**) lehetőséget. A megnyíló állapotoldalon válasszon másik irányítópultot. Az irányítópultot a panel tölti be. A [bekapcsolt entitásszűréssel](/hu/manage/performance/) megtanulja, mely entitásokat használja az irányítópult, és csak ezeket kéri a Home Assistant rendszerétől. A [beépített megjelenítő](/hu/manage/built-in-renderer/) oldala ismerteti a betöltést és a panel viselkedését, ha a betöltés nem sikerül.

## A panel hardvere a Home Assistant felületén

A modell kijelzője, LED-jei, gombjai, érzékelői és reléi a panel eszközének entitásaiként jelennek meg a Home Assistant felületén. Így egy fizikai gombbal automatizálást indíthat, vagy egy LED-del tetszőleges állapotot jeleníthet meg. Az entitások köre a modell hardverprofiljától függ. A [hardveroldalak](/hu/hardware/) felsorolják, melyik panel mit tesz elérhetővé.

## A panel állapotoldala

A panel állapotoldalát a Home Assistant eszközoldalán az **Eszköz kezelőfelülete** (**Visit**) lehetőséggel érheti el. A panelek ezt az oldalt a helyi hálózaton, alapértelmezés szerint a **8888**-as porton szolgálják ki, például a `http://<panel>:8888/` címen. Itt választhat irányítópultot, követheti a panel tevékenységét, és elolvashatja a diagnosztikai jelentését. Az állapotoldal megbízható otthoni hálózatra készült. A hozzáférést ugyanúgy kezelje, mint magához a panelhez. Az [API-referencia](/hu/reference/api/) és a [biztonsági referencia](/hu/reference/security/) ismerteti a lehetőségeket és a bizalmi modellt.
