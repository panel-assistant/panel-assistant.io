---
title: Så fungerar det
description: Vad Panel Assistant installerar på panelen och vad som finns kvar i Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant består av två delar: en integration i Home Assistant och en app på varje panel. Integrationen installerar appen åt dig. Börja med att följa guiden [Kom igång](/sv/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## Integrationen i Home Assistant

I Home Assistant 2026.11 eller senare installerar du integrationen från Marketplace. I version 2026.8.3 till och med 2026.10 [använder du HACS](/sv/home-assistant/custom-integration/).

Ange den nya panelens nätverksadress eller anslut panelen till din bärbara dator. Integrationen kontrollerar panelen, installerar och startar appen och skapar sedan enheten.

Om panelen redan kör appen lägger integrationen till panelen utan att installera om appen.

Varje panel visas som en enhet med egen status och diagnostik. Administratörer kan också öppna panelens eget webbgränssnitt från Panel Assistants sidofält.

<a id="on-the-panel-the-app"></a>

## Appen på panelen

- **Visar din befintliga kontrollpanel i Home Assistant.** Med entitetsfiltrering, som kan erbjudas under konfigurationen, begär appen bara de entiteter som kontrollpanelen använder. På en billig panel är det oftast det som avgör om det blir fördröjningar eller inte.
- **Styr panelens hårdvara.** Skärmen och de lysdioder, knappar, reläer och sensorer som din modell har visas som entiteter i Home Assistant. En funktion som saknas visas inte alls eller visas som otillgänglig med en förklaring.
- **Hanterar startskärmen.** Appen ersätter tillverkarens startskärm. Vid [avinstallation](/sv/manage/removal-risks/#what-removal-does) görs ett försök att återställa den. Appen ger paneler utan knappar navigering på skärmen och tillhandahåller en statussida på ditt nätverk.
- **Återhämtar sig på egen hand** när något går fel.

Vissa modeller har en egen [hårdvaruprofil](/sv/reference/profiles/), en vanlig textfil som du kan redigera i webbläsaren.

En [kompatibel panel](/sv/install/supported-panels/#what-a-panel-needs) utan egen profil startar med profilen Generic. Den ger stöd för kontrollpanelen, ljusstyrka, ljud, navigering och vanliga Android-sensorer, till exempel ljus- och närhetssensorer. Lysdioder, knappar och reläer kräver en profil för din modell. Du kan [be om en profil eller skriva en själv](/sv/install/supported-panels/#every-other-android-panel).

På vissa sidor på den här webbplatsen kallas appen ha-paneld. Det är samma app, så du behöver inte installera något extra.

<a id="where-the-pieces-live"></a>

## Var delarna finns

[Integrationen](https://github.com/panel-assistant/ha-integration) och [appen](https://github.com/panel-assistant/android) är kostnadsfria och har öppen källkod. De innehåller ingen kod från tillverkarna.

<a id="what-it-is-not"></a>

## Vad Panel Assistant inte är

Panel Assistant är avsett för dedikerade väggpaneler med nätström. Det kan köras på surfplattor och telefoner, men är inte utformat för dem. Det visar de kontrollpaneler du redan har och skapar inga nya.

Panel Assistant är inte färdigt och hårdvarustödet varierar mellan modeller. Kontrollera din modell på sidan [Stöds min panel?](/sv/install/supported-panels/)
