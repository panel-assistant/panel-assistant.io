---
title: Sådan fungerer det
description: Hvad Panel Assistant installerer på panelet, og hvad der bliver i Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant består af to dele: en integration i Home Assistant og en app på hvert panel. Integrationen installerer appen for dig. Følg vejledningen [Kom godt i gang](/da/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## Integrationen i Home Assistant

I Home Assistant 2026.11 eller nyere installerer du integrationen fra Marketplace. I version 2026.8.3 til og med 2026.10 skal du [bruge HACS](/da/home-assistant/custom-integration/).

Angiv det nye panels netværksadresse, eller slut panelet til din bærbare computer. Integrationen tjekker panelet, installerer og starter appen og opretter derefter enheden.

Hvis appen allerede kører på panelet, tilføjer integrationen panelet uden at geninstallere appen.

Hvert panel vises som en enhed med sin egen status og diagnostik. Administratorer kan også åbne panelets eget webinterface fra sidepanelet i Panel Assistant.

<a id="on-the-panel-the-app"></a>

## Appen på panelet

- **Viser dit eksisterende betjeningspanel i Home Assistant.** Under opsætningen kan du muligvis slå entitetsfiltrering til. Så beder appen kun om de entiteter, betjeningspanelet bruger. På et billigt panel er det især filtreringen, der afgør, om panelet reagerer med eller uden forsinkelse.
- **Styrer panelets hardware.** Skærmen og de lysdioder, knapper, relæer og sensorer, din model har, vises som entiteter i Home Assistant. Manglende funktioner udelades eller vises som utilgængelige med en forklaring.
- **Styrer startskærmen.** Appen erstatter producentens startskærm, som [afinstallationen](/da/manage/removal-risks/#what-removal-does) forsøger at gendanne. Den giver paneler uden knapper navigation på skærmen og gør en statusside tilgængelig på dit netværk.
- **Kommer selv i gang igen**, når noget går galt.

Nogle modeller har deres egen [hardwareprofil](/da/reference/profiles/), en almindelig tekstfil, du kan redigere i din browser.

Et [kompatibelt panel](/da/install/supported-panels/#what-a-panel-needs) uden egen profil starter med profilen Generic. Den understøtter betjeningspanelet, lysstyrke, lyd, navigation og almindelige Android-sensorer som lys- og nærhedssensorer. Lysdioder, knapper og relæer kræver en profil til din model, som du kan [bede om eller selv skrive](/da/install/supported-panels/#every-other-android-panel).

På nogle sider her på webstedet kaldes appen ha-paneld. Det er den samme app, så du skal ikke installere noget ekstra.

<a id="where-the-pieces-live"></a>

## Her ligger delene

Både [integrationen](https://github.com/panel-assistant/ha-integration) og [appen](https://github.com/panel-assistant/android) er gratis og har åben kildekode. De indeholder ingen kode fra producenterne.

<a id="what-it-is-not"></a>

## Hvad Panel Assistant ikke er

Panel Assistant er lavet til dedikerede vægpaneler med strøm fra elnettet. Det kan køre på tablets og telefoner, men er ikke designet til dem. Det viser de betjeningspaneler, du allerede har, og opretter ikke nye.

Panel Assistant er ikke færdigudviklet, og hardwareunderstøttelsen varierer fra model til model. Find din model under [Er mit panel understøttet?](/da/install/supported-panels/)
