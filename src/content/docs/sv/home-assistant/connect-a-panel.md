---
title: Anslut en panel
description: Visa din kontrollpanel på skärmen och se hur panelens egen hårdvara visas i Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Välj kontrollpanel

Så här byter du den kontrollpanel du valde vid konfigurationen:

1. Öppna **Inställningar → Enheter och tjänster → Panel Assistant** i Home Assistant och välj panelens enhet.
2. Välj **Besök**.
3. Öppna fliken **Konfigurera**.
4. Välj en annan kontrollpanel under **Hemkontrollpanel**.

Om kontrollpanelen inte laddas, se [Start och återställning](/sv/manage/built-in-renderer/#startup-and-recovery). Om den är långsam, se [prestanda](/sv/manage/performance/). Om du vill byta Home Assistant-konto för panelen, se [Panelens konto](/sv/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Använd panelens hårdvara

De delar som finns på din modell, som skärm, lysdioder, knappar, sensorer och reläer, visas som entiteter på panelens enhet. Du kan använda dem i automationer. [Hårdvarusidorna](/sv/hardware/) visar vilken hårdvara varje panel har.

<a id="open-the-status-page"></a>

## Öppna statussidan

**Besök** öppnar statussidan i sidofältet i Panel Assistant. Där ser du vad panelen gör, panelens diagnostikrapport och fliken **Konfigurera**.

Varje panel tillhandahåller också sidan på ditt lokala nätverk, som standard på `http://<panel>:8888/`. Ersätt `<panel>` med panelens adress från routerns enhetslista. När Home Assistant inte kan nå panelen länkar **Besök** till den lokala sidan i stället.

Sidan är avsedd för ett [betrott hemnätverk](/sv/reference/security/). Hantera åtkomst till sidan på samma sätt som åtkomst till själva panelen.
