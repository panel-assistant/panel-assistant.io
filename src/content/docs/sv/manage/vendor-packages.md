---
title: Leverantörspaket
description: Hindra en leverantörsapp från att starta vid uppstart och lägga sig över kontrollpanelen. Du väljer vilka paket som berörs och kan ångra ändringen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Om en leverantörsapp startar vid uppstart eller visar en flytande widget över kontrollpanelen kan du begränsa den. Ett exempel är `com.eWeLinkControlPanel` på Sonoff NSPanel Pro 120 efter en firmwareuppdatering.

Panelen behöver **rootåtkomst eller [root-hjälpprogrammet](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Utan det förblir kortet **Leverantörspaket** låst och förklarar vilken åtkomst som saknas.

<a id="tame-a-package"></a>

## Begränsa ett paket

:::caution
Begränsa bara leverantörsprogram som du känner igen. Låt dem vara om du är osäker. Om du inaktiverar en appstartare (hemskärmsapp) från leverantören som du använder kan det bli svårt att navigera på panelen.

Om det händer och du fortfarande kan öppna kortet **Leverantörspaket** väljer du **Återaktivera** där.
:::

På en Tuya TPA10 behöver du [först få adb att fungera och ersätta de fysiska knapparna](/sv/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), annars kan du bli utelåst.

1. Öppna **Panel Assistant** i sidofältet i Home Assistant och välj panelen.
2. Öppna **Installera** och leta upp kortet **Leverantörspaket**.
3. Tryck på **Sök efter ett paket …** och titta först under **Rekommenderas för den här panelen**. En kort anteckning vid varje app förklarar varför den finns med.
4. Om appen inte finns där kan du titta under **Andra appar** eller **Använder mest CPU** eller skriva in paketnamnet.
5. Tryck på **Begränsa** bredvid appen. Om **Begränsa alla rekommenderade appar** visas begränsar knappen bara appar som får begränsas och har märkningen **rekommenderad**.

Dina val börjar gälla när den första konfigurationen är klar. Varje gång panelappen startar tillämpar den valen igen på appar som får begränsas.

När du begränsar en app stoppas den och hindras från att starta vid uppstart och visa innehåll över kontrollpanelen. Appen och dess data finns kvar på panelen.

Du kan inte begränsa systemgränssnittet, Inställningar, telefonifunktionerna, Androids ramverk eller själva Panel Assistant.

<a id="undo-it"></a>

## Ångra ändringen

Tryck på **Återaktivera** bredvid appen på kortet **Leverantörspaket**. Då försöker panelappen också återställa den behörighet att visa innehåll över kontrollpanelen som appen eventuellt hade innan du begränsade den.

<a id="open-the-panels-address-directly"></a>

## Öppna panelens adress direkt

Med panelappen i version 1.0 kan du också använda `http://<panel-ip>:8888/install` (standardporten). Om härdat läge är aktiverat och du använder en annan enhet behöver du godkänna varje ändring på panelen.

När Panel Assistant 1.1 hanterar en panel som kör panelappen i version 1.1 använder du sidofältet i stället. Från en annan enhet kan du bara använda adressen för att lista, begränsa eller återaktivera paket om panelens inställning **REST API** är aktiverad.
