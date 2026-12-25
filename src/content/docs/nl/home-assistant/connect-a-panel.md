---
title: Een paneel verbinden
description: Je dashboard op het paneel zetten en hoe de hardware van het paneel zelf wordt weergegeven in Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Het dashboard kiezen

Zo wijzig je het dashboard dat je tijdens de installatie hebt gekozen:

1. Open in Home Assistant **Instellingen → Apparaten & diensten → Panel Assistant** en kies het apparaat van het paneel.
2. Kies **Bezoeken**.
3. Open het tabblad **Configureren**.
4. Kies onder **Startdashboard** een ander dashboard.

Als het dashboard niet laadt, zie [Opstarten en herstel](/nl/manage/built-in-renderer/#startup-and-recovery). Als het traag is, zie [prestaties](/nl/manage/performance/). Wil je het Home Assistant-account wijzigen dat het paneel gebruikt, zie dan [Paneelaccount](/nl/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## De hardware van het paneel gebruiken

Het scherm, de leds, knoppen, sensoren en relais die jouw model heeft, verschijnen als entiteiten op het apparaat van het paneel. Je kunt ze gebruiken in automatiseringen. Op de [hardwarepagina’s](/nl/hardware/) staat welke hardware elk paneel heeft.

<a id="open-the-status-page"></a>

## De statuspagina openen

Met **Bezoeken** open je de statuspagina in de zijbalk van Panel Assistant. Daar zie je wat het paneel doet, het diagnoserapport van het paneel en het tabblad **Configureren**.

Elk paneel biedt deze pagina ook aan op je lokale netwerk, standaard op `http://<panel>:8888/`. Vervang `<panel>` door het adres van het paneel uit de apparatenlijst van je router. Als Home Assistant het paneel niet kan bereiken, verwijst **Bezoeken** naar deze lokale pagina.

De pagina is bedoeld voor een [vertrouwd thuisnetwerk](/nl/reference/security/). Ga met toegang tot deze pagina net zo om als met toegang tot het paneel zelf.
