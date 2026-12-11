---
title: Visningsstørrelse
description: Tilpass størrelsen på Home Assistant-dashbordet på panelet til visningen i en nettleser på datamaskinen, med skjermtetthet og tekststørrelse.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Et Home Assistant-dashbord som er laget i en nettleser på datamaskinen, vises ofte i feil størrelse på et Android-veggpanel. Kort kan bli for store og kuttes av i kantene, eller de kan bli for små. En telefon ligger som regel omtrent på linje med datamaskinen, mens produsenter av veggpaneler ofte leverer dem med systemtetthet og skriftskalering som passer dårlig til den fysiske skjermen. I panelappen kan du bruke **Logisk tetthet (dpi)** (Logical density (dpi)) og **Tekststørrelse** (Text size) under **Installer** (Install) → **Skjerm- og tekststørrelse** (Display sizing) for å få oppsettet og teksten til å stemme. Som regel trenger du begge kontrollene.

:::caution[Eksperimentelt]
Kontrollene fungerer, men hvilke verdier som passer til hvert panel, er fortsatt uavklart. Prøv deg fram med tetthet og tekststørrelse mens funksjonen er under utvikling. Fortell oss gjerne hvilke verdier som fungerer på panelet ditt.
:::

<a id="using-it"></a>

## Slik bruker du kontrollene

På kortet **Skjerm- og tekststørrelse** under **Installer** kan du angi egen logisk tetthet og tekststørrelse og ta dem i bruk med en gang, eller gå tilbake til Androids grunntetthet fra fabrikken. Begge verdiene beholdes etter omstart fordi de er systeminnstillinger i Android.

:::note
Dette krever godkjent tilgang med utvidede privilegier, vanligvis leverandørens `su` eller [root-hjelperen](https://github.com/panel-assistant/android/blob/main/helper/README.md). Et kompatibelt panel uten root kan også gjøre akkurat disse skjermendringene hvis den valgfrie utvidede tilgangen allerede er godkjent på panelet. Hvis ingen støttet tilgang er klar til bruk, vises kortet fortsatt, men kontrollene er låst.
:::

Åpne det samme dashbordet i en nettleser på datamaskinen som referanse. Senk tettheten til oppsettet stemmer og det blir plass til flere kort. Juster deretter tekststørrelsen litt om gangen til teksten stemmer. Hvilke verdier som passer, avhenger av både modellen og hvor den er montert, særlig skjermoppløsningen, avstanden folk står i, og hvordan dashbordet er utformet.

Enkelte støttede modeller har en anbefalt tetthet, og de fleste av disse har også en anbefalt tekststørrelse. Hvis et panel uten tilgang med utvidede privilegier rapporterer anbefalte verdier under ADB-oppsettet, prøver Panel Assistant å bruke dem via ADB. Den lagrer de forrige verdiene før den endrer dem og prøver å gjenopprette dem når appen fjernes. Hvis gjenopprettingen mislykkes, logges det, og fjerningen kan likevel fullføres.

<a id="the-two-controls"></a>

## De to kontrollene

| Kontroll                 | Hva den endrer                                                                                                                                                                                                                 | Mekanisme                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| **Logisk tetthet (dpi)** | Hele oppsettet. Den effektive visningsflaten i dp er `physical px ÷ (density / 160)`. Med lavere tetthet får du plass til mer, omtrent som i et bredere nettleservindu på en datamaskin. Høyere tetthet gjør innholdet større. | `wm density <n>`                     |
| **Tekststørrelse**       | Teksten i dashbordet. Android-systemets skriftskalering blir til `textZoom` i WebView (`textZoom = scale × 100`).                                                                                                              | `settings put system font_scale <f>` |

I resultatet fra Androids `wm density` kalles grunntettheten fra fabrikken `Physical density`. Etiketten er misvisende. Verdien er tettheten Android bruker til å beregne oppsettet når en overstyring nullstilles. Den måler ikke hvor mange fysiske piksler skjermen har per tomme. Panelappen viser den som **fabrikkverdi** (factory base), og viser bare fysisk PPI for maskinvareprofiler der skjermens mål er kontrollert uavhengig.

En endring i tetthet alene skalerer oppsettet, men teksten kan fortsatt ha feil størrelse sammenlignet med visningen på datamaskinen. Skriftskaleringen retter opp tekststørrelsen. Ved å justere begge får du en visning på panelet som stemmer med nettleseren der dashbordet ble utformet.
