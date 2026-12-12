---
title: Visningsstorlek
description: Anpassa en Home Assistant-kontrollpanel till väggpanelens skärm med logisk täthet och textstorlek, så att den liknar vyn i datorns webbläsare.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

En Home Assistant-kontrollpanel som utformats i en webbläsare på datorn visas ofta i fel storlek på en Android-väggpanel. Korten kan bli för stora och kapas i kanterna eller bli för små. På en telefon liknar vyn oftast den på datorn, men på många väggpaneler har tillverkaren valt systemvärden för densitet och teckensnittsskala som passar den fysiska skärmen dåligt. I panelappen finns två reglage under **Installera** och **Visningsstorlek**, **Logisk täthet (dpi)** och **Textstorlek**. Du behöver oftast justera båda.

:::caution[Experimentell funktion]
Reglagen fungerar, men det är ännu inte fastställt vilka värden som passar varje panel. Prova dig fram med densitet och textstorlek. Berätta gärna vilka värden som fungerar för din modell.
:::

<a id="using-it"></a>

## Använd reglagen

På kortet **Visningsstorlek** på panelens flik **Installera** kan du ställa in och tillämpa en egen logisk täthet och textstorlek direkt, eller återställa Androids grunddensitet från fabriken. Båda inställningarna sparas vid omstart eftersom de är systeminställningar i Android.

:::note
Funktionen kräver en godkänd väg med förhöjd behörighet, normalt tillverkarens `su` eller [root-hjälpprogrammet](https://github.com/panel-assistant/android/blob/main/helper/README.md). En kompatibel panel utan rootåtkomst kan också göra just de här visningsändringarna om den valfria utökade åtkomsten redan har godkänts på själva panelen. Om ingen väg som stöds är redo visas kortet fortfarande, men det är låst.
:::

Öppna samma kontrollpanel i datorns webbläsare som referens. Sänk densiteten tills layouten stämmer överens och fler kort får plats. Finjustera sedan textstorleken tills även texten stämmer. Lämpliga värden beror både på modellen och installationen, bland annat på panelens upplösning, hur långt ifrån den man brukar stå och hur kontrollpanelen har utformats.

Vissa modeller som stöds levereras med en rekommenderad densitet. De flesta av dem har också en rekommenderad textstorlek. Om en panel utan en väg med förhöjd behörighet rapporterar rekommenderade värden under ADB-konfigurationen försöker Panel Assistant tillämpa dem via ADB. Den sparar de tidigare värdena innan den ändrar dem och försöker återställa dem när appen tas bort. Om återställningen misslyckas loggas det, och borttagningen kan ändå slutföras.

<a id="the-two-controls"></a>

## De två reglagen

| Reglage                 | Vad det ändrar                                                                                                                                                                                                   | Mekanism                             |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Logisk täthet (dpi)** | Hela layouten. Den effektiva visningsytan i dp är `physical px ÷ (density / 160)`. En lägre densitet ger plats för mer innehåll och liknar datorns bredare visningsyta. En högre densitet gör innehållet större. | `wm density <n>`                     |
| **Textstorlek**         | Texten på kontrollpanelen. Androids systemomfattande teckensnittsskala används som WebViews `textZoom` (`textZoom = scale × 100`).                                                                               | `settings put system font_scale <f>` |

Androids `wm density` kallar fabrikens grundvärde för `Physical density`. Värdet är den densitet Android använder för layouten när en egen inställning återställs. Skärmens pixlar per tum mäts separat. Panelappen visar värdet som **fabriksinställning** och visar bara fysisk ppi för hårdvaruprofiler där skärmens mått har kontrollerats oberoende.

Om du bara ändrar densiteten skalas layouten, men texten kan fortfarande ha fel storlek jämfört med datorn. Justera då teckensnittsskalan. Med båda reglagen kan du få kontrollpanelen att likna vyn i webbläsaren där den utformades.
