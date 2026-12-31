---
title: Udskift et defekt panel
description: Erstat et defekt vægpanel med et nyt, og behold dine entitets-id'er, din historik og de fleste automatiseringer.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Et nyt panel kan bruge det gamle panels entitets-id'er. Så fungerer dine dashboards og de fleste automatiseringer fortsat, og du bevarer din historik.

:::caution
Slet ikke det gamle panel endnu. I Panel Assistant 1.0 sletter du også panelets sikkerhedskopier, når du sletter det.
:::

Er du i tvivl om, hvorvidt panelet er defekt? Prøv først [Red et panel, der er gået i stå](/da/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Lad det nye panel tage over

Fra Panel Assistant 1.1.0-rc2 kan et nyt panel overtage det gamle panels navn, område, entiteter, historik og automatiseringer.

1. Sluk det gamle panel. Hvis det er fast tilsluttet elnettet, skal du slå gruppen fra på eltavlen, før du udskifter panelet.
2. Vent, indtil det gamle panel vises som utilgængeligt i Home Assistant.
3. [Tilføj det nye panel](/da/install/installing-ha-paneld/) via netværket. Ved **Erstatter dette panel et andet panel?** skal du vælge det gamle panel og bekræfte.
4. Åbn **Alle paneler**, **Sikkerhedskopier** i sidebjælken i Panel Assistant. Gendan en sikkerhedskopi fra før udskiftningen på panelets kort. I [trin 6](#6-restore-the-settings) kan du se, hvornår du skal springe dette over.

Hvis Home Assistant ikke stiller det spørgsmål, eller hvis du installerer via USB, skal du i stedet følge de nummererede afsnit nedenfor.

<a id="1-write-down-its-details"></a>

## 1. Notér panelets oplysninger

Gå til det gamle panels enhedsside i Home Assistant, og notér:

- panelets navn og område samt de entitets-id'er, du bruger. Du finder dem i indstillingerne for hver enkelt entitet
- de automatiseringer, scripts og scener, der står på siden
- de entiteter, du har omdøbt, skjult eller aktiveret, relæer, der vises som lys, lås eller ventilator, samt hjælpere

Har du allerede slettet panelet? Åbn dine automatiseringer, scripts og dashboardkort til redigering for at finde panelets entitets-id'er. Notér dem, der viser en ukendt enhed.

<a id="2-save-its-last-backup"></a>

## 2. Gem den seneste sikkerhedskopi

Spring dette trin over i Panel Assistant 1.1. Sikkerhedskopierne gemmes i 30 dage, efter du har slettet panelet.

I 1.0 skal du kopiere mappen `panel_assistant/backups` fra Home Assistants konfigurationsmappe til din computer. Du kan bruge en fildelingsapp fra **Indstillinger**, **Apps**. Hold kopien privat, da den indeholder loginoplysninger.

Har du ingen sikkerhedskopi? Du kan vælge indstillingerne igen manuelt.

<a id="3-delete-the-old-panel"></a>

## 3. Slet det gamle panel

Gå til **Indstillinger**, **Enheder og tjenester**, **Panel Assistant**. Åbn menuen med de tre prikker på det gamle panel, og vælg **Slet**.

<a id="4-add-the-new-panel"></a>

## 4. Tilføj det nye panel

Hvis panelet er tilsluttet elnettet, skal du slå gruppeafbryderen fra på eltavlen, før du udskifter panelet. [Tilføj derefter det nye panel](/da/install/installing-ha-paneld/). I opsætningsguiden skal du vælge følgende:

- **Brugervenligt navn:** Brug navnet fra de gamle entitets-id'er. I `sensor.hallway_wall_panel_temperature` er området Hallway og navnet Wall Panel.
- **Område:** Vælg kun det gamle område, hvis det står foran det fulde navn i de gamle id'er. I `sensor.porch_panel_temperature` er navnet Porch Panel uden noget område. Ellers skal du lade feltet stå tomt både her og i det sidste vindue i Home Assistant og angive området efter trin 6.

<a id="5-check-the-entity-ids"></a>

## 5. Kontrollér entitets-id'erne

Hvis de afviger fra dine noter, skal du åbne det nye panels enhedsside:

1. Angiv området, hvis det mangler, medmindre du i trin 4 fik besked på at lade feltet stå tomt.
2. Åbn menuen med de tre prikker, og vælg **Genopret entitets-id'er**. Du får vist de nye id'er, før noget ændres.
3. Hvis du på den måde får flere af dine gamle id'er tilbage, skal du vælge **Opdater**. Ellers skal du vælge **Annuller**.
4. Ret de id'er, der stadig afviger, i indstillingerne for hver enkelt entitet.

<a id="6-restore-the-settings"></a>

## 6. Gendan indstillingerne

Spring dette trin over, hvis det nye panel er en anden model, og du manuelt har valgt det gamle panels hardwareprofil.

- **1.1:** Åbn **Alle paneler**, **Sikkerhedskopier** i sidepanelet i Panel Assistant. Vælg **Gendan fra et andet panel** på det nye panels kort. Hvis valgmuligheden eller det gamle panel mangler, skal du vælge indstillingerne manuelt.
- **1.0:** Vælg det nye panel i sidepanelet i Panel Assistant og derefter **Installer**. Under **Sikkerhedskopiering og gendannelse** skal du vælge den nyeste fil, der viser det gamle panel i forhåndsvisningen, og derefter **Gendan denne pakke nu**.

<a id="7-redo-the-rest"></a>

## 7. Sæt resten op igen

Home Assistant sletter følgende sammen med det gamle panel:

- de navne, ikoner og etiketter, du gav panelets entiteter, samt oplysninger om, hvilke entiteter du skjulte eller aktiverede
- dit valg af, hvad Assist må bruge, så kontrollér, at intet privat er blevet tilgængeligt igen
- relæer, der vises som lys, lås eller ventilator, samt nogle hjælpere

Automatiseringer og scripts, der bruger panelet som en enhed, holder også op med at virke, nogle **uden advarsel**. Åbn dem én ad gangen, vælg det nye panel, og gem.
