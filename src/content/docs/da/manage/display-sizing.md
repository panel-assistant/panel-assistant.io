---
title: 'Skalering og tekststørrelse'
description: 'Tilpas skærmtæthed og tekststørrelse, så et Home Assistant-betjeningspanel ser ud som i en browser på en computer.'
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Et Home Assistant-betjeningspanel designet i en browser på en computer vises ofte i en forkert størrelse på et Android-vægpanel. Kortene kan være for store og blive beskåret eller være for små. På en telefon ligger visningen som regel tættere på computerens. Vægpaneler afviger oftere, fordi producentens indstillinger for systemets skærmtæthed og tekstskalering passer dårligt til den fysiske skærm. Panelappen har to indstillinger under **Installér** og derefter **Skalering og tekststørrelse**. Med **Logisk tæthed (dpi)** tilpasser du layoutet, og med **Tekststørrelse** tilpasser du teksten. Du har normalt brug for begge.

:::caution[Eksperimentel funktion]
Indstillingerne virker, men de rette værdier for hvert panel er endnu ikke fastlagt. Prøv dig frem med tæthed og tekststørrelse. Del gerne værdier, som fungerer godt på en bestemt model.
:::

<a id="using-it"></a>

## Sådan bruger du indstillingerne

På kortet **Skalering og tekststørrelse** under fanen **Installér** kan du angive en logisk skærmtæthed og en tekststørrelse, anvende dem med det samme eller vende tilbage til Androids grundtæthed fra fabrikken. Begge værdier bevares efter genstart, fordi de er Android-systemindstillinger.

:::note
Det kræver en godkendt metode med udvidede rettigheder, normalt producentens `su` eller [root-hjælperen](https://github.com/panel-assistant/android/blob/main/helper/README.md). Et kompatibelt panel uden root kan også foretage netop disse skærmændringer, hvis den valgfrie udvidede adgang allerede er godkendt på panelet. Uden en understøttet metode, der er klar til brug, forbliver kortet synligt, men låst.
:::

Åbn det samme betjeningspanel i en browser på en computer som reference. Sænk tætheden, indtil layoutet passer, så der bliver plads til flere kort. Finjustér derefter tekststørrelsen, indtil teksten passer. De rette værdier afhænger både af panelets model og af, hvordan det bruges. Opløsningen, afstanden til skærmen og betjeningspanelets design spiller alle en rolle.

Nogle understøttede modeller har en anbefalet tæthed, og de fleste af dem har også en anbefalet tekststørrelse. Hvis et panel uden adgang med udvidede rettigheder rapporterer anbefalede værdier under ADB-klargøringen, forsøger Panel Assistant at anvende dem via ADB. Den gemmer de tidligere værdier, før den ændrer dem, og forsøger at gendanne dem, når appen fjernes. Hvis gendannelsen mislykkes, logges det, og fjernelsen kan stadig gennemføres.

<a id="the-two-controls"></a>

## De to indstillinger

| Indstilling             | Hvad der ændres                                                                                                                                                                                                       | Mekanisme                            |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Logisk tæthed (dpi)** | Hele layoutet. Det effektive visningsområde i dp er `physical px ÷ (density / 160)`. Ved en lavere tæthed er der plads til mere, som i en bredere browser på en computer. Ved en højere tæthed er elementerne større. | `wm density <n>`                     |
| **Tekststørrelse**      | Teksten på betjeningspanelet. Androids systemindstilling for tekstskalering bliver til WebViews `textZoom` (`textZoom = scale × 100`).                                                                                | `settings put system font_scale <f>` |

Androids `wm density` kalder værdien fra fabrikken `Physical density`. Værdien er den tæthed, Android bruger til layout, når en tilsidesættelse nulstilles. Den måler ikke skærmens pixels pr. tomme. Panelappen viser den som **fabriksgrundværdi** og viser kun fysisk PPI for hardwareprofiler, hvor skærmens mål er kontrolleret uafhængigt.

Tæthed alene skalerer layoutet, men teksten kan stadig have en anden størrelse end på en computer. Det retter tekstskaleringen. Justér begge værdier, så visningen på panelet svarer til browseren, hvor betjeningspanelet blev designet.
