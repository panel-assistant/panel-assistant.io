---
title: Adaptiv lysstyrke
description: La panelet lære lysforholdene i rommet og justere skjermens lysstyrke selv, uten en automatisering i Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Adaptiv lysstyrke lærer de vanlige lysforholdene rundt panelet og tilpasser skjermens lysstyrke til dem. Funksjonen er av som standard.

<a id="turn-it-on"></a>

## Slå på funksjonen

1. Velg **Besøk** på panelets enhetsside i Home Assistant, og åpne deretter **Konfigurer**.
2. Finn kortet **Skjerm**. Hvis du ikke ser **Kilde for omgivelseslys** der, velger du **Avansert** øverst på siden.
3. La **Kilde for omgivelseslys** stå tomt for å bruke panelets egen lyssensor. Hvis sensoren mangler eller er uegnet, eller en annen sensor er bedre plassert, velger du en annen sensors entitet for belysningsstyrke i Home Assistant.
4. Slå på **Automatisk lysstyrke**.

Uten en fungerende lyskilde er adaptiv lysstyrke utilgjengelig. Du trenger ikke root-tilgang for å endre skjermens lysstyrke, men det kan avhenge av modellen om panelets egen lyssensor kan leses av.

![Fanen Konfigurer i panelets nettgrensesnitt. Kortet Skjerm viser kilden for omgivelseslys, automatisk lysstyrke, laveste nivå, høyeste nivå, følsomhet og grafen over det innlærte lysmønsteret gjennom døgnet.](/screenshots/ui-configure-dark.png)

Panelet bruker opptil sju dager med målinger for å lære hvordan lyset vanligvis er til ulike tider på døgnet. Med en entitet fra Home Assistant kan panelet ta utgangspunkt i opptil sju dager med registrert historikk fra entiteten.

<a id="tune-it"></a>

## Tilpass innstillingene

Disse avanserte innstillingene vises når **Automatisk lysstyrke** er slått på. Hvis du ikke ser dem, velger du **Avansert** øverst på siden.

- **Laveste nivå** er det laveste nivået den automatiske styringen vil velge, fra 4 % til 99 %. Øk det hvis skjermen blir for mørk.
- **Høyeste nivå** setter en øvre grense for automatisk lysstyrke, fra 5 % til 100 % og over det valgte minimumsnivået. Senk det hvis skjermen blir for lys.
- **Følsomhet** bestemmer hvor kraftig skjermen reagerer når lyset avviker fra det vanlige over tid eller endrer seg brått. Standardverdien er 50 %. Senk følsomheten hvis lysstyrken på skjermen endrer seg brått når en lampe slås på. Ved 0 % følger skjermen bare det innlærte mønsteret.

Ingen av nivåene begrenser lysstyrken når du justerer den manuelt. I den første innkjøringsperioden følger skjermen det målte lyset uansett hva **Følsomhet** er satt til.

Grafen for de siste sju dagene viser spennet i målingene, det innlærte grunnnivået og det foreslåtte nivået.

<a id="change-brightness-by-hand"></a>

## Endre lysstyrken manuelt

Etter en manuell endring har den automatiske styringen liten innvirkning til å begynne med. Den overtar gradvis helt igjen i løpet av fire timer. Velg **Gjenoppta helautomatisk styring** under **Konfigurer** for å gå tilbake med en gang.

<a id="start-learning-again"></a>

## Start innlæringen på nytt

Velg **Slett innlært historikk** ved siden av **Gjenoppta helautomatisk styring** etter at du har flyttet panelet. Gjør det samme når den siste uka ikke lenger er representativ for lysforholdene i rommet.

Når du bekrefter valget, slettes de sju dagene med lyshistorikk for gjeldende lyskilde, plassering og tidssone. Den valgte lyskilden og innstillingen for **Automatisk lysstyrke** beholdes.

Hvis du bytter lyskilde, starter panelet en egen historikk. Det samme skjer ved en vesentlig endring av plasseringen eller tidssonen i Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Styring fra Home Assistant

Hvis panelet har entiteten `switch.<panel>_auto_brightness`, kan du bruke den til å slå adaptiv lysstyrke av og på. En endring av `light.<panel>_screen` regnes som en manuell endring.
